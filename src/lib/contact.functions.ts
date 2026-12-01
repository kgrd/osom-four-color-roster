import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Podaj imię i nazwisko lub firmę").max(120, "Maksymalnie 120 znaków"),
  email: z.string().trim().email("Podaj poprawny adres e-mail").max(255),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s()-]{6,19}$/, "Podaj poprawny numer telefonu"),
  message: z.string().trim().min(10, "Opisz wydarzenie (min. 10 znaków)").max(3000, "Maksymalnie 3000 znaków"),
});

export type ContactInput = z.infer<typeof contactSchema>;

const GATEWAY_URL = "https://connector-gateway.lovable.dev/resend";
const TO = "kontakt@itsosom.pl";
const FROM_PRIMARY = "OSOM Models <kontakt@itsosom.pl>";
const FROM_FALLBACK = "OSOM Models <onboarding@resend.dev>";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const sendContact = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const lovableKey = process.env["LOVABLE_API_KEY"];
    const resendKey = process.env["RESEND_API_KEY"];
    if (!lovableKey || !resendKey) {
      console.error("Missing LOVABLE_API_KEY or RESEND_API_KEY");
      return { ok: false as const, error: "Wysyłka jest chwilowo niedostępna. Zadzwoń: 501 420 220." };
    }
    const html = `<h2>Nowe zapytanie ze strony</h2>
<p><b>Imię / firma:</b> ${esc(data.name)}</p>
<p><b>E-mail:</b> ${esc(data.email)}</p>
<p><b>Telefon:</b> ${esc(data.phone)}</p>
<p><b>Wiadomość:</b><br>${esc(data.message).replace(/\n/g, "<br>")}</p>`;

    const send = (from: string) =>
      fetch(`${GATEWAY_URL}/emails`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${lovableKey}`,
          "X-Connection-Api-Key": resendKey,
        },
        body: JSON.stringify({
          from,
          to: [TO],
          reply_to: data.email,
          subject: `Zapytanie ze strony: ${data.name}`,
          html,
        }),
      });

    let res = await send(FROM_PRIMARY);
    if (!res.ok && (res.status === 403 || res.status === 422)) {
      console.error(`Primary sender failed [${res.status}]: ${await res.text()} — using fallback`);
      res = await send(FROM_FALLBACK);
    }
    if (!res.ok) {
      console.error(`Resend failed [${res.status}]: ${await res.text()}`);
      return { ok: false as const, error: "Nie udało się wysłać wiadomości. Spróbuj ponownie lub zadzwoń: 501 420 220." };
    }
    return { ok: true as const };
  });
