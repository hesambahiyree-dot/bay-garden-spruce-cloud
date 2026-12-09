const FA = "۰۱۲۳۴۵۶۷۸۹";

export type DigitStyle = "fa" | "en";

export function formatDigits(value: string | number, style: DigitStyle): string {
  const text = String(value);
  if (style === "en") return text;
  return text.replace(/\d/g, (d) => FA[Number(d)] ?? d);
}

export function relativeFa(at: number, now = Date.now()): string {
  const seconds = Math.max(0, Math.round((now - at) / 1000));
  if (seconds < 45) return "همین حالا";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} دقیقه پیش`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} ساعت پیش`;
  const days = Math.round(hours / 24);
  return `${days} روز پیش`;
}
