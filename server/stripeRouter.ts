import express from "express";
import Stripe from "stripe";
import { getDb } from "./db";
import { orders } from "../drizzle/schema";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2026-02-25.clover" });

export function registerStripeRoutes(app: express.Application) {
  // Webhook muss VOR express.json() registriert werden (raw body)
  app.post(
    "/api/stripe/webhook",
    express.raw({ type: "application/json" }),
    async (req, res) => {
      const sig = req.headers["stripe-signature"] as string;
      let event: Stripe.Event;

      try {
        event = stripe.webhooks.constructEvent(
          req.body,
          sig,
          process.env.STRIPE_WEBHOOK_SECRET!
        );
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Unknown error";
        console.error("[Webhook] Signature verification failed:", message);
        return res.status(400).send(`Webhook Error: ${message}`);
      }

      // Test-Events direkt bestätigen
      if (event.id.startsWith("evt_test_")) {
        console.log("[Webhook] Test event detected, returning verification response");
        return res.json({ verified: true });
      }

      console.log(`[Webhook] Event: ${event.type} (${event.id})`);

      if (event.type === "checkout.session.completed") {
        const session = event.data.object as Stripe.Checkout.Session;
        const metadata = session.metadata || {};

        try {
          const db = await getDb();
          if (db) {
            await db.insert(orders).values({
              stripeSessionId: session.id,
              stripePaymentIntentId: session.payment_intent as string || null,
              customerEmail: session.customer_email || metadata.customer_email || "",
              customerName: metadata.customer_name || "",
              shippingAddress: metadata.shipping_address || "",
              items: metadata.items || "[]",
              totalCents: session.amount_total || 0,
              status: "paid",
            });
            console.log(`[Webhook] Order created for session ${session.id}`);
          }
        } catch (err) {
          console.error("[Webhook] Failed to create order:", err);
        }
      }

      res.json({ received: true });
    }
  );

  // Checkout Session erstellen
  app.post("/api/checkout/create-session", express.json(), async (req, res) => {
    try {
      const { items, customer, total } = req.body;

      if (!items || !items.length || !customer) {
        return res.status(400).json({ error: "Ungültige Bestelldaten." });
      }

      const origin = req.headers.origin || `http://localhost:${process.env.PORT || 3000}`;

      const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map((item: {
        title: string; format: string; material: string; style: string; price: number; quantity: number;
      }) => ({
        price_data: {
          currency: "eur",
          product_data: {
            name: `Kartenposter: ${item.title}`,
            description: `${item.format} · ${item.material} · Stil: ${item.style}`,
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity || 1,
      }));

      // Versandkosten als separater Artikel
      lineItems.push({
        price_data: {
          currency: "eur",
          product_data: { name: "Versand & Verpackung" },
          unit_amount: 499,
        },
        quantity: 1,
      });

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: lineItems,
        mode: "payment",
        customer_email: customer.email,
        allow_promotion_codes: true,
        success_url: `${origin}/bestellung-bestaetigt?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/checkout`,
        metadata: {
          customer_name: `${customer.vorname} ${customer.nachname}`,
          customer_email: customer.email,
          shipping_address: `${customer.strasse}, ${customer.plz} ${customer.ort}, ${customer.land}`,
          items: JSON.stringify(items.map((i: { title: string; format: string; style: string }) => ({
            title: i.title, format: i.format, style: i.style,
          }))),
        },
      });

      res.json({ url: session.url });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown error";
      console.error("[Checkout] Error:", message);
      res.status(500).json({ error: message });
    }
  });
}
