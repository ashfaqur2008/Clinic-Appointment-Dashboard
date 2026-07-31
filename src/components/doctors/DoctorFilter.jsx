import { FiSearch } from 'react-icons/fi';
import { DEPARTMENTS } from '../../data/doctors.js';

/**
 * Search input + department filter chips.
 * Both are controlled — their state lives up in DoctorPanel/App
 * (lifting state up), and changes are reported through callbacks.
 */
const DoctorFilter = ({ search, onSearchChange, department, onDepartmentChange }) => (
  <div className="doctor-filter">
    <div className="doctor-filter__search">
      <FiSearch className="doctor-filter__search-icon" aria-hidden="true" />
      <input
        type="text"
        className="input doctor-filter__input"
        placeholder="Search doctor by name..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        aria-label="Search doctor by name"
      />
    </div>

    <div className="doctor-filter__chips">
      {/* .map() over departments; ternary picks the active chip style */}
      {DEPARTMENTS.map((dept) => (
        <button
          key={dept}
          type="button"
          className={department === dept ? 'chip chip--active' : 'chip'}
          onClick={() => onDepartmentChange(dept)}
        >
          {dept}
        </button>
      ))}
    </div>
  </div>
);

export default DoctorFilter;
