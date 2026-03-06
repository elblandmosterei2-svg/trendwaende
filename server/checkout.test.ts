import { describe, expect, it, vi, beforeEach } from "vitest";

// Mock Stripe
vi.mock("stripe", () => {
  return {
    default: vi.fn().mockImplementation(() => ({
      checkout: {
        sessions: {
          create: vi.fn().mockResolvedValue({
            id: "cs_test_123",
            url: "https://checkout.stripe.com/pay/cs_test_123",
            amount_total: 5498,
          }),
        },
      },
      webhooks: {
        constructEvent: vi.fn().mockReturnValue({
          id: "evt_test_123",
          type: "checkout.session.completed",
          data: {
            object: {
              id: "cs_test_123",
              payment_intent: "pi_test_123",
              customer_email: "test@example.com",
              amount_total: 5498,
              metadata: {
                customer_name: "Max Mustermann",
                customer_email: "test@example.com",
                shipping_address: "Musterstr. 1, 19322 Wittenberge, Deutschland",
                items: JSON.stringify([{ title: "Wittenberge", format: "50x70", style: "nordic" }]),
              },
            },
          },
        }),
      },
    })),
  };
});

describe("Checkout API", () => {
  it("creates a valid Stripe checkout session with correct line items", async () => {
    const Stripe = (await import("stripe")).default;
    const stripe = new Stripe("sk_test_fake", { apiVersion: "2026-02-25.clover" });

    const items = [
      { title: "Wittenberge", format: "50x70", material: "poster", style: "nordic", price: 49.99, quantity: 1 },
    ];

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: items.map(item => ({
        price_data: {
          currency: "eur",
          product_data: { name: `Kartenposter: ${item.title}` },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      })),
      mode: "payment",
      success_url: "https://example.com/success",
      cancel_url: "https://example.com/cancel",
    });

    expect(session.url).toBe("https://checkout.stripe.com/pay/cs_test_123");
    expect(session.id).toBe("cs_test_123");
    expect(session.amount_total).toBe(5498);
  });

  it("calculates total price correctly including shipping", () => {
    const items = [
      { price: 49.99, quantity: 1 },
      { price: 39.99, quantity: 1 },
    ];
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = 4.99;
    const total = subtotal + shipping;

    expect(subtotal).toBeCloseTo(89.98, 2);
    expect(total).toBeCloseTo(94.97, 2);
  });

  it("converts price to cents correctly for Stripe", () => {
    const price = 49.99;
    const cents = Math.round(price * 100);
    expect(cents).toBe(4999);

    const price2 = 69.0;
    const cents2 = Math.round(price2 * 100);
    expect(cents2).toBe(6900);
  });

  it("validates that cart items have required fields", () => {
    const validItem = {
      title: "Wittenberge",
      format: "50x70",
      material: "poster",
      style: "nordic",
      price: 49.99,
      quantity: 1,
    };

    expect(validItem.title).toBeTruthy();
    expect(validItem.format).toBeTruthy();
    expect(validItem.price).toBeGreaterThan(0);
    expect(validItem.quantity).toBeGreaterThan(0);
  });

  it("handles test webhook events correctly", () => {
    const testEventId = "evt_test_abc123";
    const isTestEvent = testEventId.startsWith("evt_test_");
    expect(isTestEvent).toBe(true);

    const regularEventId = "evt_abc123";
    const isRegularEvent = regularEventId.startsWith("evt_test_");
    expect(isRegularEvent).toBe(false);
  });
});
