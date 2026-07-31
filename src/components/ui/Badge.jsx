/**
 * Status / availability badge.
 * Demonstrates conditional rendering with a `switch` statement:
 * the badge colour class is chosen by switching on the badge text.
 */
const getBadgeClass = (label) => {
  switch (label) {
    case 'Pending':
      return 'badge--pending';
    case 'Confirmed':
      return 'badge--confirmed';
    case 'Completed':
      return 'badge--completed';
    case 'Cancelled':
      return 'badge--cancelled';
    case 'Not available':
      return 'badge--unavailable';
    default:
      return 'badge--neutral';
  }
};

const Badge = ({ children }) => (
  <span className={`badge ${getBadgeClass(children)}`}>{children}</span>
);

export default Badge;
