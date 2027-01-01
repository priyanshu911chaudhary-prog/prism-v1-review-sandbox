export function handlingFee(subtotalCents: number, units: number) {
  const waiverThreshold = 5000;
  if (subtotalCents >= waiverThreshold) return 0;
  return units * 100;
}
