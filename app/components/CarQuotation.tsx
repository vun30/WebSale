"use client";

import Link from "next/link";
import { useState } from "react";
import type { CarAppearance } from "@/app/data/carAppearance";
import { formatVnd as money, registrationFeeLabels, type CarQuote, type RegistrationFee } from "@/app/data/carQuote";
import CarPaintPreview from "./CarPaintPreview";

const feeKeys = Object.keys(registrationFeeLabels) as RegistrationFee[];

type CarQuotationProps = {
  carName: string;
  appearance?: CarAppearance;
  quotes: CarQuote[];
  gifts?: string[];
};

export default function CarQuotation({ carName, appearance, quotes, gifts }: CarQuotationProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = quotes[selectedIndex] ?? quotes[0];
  if (!selected) return null;

  const { basePrice, discount, fees, separateBodyInsurance } = selected;
  const sellingPrice = basePrice - (discount ?? 0);
  const registrationTotal = Object.values(fees ?? {}).reduce((total, amount) => total + amount, 0);

  return (
    <article
      id="bao-gia"
      aria-labelledby="bao-gia-title"
      className="scroll-mt-28 rounded-2xl bg-white p-4 text-zinc-900 shadow-sm ring-1 ring-zinc-200 sm:p-6"
    >
      <h2 id="bao-gia-title" className="mb-5 text-2xl font-extrabold">Báo giá lăn bánh</h2>

      <div className="space-y-5 sm:space-y-6">
        <div className={`grid gap-4${appearance ? " md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center md:gap-8" : ""}`}>
          {appearance && <CarPaintPreview carName={carName} appearance={appearance} fixedColor={selected.fixedColor} />}
          <div className="min-w-0 space-y-4">
            <div>
              <label htmlFor="quote-variant" className="mb-1 block text-sm font-semibold text-zinc-700">
                Phiên bản
              </label>
              <select
                id="quote-variant"
                value={selectedIndex}
                onChange={(event) => setSelectedIndex(Number(event.target.value))}
                className="block min-h-11 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                {quotes.map((quote, index) => (
                  <option key={quote.name} value={index}>{quote.name}</option>
                ))}
              </select>
            </div>
            <dl aria-live="polite" aria-atomic="true" className="grid gap-1 rounded-lg bg-zinc-50 px-3 py-3 sm:px-4 sm:py-4">
              {discount !== undefined && (
                <>
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-2">
                    <dt className="text-sm font-semibold text-zinc-700">Giá trước ưu đãi</dt>
                    <dd className="text-base font-bold tabular-nums">{money(basePrice)}</dd>
                  </div>
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-2">
                    <dt className="text-sm font-semibold text-zinc-700">Ưu đãi</dt>
                    <dd className="text-base font-bold text-emerald-800 tabular-nums">
                      {discount > 0 && "−"}{money(discount)}
                    </dd>
                  </div>
                </>
              )}
              <div className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-2 text-[#0f3167]${discount === undefined ? "" : " mt-1 border-t border-zinc-200 pt-2"}`}>
                <dt className="text-sm font-bold sm:text-base">{discount === undefined ? "Giá tham khảo" : "Giá sau ưu đãi"}</dt>
                <dd className="text-lg font-extrabold tabular-nums sm:text-2xl">{money(sellingPrice)}</dd>
              </div>
            </dl>
          </div>
        </div>

        {fees && (
          <section aria-labelledby="quote-fees">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 id="quote-fees" className="text-lg font-extrabold sm:text-xl">Chi phí đăng ký</h3>
              <p className="text-sm text-zinc-600">Tạm tính tại Gia Lai</p>
            </div>
            <dl className="mt-2 divide-y divide-zinc-200 text-sm sm:text-base">
              {feeKeys.map((key) => {
                const amount = fees[key];
                if (amount === undefined) return null;

                return (
                  <div key={key} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 py-3">
                    <dt>{registrationFeeLabels[key]}</dt>
                    <dd className="text-right font-bold tabular-nums">{money(amount)}</dd>
                  </div>
                );
              })}
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 py-3 font-extrabold">
                <dt>Tổng chi phí đăng ký</dt>
                <dd className="text-right tabular-nums">{money(registrationTotal)}</dd>
              </div>
              {separateBodyInsurance !== undefined && (
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 py-3">
                  <dt>Bảo hiểm thân xe (1 năm, tính riêng)</dt>
                  <dd className="text-right font-bold tabular-nums">{money(separateBodyInsurance)}</dd>
                </div>
              )}
            </dl>
          </section>
        )}

            <dl aria-live="polite" aria-atomic="true" className="grid gap-1 rounded-lg bg-[#0f3167] px-4 py-3 text-white sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4 sm:py-4">
              <dt className="text-sm font-bold sm:text-base">Tổng dự kiến lăn bánh</dt>
              <dd className={fees ? "text-[clamp(1.5rem,4vw,2.125rem)] leading-tight font-extrabold tabular-nums" : "text-sm font-semibold sm:text-base"}>
                {fees ? money(sellingPrice + registrationTotal) : "Liên hệ để được báo giá"}
              </dd>
            </dl>

        {fees && gifts && gifts.length > 0 && (
          <section>
            <h3 className="text-lg font-extrabold sm:text-xl">Quà tặng</h3>
            <ul className="mt-2 list-inside list-disc space-y-1.5 text-sm text-zinc-700 sm:text-base">
              {gifts.map((gift) => <li key={gift}>{gift}</li>)}
            </ul>
          </section>
        )}

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-4">
          <p className="max-w-prose text-sm text-zinc-600">Chi phí dự kiến có thể thay đổi theo thời điểm đăng ký.</p>
          <Link href="/lien-he" className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#0f3167] px-4 py-2 text-center text-sm font-bold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:w-auto">
            Liên hệ tư vấn
          </Link>
        </footer>
      </div>
    </article>
  );
}
