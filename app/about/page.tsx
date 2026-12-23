import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Om oss",
  description: "HT Products är återförsäljare av smörjmedel och fordonsvätskor. Vi säljer endast till företag och organisationer (B2B).",
};

const values = [
  { title: "Kvalitet", text: "Vi väljer tillverkare och leverantörer med omsorg, så att produkterna håller för professionell användning." },
  { title: "Tydlighet", text: "Enkel kommunikation, tydliga offerter och raka svar – inga överraskningar." },
  { title: "Personlig service", text: "Du får hjälp av en person som förstår ditt behov, från produktval till leverans." },
];

const steps = [
  ["01", "Du berättar vad du behöver", "Produkt, mängd, fordon eller maskin – eller bara ett problem du vill lösa."],
  ["02", "Vi hittar rätt produkt", "Vi matchar behovet mot sortimentet och våra leverantörer."],
  ["03", "Du får en offert", "Pris, tillgänglighet och leverans – med utkörning i Göteborgsområdet – anpassat efter ditt företag."],
];

const customers = ["Verkstäder och serviceföretag", "Transport- och åkeriföretag", "Maskin- och entreprenadföretag", "Fordonsflottor och verksamheter med återkommande behov"];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <section className="on-dark relative overflow-hidden bg-[#060a14]">
        <div aria-hidden="true" className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal-500/20 blur-[130px]" />
        <div className="relative mx-auto max-w-5xl px-6 py-20 lg:py-28">
          <p className="eyebrow">Om HT Products</p>
          <h1 className="mt-4 text-5xl font-black tracking-tight text-white md:text-6xl">
            Din återförsäljare för smörjmedel och fordonsvätskor
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            HT Products AB hjälper företag att hitta rätt produkter genom professionell produktanskaffning och skräddarsydda offerter. Vi är återförsäljare – vi samarbetar med noggrant utvalda tillverkare och leverantörer för att erbjuda tillförlitliga produkter, anpassade efter varje kunds behov.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 lg:py-20">
        <p className="eyebrow">Så fungerar det</p>
        <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">Från behov till offert</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(([n, title, text]) => (
            <li key={n} className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-sm">
              <span className="text-sm font-bold text-blue-400">{n}</span>
              <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16 lg:pb-20">
        <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-sm md:flex-row md:items-center md:gap-10">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#060a14] text-teal-300">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7h11v9H3V7Zm11 3h4l3 3v3h-7v-6ZM7 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" /></svg>
          </span>
          <div>
            <h2 className="text-2xl font-semibold text-white">Utkörning i Göteborgsområdet</h2>
            <p className="mt-2 leading-7 text-slate-400">
              Vi kör själva ut beställningar till företag i Göteborgsområdet. Kontakta oss så berättar vi om leveransalternativ och tider för just din adress.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-5xl px-6 py-16 lg:py-20">
          <p className="eyebrow">Våra värderingar</p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">Det här står vi för</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="border-l-2 border-blue-600 pl-5">
                <h3 className="text-xl font-semibold text-white">{v.title}</h3>
                <p className="mt-2 leading-7 text-slate-400">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 lg:py-20">
        <div className="on-dark overflow-hidden rounded-[2rem] bg-[#060a14] p-8 sm:p-12">
          <p className="eyebrow">Vem vi säljer till</p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">Strikt B2B – endast för företag</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            HT Products säljer uteslutande till företag och organisationer. Vi säljer inte till privatpersoner och tar inte emot enstaka småköp. Det gör att vi kan fokusera på det vi är bäst på: professionella behov och långsiktiga leveranser.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-semibold text-white">Våra kunder</h3>
              <ul className="mt-3 space-y-2 text-slate-300">
                {customers.map((c) => (
                  <li key={c} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-300" />{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white">Vi säljer inte till</h3>
              <ul className="mt-3 space-y-2 text-slate-300">
                <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" />Privatpersoner</li>
                <li className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" />Enstaka småköp</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-sm md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold text-white">Redo att komma igång?</h2>
            <p className="mt-2 text-slate-400">Skicka en offertförfrågan eller kontakta oss så hjälper vi ditt företag.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/contact" className="rounded-xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-blue-500">Kontakta oss</Link>
            <Link href="/quote" className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">Begär offert</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
