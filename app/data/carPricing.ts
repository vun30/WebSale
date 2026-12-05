import { formatVnd, type CarQuote } from "./carQuote";

type ModelPricing = {
  quotes: CarQuote[];
  gifts?: string[];
};

const usualFees = {
  licensePlate: 2_000_000,
  inspection: 95_000,
  liabilityInsurance: 580_700,
  roadFee: 1_560_000,
  registrationService: 4_000_000,
};

const standardGifts = [
  "Phim cách nhiệt bảo hành 10 năm",
  "Trải sàn da cao cấp",
  "Camera hành trình chính hãng",
];

// Amounts in VND from the main quotation on each model's detail sheet.
// A missing fee breakdown means that variant has a base price only.
function quote(
  name: string,
  basePrice: number,
  discount: number,
  registrationTax: number,
  bodyInsurance: number | null,
  fees: NonNullable<CarQuote["fees"]> = usualFees,
): CarQuote {
  return {
    name,
    basePrice,
    discount,
    fees: { ...fees, registrationTax, ...(bodyInsurance === null ? {} : { bodyInsurance }) },
  };
}

function basePriceOnly(name: string, basePrice: number): CarQuote {
  return { name, basePrice };
}

const hatchbackFees = { ...usualFees, licensePlate: 1_000_000 };
const sedanFees = { ...usualFees, liabilityInsurance: 580_000 };
const venueFees = {
  inspection: usualFees.inspection,
  liabilityInsurance: usualFees.liabilityInsurance,
  roadFee: usualFees.roadFee,
  registrationService: usualFees.registrationService,
};
const elantraFees = { ...usualFees, registrationService: 3_000_000 };
const cretaFees = { ...usualFees, inspection: 100_000 };
const custinFees = { ...usualFees, liabilityInsurance: 1_013_400 };
const santaFeFees = { ...usualFees, liabilityInsurance: 1_013_700 };
const stargazerFees = { ...custinFees, inspection: 100_000 };
const palisadeFees = {
  ...santaFeFees,
  licensePlate: 1_000_000,
  inspection: 100_000,
  registrationService: 3_000_000,
};
const ioniqFees = {
  licensePlate: 2_500_000,
  liabilityInsurance: 630_000,
  roadFee: 1_660_000,
  registrationService: 3_000_000,
  plateMounting: 500_000,
};

const carPricing: Record<string, ModelPricing> = {
  accent: {
    quotes: [
      quote("1.5 AT Tiêu chuẩn", 489_000_000, 23_000_000, 48_900_000, 7_335_000),
      quote("1.5 AT Đặc biệt", 529_000_000, 20_000_000, 52_900_000, 8_464_000),
      quote("1.5 AT Cao cấp", 569_000_000, 21_000_000, 56_900_000, 8_535_000),
      basePriceOnly("1.5 MT", 439_000_000),
    ],
    gifts: standardGifts,
  },
  creta: {
    quotes: [
      quote("Tiêu chuẩn", 599_000_000, 52_000_000, 59_900_000, 8_205_000, cretaFees),
      quote("Đặc biệt", 659_000_000, 74_000_000, 60_760_700, 7_897_500, cretaFees),
      quote("Cao cấp", 705_000_000, 65_000_000, 70_500_000, 9_280_000, cretaFees),
      quote("N Line", 715_000_000, 70_000_000, 66_005_000, 8_707_500, cretaFees),
    ],
    gifts: standardGifts,
  },
  custin: {
    quotes: [
      quote("1.5T Tiêu chuẩn", 820_000_000, 20_000_000, 85_000_000, 8_200_000, custinFees),
      quote("1.5T Đặc biệt", 915_000_000, 25_000_000, 94_500_000, 9_150_000, { ...custinFees, roadFee: 4_321_000 }),
      quote("1.5T Cao cấp", 950_000_000, 25_000_000, 95_000_000, 9_500_000, custinFees),
      quote("2.0T Cao cấp", 999_000_000, 25_000_000, 99_900_000, 9_990_000, custinFees),
    ],
    gifts: standardGifts,
  },
  elentra: {
    quotes: [
      quote("1.6 AT Tiêu chuẩn", 579_000_000, 19_000_000, 57_900_000, 7_527_000, elantraFees),
      quote("1.6 AT Đặc biệt", 639_000_000, 21_000_000, 65_000_000, 8_307_000, elantraFees),
      quote("2.0 AT Đặc biệt", 699_000_000, 23_000_000, 72_000_000, 8_388_000, elantraFees),
      quote("1.6 Turbo N Line", 769_000_000, 25_000_000, 76_900_000, 9_228_000, elantraFees),
    ],
  },
  "i10-hatchback": {
    quotes: [
      quote("Số sàn Tiêu chuẩn", 360_000_000, 5_000_000, 40_500_000, 6_480_000, hatchbackFees),
      quote("Tự động Tiêu chuẩn", 405_000_000, 5_000_000, 40_500_000, 6_885_000, hatchbackFees),
      quote("Tự động Đặc biệt", 435_000_000, 7_000_000, 42_100_000, 6_525_000, hatchbackFees),
    ],
    gifts: [...standardGifts, "Bọc vô lăng", "Bạt trùm xe", "Sáp thơm mùi cà phê"],
  },
  i10: {
    quotes: [
      {
        ...quote("MT Tiêu chuẩn", 380_000_000, 5_000_000, 38_000_000, null, sedanFees),
        separateBodyInsurance: 6_460_000,
      },
      {
        ...quote("AT Tiêu chuẩn", 425_000_000, 5_000_000, 42_500_000, null, sedanFees),
        separateBodyInsurance: 7_225_000,
      },
      {
        ...quote("AT Đặc biệt", 455_000_000, 20_000_000, 44_000_000, null, {
          ...sedanFees,
          licensePlate: 1_000_000,
          registrationService: 3_000_000,
        }),
        separateBodyInsurance: 7_735_000,
      },
    ],
    gifts: [
      "Phim cách nhiệt bảo hành 10 năm",
      "Trải sàn da simili cao cấp",
      "Camera hành trình chính hãng",
    ],
  },
  ioniq5: {
    quotes: [
      { name: "Exclusive", basePrice: 1_300_000_000, discount: 20_000_000, fees: ioniqFees },
      { name: "Prestige", basePrice: 1_450_000_000, discount: 20_000_000, fees: ioniqFees },
    ],
  },
  palisade: {
    quotes: [
      quote("Exclusive 7 chỗ", 1_299_000_000, 18_000_000, 146_900_000, 12_990_000, { ...santaFeFees, inspection: 140_000 }),
      quote("Prestige 7 chỗ", 1_499_000_000, 0, 149_900_000, 14_990_000, palisadeFees),
      quote("Calligraphy 8 chỗ", 1_689_000_000, 0, 168_900_000, 16_890_000, palisadeFees),
      quote("Calligraphy 7 chỗ", 1_699_000_000, 0, 169_900_000, 16_990_000, palisadeFees),
      {
        ...quote("Prestige 6 chỗ · Trắng · VIN 2024", 1_589_000_000, 100_000_000, 158_900_000, 15_890_000, {
          ...santaFeFees,
          liabilityInsurance: 1_100_000,
          inspection: 140_000,
        }),
        fixedColor: "trang",
      },
      basePriceOnly("Exclusive 6 chỗ", 1_479_000_000),
    ],
  },
  santafe: {
    quotes: [
      quote("2.5 Exclusive", 1_069_000_000, 28_000_000, 106_900_000, 10_690_000, santaFeFees),
      quote("2.5 Prestige", 1_265_000_000, 35_000_000, 126_500_000, 12_650_000, santaFeFees),
      quote("Calligraphy Turbo", 1_365_000_000, 38_000_000, 136_500_000, 13_650_000, santaFeFees),
      quote("Hybrid", 1_369_000_000, 20_000_000, 136_900_000, 13_690_000, santaFeFees),
      basePriceOnly("Calligraphy 6 chỗ", 1_315_000_000),
      basePriceOnly("Calligraphy 7 chỗ", 1_315_000_000),
    ],
    gifts: standardGifts,
  },
  stargazer: {
    quotes: [
      quote("Tiêu chuẩn", 489_000_000, 14_000_000, 48_900_000, 8_313_000, stargazerFees),
      quote("Đặc biệt", 569_000_000, 16_000_000, 56_900_000, 9_673_000, stargazerFees),
      quote("Cao cấp", 615_000_000, 17_000_000, 61_500_000, 10_166_000, stargazerFees),
      basePriceOnly("Cao cấp 6 chỗ", 685_000_000),
    ],
    gifts: standardGifts,
  },
  tucson: {
    quotes: [
      quote("2.0 Tiêu chuẩn · Xăng", 769_000_000, 68_000_000, 76_900_000, 8_061_500),
      quote("2.0 Đặc biệt · Xăng", 859_000_000, 77_000_000, 85_900_000, 8_602_000),
      quote("2.0 Đặc biệt · Dầu", 989_000_000, 24_000_000, 98_900_000, 9_650_000),
      quote("1.6 Turbo", 979_000_000, 74_000_000, 97_900_000, 9_050_000),
      quote("N Line", 989_000_000, 74_000_000, 98_900_000, 9_150_000),
      quote("Hybrid", 1_033_000_000, 29_000_000, 99_900_000, 10_040_000),
    ],
    gifts: [
      "Phim cách nhiệt chính hãng bảo hành 10 năm",
      ...standardGifts.slice(1),
    ],
  },
  venue: {
    quotes: [
      quote("Tiêu chuẩn", 499_000_000, 1_000_000, 48_742_000, 7_984_000, venueFees),
      quote("Đặc biệt", 539_000_000, 21_000_000, 52_366_700, 8_624_000, venueFees),
    ],
    gifts: standardGifts,
  },
};

export function getCarPricing(slug: string): ModelPricing | undefined {
  return Object.hasOwn(carPricing, slug) ? carPricing[slug] : undefined;
}

export function getStartingPrice(slug: string) {
  const pricing = getCarPricing(slug);
  return pricing ? Math.min(...pricing.quotes.map(({ basePrice }) => basePrice)) : undefined;
}

export function getStartingPriceLabel(slug: string) {
  const price = getStartingPrice(slug);
  return price === undefined ? undefined : `Giá từ ${formatVnd(price)}`;
}
