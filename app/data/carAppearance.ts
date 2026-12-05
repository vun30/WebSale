const paintColors = {
  bac: { name: "Bạc", hex: "#bfc4c9" },
  den: { name: "Đen", hex: "#292a2d" },
  do: { name: "Đỏ", hex: "#ae252e" },
  "do-do": { name: "Đỏ đô", hex: "#76323a" },
  "do-tuoi": { name: "Đỏ tươi", hex: "#c32c35" },
  "ghi-vang": { name: "Ghi vàng", hex: "#a69d83" },
  trang: { name: "Trắng", hex: "#f7f7f4" },
  "vang-cat": { name: "Vàng cát", hex: "#b4a584" },
  xam: { name: "Xám", hex: "#666b72" },
  "xam-kim-loai": { name: "Xám kim loại", hex: "#73777c" },
  "xanh-bong-dem": { name: "Xanh bóng đêm", hex: "#303b4a" },
  "xanh-duong": { name: "Xanh dương", hex: "#325886" },
  "xanh-luc-bao": { name: "Xanh lục bảo", hex: "#3c6055" },
} as const;

export type PaintColorId = keyof typeof paintColors;

export type CarAppearance = {
  colors: Array<{ id: PaintColorId; name: string; hex: string; image?: string }>;
  defaultImage?: string;
};

type ModelAppearance = {
  colors: readonly PaintColorId[];
  photos?: Partial<Record<PaintColorId, string>>;
};

const grandI10Colors = ["trang", "bac", "do-tuoi", "xanh-duong", "vang-cat"] as const;

// Paint names and preview images come from the Hyundai Thành Công exterior
// configurators. Custin and Grand i10 palettes come from the model catalogues.
const models: Record<string, ModelAppearance> = {
  accent: { colors: ["bac", "do", "den", "ghi-vang", "xanh-duong", "vang-cat", "trang"] },
  creta: { colors: ["trang", "do", "den", "xam-kim-loai", "bac", "xanh-duong"] },
  custin: {
    colors: ["xanh-bong-dem", "trang", "bac", "xanh-luc-bao", "den", "xam-kim-loai"],
    photos: {
      "xanh-bong-dem": "/product/custin.png",
      trang: "/product-colors/custin/trang.webp",
    },
  },
  elentra: { colors: ["do", "xanh-duong", "xam-kim-loai", "trang", "den", "ghi-vang"] },
  i10: {
    colors: grandI10Colors,
    photos: { trang: "/cardetail/ngoaithat/i10-sedan/i10-ngoaithat1.jpg" },
  },
  "i10-hatchback": {
    colors: grandI10Colors,
    photos: { trang: "/cardetail/ngoaithat/i10-hatback/i10-ngoaithat1.jpg" },
  },
  ioniq5: { colors: ["trang", "bac", "den"] },
  palisade: { colors: ["den", "trang", "xam-kim-loai", "xanh-bong-dem", "do-do", "xanh-duong", "xanh-luc-bao"] },
  santafe: { colors: ["xanh-duong", "vang-cat", "do-do", "trang", "den", "bac", "xanh-luc-bao"] },
  stargazer: { colors: ["xam", "bac", "trang", "den", "do"] },
  tucson: { colors: ["xanh-luc-bao", "vang-cat", "xanh-duong", "trang", "bac", "den", "do-do"] },
  venue: { colors: ["den", "bac", "xam-kim-loai", "trang", "do", "xanh-duong"] },
};

export function getCarAppearance(slug: string): CarAppearance | undefined {
  if (!Object.hasOwn(models, slug)) return undefined;

  const { colors, photos } = models[slug];
  const colorOptions = colors.map((id) => ({
    id,
    ...paintColors[id],
    image: photos ? photos[id] : `/product-colors/${slug}/${id}.webp`,
  }));

  return { colors: colorOptions, defaultImage: colorOptions[0]?.image };
}
