// Opening hours in Nairobi time. Change them here and the whole site follows.
export const OPEN_HOUR = 8;
export const CLOSE_HOUR = 17;
export const CLOSED_DAY = 0; // Sunday
export const HOURS_TEXT = "Monday to Saturday, 8 am to 5 pm. Closed Sunday.";

export function openStatus(now: Date = new Date()): { open: boolean; text: string } {
  // East Africa Time is UTC+3 all year, so shift the clock and read it as UTC.
  const eat = new Date(now.getTime() + 3 * 60 * 60 * 1000);
  const day = eat.getUTCDay();
  const hour = eat.getUTCHours();
  const workDay = day !== CLOSED_DAY;
  if (workDay && hour >= OPEN_HOUR && hour < CLOSE_HOUR) return { open: true, text: "Open now, until 5 pm" };
  if (workDay && hour < OPEN_HOUR) return { open: false, text: "Closed now, opens today at 8 am" };
  const next = (day + 1) % 7 === CLOSED_DAY ? "Monday" : "tomorrow";
  return { open: false, text: `Closed now, opens ${next} at 8 am` };
}
