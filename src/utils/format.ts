// The backend sends money in poisha (1 BDT = 100 poisha)
export const formatMoney = (poisha: number, minDecimals = 0) =>
  `${poisha < 0 ? "-" : ""}BDT ${(Math.abs(poisha) / 100).toLocaleString("en-US", {
    minimumFractionDigits: poisha % 100 === 0 ? minDecimals : 2,
    maximumFractionDigits: 2,
  })}`;

// Always the time in Dhaka, also when the visitor is in another country
export const formatDateTime = (date: string) =>
  new Date(date).toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Dhaka" });

export const formatShortDateTime = (date: string) =>
  new Date(date).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" });

// A day like "2026-12-30" has no time, so it must not move to another day
export const formatDay = (day: string) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", { dateStyle: "medium", timeZone: "UTC" });

// "2026-12-30" in Dhaka, some days before or after today
export const getDhakaDay = (daysFromToday = 0) =>
  new Date(Date.now() + daysFromToday * 24 * 60 * 60 * 1000).toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
