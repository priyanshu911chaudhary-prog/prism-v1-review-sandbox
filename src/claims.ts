import { expired } from "./expiry";

export function mayClaim(reservedAt: string, holdSeconds: number, now: Date) {
  const end = Date.parse(reservedAt) + holdSeconds * 1000;
  return !expired(end, now.getTime());
}
