import { Resend } from "resend";
import { z } from "zod";
import { company } from "@/data/company";
import { contactSchema } from "@/lib/contact-schema";

export const runtime = "nodejs";

const notSent = `Your message was not sent. Please email ${company.email} or call ${company.phones[0].label}.`;

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "The form data could not be read." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return Response.json(
      {
        error: "Check the highlighted fields and try again.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  const { website, name, email, phone, organisation, service, message } = parsed.data;

  // Honeypot filled in: answer as normal so the bot learns nothing, but send no email.
  if (website) return Response.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set, so the enquiry was not sent.");
    return Response.json({ error: notSent }, { status: 503 });
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "HEC Website <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || company.email,
      replyTo: email,
      subject: `Website enquiry: ${service} (${name})`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not given"}`,
        `Organisation: ${organisation || "Not given"}`,
        `Service needed: ${service}`,
        "",
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("Contact form: Resend rejected the email.", error);
      return Response.json({ error: notSent }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact form: could not reach Resend.", error);
    return Response.json({ error: notSent }, { status: 502 });
  }

  return Response.json({ ok: true });
}
