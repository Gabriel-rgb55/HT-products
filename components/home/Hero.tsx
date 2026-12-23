import Image from "next/image";
import Link from "next/link";

const highlights = ["Utvalda tillverkare", "Hjälp med produktval", "Offert på dina villkor"];

export default function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-[#060a14]">
      <Image
        src="/images/products/oils.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[75%_center]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#060a14] via-[#060a14]/85 to-[#060a14]/20" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#060a14] to-transparent" />

      <div className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl items-center px-6 py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">Återförsäljare av smörjmedel &amp; fordonsvätskor</p>

          <h1 className="mt-5 text-5xl font-black tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            Rätt produkt.
            <br />
            <span className="text-teal-300">Rätt lösning.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">
            Oljor, smörjfett, spolar- och kylarvätska från noggrant utvalda tillverkare – med personlig hjälp att hitta rätt produkt för din verksamhet.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/products" className="rounded-xl bg-white px-8 py-4 text-center font-semibold text-[#060a14] transition hover:bg-teal-200">
              Utforska sortimentet
            </Link>
            <Link href="/quote" className="rounded-xl border border-white/25 px-8 py-4 text-center font-semibold text-white transition hover:border-white/60 hover:bg-white/10">
              Begär offert
            </Link>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
