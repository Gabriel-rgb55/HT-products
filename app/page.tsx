import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/home/Hero";

const categories = [
  { name: "Oljor", href: "/products/oljor", text: "Motoroljor för moderna fordon och krävande drift.", image: "/images/products/oils.png" },
  { name: "Smörjfett", href: "/products/smorjfett", text: "Långvarigt skydd för lager, chassin och maskiner.", image: "/images/products/smorjfett.png" },
  { name: "Spolarvätska", href: "/products/spolarvatska", text: "Klar sikt under sommarens och vinterns förhållanden.", image: "/images/products/spolarvatska.png" },
  { name: "Kylarvätska", href: "/products/kylarvatska", text: "Pålitligt skydd för moderna kylsystem.", image: "/images/products/kylarvatska.png" },
];

const benefits = [
  { title: "Utvalda tillverkare", text: "Vi samarbetar med noggrant utvalda tillverkare och leverantörer, så du får produkter du kan lita på.", icon: "M12 3l8 4v5c0 4.5-3.2 8.2-8 9-4.8-.8-8-4.5-8-9V7l8-4Zm-3 9l2 2 4-4" },
  { title: "Hjälp med produktval", text: "Berätta om fordon, maskin eller specifikation så hjälper vi dig hitta rätt produkt.", icon: "M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3ZM9.5 20h5" },
  { title: "Ett ställe för inköp", text: "Oljor, fett och vätskor samlade – ett sortiment och en kontakt i stället för många leverantörer.", icon: "M4 7l8-4 8 4-8 4-8-4Zm0 5l8 4 8-4M4 17l8 4 8-4" },
  { title: "Offert på dina villkor", text: "Välj produkter och förpackningsstorlekar och få pris, tillgänglighet och leverans tillbaka.", icon: "M7 3h8l4 4v14H7V3Zm8 0v4h4M10 12h6M10 16h6" },
];

const steps = [
  { number: "01", title: "Hitta produkten", text: "Utforska sortimentet eller kontakta oss om du behöver vägledning." },
  { number: "02", title: "Bygg din offertlista", text: "Välj produkt, förpackningsstorlek och önskat antal." },
  { number: "03", title: "Skicka förfrågan", text: "Vi återkommer med pris, tillgänglighet och leveransalternativ." },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />

      <section className="mx-auto max-w-7xl px-6 pt-16 lg:pt-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#060a14] text-teal-300">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={item.icon} /></svg>
              </span>
              <h2 className="mt-5 text-lg font-bold text-white">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Vårt sortiment</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
              Sortimentet – allt för smörjning och vätskor
            </h2>
          </div>
          <Link href="/products" className="text-sm font-semibold text-blue-400 transition hover:text-blue-700">
            Se hela sortimentet <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.href} href={category.href} className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0a0e1a] transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-950/10">
              <div className="relative h-44 overflow-hidden bg-[#0d1220] sm:h-48">
                <Image src={category.image} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-white transition group-hover:text-blue-400">{category.name}</h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">{category.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition group-hover:gap-3">Utforska kategori <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="eyebrow">Enklare inköp</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">Från behov till offert i tre steg</h2>
            <p className="mt-5 text-lg leading-8 text-slate-400">Ett tydligt flöde från behov till färdig offert, utan onödiga omvägar.</p>
          </div>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.number} className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <span className="text-sm font-bold text-blue-400">STEG {step.number}</span>
                <h3 className="mt-5 text-2xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="relative overflow-hidden rounded-[2rem] border border-blue-500/20 bg-blue-500/5 px-7 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16 lg:py-16">
          <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-blue-600/10 blur-[100px]" />
          <div className="relative max-w-2xl">
            <p className="eyebrow">Personlig hjälp</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Osäker på vilken produkt som passar?</h2>
            <p className="mt-4 max-w-xl leading-7 text-slate-400">Berätta om fordonet, maskinen eller specifikationen så hjälper vi dig vidare.</p>
          </div>
          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0">
            <Link href="/contact" className="rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-center font-semibold text-white transition hover:border-blue-500 hover:bg-white/10">Kontakta oss</Link>
            <Link href="/quote" className="rounded-xl bg-blue-600 px-6 py-3.5 text-center font-semibold text-white transition hover:bg-blue-700">Begär offert</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
