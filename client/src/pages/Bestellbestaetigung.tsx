import { useEffect } from "react";
import { Link } from "wouter";
import Layout from "@/components/Layout";
import { useCart } from "@/contexts/CartContext";
import { CheckCircle, MapPin, Package } from "lucide-react";

export default function Bestellbestaetigung() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <Layout>
      <div className="container mx-auto px-4 max-w-2xl py-20 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Vielen Dank für deine Bestellung!</h1>
        <p className="text-gray-500 text-lg mb-8 leading-relaxed">
          Deine Bestellung ist eingegangen. Du erhältst in Kürze eine Bestätigungs-E-Mail.
          Wir drucken dein Poster und versenden es innerhalb von 5–7 Werktagen.
        </p>

        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-10">
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <MapPin className="w-6 h-6 text-gray-400 mx-auto mb-2" />
            <div className="text-sm font-semibold text-gray-900">Individuell gedruckt</div>
            <div className="text-xs text-gray-500 mt-1">In der Prignitz, Brandenburg</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <Package className="w-6 h-6 text-gray-400 mx-auto mb-2" />
            <div className="text-sm font-semibold text-gray-900">Lieferzeit</div>
            <div className="text-xs text-gray-500 mt-1">5–7 Werktage</div>
          </div>
        </div>

        <Link href="/">
          <button className="bg-gray-900 text-white px-8 py-3 rounded-md font-semibold hover:bg-gray-800 transition-colors">
            Zurück zur Startseite
          </button>
        </Link>
      </div>
    </Layout>
  );
}
