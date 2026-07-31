import { useState } from 'react';
import Card from '../ui/Card.jsx';
import DoctorFilter from './DoctorFilter.jsx';
import DoctorList from './DoctorList.jsx';

/**
 * Left panel — owns the search & department filter state and derives
 * the visible doctor list from props (doctors) + local filter state.
 * `selectedDoctorId` / `onSelectDoctor` are prop-drilled from App
 * down through DoctorList to DoctorCard.
 */
const DoctorPanel = ({ doctors, selectedDoctorId, onSelectDoctor }) => {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');

  // Derived data — reusable helper kept inside the component for clarity.
  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesDepartment = department === 'All' || doctor.department === department;
    return matchesSearch && matchesDepartment;
  });

  return (
    <Card title="Our Doctors" count={doctors.length} className="doctor-panel">
      <DoctorFilter
        search={search}
        onSearchChange={setSearch}
        department={department}
        onDepartmentChange={setDepartment}
      />
      <DoctorList
        doctors={filteredDoctors}
        selectedDoctorId={selectedDoctorId}
        onSelectDoctor={onSelectDoctor}
      />
      <p className="doctor-panel__note">list scrolls — max-height 520px</p>
    </Card>
  );
};

export default DoctorPanel;
