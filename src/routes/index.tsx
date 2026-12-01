import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { contactSchema, sendContact } from "@/lib/contact.functions";
import logo from "@/assets/logo.png";
import s1 from "@/assets/s1.jpg";
import s2 from "@/assets/s2.jpg";
import s3 from "@/assets/s3.jpg";
import s4 from "@/assets/s4.jpg";
import s5 from "@/assets/s5.jpg";
import s6 from "@/assets/s6.jpg";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import rossmann from "@/assets/clients/client-01.png.asset.json";
import expo from "@/assets/clients/client-02.png.asset.json";
import pko from "@/assets/clients/client-03.png.asset.json";
import diageo from "@/assets/clients/client-04.png.asset.json";
import stock from "@/assets/clients/client-05.png.asset.json";
import pgnig from "@/assets/clients/client-06.png.asset.json";
import zwieger from "@/assets/clients/client-07.png.asset.json";
import lovea from "@/assets/clients/client-08.png.asset.json";
import ixodes from "@/assets/clients/client-09.png.asset.json";
import jbl from "@/assets/clients/client-10.png.asset.json";
import testa from "@/assets/clients/client-11.png.asset.json";
import militaria from "@/assets/clients/client-12.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OSOM Models — Agencja Hostess i Modelek w całej Polsce" },
      { name: "description", content: "Hostessy, hości, promotorzy, modelki i koordynatorzy na eventy, targi i aktywacje w całej Polsce. Zadzwoń: 501 420 220." },
      { property: "og:title", content: "OSOM Models — Agencja Hostess i Modelek" },
      { property: "og:description", content: "Profesjonalny personel eventowy w całej Polsce. Eventy to nasza pasja." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONE = "501 420 220";
const TEL = "tel:+48501420220";
const COLORS = ["bg-osom-yellow", "bg-osom-pink", "bg-osom-green", "bg-osom-cyan"];
const TEXTS = ["text-osom-yellow", "text-osom-pink", "text-osom-green", "text-osom-cyan"];

const services = [
  { t: "Hostessy & Hości", d: "Wysoka kultura osobista, otwartość i obsługa klienta na najwyższym poziomie — idealna wizytówka Twojej marki.", img: s1 },
  { t: "Personel eventowy", d: "Animatorzy, modelki i modele, tłumacze, konferansjerzy i obsługa techniczna. Tylko sprawdzone osoby.", img: s2 },
  { t: "Koordynatorzy", d: "Doświadczeni liderzy, którzy pokierują zespołem, przygotują raport i podsumują efektywność akcji.", img: s3 },
  { t: "Eventy promocyjne", d: "Mechanika i scenariusz aktywacji konsumenckich, które podnoszą sprzedaż i świadomość marki.", img: s4 },
  { t: "Targi i konferencje", d: "Recepcja, rejestracja, obsługa stoisk i kolportaż — z naciskiem na prezencję i języki obce.", img: s5 },
  { t: "Branding", d: "Stroje dla personelu, gadżety promocyjne i nietypowe materiały POS projektowane indywidualnie.", img: s6 },
];
const steps = [
  { t: "Pomysł", d: "Opowiedz nam o pomyśle. Kiedy, gdzie i jaki efekt chcesz osiągnąć? Wspólnie określimy potrzeby Twojego wydarzenia." },
  { t: "Propozycja", d: "Przygotujemy ofertę, dobierzemy personel i doradzimy w kwestii koncepcji oraz strojów." },
  { t: "Realizacja", d: "Zajmiemy się zespołem i koordynacją. Pozostajemy w kontakcie na każdym etapie." },
  { t: "Efekty", d: "Podsumowanie i raport — razem świętujemy efekty." },
];
const cities = ["Warszawa", "Kraków", "Poznań", "Wrocław", "Katowice", "Trójmiasto", "Kielce", "Łódź"];
const stats = [["10+", "lat na rynku"], ["2000+", "osób w bazie"], ["16", "województw"], ["1000+", "zrealizowanych projektów"]];
const clients = [
  { name: "Rossmann", asset: rossmann },
  { name: "EXPO XXI Warszawa", asset: expo },
  { name: "PKO Bank Polski", asset: pko },
  { name: "Diageo", asset: diageo },
  { name: "Stock Polska", asset: stock },
  { name: "PGNiG", asset: pgnig },
  { name: "Zwieger", asset: zwieger },
  { name: "Lovea", asset: lovea },
  { name: "Ixodes", asset: ixodes },
  { name: "JBL", asset: jbl },
  { name: "Testa Communications", asset: testa },
  { name: "Militaria.pl", asset: militaria },
];

function Logo({ className = "" }: { className?: string }) {
  return <img src={logo} alt="OSOM Models" className={className} width={354} height={91} />;
}

function Index() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const send = useServerFn(sendContact);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      const fe: Record<string, string> = {};
      for (const i of parsed.error.issues) { const k = String(i.path[0]); if (!fe[k]) fe[k] = i.message; }
      setFieldErrors(fe);
      return;
    }
    setFieldErrors({});
    setSending(true);
    try {
      const r = await send({ data: parsed.data });
      if (r.ok) setSent(true); else setError(r.error);
    } catch {
      setError("Nie udało się wysłać wiadomości. Spróbuj ponownie lub zadzwoń: 501 420 220.");
    } finally {
      setSending(false);
    }
  }
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* NAV */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3">
          <a href="#top"><Logo className="h-9 w-auto" /></a>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#uslugi" className="hover:text-foreground">Usługi</a>
            <a href="#proces" className="hover:text-foreground">Współpraca</a>
            <a href="#galeria" className="hover:text-foreground">Realizacje</a>
            <a href="#klienci" className="hover:text-foreground">Klienci</a>
            <a href="#kontakt" className="hover:text-foreground">Kontakt</a>
          </nav>
          <a href={TEL} className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition hover:scale-105">
            {PHONE}
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative px-5 pb-20 pt-32 md:pt-40">
        <div className="pointer-events-none absolute -right-40 -top-20 h-[560px] w-[560px] text-osom-pink opacity-20 ring-lines animate-spin-slow" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-[380px] w-[380px] text-osom-yellow opacity-15 ring-lines" />
        <div className="relative mx-auto grid max-w-7xl items-end gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span className="flex gap-1">{COLORS.map((c) => <span key={c} className={`h-2 w-2 rounded-full ${c}`} />)}</span>
              Ogólnopolska agencja hostess i modelek
            </p>
            <h1 className="text-5xl font-extrabold leading-[0.95] sm:text-7xl xl:text-8xl">
              Ludzie, którzy<br />robią <span className="text-gradient-osom">wrażenie.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground">
              Hostessy, hości, promotorzy, animatorzy, koordynatorzy i konferansjerzy na eventy w całej Polsce.
              <strong className="text-foreground"> Eventy to nasza pasja</strong> — w każdą realizację wkładamy serce, wiedzę i zaangażowanie.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#kontakt" className="rounded-full bg-gradient-osom px-7 py-4 font-bold text-primary-foreground transition hover:scale-105">Zapytaj o wycenę</a>
              <a href={TEL} className="rounded-full border border-border px-7 py-4 font-bold transition hover:bg-secondary">Zadzwoń {PHONE}</a>
            </div>
          </div>
          <div className="relative grid grid-cols-2 gap-4">
            <img src={g1} alt="Hostessa OSOM Models" className="aspect-[3/4] w-full rounded-3xl object-cover" />
            <div className="mt-12 flex flex-col gap-4">
              <img src={g3} alt="Ambasadorki marki" className="aspect-square w-full rounded-3xl object-cover" />
              <div className="rounded-3xl bg-card p-5">
                <p className="font-display text-3xl font-extrabold text-osom-green">2000+</p>
                <p className="text-sm text-muted-foreground">sprawdzonych osób w bazie</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-y border-border bg-card py-5">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...cities, ...cities].map((c, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-2xl font-semibold">
              Hostessy {c}
              <span className={`h-3 w-3 rounded-full ${COLORS[i % 4]}`} />
            </span>
          ))}
        </div>
      </div>

      {/* STATS */}
      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 py-20 md:grid-cols-4">
        {stats.map(([n, l], i) => (
          <div key={l} className="p-6">
            <p className={`font-display text-5xl font-extrabold ${TEXTS[i]}`}>{n}</p>
            <p className="mt-2 text-muted-foreground">{l}</p>
          </div>
        ))}
      </section>

      {/* SERVICES */}
      <section id="uslugi" className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-4xl font-extrabold md:text-6xl">Nasze usługi</h2>
          <p className="max-w-md text-muted-foreground">Od pojedynczej hostessy po kompleksową aktywację marki — z personelem, strojami i scenariuszem.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article key={s.t} className="group relative overflow-hidden rounded-3xl bg-card">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={s.img} alt={s.t} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              </div>
              <div className="p-7">
                <div className={`mb-4 h-1.5 w-12 rounded-full ${COLORS[i % 4]}`} />
                <h3 className="text-xl font-semibold">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="proces" className="mx-auto max-w-7xl px-5 py-24">
        <h2 className="mb-14 text-4xl font-extrabold md:text-6xl">Jak wygląda <span className="text-gradient-osom">współpraca?</span></h2>
        <div className="grid gap-5 md:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.t} className="rounded-3xl border border-border p-7">
              <span className={`flex h-14 w-14 items-center justify-center rounded-full font-display text-xl font-extrabold text-primary-foreground ${COLORS[i]}`}>{i + 1}</span>
              <h3 className="mt-6 text-xl font-semibold">{s.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="galeria" className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="mb-12 text-4xl font-extrabold text-foreground md:text-6xl">Mniej słów. <span className="text-gradient-osom">Więcej dobrej energii.</span></h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
          <img src={g4} alt="Hostessy Warszawa" loading="lazy" className="col-span-2 row-span-2 h-full w-full rounded-3xl object-cover" />
          <img src={g2} alt="Hostessy Kraków" loading="lazy" className="aspect-square h-full w-full rounded-3xl object-cover" />
          <img src={s5} alt="Targi" loading="lazy" className="aspect-square h-full w-full rounded-3xl object-cover" />
          <img src={s4} alt="Event promocyjny" loading="lazy" className="col-span-2 aspect-[2/1] h-full w-full rounded-3xl object-cover" />
        </div>
      </section>

      {/* CLIENTS */}
      <section id="klienci" aria-labelledby="clients-heading" className="border-y border-border px-5 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 id="clients-heading" className="mb-12 text-4xl font-extrabold md:text-6xl">Zaufali nam</h2>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 md:gap-x-12 md:gap-y-14 lg:grid-cols-6">
            {clients.map((client) => (
              <div key={client.name} className="flex h-28 items-center justify-center md:h-32">
                <img src={client.asset.url} alt={client.name} loading="lazy" className="max-h-full w-full max-w-40 object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="kontakt" className="px-5 py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-card p-8 md:p-16">
          <div className="absolute inset-x-0 top-0 h-2 bg-gradient-osom" />
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-extrabold md:text-6xl">Zróbmy razem coś <span className="text-gradient-osom">OSOM.</span></h2>
              <p className="mt-6 text-muted-foreground">Masz pomysł, gotowy brief albo dopiero szukasz inspiracji? Napisz. Znajdziemy ludzi i rozwiązania dla Twojego wydarzenia.</p>
              <a href={TEL} className="mt-8 inline-block font-display text-3xl font-extrabold text-osom-cyan md:text-4xl">{PHONE}</a>
            </div>
            {sent ? (
              <div className="flex items-center justify-center rounded-3xl border border-border p-10 text-center">
                <p className="font-display text-2xl">Dziękujemy! Odezwiemy się wkrótce.</p>
              </div>
            ) : (
              <form className="grid gap-4" noValidate onSubmit={onSubmit}>
                {([["name", "Imię i nazwisko / firma", "text"], ["email", "E-mail", "email"], ["phone", "Telefon", "tel"]] as const).map(([n, l, t]) => (
                  <div key={n} className="grid gap-1">
                    <input name={n} required type={t} placeholder={l} aria-invalid={!!fieldErrors[n]} className="rounded-2xl border border-input bg-background px-5 py-4 outline-none focus:border-ring aria-[invalid=true]:border-destructive" />
                    {fieldErrors[n] && <p className="px-2 text-sm text-destructive">{fieldErrors[n]}</p>}
                  </div>
                ))}
                <div className="grid gap-1">
                  <textarea name="message" required rows={4} placeholder="Termin, miasto, rodzaj wydarzenia, liczba osób" aria-invalid={!!fieldErrors["message"]} className="rounded-2xl border border-input bg-background px-5 py-4 outline-none focus:border-ring aria-[invalid=true]:border-destructive" />
                  {fieldErrors["message"] && <p className="px-2 text-sm text-destructive">{fieldErrors["message"]}</p>}
                </div>
                {error && <p role="alert" className="rounded-2xl border border-destructive px-5 py-3 text-sm text-destructive">{error}</p>}
                <button disabled={sending} className="rounded-full bg-gradient-osom px-7 py-4 font-bold text-primary-foreground transition hover:scale-[1.02] disabled:opacity-60">{sending ? "Wysyłanie…" : "Wyślij zapytanie"}</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-border px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 text-sm text-muted-foreground">
          <Logo className="h-8 w-auto" />
          <p>© {new Date().getFullYear()} OSOM Models · Dobrzy ludzie. Dobra energia.Wydarzenia, które zostają w pamięci.</p>
          <a href={TEL} className="hover:text-foreground">{PHONE}</a>
        </div>
      </footer>
    </div>
  );
}
