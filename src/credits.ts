export function creditCents(netCents: number, returned: number, ordered: number) {
  return Math.floor(netCents * returned / ordered);
}
