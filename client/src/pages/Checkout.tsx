import { useState } from "react";
import { useLocation } from "wouter";
import Layout from "@/components/Layout";
import { useCart, FORMAT_LABELS, MATERIAL_LABELS } from "@/contexts/CartContext";
import { Lock, CreditCard, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function Checkout() {
  const [, navigate] = useLocation();
  const { items, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    vorname: "", nachname: "", email: "", strasse: "", plz: "", ort: "", land: "Deutschland",
  });

  const total = totalPrice + 4.99;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.vorname || !form.nachname || !form.email || !form.strasse || !form.plz || !form.ort) {
      toast.error("Bitte alle Pflichtfelder ausfüllen.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/checkout/create-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, customer: form, total }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error(data.error || "Fehler beim Erstellen der Zahlung.");
      }
    } catch {
      toast.error("Verbindungsfehler. Bitte versuche es erneut.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    navigate("/warenkorb");
    return null;
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 max-w-5xl py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Kasse</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Formular */}
            <div className="lg:col-span-2 space-y-6">
              {/* Kontaktdaten */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h2 className="font-bold text-gray-900 mb-4">Kontaktdaten</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Vorname *</label>
                    <input name="vorname" value={form.vorname} onChange={handleChange} required
                      className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Nachname *</label>
                    <input name="nachname" value={form.nachname} onChange={handleChange} required
                      className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs text-gray-500 mb-1 block">E-Mail-Adresse *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required
                      className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
                  </div>
                </div>
              </div>

              {/* Lieferadresse */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h2 className="font-bold text-gray-900 mb-4">Lieferadresse</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Straße und Hausnummer *</label>
                    <input name="strasse" value={form.strasse} onChange={handleChange} required
                      className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-gray-500 mb-1 block">PLZ *</label>
                      <input name="plz" value={form.plz} onChange={handleChange} required
                        className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs text-gray-500 mb-1 block">Ort *</label>
                      <input name="ort" value={form.ort} onChange={handleChange} required
                        className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Land</label>
                    <select name="land" value={form.land} onChange={handleChange}
                      className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900">
                      <option>Deutschland</option>
                      <option>Österreich</option>
                      <option>Schweiz</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Zahlung */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h2 className="font-bold text-gray-900 mb-2">Zahlung</h2>
                <p className="text-sm text-gray-500 mb-4">
                  Du wirst nach dem Klick auf "Jetzt bezahlen" sicher zu Stripe weitergeleitet.
                  Dort kannst du mit Kreditkarte, PayPal oder Klarna bezahlen.
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Lock className="w-3.5 h-3.5" />
                  SSL-verschlüsselt · Powered by Stripe
                </div>
              </div>
            </div>

            {/* Bestellübersicht */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-lg p-5 sticky top-24">
                <h2 className="font-bold text-gray-900 mb-4">Deine Bestellung</h2>
                <div className="space-y-3 mb-4">
                  {items.map(item => (
                    <div key={item.id} className="text-sm">
                      <div className="flex justify-between font-medium text-gray-900">
                        <span className="truncate mr-2">{item.title}</span>
                        <span className="flex-shrink-0">{item.price.toFixed(2).replace(".", ",")} €</span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {FORMAT_LABELS[item.format]} · {MATERIAL_LABELS[item.material]}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-100 pt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Zwischensumme</span>
                    <span>{totalPrice.toFixed(2).replace(".", ",")} €</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Versand</span>
                    <span>4,99 €</span>
                  </div>
                  <div className="flex justify-between font-bold text-gray-900 text-base pt-1 border-t border-gray-100">
                    <span>Gesamt</span>
                    <span>{total.toFixed(2).replace(".", ",")} €</span>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-4 bg-gray-900 text-white py-3.5 rounded-md font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors disabled:opacity-50"
                >
                  {loading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Weiterleitung...</>
                  ) : (
                    <><CreditCard className="w-4 h-4" /> Jetzt bezahlen</>
                  )}
                </button>
                <p className="text-xs text-gray-400 text-center mt-2">
                  Inkl. MwSt. · Lieferzeit 5–7 Werktage
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
}
