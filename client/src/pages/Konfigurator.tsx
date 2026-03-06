import { useEffect, useRef, useState, useCallback } from "react";
import { useLocation } from "wouter";
import Layout from "@/components/Layout";
import { useCart, MapStyle, PosterFormat, PosterMaterial, FORMAT_PRICES, MATERIAL_SURCHARGE, FORMAT_LABELS, MATERIAL_LABELS, STYLE_LABELS } from "@/contexts/CartContext";
import { ShoppingCart, Search, ZoomIn, ZoomOut, Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

// Kartenstile als MapLibre Style-Objekte
const MAP_STYLES: Record<MapStyle, object> = {
  "nordic": {
    version: 8,
    sources: {
      carto: {
        type: "raster",
        tiles: [
          "https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
          "https://b.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
          "https://c.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
        ],
        tileSize: 256,
        attribution: "© OpenStreetMap contributors © CARTO",
      },
    },
    layers: [{ id: "carto", type: "raster", source: "carto" }],
  },
  "midnight-gold": {
    version: 8,
    sources: {
      carto: {
        type: "raster",
        tiles: [
          "https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
          "https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
        ],
        tileSize: 256,
        attribution: "© OpenStreetMap contributors © CARTO",
      },
    },
    layers: [
      { id: "carto", type: "raster", source: "carto" },
    ],
  },
  "vintage-blueprint": {
    version: 8,
    sources: {
      osm: {
        type: "raster",
        tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
        tileSize: 256,
        attribution: "© OpenStreetMap contributors",
      },
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#1a2744" } },
      { id: "osm", type: "raster", source: "osm", paint: { "raster-opacity": 0.15, "raster-saturation": -1 } },
    ],
  },
  "emerald": {
    version: 8,
    sources: {
      carto: {
        type: "raster",
        tiles: ["https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png"],
        tileSize: 256,
        attribution: "© OpenStreetMap contributors © CARTO",
      },
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#0a1f0a" } },
      { id: "carto", type: "raster", source: "carto", paint: { "raster-hue-rotate": 120, "raster-saturation": 0.5, "raster-opacity": 0.85 } },
    ],
  },
};

const STYLE_BG: Record<MapStyle, string> = {
  "nordic": "bg-white",
  "midnight-gold": "bg-gray-950",
  "vintage-blueprint": "bg-blue-950",
  "emerald": "bg-emerald-950",
};

const STYLE_TEXT: Record<MapStyle, { title: string; sub: string; coords: string }> = {
  "nordic": { title: "text-gray-900", sub: "text-gray-600", coords: "text-gray-500" },
  "midnight-gold": { title: "text-yellow-400", sub: "text-yellow-200", coords: "text-yellow-300/70" },
  "vintage-blueprint": { title: "text-white", sub: "text-blue-200", coords: "text-blue-300/70" },
  "emerald": { title: "text-emerald-300", sub: "text-emerald-200", coords: "text-emerald-400/70" },
};

export default function Konfigurator() {
  const [, navigate] = useLocation();
  const { addItem } = useCart();
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  const [style, setStyle] = useState<MapStyle>("nordic");
  const [format, setFormat] = useState<PosterFormat>("50x70");
  const [material, setMaterial] = useState<PosterMaterial>("papier");
  const [title, setTitle] = useState("WITTENBERGE");
  const [subtitle, setSubtitle] = useState("AN DER ELBE");
  const [coords, setCoords] = useState("53.004°N / 11.750°E");
  const [searchQuery, setSearchQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [zoom, setZoom] = useState(13);
  const [center, setCenter] = useState<[number, number]>([11.7503, 53.0044]);
  const [exporting, setExporting] = useState(false);

  const price = FORMAT_PRICES[format] + MATERIAL_SURCHARGE[material];

  // Karte initialisieren
  useEffect(() => {
    if (!mapContainer.current) return;
    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: MAP_STYLES[style] as maplibregl.StyleSpecification,
      center: center,
      zoom: zoom,
      attributionControl: false,
    });
    mapRef.current = map;
    map.on("moveend", () => {
      const c = map.getCenter();
      setCenter([c.lng, c.lat]);
      const lat = Math.abs(c.lat).toFixed(3) + "°" + (c.lat >= 0 ? "N" : "S");
      const lon = Math.abs(c.lng).toFixed(3) + "°" + (c.lng >= 0 ? "E" : "W");
      setCoords(`${lat} / ${lon}`);
    });
    map.on("zoomend", () => setZoom(Math.round(map.getZoom())));
    return () => map.remove();
  }, []);

  // Stil wechseln
  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.setStyle(MAP_STYLES[style] as maplibregl.StyleSpecification);
  }, [style]);

  // Zoom
  const handleZoom = (delta: number) => {
    if (!mapRef.current) return;
    mapRef.current.setZoom(mapRef.current.getZoom() + delta);
  };

  // Ortssuche
  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setSearching(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&limit=1`,
        { headers: { "Accept-Language": "de" } }
      );
      const data = await res.json();
      if (data.length > 0) {
        const { lat, lon, display_name } = data[0];
        const lngLat: [number, number] = [parseFloat(lon), parseFloat(lat)];
        mapRef.current?.flyTo({ center: lngLat, zoom: 13, duration: 1500 });
        setCenter(lngLat);
        const name = display_name.split(",")[0].toUpperCase();
        const country = display_name.split(",").slice(-1)[0].trim().toUpperCase();
        setTitle(name);
        setSubtitle(country);
        const latStr = Math.abs(parseFloat(lat)).toFixed(3) + "°" + (parseFloat(lat) >= 0 ? "N" : "S");
        const lonStr = Math.abs(parseFloat(lon)).toFixed(3) + "°" + (parseFloat(lon) >= 0 ? "E" : "W");
        setCoords(`${latStr} / ${lonStr}`);
      } else {
        toast.error("Ort nicht gefunden. Bitte versuche einen anderen Suchbegriff.");
      }
    } catch {
      toast.error("Suche fehlgeschlagen. Bitte versuche es erneut.");
    } finally {
      setSearching(false);
    }
  };

  // Hochauflösender Export
  const handleExport = useCallback(async () => {
    if (!mapRef.current) return;
    setExporting(true);
    try {
      await new Promise<void>(resolve => {
        if (mapRef.current!.isStyleLoaded()) resolve();
        else mapRef.current!.once("idle", () => resolve());
      });
      const canvas = mapRef.current.getCanvas();
      const dataUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `${title.toLowerCase().replace(/\s+/g, "-")}-poster.png`;
      a.click();
      toast.success("Vorschau-Export erfolgreich! Die Druckdatei wird nach Bestellung erstellt.");
    } catch {
      toast.error("Export fehlgeschlagen.");
    } finally {
      setExporting(false);
    }
  }, [title]);

  // In den Warenkorb
  const handleAddToCart = () => {
    addItem({
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      lat: center[1],
      lon: center[0],
      zoom,
      title,
      subtitle,
      coords,
      style,
      format,
      material,
      price,
    });
    toast.success("Poster zum Warenkorb hinzugefügt!");
    navigate("/warenkorb");
  };

  const textColors = STYLE_TEXT[style];

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Poster gestalten</h1>
          <p className="text-gray-500 mb-8">Suche deinen Ort, wähle deinen Stil und passe das Poster an.</p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Linke Spalte: Einstellungen */}
            <div className="lg:col-span-1 space-y-6">

              {/* Suche */}
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900 mb-3">Ort suchen</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleSearch()}
                    placeholder="Stadt, Ort oder Adresse..."
                    className="flex-1 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                  <button
                    onClick={handleSearch}
                    disabled={searching}
                    className="bg-gray-900 text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors disabled:opacity-50"
                  >
                    {searching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Stil */}
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900 mb-3">Design-Stil</h3>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(STYLE_LABELS) as MapStyle[]).map(s => (
                    <button
                      key={s}
                      onClick={() => setStyle(s)}
                      className={`p-3 rounded-md border text-left transition-all ${style === s ? "border-gray-900 bg-gray-50 shadow-sm" : "border-gray-200 hover:border-gray-400"}`}
                    >
                      <div className={`w-full h-8 rounded mb-2 ${STYLE_BG[s]} border border-gray-200`} />
                      <div className="text-xs font-semibold text-gray-900">{STYLE_LABELS[s]}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Zoom */}
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900 mb-3">Zoom</h3>
                <div className="flex items-center gap-3">
                  <button onClick={() => handleZoom(-1)} className="w-8 h-8 border border-gray-200 rounded-md flex items-center justify-center hover:bg-gray-50">
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-mono text-gray-700 flex-1 text-center">Zoom {zoom}</span>
                  <button onClick={() => handleZoom(1)} className="w-8 h-8 border border-gray-200 rounded-md flex items-center justify-center hover:bg-gray-50">
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Text */}
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900 mb-3">Text anpassen</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Haupttitel</label>
                    <input
                      type="text"
                      value={title}
                      onChange={e => setTitle(e.target.value.toUpperCase())}
                      className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Untertitel</label>
                    <input
                      type="text"
                      value={subtitle}
                      onChange={e => setSubtitle(e.target.value)}
                      className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                </div>
              </div>

              {/* Format */}
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900 mb-3">Format</h3>
                <div className="space-y-2">
                  {(Object.keys(FORMAT_LABELS) as PosterFormat[]).map(f => (
                    <button
                      key={f}
                      onClick={() => setFormat(f)}
                      className={`w-full flex items-center justify-between p-3 rounded-md border text-left transition-all ${format === f ? "border-gray-900 bg-gray-50" : "border-gray-200 hover:border-gray-400"}`}
                    >
                      <span className="text-sm font-medium text-gray-900">{FORMAT_LABELS[f]}</span>
                      <span className="text-sm font-bold text-gray-900">ab {(FORMAT_PRICES[f]).toFixed(2).replace(".", ",")} €</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Material */}
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900 mb-3">Material</h3>
                <div className="space-y-2">
                  {(Object.keys(MATERIAL_LABELS) as PosterMaterial[]).map(m => (
                    <button
                      key={m}
                      onClick={() => setMaterial(m)}
                      className={`w-full flex items-center justify-between p-3 rounded-md border text-left transition-all ${material === m ? "border-gray-900 bg-gray-50" : "border-gray-200 hover:border-gray-400"}`}
                    >
                      <span className="text-sm font-medium text-gray-900">{MATERIAL_LABELS[m]}</span>
                      <span className="text-sm text-gray-500">{MATERIAL_SURCHARGE[m] > 0 ? `+${MATERIAL_SURCHARGE[m]} €` : "inklusive"}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Rechte Spalte: Vorschau */}
            <div className="lg:col-span-2">
              <div className="sticky top-24">
                {/* Poster-Vorschau */}
                <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">Vorschau</h3>
                    <button
                      onClick={handleExport}
                      disabled={exporting}
                      className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 transition-colors border border-gray-200 rounded-md px-3 py-1.5"
                    >
                      {exporting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Download className="w-3 h-3" />}
                      Vorschau exportieren
                    </button>
                  </div>

                  {/* Poster-Frame */}
                  <div className="relative mx-auto shadow-2xl" style={{ maxWidth: "480px" }}>
                    {/* Karte */}
                    <div ref={mapContainer} className="w-full rounded-t-sm" style={{ height: "420px" }} />

                    {/* Titel-Overlay */}
                    <div className={`${STYLE_BG[style]} px-6 py-5 rounded-b-sm border-t border-gray-100/20`}>
                      <div className="text-center">
                        <div className={`text-2xl font-black tracking-widest uppercase ${textColors.title}`}>
                          {title || "STADTNAME"}
                        </div>
                        <div className={`w-16 h-px mx-auto my-2 ${style === "nordic" ? "bg-gray-300" : "bg-current opacity-30"}`} />
                        <div className={`text-xs font-semibold tracking-[0.3em] uppercase ${textColors.sub}`}>
                          {subtitle || "UNTERTITEL"}
                        </div>
                        <div className={`text-xs font-mono mt-1.5 ${textColors.coords}`}>
                          {coords}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 text-center mt-3">
                    Kartendaten © OpenStreetMap contributors · © CARTO
                  </p>
                </div>

                {/* Bestellzusammenfassung */}
                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-900">Zusammenfassung</h3>
                  </div>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between text-gray-600">
                      <span>Stil</span>
                      <span className="font-medium text-gray-900">{STYLE_LABELS[style]}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Format</span>
                      <span className="font-medium text-gray-900">{FORMAT_LABELS[format]}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Material</span>
                      <span className="font-medium text-gray-900">{MATERIAL_LABELS[material]}</span>
                    </div>
                    <div className="border-t border-gray-100 pt-2 flex justify-between font-bold text-gray-900">
                      <span>Gesamt</span>
                      <span className="text-lg">{price.toFixed(2).replace(".", ",")} €</span>
                    </div>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-gray-900 text-white py-3.5 rounded-md font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    In den Warenkorb
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
