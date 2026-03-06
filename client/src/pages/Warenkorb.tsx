import { Link } from "wouter";
import Layout from "@/components/Layout";
import { useCart, FORMAT_LABELS, MATERIAL_LABELS, STYLE_LABELS } from "@/contexts/CartContext";
import { Trash2, ArrowRight, ShoppingCart } from "lucide-react";

export default function Warenkorb() {
  const { items, removeItem, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto px-4 max-w-3xl py-20 text-center">
          <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Dein Warenkorb ist leer</h1>
          <p className="text-gray-500 mb-8">Gestalte jetzt dein erstes personalisiertes Kartenposter.</p>
          <Link href="/konfigurator">
            <button className="bg-gray-900 text-white px-8 py-3 rounded-md font-semibold hover:bg-gray-800 transition-colors">
              Poster gestalten
            </button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 max-w-4xl py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Warenkorb</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Artikel */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-5 flex gap-4">
                {/* Poster-Minivorschau */}
                <div className="w-20 h-28 rounded-md overflow-hidden flex-shrink-0 bg-gray-100 border border-gray-200 flex flex-col">
                  <div className="flex-1 bg-gray-200" />
                  <div className={`py-1 px-1 text-center ${item.style === "nordic" ? "bg-white" : item.style === "midnight-gold" ? "bg-gray-950" : item.style === "vintage-blueprint" ? "bg-blue-950" : "bg-emerald-950"}`}>
                    <div className={`text-[6px] font-black tracking-wider truncate ${item.style === "nordic" ? "text-gray-900" : "text-white"}`}>
                      {item.title}
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 text-lg">{item.title}</h3>
                  <p className="text-sm text-gray-500 mb-2">{item.subtitle}</p>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded">{STYLE_LABELS[item.style]}</span>
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded">{FORMAT_LABELS[item.format]}</span>
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded">{MATERIAL_LABELS[item.material]}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-2 font-mono">{item.coords}</div>
                </div>

                {/* Preis + Löschen */}
                <div className="flex flex-col items-end justify-between flex-shrink-0">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-gray-900 text-lg">
                    {item.price.toFixed(2).replace(".", ",")} €
                  </span>
                </div>
              </div>
            ))}

            <Link href="/konfigurator">
              <button className="text-sm text-gray-500 hover:text-gray-900 transition-colors underline underline-offset-2">
                + Weiteres Poster hinzufügen
              </button>
            </Link>
          </div>

          {/* Zusammenfassung */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-lg p-5 sticky top-24">
              <h2 className="font-bold text-gray-900 mb-4">Bestellübersicht</h2>
              <div className="space-y-2 text-sm mb-4">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-gray-600">
                    <span className="truncate mr-2">{item.title} ({FORMAT_LABELS[item.format]})</span>
                    <span className="font-medium text-gray-900 flex-shrink-0">{item.price.toFixed(2).replace(".", ",")} €</span>
                  </div>
                ))}
                <div className="border-t border-gray-100 pt-2 mt-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Versand</span>
                    <span className="font-medium text-gray-900">4,99 €</span>
                  </div>
                </div>
                <div className="border-t border-gray-100 pt-2 flex justify-between font-bold text-gray-900">
                  <span>Gesamt</span>
                  <span className="text-lg">{(totalPrice + 4.99).toFixed(2).replace(".", ",")} €</span>
                </div>
              </div>
              <Link href="/checkout">
                <button className="w-full bg-gray-900 text-white py-3.5 rounded-md font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
                  Zur Kasse
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <p className="text-xs text-gray-400 text-center mt-3">
                Sichere Zahlung via Stripe · SSL-verschlüsselt
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
