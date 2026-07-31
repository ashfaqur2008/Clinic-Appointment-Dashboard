/**
 * Empty state used by the doctor list (no search result)
 * and the appointment list (no appointments).
 */
const EmptyState = ({ icon, title, message }) => (
  <div className="empty-state">
    <div className="empty-state__icon">{icon}</div>
    <h3 className="empty-state__title">{title}</h3>
    <p className="empty-state__message">{message}</p>
  </div>
);

export default EmptyState;
