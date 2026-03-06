import { Link } from "wouter";
import { ShoppingCart, MapPin } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { totalItems } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-gray-900 rounded-sm flex items-center justify-center">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">
                Trendwände
              </span>
            </Link>

            {/* Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/konfigurator" className="text-sm text-gray-600 hover:text-gray-900 transition-colors font-medium">
                Poster gestalten
              </Link>
              <Link href="/#so-funktionierts" className="text-sm text-gray-600 hover:text-gray-900 transition-colors font-medium">
                So funktioniert's
              </Link>
            </nav>

            {/* Cart */}
            <Link href="/warenkorb" className="relative flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-gray-900 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
              <span className="hidden md:inline">Warenkorb</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12 mt-16">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 bg-gray-900 rounded-sm flex items-center justify-center">
                  <MapPin className="w-3 h-3 text-white" />
                </div>
                <span className="font-bold text-gray-900">Trendwände</span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Personalisierte Kartenposter in Druckqualität. Handgefertigt in der Prignitz.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 text-sm">Shop</h4>
              <ul className="space-y-2">
                <li><Link href="/konfigurator" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Poster gestalten</Link></li>
                <li><Link href="/warenkorb" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Warenkorb</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 text-sm">Rechtliches</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Impressum</a></li>
                <li><a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Datenschutz</a></li>
                <li><a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">AGB</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 mt-8 pt-6 text-center text-xs text-gray-400">
            © 2025 Trendwände · Kartendaten © OpenStreetMap contributors · © CARTO
          </div>
        </div>
      </footer>
    </div>
  );
}
