"use client";

import Image from "next/image";
import { useState } from "react";
import type { CarAppearance, PaintColorId } from "@/app/data/carAppearance";

type CarPaintPreviewProps = {
  carName: string;
  appearance: CarAppearance;
  fixedColor?: PaintColorId;
};

export default function CarPaintPreview({ carName, appearance, fixedColor }: CarPaintPreviewProps) {
  const { colors, defaultImage } = appearance;
  const [preferredColor, setPreferredColor] = useState(colors[0]?.id);
  const availableColors = fixedColor ? colors.filter(({ id }) => id === fixedColor) : colors;
  const selected = availableColors.find(({ id }) => id === preferredColor) ?? availableColors[0];
  if (!selected) return null;

  const image = selected.image ?? defaultImage;

  return (
    <div className="min-w-0 space-y-3">
      {image && (
        <div className="relative mx-auto aspect-[2/1] w-full max-w-[420px] rounded-lg bg-zinc-50">
          <Image
            src={image}
            alt={selected.image ? `Hyundai ${carName} màu ${selected.name}` : `Ảnh minh họa Hyundai ${carName}`}
            fill
            sizes="(max-width: 479px) calc(100vw - 64px), (max-width: 767px) 420px, (max-width: 1023px) 38vw, 420px"
            className="object-contain p-3"
          />
        </div>
      )}
      <fieldset className="min-w-0">
        <legend className="text-sm font-semibold text-zinc-700">
          Màu ngoại thất
          <span className="ml-2 font-bold text-zinc-900" aria-live="polite">{selected.name}</span>
        </legend>
        <div className="mt-1 flex flex-wrap gap-1">
          {availableColors.map(({ id, name, hex }) => (
            <label key={id} title={name} className="relative grid size-11 cursor-pointer place-items-center">
              <input
                type="radio"
                name="quote-color"
                value={id}
                checked={id === selected.id}
                onChange={() => setPreferredColor(id)}
                aria-label={name}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                style={{ backgroundColor: hex }}
                className="size-7 rounded-full border border-black/15 peer-checked:ring-2 peer-checked:ring-[#0f3167] peer-checked:ring-offset-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-blue-700"
              />
            </label>
          ))}
        </div>
        {!selected.image && (
          <p className="text-sm text-zinc-600">Ảnh minh họa của dòng xe. Màu đã chọn hiển thị ở ô màu bên trên.</p>
        )}
      </fieldset>
    </div>
  );
}
