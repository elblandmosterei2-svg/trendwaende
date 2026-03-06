import { Link } from "wouter";
import Layout from "@/components/Layout";
import { ArrowRight, MapPin, Printer, Package, Star } from "lucide-react";

const STYLES = [
  {
    id: "nordic",
    name: "Modern Nordic",
    desc: "Feine graue Linien, weißes Wasser",
    bg: "bg-white",
    preview: { bg: "#ffffff", water: "#d8d8d8", road: "#333333" },
  },
  {
    id: "midnight-gold",
    name: "Midnight Gold",
    desc: "Tiefschwarzer Hintergrund, goldene Straßen",
    bg: "bg-gray-950",
    preview: { bg: "#0a0a0a", water: "#1a1a2e", road: "#c9a84c" },
  },
  {
    id: "vintage-blueprint",
    name: "Vintage Blueprint",
    desc: "Technisches Blau mit weißen Linien",
    bg: "bg-blue-950",
    preview: { bg: "#1a2744", water: "#0f1a33", road: "#ffffff" },
  },
  {
    id: "emerald",
    name: "Emerald Nature",
    desc: "Dunkelgrün mit hellen Parks",
    bg: "bg-emerald-950",
    preview: { bg: "#0a1f0a", water: "#0d2b1a", road: "#7ec8a0" },
  },
];

function StylePreview({ style }: { style: typeof STYLES[0] }) {
  const { bg, water, road } = style.preview;
  return (
    <svg viewBox="0 0 200 260" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="260" fill={bg} />
      {/* Wasser */}
      <path d="M0 180 Q50 160 100 175 Q150 190 200 170 L200 220 Q150 240 100 225 Q50 210 0 230 Z" fill={water} />
      {/* Straßen */}
      <line x1="20" y1="80" x2="180" y2="80" stroke={road} strokeWidth="3" />
      <line x1="20" y1="110" x2="180" y2="110" stroke={road} strokeWidth="1.5" />
      <line x1="20" y1="135" x2="180" y2="135" stroke={road} strokeWidth="1.5" />
      <line x1="60" y1="50" x2="60" y2="165" stroke={road} strokeWidth="3" />
      <line x1="100" y1="50" x2="100" y2="165" stroke={road} strokeWidth="1.5" />
      <line x1="140" y1="50" x2="140" y2="165" stroke={road} strokeWidth="1.5" />
      {/* Gebäude */}
      <rect x="70" y="90" width="20" height="15" fill={road} opacity="0.3" />
      <rect x="105" y="90" width="25" height="15" fill={road} opacity="0.3" />
      <rect x="70" y="115" width="15" height="15" fill={road} opacity="0.3" />
      <rect x="110" y="115" width="20" height="15" fill={road} opacity="0.3" />
      {/* Titel */}
      <rect x="30" y="195" width="140" height="1" fill={road} opacity="0.3" />
      <text x="100" y="220" textAnchor="middle" fill={road} fontSize="14" fontWeight="bold" fontFamily="sans-serif" opacity="0.9">STADTNAME</text>
      <text x="100" y="235" textAnchor="middle" fill={road} fontSize="7" fontFamily="sans-serif" opacity="0.6">DEUTSCHLAND</text>
      <text x="100" y="248" textAnchor="middle" fill={road} fontSize="6" fontFamily="monospace" opacity="0.5">52.520°N / 13.405°E</text>
    </svg>
  );
}

export default function Home() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gray-50 py-20 md:py-32">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 text-sm text-gray-600 mb-6">
              <MapPin className="w-3.5 h-3.5" />
              Jeder Ort der Welt als Kunstposter
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight tracking-tight mb-6">
              Dein Ort.<br />
              Dein Stil.<br />
              <span className="text-gray-400">Deine Wand.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-xl leading-relaxed">
              Gestalte ein personalisiertes Kartenposter von jedem Ort der Welt – 
              in 4 einzigartigen Stilen, gedruckt auf Premium-Materialien.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/konfigurator">
                <button className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-md font-semibold text-base hover:bg-gray-800 transition-colors">
                  Poster gestalten
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <a href="#so-funktionierts">
                <button className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 px-8 py-4 rounded-md font-semibold text-base hover:bg-gray-50 transition-colors">
                  So funktioniert's
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stile */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">4 einzigartige Stile</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Von minimalistisch-nordisch bis dramatisch-dunkel – für jeden Geschmack und jeden Raum.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {STYLES.map(style => (
              <Link key={style.id} href={`/konfigurator?style=${style.id}`}>
                <div className="group cursor-pointer">
                  <div className="aspect-[3/4] rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-shadow mb-3 border border-gray-100">
                    <StylePreview style={style} />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm">{style.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{style.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* So funktioniert's */}
      <section id="so-funktionierts" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">So einfach geht's</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: MapPin, step: "1", title: "Ort wählen", desc: "Suche nach deiner Stadt, deinem Dorf oder einem besonderen Ort – weltweit." },
              { icon: Star, step: "2", title: "Stil & Format", desc: "Wähle deinen Lieblingsstil, das Format und das Material. Passe Titel und Text an." },
              { icon: Printer, step: "3", title: "Bestellen", desc: "Sicher bezahlen per Kreditkarte oder PayPal. Wir drucken und liefern dein Poster." },
            ].map(({ icon: Icon, step, title, desc }) => (
              <div key={step} className="text-center">
                <div className="w-14 h-14 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Schritt {step}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formate */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Formate & Preise</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { format: "30×40 cm", desc: "Klein – ideal für Rahmen", price: "39,99 €" },
              { format: "50×70 cm", desc: "Mittel – klassisches Poster", price: "49,99 €", featured: true },
              { format: "70×100 cm", desc: "Groß – Statement Wall", price: "69,99 €" },
            ].map(({ format, desc, price, featured }) => (
              <div key={format} className={`border rounded-lg p-6 text-center ${featured ? "border-gray-900 shadow-lg" : "border-gray-200"}`}>
                {featured && <div className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-3">Beliebtestes Format</div>}
                <div className="text-2xl font-bold text-gray-900 mb-1">{format}</div>
                <div className="text-sm text-gray-500 mb-4">{desc}</div>
                <div className="text-3xl font-bold text-gray-900">ab {price}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/konfigurator">
              <button className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-md font-semibold hover:bg-gray-800 transition-colors">
                Jetzt gestalten
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Lieferung */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: Printer, title: "HP Latex Druck", desc: "Gedruckt auf professionellem HP Latex-Drucker für brillante Farben und lange Haltbarkeit" },
              { icon: Package, title: "Sicher verpackt", desc: "Jedes Poster wird sorgfältig gerollt und in stabiler Versandverpackung geliefert" },
              { icon: MapPin, title: "Handgefertigt", desc: "Jedes Poster wird individuell für Sie gedruckt – in der Prignitz, Brandenburg" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title}>
                <Icon className="w-8 h-8 mx-auto mb-3 text-gray-400" />
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
