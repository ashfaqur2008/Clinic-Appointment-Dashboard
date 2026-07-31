/**
 * Reusable formatting helpers.
 */

/** Formats a number as Bangladeshi Taka, e.g. 1200 -> "৳ 1,200". */
export const formatCurrency = (amount) => `৳ ${Number(amount).toLocaleString('en-US')}`;

/** Formats an ISO date string (yyyy-mm-dd) as "02 Aug 2026". */
export const formatDate = (isoDate) => {
  if (!isoDate) return '';
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

/** Formats a 24h "HH:MM" string as "10:30 AM". */
export const formatTime = (time24) => {
  if (!time24) return '';
  const [hourStr, minute] = time24.split(':');
  const hour = Number(hourStr);
  if (Number.isNaN(hour)) return time24;
  const period = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${String(hour12).padStart(2, '0')}:${minute} ${period}`;
};

/** Pads a stat value to two digits, e.g. 8 -> "08". */
export const padStat = (value) => String(value).padStart(2, '0');

/** Builds avatar initials from a name, e.g. "Dr. Ayesha Rahman" -> "AR". */
export const getInitials = (name) =>
  name
    .replace(/^Dr\.?\s*/i, '')
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase())
    .slice(0, 2)
    .join('');
