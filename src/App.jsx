import { useEffect, useState } from 'react';
import Header from './components/layout/Header.jsx';
import PageContainer from './components/layout/PageContainer.jsx';
import StatGrid from './components/stats/StatGrid.jsx';
import DoctorPanel from './components/doctors/DoctorPanel.jsx';
import AppointmentForm from './components/appointments/AppointmentForm.jsx';
import AppointmentList from './components/appointments/AppointmentList.jsx';
import { doctors } from './data/doctors.js';
import { seedAppointments } from './data/appointments.js';

const SUCCESS_MESSAGE_MS = 4000;

/**
 * App — single source of truth (lifting state up).
 * Appointments, the selected doctor and the success message live here and
 * flow down as props; child components report changes through callbacks.
 */
const App = () => {
  const [appointments, setAppointments] = useState(seedAppointments);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  // Auto-hide the success banner after a few seconds.
  useEffect(() => {
    if (!successMessage) return undefined;
    const timer = setTimeout(() => setSuccessMessage(''), SUCCESS_MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [successMessage]);

  // ----- Derived statistics — always computed, never hardcoded -----
  const totalDoctors = doctors.length;
  const totalAppointments = appointments.length;
  const pendingCount = appointments.filter((apt) => apt.status === 'Pending').length;
  const completedCount = appointments.filter((apt) => apt.status === 'Completed').length;

  // Lookup map so rows can resolve their doctor quickly.
  const doctorById = Object.fromEntries(doctors.map((doctor) => [doctor.id, doctor]));

  // ----- Handlers passed down (prop drilling / event handling) -----
  const handleSelectDoctor = (doctorId) => setSelectedDoctorId(doctorId);

  const handleBook = (bookingData) => {
    const newAppointment = {
      id: `apt-${Date.now()}`,
      ...bookingData,
      status: 'Pending',
    };
    setAppointments((prev) => [newAppointment, ...prev]);
    setSuccessMessage(`Appointment booked successfully for ${bookingData.patientName}.`);
  };

  const handleStatusChange = (appointmentId, nextStatus) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === appointmentId ? { ...apt, status: nextStatus } : apt))
    );
  };

  const handleDelete = (appointmentId) => {
    setAppointments((prev) => prev.filter((apt) => apt.id !== appointmentId));
  };

  return (
    <div className="app">
      <Header />
      <PageContainer>
        <StatGrid
          totalDoctors={totalDoctors}
          totalAppointments={totalAppointments}
          pendingCount={pendingCount}
          completedCount={completedCount}
        />

        {/* Success banner — conditional rendering with && */}
        {successMessage && (
          <div className="success-banner" role="status">
            ✓ {successMessage}
          </div>
        )}

        <div className="main-grid">
          <DoctorPanel
            doctors={doctors}
            selectedDoctorId={selectedDoctorId}
            onSelectDoctor={handleSelectDoctor}
          />

          <div className="main-grid__right">
            <AppointmentForm
              doctors={doctors}
              selectedDoctorId={selectedDoctorId}
              onSelectDoctor={handleSelectDoctor}
              onBook={handleBook}
            />
            <AppointmentList
              appointments={appointments}
              doctorById={doctorById}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          </div>
        </div>

        <footer className="footer">MediCare Clinic © 2026 · Built with React</footer>
      </PageContainer>
    </div>
  );
};

export default App;
