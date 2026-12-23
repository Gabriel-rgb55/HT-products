"use client";

import Link from "next/link";
import { useState } from "react";
import { useQuoteCart } from "@/context/QuoteCartContext";
import ProductImage from "@/components/products/ProductImage";
import { QUOTE_LIMITS } from "@/lib/quote-limits";

export default function QuoteForm() {
  const {
    items,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
  } = useQuoteCart();

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<
    "success" | "error" | "limited" | null
  >(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (items.length === 0) {
      return;
    }

    setIsSending(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      company: formData.get("company"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
      hpField: formData.get("hpField"),
      items,
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.status === 429) {
        setStatus("limited");
        return;
      }

      if (!response.ok) {
        throw new Error("Kunde inte skicka offertförfrågan");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error("Fel vid skickande av offert:", error);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div>
      {/* Quote list */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-white">
          Din offertlista
        </h2>

        {items.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-8">
            <p className="text-slate-400">
              Du har inte lagt till några produkter ännu.
            </p>
            <Link href="/products" className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700">
              Utforska produkter
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {items.map((item) => (
              <div
                key={`${item.slug}-${item.size}`}
                className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 sm:flex-row sm:items-center"
              >
                {/* Product image */}
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#0d1220]">
                  <ProductImage
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain p-2"
                  />
                </div>

                {/* Product info */}
                <div className="flex-1">
                  <h3 className="font-semibold text-white">
                    {item.name}
                  </h3>

                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                    <p className="text-slate-500">
                      Storlek:{" "}
                      <span className="text-slate-300">
                        {item.size}
                      </span>
                    </p>

                    <p className="text-slate-500">
                      Antal:{" "}
                      <span className="text-slate-300">
                        {item.quantity}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Quantity controls */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      decreaseQuantity(item.slug, item.size)
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white transition hover:border-blue-500 hover:bg-white/5"
                  >
                    −
                  </button>

                  <span className="min-w-6 text-center font-medium text-white">
                    {item.quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      increaseQuantity(item.slug, item.size)
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white transition hover:border-blue-500 hover:bg-white/5"
                  >
                    +
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      removeItem(item.slug, item.size)
                    }
                    className="ml-2 text-sm text-red-400 transition hover:text-red-300"
                  >
                    Ta bort
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Customer form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Honeypot against bots. Hidden from real visitors. */}
        <input
          type="text"
          name="hpField"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            Namn
          </label>

          <input
            id="name"
            name="name"
            maxLength={QUOTE_LIMITS.name}
            type="text"
            required
            placeholder="För- och efternamn"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            Företag
          </label>

          <input
            id="company"
            name="company"
            maxLength={QUOTE_LIMITS.company}
            type="text"
            required
            placeholder="Företagsnamn"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              E-post
            </label>

            <input
              id="email"
              name="email"
              maxLength={QUOTE_LIMITS.email}
              type="email"
              required
              placeholder="namn@foretag.se"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Telefon
            </label>

            <input
              id="phone"
              name="phone"
              maxLength={QUOTE_LIMITS.phone}
              type="tel"
              placeholder="+46..."
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            Meddelande
          </label>

          <textarea
            id="message"
            name="message"
            maxLength={QUOTE_LIMITS.message}
            rows={5}
            placeholder="Övriga önskemål, leveransinformation eller frågor..."
            className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
          />
        </div>

        <label className="flex items-start gap-3 text-sm leading-6 text-slate-300">
          <input type="checkbox" name="b2bConfirm" required className="mt-1 h-4 w-4 shrink-0 accent-blue-600" />
          <span>Jag bekräftar att förfrågan görs för ett företag eller en organisation. HT Products säljer inte till privatpersoner.</span>
        </label>

        <p className="text-sm text-slate-400">
          Vi använder dina uppgifter för att besvara förfrågan. Läs vår{" "}
          <Link href="/integritetspolicy" className="text-blue-400 underline">
            integritetspolicy
          </Link>
          .
        </p>

        <button
          type="submit"
          disabled={items.length === 0 || isSending}
          className="rounded-xl bg-blue-600 px-8 py-4 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isSending ? "Skickar..." : "Skicka offertförfrågan"}
        </button>

        {status === "success" && (
          <div className="rounded-xl border border-green-500/20 bg-green-500/10 p-4">
            <p className="text-sm text-green-400">
              Tack! Din offertförfrågan har skickats.
            </p>
          </div>
        )}

        {status === "limited" && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4">
            <p className="text-sm text-red-400">
              För många förfrågningar. Vänta en stund och försök igen.
            </p>
          </div>
        )}

        {status === "error" && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4">
            <p className="text-sm text-red-400">
              Något gick fel när offertförfrågan skulle skickas.
              Försök igen.
            </p>
          </div>
        )}
      </form>
    </div>
  );
}
