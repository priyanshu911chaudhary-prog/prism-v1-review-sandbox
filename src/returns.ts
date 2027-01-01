import { creditCents } from "./credits";

export function refundForOrder(net: number, returns: number, totalUnits: number) {
  if (returns < 1 || returns > totalUnits) throw new RangeError();
  return creditCents(net, returns, totalUnits);
}
