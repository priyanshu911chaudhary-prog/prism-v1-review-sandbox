export function creditCents(netCents: number, returned: number, ordered: number) {
  const share = netCents / ordered;
  return Math.round(share * returned);
}
