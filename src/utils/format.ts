// The backend sends money in poisha (1 BDT = 100 poisha)
export const formatMoney = (poisha: number) =>
  `BDT ${(poisha / 100).toLocaleString("en-US", {
    minimumFractionDigits: poisha % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;

// Always the time in Dhaka, also when the visitor is in another country
export const formatDateTime = (date: string) =>
  new Date(date).toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Dhaka" });
