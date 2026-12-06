/**
 * Date formatting utilities.
 *
 * Provides consistent short-date and delivery-section labels based on the
 * device's local timezone.
 */

/**
 * Formats an ISO date string using the DD/MM/YYYY pattern.
 *
 * Invalid dates are represented by a placeholder instead of throwing.
 *
 * @param isoDate - ISO date or datetime string to format.
 * @returns A localized date label or "--/--/----" when the value is invalid.
 */
export function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);

  if (Number.isNaN(date.getTime())) {
    return "--/--/----";
  }

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}

/**
 * Returns a local YYYY-MM-DD key used to group packets by calendar day.
 *
 * The key is derived from the date in the device's local timezone, rather than
 * from the UTC components of the original ISO value.
 *
 * @param isoDate - ISO date or datetime string to convert.
 * @returns A local calendar key or "unknown" when the value is invalid.
 */
export function getLocalDateKey(isoDate: string): string {
  const date = new Date(isoDate);

  if (Number.isNaN(date.getTime())) {
    return "unknown";
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

/**
 * Builds the section counter label (e.g. "2 entregas" or "8 entregas, ontem").
 *
 * Uses "today" as-is, adds "ontem" for a date one day in the past, and falls
 * back to DD/MM/YYYY for older dates. Invalid dates return only the count.
 *
 * @param count - Number of deliveries represented by the section.
 * @param isoDate - ISO date or datetime assigned to the section.
 * @returns A delivery count with an optional relative or short-date label.
 */
export function formatDeliverySectionLabel(
  count: number,
  isoDate: string,
): string {
  const countLabel = count === 1 ? "1 entrega" : `${count} entregas`;
  const target = new Date(isoDate);

  if (Number.isNaN(target.getTime())) {
    return countLabel;
  }

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const targetStart = new Date(
    target.getFullYear(),
    target.getMonth(),
    target.getDate(),
  );

  const diffDays = Math.round(
    (todayStart.getTime() - targetStart.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffDays === 0) {
    return countLabel;
  }

  if (diffDays === 1) {
    return `${countLabel}, ontem`;
  }

  return `${countLabel}, ${formatShortDate(isoDate)}`;
}
