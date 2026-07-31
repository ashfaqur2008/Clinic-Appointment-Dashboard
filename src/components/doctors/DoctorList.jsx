import { FiSearch } from 'react-icons/fi';
import DoctorCard from './DoctorCard.jsx';
import EmptyState from '../ui/EmptyState.jsx';

/**
 * Scrollable list of doctor cards.
 * Empty search results render the "No doctor found" EmptyState (ternary).
 */
const DoctorList = ({ doctors, selectedDoctorId, onSelectDoctor }) => (
  <div className="doctor-list">
    {doctors.length === 0 ? (
      <EmptyState
        icon={<FiSearch />}
        title="No doctor found"
        message="Try a different search or department filter."
      />
    ) : (
      doctors.map((doctor) => (
        <DoctorCard
          key={doctor.id}
          doctor={doctor}
          isSelected={doctor.id === selectedDoctorId}
          onSelect={onSelectDoctor}
        />
      ))
    )}
  </div>
);

export default DoctorList;
