import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';
import { formatCurrency } from '../../utils/format.js';

/**
 * A single doctor card.
 * - Unavailable doctors: "Not available" badge + disabled Select button.
 * - Selected doctor: highlighted card + "Selected" button label.
 * Demonstrates conditional rendering with ternaries and &&.
 */
const DoctorCard = ({ doctor, isSelected, onSelect }) => {
  const { id, name, department, qualification, fee, available, avatar } = doctor;

  return (
    <article className={isSelected ? 'doctor-card doctor-card--selected' : 'doctor-card'}>
      <div className="doctor-card__top">
        <span className="doctor-card__avatar">{avatar}</span>
        <div className="doctor-card__info">
          <h3 className="doctor-card__name">{name}</h3>
          <p className="doctor-card__meta">
            {department} · {qualification}
          </p>
        </div>
        {/* Availability badge only for unavailable doctors */}
        {!available && <Badge>Not available</Badge>}
      </div>

      <div className="doctor-card__bottom">
        <p className="doctor-card__fee">
          Fee <strong>{formatCurrency(fee)}</strong>
        </p>
        <Button
          variant={isSelected ? 'primary' : 'ghost'}
          disabled={!available}
          onClick={() => onSelect(id)}
          className="doctor-card__select"
        >
          {isSelected ? 'Selected' : 'Select'}
        </Button>
      </div>
    </article>
  );
};

export default DoctorCard;
