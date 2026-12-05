import type { PaintColorId } from "./carAppearance";

export const registrationFeeLabels = {
  registrationTax: "Lệ phí trước bạ (tạm tính)",
  licensePlate: "Đăng ký biển số",
  inspection: "Phí đăng kiểm",
  liabilityInsurance: "Bảo hiểm TNDS (bắt buộc)",
  roadFee: "Phí đường bộ (1 năm)",
  registrationService: "Phí dịch vụ đăng ký xe",
  plateMounting: "Gò biển số",
  bodyInsurance: "Bảo hiểm thân xe (1 năm)",
} as const;

export type RegistrationFee = keyof typeof registrationFeeLabels;

export type CarQuote = {
  name: string;
  fixedColor?: PaintColorId;
  basePrice: number;
  discount?: number;
  fees?: Partial<Record<RegistrationFee, number>>;
  separateBodyInsurance?: number;
};

const vnd = new Intl.NumberFormat("vi-VN");

export function formatVnd(amount: number) {
  return `${vnd.format(amount)} đ`;
}

