import { createContext, useContext, useState, ReactNode } from "react";

export type MapStyle = "nordic" | "midnight-gold" | "vintage-blueprint" | "emerald";

export type PosterFormat = "30x40" | "50x70" | "70x100";

export type PosterMaterial = "papier" | "leinwand" | "tapete";

export interface PosterConfig {
  id: string;
  lat: number;
  lon: number;
  zoom: number;
  title: string;
  subtitle: string;
  coords: string;
  style: MapStyle;
  format: PosterFormat;
  material: PosterMaterial;
  price: number;
}

interface CartItem extends PosterConfig {
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (config: PosterConfig) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | null>(null);

export const FORMAT_PRICES: Record<PosterFormat, number> = {
  "30x40": 39.99,
  "50x70": 49.99,
  "70x100": 69.99,
};

export const MATERIAL_SURCHARGE: Record<PosterMaterial, number> = {
  papier: 0,
  leinwand: 15,
  tapete: 10,
};

export const FORMAT_LABELS: Record<PosterFormat, string> = {
  "30x40": "30×40 cm",
  "50x70": "50×70 cm",
  "70x100": "70×100 cm",
};

export const MATERIAL_LABELS: Record<PosterMaterial, string> = {
  papier: "Premium Posterpapier 200g",
  leinwand: "Fine Art Leinwand",
  tapete: "Selbstklebende Wandtapete",
};

export const STYLE_LABELS: Record<MapStyle, string> = {
  "nordic": "Modern Nordic",
  "midnight-gold": "Midnight Gold",
  "vintage-blueprint": "Vintage Blueprint",
  "emerald": "Emerald Nature",
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (config: PosterConfig) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === config.id);
      if (existing) {
        return prev.map(i => i.id === config.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...config, quantity: 1 }];
    });
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
