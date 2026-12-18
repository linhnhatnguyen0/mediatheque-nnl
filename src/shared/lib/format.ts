const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeZone: "UTC",
});
const relativeFormatter = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });
const MS_PER_DAY = 24 * 60 * 60 * 1000;

// "2026-12-09" -> "9 décembre 2026"
export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso));
}

// Nombre de jours entre aujourd'hui (jour local) et la date ISO. Négatif si passée.
export function daysUntil(iso: string, today: Date = new Date()): number {
  const target = Date.parse(iso);
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((target - todayUtc) / MS_PER_DAY);
}

export function formatDueIn(iso: string, today: Date = new Date()): string {
  return relativeFormatter.format(daysUntil(iso, today), "day");
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

// Composantes LOCALES : toISOString() convertirait en UTC et pourrait décaler le jour.
export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
