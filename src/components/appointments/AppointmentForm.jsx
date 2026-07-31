import { useRef, useState } from 'react';
import Card from '../ui/Card.jsx';
import Button from '../ui/Button.jsx';
import { validateAppointment, NOTE_MAX_LENGTH } from '../../utils/validators.js';

const INITIAL_VALUES = {
  patientName: '',
  phone: '',
  doctorId: '',
  date: '',
  time: '',
  note: '',
};

/**
 * Booking form.
 * - Every text/select field is a CONTROLLED component (value + onChange).
 * - The report file input is an UNCONTROLLED component read with useRef.
 * - Selecting a doctor card syncs into the Doctor select via props
 *   (state lifted up to App).
 */
const AppointmentForm = ({ doctors, selectedDoctorId, onSelectDoctor, onBook }) => {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null); // uncontrolled input — read on submit

  // Keep the doctor field in sync with the card selection made in the panel.
  const doctorId = selectedDoctorId ?? values.doctorId;

  const handleChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    // Clear the field's error as soon as the user edits it.
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleDoctorChange = (event) => {
    const nextId = event.target.value;
    setValues((prev) => ({ ...prev, doctorId: nextId }));
    setErrors((prev) => ({ ...prev, doctorId: '' }));
    onSelectDoctor(nextId || null);
  };

  const resetForm = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    onSelectDoctor(null);
    // Uncontrolled input is cleared imperatively through the ref.
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // form submit handling

    const candidate = { ...values, doctorId };
    const validationErrors = validateAppointment(candidate);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Read the uncontrolled file input via ref (not React state).
    const reportFile = fileInputRef.current?.files[0] ?? null;

    onBook({
      patientName: candidate.patientName.trim(),
      phone: candidate.phone.trim(),
      doctorId: candidate.doctorId,
      date: candidate.date,
      time: candidate.time,
      note: candidate.note.trim(),
      reportFileName: reportFile ? reportFile.name : null,
    });

    resetForm();
  };

  return (
    <Card title="Book New Appointment" className="appointment-form-card">
      <form className="appointment-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label className="field__label" htmlFor="patientName">
            Patient Name <span className="field__required">*</span>
          </label>
          <input
            id="patientName"
            type="text"
            className={errors.patientName ? 'input input--error' : 'input'}
            placeholder="e.g. Rakib Hasan"
            value={values.patientName}
            onChange={handleChange('patientName')}
          />
          {errors.patientName && <p className="field__error">{errors.patientName}</p>}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="phone">
            Phone Number <span className="field__required">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            className={errors.phone ? 'input input--error' : 'input'}
            placeholder="017XXXXXXXX"
            value={values.phone}
            onChange={handleChange('phone')}
          />
          {errors.phone && <p className="field__error">{errors.phone}</p>}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="doctor">
            Doctor <span className="field__required">*</span>
          </label>
          <select
            id="doctor"
            className={errors.doctorId ? 'input select input--error' : 'input select'}
            value={doctorId || ''}
            onChange={handleDoctorChange}
          >
            <option value="">Select a doctor...</option>
            {doctors.map((doctor) => (
              <option key={doctor.id} value={doctor.id} disabled={!doctor.available}>
                {doctor.name} — {doctor.department}
                {doctor.available ? '' : ' (not available)'}
              </option>
            ))}
          </select>
          {errors.doctorId && <p className="field__error">{errors.doctorId}</p>}
        </div>

        <div className="field-row">
          <div className="field">
            <label className="field__label" htmlFor="date">
              Date <span className="field__required">*</span>
            </label>
            <input
              id="date"
              type="date"
              className={errors.date ? 'input input--error' : 'input'}
              value={values.date}
              onChange={handleChange('date')}
            />
            {errors.date && <p className="field__error">{errors.date}</p>}
          </div>
          <div className="field">
            <label className="field__label" htmlFor="time">
              Time <span className="field__required">*</span>
            </label>
            <input
              id="time"
              type="time"
              className={errors.time ? 'input input--error' : 'input'}
              value={values.time}
              onChange={handleChange('time')}
            />
            {errors.time && <p className="field__error">{errors.time}</p>}
          </div>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="note">
            Note (optional)
          </label>
          <textarea
            id="note"
            rows={3}
            className={errors.note ? 'input textarea input--error' : 'input textarea'}
            placeholder={`Write a short note... (max ${NOTE_MAX_LENGTH} characters)`}
            value={values.note}
            onChange={handleChange('note')}
          />
          {errors.note && <p className="field__error">{errors.note}</p>}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="report">
            Report file (optional) — uncontrolled, read with useRef
          </label>
          <input id="report" type="file" className="file-input" ref={fileInputRef} />
        </div>

        <div className="appointment-form__actions">
          <Button type="submit" variant="primary">
            Book Appointment
          </Button>
          <Button type="button" variant="secondary" onClick={resetForm}>
            Reset
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default AppointmentForm;
