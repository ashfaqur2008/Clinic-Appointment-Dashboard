import Badge from '../ui/Badge.jsx';
import { APPOINTMENT_STATUSES } from '../../data/appointments.js';
import { formatDate, formatTime } from '../../utils/format.js';

/**
 * One row of the appointments table.
 * - Status dropdown updates the appointment's status (event handling).
 * - Delete asks for confirmation with window.confirm() first.
 * - Demonstrates an IIFE for conditional rendering of the doctor cell.
 */
const AppointmentRow = ({ appointment, doctor, onStatusChange, onDelete }) => {
  const { id, patientName, phone, date, time, status } = appointment;

  const handleDelete = () => {
    const confirmed = window.confirm(`Delete the appointment for ${patientName}?`);
    if (confirmed) onDelete(id);
  };

  return (
    <tr className="appointment-row">
      <td data-label="Patient">
        <span className="appointment-row__patient">{patientName}</span>
        <span className="appointment-row__sub">{phone}</span>
      </td>
      <td data-label="Doctor">
        {/* Conditional rendering with an IIFE — handles a deleted/unknown doctor */}
        {(() => {
          if (!doctor) {
            return <span className="appointment-row__sub">Unknown doctor</span>;
          }
          return (
            <>
              <span className="appointment-row__doctor">{doctor.name}</span>
              <span className="appointment-row__sub">{doctor.department}</span>
            </>
          );
        })()}
      </td>
      <td data-label="Date &amp; Time">
        <span className="appointment-row__date">{formatDate(date)}</span>
        <span className="appointment-row__sub">{formatTime(time)}</span>
      </td>
      <td data-label="Status">
        <div className="appointment-row__status">
          <Badge>{status}</Badge>
          <select
            className="appointment-row__select"
            value={status}
            onChange={(event) => onStatusChange(id, event.target.value)}
            aria-label={`Change status for ${patientName}`}
          >
            {APPOINTMENT_STATUSES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </td>
      <td data-label="Action">
        <button type="button" className="appointment-row__delete" onClick={handleDelete}>
          Delete
        </button>
      </td>
    </tr>
  );
};

export default AppointmentRow;
