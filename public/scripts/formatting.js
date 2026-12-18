const TIME_FORMAT = Intl.DateTimeFormat(undefined, {
  hour12: true,
  hour: 'numeric',
  minute: '2-digit'
});

const DATE_TIME_FORMAT = Intl.DateTimeFormat(undefined, {
  hour12: true,
  hour: 'numeric',
  minute: '2-digit',
  month: 'numeric',
  day: 'numeric',
});

const DAY_DATE_TIME_FORMAT = Intl.DateTimeFormat(undefined, {
  hour12: true,
  hour: 'numeric',
  minute: '2-digit',
  month: 'numeric',
  day: 'numeric',
  weekday: 'short'
});

const DURATION_FORMAT = Intl.NumberFormat(undefined, {
  minimumFractionDigits: 1,
  maximumFractionDigits: 2,
  style: 'unit',
  unit: 'hour',
  unitDisplay: 'narrow'
});

/**
 * Format a time string from a Date
 */
export function formatTime(date) {
  return TIME_FORMAT.format(date).replaceAll(',', '');
}

/**
 * Format a date-time string from a Date
 */
export function formatDateTime(date) {
  return DATE_TIME_FORMAT.format(date).replaceAll(',', '');
}

/**
 * Format a day-date-time string from a Date
 */
export function formatDayDateTime(date) {
  return DAY_DATE_TIME_FORMAT.format(date).replaceAll(',', '');
}

/**
 * Get a formatted hours-duration string from a start and end in milliseconds.
 * Duration is calculated in whole minutes to match some time clock apps.
 * Fractional minutes are discarded.
 */
export function formatDuration(startMs, endMs) {
  const startMinutes = Math.floor(startMs / 1000 / 60);
  const endMinutes = Math.floor(endMs / 1000 / 60);
  const hours = ((endMinutes - startMinutes) / 60);
  return DURATION_FORMAT.format(hours);
}
