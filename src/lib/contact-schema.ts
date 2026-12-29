import { z } from "zod";
import { services } from "@/data/services";

export const OTHER_SERVICE = "Other / not sure";

export const serviceOptions = [...services.map((service) => service.title), OTHER_SERVICE];

const singleLine = /^[^\r\n]*$/;

/** Shared by the form (client) and the /api/contact route (server). */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name")
    .max(100, "Use 100 characters or fewer")
    .regex(singleLine, "Enter your name on one line"),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address")
    .max(200, "Use 200 characters or fewer")
    .pipe(z.email("Enter a valid email address, like name@example.com")),
  phone: z
    .string()
    .trim()
    .max(30, "Use 30 characters or fewer")
    .refine(
      (value) => value === "" || (/^[+()\d\s-]+$/.test(value) && value.replace(/\D/g, "").length >= 7),
      "Enter a valid phone number, or leave this blank",
    ),
  organisation: z
    .string()
    .trim()
    .max(150, "Use 150 characters or fewer")
    .regex(singleLine, "Enter the organisation on one line"),
  service: z
    .string()
    .refine((value) => serviceOptions.includes(value), "Choose the service you need"),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more, at least 10 characters")
    .max(4000, "Use 4,000 characters or fewer"),
  /** Honeypot. Hidden from people, so any value means a bot filled it in. */
  website: z.string().max(500),
});

export type ContactValues = z.infer<typeof contactSchema>;
