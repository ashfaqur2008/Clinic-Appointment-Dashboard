import { useState } from 'react';
import Card from '../ui/Card.jsx';
import EmptyState from '../ui/EmptyState.jsx';
import AppointmentRow from './AppointmentRow.jsx';
import { APPOINTMENT_STATUSES } from '../../data/appointments.js';

const FILTERS = ['All', ...APPOINTMENT_STATUSES];

/**
 * Appointments table with status filter chips (live counts).
 * Rows render via .map(); the empty state renders when nothing matches.
 */
const AppointmentList = ({ appointments, doctorById, onStatusChange, onDelete }) => {
  const [activeFilter, setActiveFilter] = useState('All');

  const countFor = (filter) =>
    filter === 'All'
      ? appointments.length
      : appointments.filter((apt) => apt.status === filter).length;

  const visibleAppointments =
    activeFilter === 'All'
      ? appointments
      : appointments.filter((apt) => apt.status === activeFilter);

  return (
    <Card title="Appointments" count={appointments.length} className="appointment-list-card">
      <div className="appointment-list__filters">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={activeFilter === filter ? 'chip chip--active' : 'chip'}
            onClick={() => setActiveFilter(filter)}
          >
            {filter} ({countFor(filter)})
          </button>
        ))}
      </div>

      {visibleAppointments.length === 0 ? (
        <EmptyState
          icon={<span aria-hidden="true">📅</span>}
          title="No appointments yet"
          message="Book the first one from the form."
        />
      ) : (
        <div className="appointment-list__table-wrap">
          <table className="appointment-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date &amp; Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleAppointments.map((appointment) => (
                <AppointmentRow
                  key={appointment.id}
                  appointment={appointment}
                  doctor={doctorById[appointment.doctorId]}
                  onStatusChange={onStatusChange}
                  onDelete={onDelete}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};

export default AppointmentList;
