# Trendwände – TODO

## Phase 1: Grundstruktur & Design
- [x] Globales Design-System (Farben, Schriften, Trendwände-Branding)
- [x] Navigation / Header mit Logo und Warenkorb-Icon
- [x] Startseite / Landing Page
- [x] Footer

## Phase 2: Karten-Konfigurator
- [x] MapLibre GL JS einbinden
- [x] Ortssuche (Nominatim/OSM)
- [x] 4 Kartenstile: Modern Nordic, Midnight Gold, Vintage Blueprint, Emerald Nature
- [x] Zoom-Regler
- [x] Titel / Untertitel / Koordinaten bearbeiten
- [x] Formatauswahl: 30x40, 50x70, 70x100 cm
- [x] Materialauswahl: Posterpapier, Leinwand, Wandtapete
- [x] Live-Vorschau als Poster-Mockup
- [ ] Hochauflösender PNG-Export (4K) direkt im Browser

## Phase 3: Shop & Warenkorb
- [x] Warenkorb-System (Konfiguration speichern)
- [x] Produktseite mit Konfigurator
- [x] Bestellübersicht / Checkout-Seite
- [x] Stripe-Integration (Zahlung)
- [x] Bestellbestätigung-Seite
- [ ] Bestellbestätigung per E-Mail (Stripe sendet automatisch)

## Phase 4: Backend & Druckdatei
- [x] Bestelldatenbank (Drizzle ORM + MySQL)
- [x] Stripe Webhook → Bestellung in DB speichern
- [ ] Admin-Ansicht: Bestellungen einsehen
- [ ] Druckdatei-Generator: hochauflösendes PDF pro Bestellung
- [ ] Druckdatei-Download für den Betreiber

## Phase 5: Deployment
- [x] GitHub Repository angelegt (elblandmosterei2-svg/trendwaende)
- [ ] Code auf GitHub pushen
- [ ] Render.com Deployment einrichten
- [ ] Domain trendwände.de verbinden
