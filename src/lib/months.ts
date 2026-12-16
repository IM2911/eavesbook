export const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] as const;

export type Hemisphere = "north" | "south";

/** The month (1–12) a Northern Hemisphere job falls in for the given hemisphere: six months later in the south. */
export function shiftMonth(month: number, hemisphere: Hemisphere): number {
  if (!Number.isInteger(month) || month < 1 || month > 12) throw new RangeError(`month must be 1–12, got ${month}`);
  return hemisphere === "north" ? month : ((month + 5) % 12) + 1;
}

/** The Northern Hemisphere month whose jobs belong in `month` for the given hemisphere (the inverse of shiftMonth). */
export function sourceMonth(month: number, hemisphere: Hemisphere): number {
  if (!Number.isInteger(month) || month < 1 || month > 12) throw new RangeError(`month must be 1–12, got ${month}`);
  return hemisphere === "north" ? month : ((month + 5) % 12) + 1;
}

export function monthName(month: number): string {
  return MONTH_NAMES[month - 1];
}
