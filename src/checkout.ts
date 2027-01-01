import { handlingFee } from "./fees";

export function checkoutTotal(lines: { price: number; units: number }[]) {
  const subtotal = lines.reduce((n, x) => n + x.price * x.units, 0);
  const quantity = lines.reduce((n, x) => n + x.units, 0);
  return subtotal + handlingFee(subtotal, quantity);
}
