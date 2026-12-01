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

const TO = "kontakt@itsosom.pl";
const FROM_PRIMARY = "OSOM Models <kontakt@itsosom.pl>";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const sendContact = createServerFn({ method: "POST" })
  .validator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const resendKey = process.env["RESEND_API_KEY"];
    if (!resendKey) {
      console.error("Missing RESEND_API_KEY");
      return { ok: false as const, error: "Wysyłka jest chwilowo niedostępna. Zadzwoń: 501 420 220." };
    }
    const html = `<h2>Nowe zapytanie ze strony</h2>
<p><b>Imię / firma:</b> ${esc(data.name)}</p>
<p><b>E-mail:</b> ${esc(data.email)}</p>
<p><b>Telefon:</b> ${esc(data.phone)}</p>
<p><b>Wiadomość:</b><br>${esc(data.message).replace(/\n/g, "<br>")}</p>`;

    const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: FROM_PRIMARY,
          to: [TO],
          reply_to: data.email,
          subject: `Zapytanie ze strony: ${data.name}`,
          html,
        }),
      });

    if (!res.ok) {
      console.error(`Resend failed [${res.status}]: ${await res.text()}`);
      return { ok: false as const, error: "Nie udało się wysłać wiadomości. Spróbuj ponownie lub zadzwoń: 501 420 220." };
    }
    return { ok: true as const };
  });
