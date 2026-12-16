import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70svh] max-w-7xl flex-col items-center justify-center px-6 py-20 text-center">
      <p className="eyebrow">404 · Sidan hittades inte</p>
      <h1 className="mt-5 max-w-2xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
        Här verkar vägen ta slut.
      </h1>
      <p className="mt-5 max-w-lg text-lg leading-8 text-slate-400">
        Sidan kan ha flyttats eller produkten kan ha tagits bort. Fortsätt till sortimentet eller gå tillbaka till startsidan.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link href="/products" className="rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700">Visa produkter</Link>
        <Link href="/" className="rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:border-blue-500">Till startsidan</Link>
      </div>
    </main>
  );
}
