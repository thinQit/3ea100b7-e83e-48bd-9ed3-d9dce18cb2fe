import { z } from "zod";

const phoneRegex = /^[+]?[\d\s\-()]{7,20}$/;

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(100),
  email: z.string().trim().email("Valid email is required").max(255),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Invalid phone number")
    .max(20)
    .optional()
    .or(z.literal("")),
  reason: z
    .enum([
      "General question",
      "Reservation help",
      "Catering",
      "Private event",
      "Allergies & dietary",
      "Careers",
    ])
    .or(z.string().trim().min(2).max(100)),
  message: z.string().trim().min(10, "Message is too short").max(2000),
});

export const reservationSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(100),
  email: z.string().trim().email("Valid email is required").max(255),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Valid phone is required")
    .max(20),
  date: z.string().trim().min(1, "Date is required"),
  time: z.string().trim().min(1, "Time is required").max(20),
  partySize: z.string().trim().min(1, "Party size is required").max(10),
  occasion: z.string().trim().max(100).optional().or(z.literal("")),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Valid email is required").max(255),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ReservationInput = z.infer<typeof reservationSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
