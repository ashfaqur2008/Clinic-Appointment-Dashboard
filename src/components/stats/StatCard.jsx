import { padStat } from '../../utils/format.js';

/**
 * Reusable statistics card — demonstrates props and reusable UI.
 */
const StatCard = ({ icon, label, value }) => (
  <div className="stat-card">
    <div className="stat-card__icon">{icon}</div>
    <p className="stat-card__label">{label}</p>
    <p className="stat-card__value">{padStat(value)}</p>
  </div>
);

export default StatCard;
