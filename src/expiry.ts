export function expired(expiresAtMs: number, nowMs: number) {
  return nowMs >= expiresAtMs;
}
