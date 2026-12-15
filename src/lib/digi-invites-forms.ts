import { z } from "zod";

import { EVENT_TYPES } from "./digi-invites-data";

export const feedbackSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters.").max(80, "Please keep your name under 80 characters."),
  email: z.union([z.literal(""), z.string().trim().email("Please enter a valid email address.").max(254)]).optional(),
  eventType: z.enum(EVENT_TYPES, { error: "Please choose an event type." }),
  rating: z.coerce.number().int().min(1, "Please choose a star rating.").max(5, "Rating must be 5 stars or fewer."),
  message: z.string().trim().min(12, "Please share at least 12 characters.").max(1000, "Please keep your message under 1,000 characters."),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters.").max(80, "Please keep your name under 80 characters."),
  phone: z.string().trim().min(10, "Please enter a phone number with at least 10 digits.").max(20, "Please keep your phone number under 20 characters.").regex(/^[+\d\s()-]+$/, "Use numbers and common phone symbols only."),
  message: z.string().trim().min(12, "Please share at least 12 characters.").max(1000, "Please keep your message under 1,000 characters."),
});