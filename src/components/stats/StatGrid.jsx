import { FaUserDoctor } from 'react-icons/fa6';
import { FiCalendar, FiCheckSquare } from 'react-icons/fi';
import { BsHourglassSplit } from 'react-icons/bs';
import StatCard from './StatCard.jsx';

/**
 * Four dashboard counters — every value is computed from state in App
 * and passed down as props (never hardcoded).
 */
const StatGrid = ({ totalDoctors, totalAppointments, pendingCount, completedCount }) => {
  const stats = [
    { id: 'doctors', icon: <FaUserDoctor />, label: 'Total Doctors', value: totalDoctors },
    { id: 'appointments', icon: <FiCalendar />, label: 'Total Appointments', value: totalAppointments },
    { id: 'pending', icon: <BsHourglassSplit />, label: 'Pending Appointments', value: pendingCount },
    { id: 'completed', icon: <FiCheckSquare />, label: 'Completed Appointments', value: completedCount },
  ];

  return (
    <div className="stat-grid">
      {/* Rendering a list with .map() */}
      {stats.map(({ id, icon, label, value }) => (
        <StatCard key={id} icon={icon} label={label} value={value} />
      ))}
    </div>
  );
};

export default StatGrid;
