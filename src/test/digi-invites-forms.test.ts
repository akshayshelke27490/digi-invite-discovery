import { describe, expect, it } from "vitest";

import { contactSchema, feedbackSchema } from "@/lib/digi-invites-forms";

describe("Digi Invites demo form validation", () => {
  it("allows feedback without an email but requires a valid rating and message", () => {
    const valid = feedbackSchema.safeParse({
      name: "Aarohi Shah",
      email: "",
      eventType: "Wedding",
      rating: "5",
      message: "The invitation felt thoughtful and easy to share.",
    });
    const missingRating = feedbackSchema.safeParse({
      name: "Aarohi Shah",
      email: "",
      eventType: "Wedding",
      rating: "0",
      message: "The invitation felt thoughtful and easy to share.",
    });

    expect(valid.success).toBe(true);
    expect(missingRating.success).toBe(false);
  });

  it("requires a usable phone number and a message for contact", () => {
    const valid = contactSchema.safeParse({
      name: "Aarohi Shah",
      phone: "+91 98765 43210",
      message: "I would love to ask about a wedding invitation.",
    });
    const invalidPhone = contactSchema.safeParse({
      name: "Aarohi Shah",
      phone: "call me",
      message: "I would love to ask about a wedding invitation.",
    });

    expect(valid.success).toBe(true);
    expect(invalidPhone.success).toBe(false);
  });
});