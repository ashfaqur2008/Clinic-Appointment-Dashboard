/**
 * Reusable validation helpers for the appointment form.
 * Each validator returns an error string, or an empty string when valid.
 */

const PHONE_REGEX = /^\d{11}$/;
export const NOTE_MAX_LENGTH = 200;

/** Phone must be exactly 11 digits (e.g. 017XXXXXXXX). */
export const validatePhone = (phone) => {
  const trimmed = (phone ?? '').trim();
  if (!trimmed) return 'Phone number is required.';
  if (!PHONE_REGEX.test(trimmed)) return 'Enter a valid 11-digit phone number.';
  return '';
};

/**
 * Validates the whole appointment form.
 * @param {object} values - { patientName, phone, doctorId, date, time, note }
 * @returns {object} errors keyed by field name (empty object = valid)
 */
export const validateAppointment = (values) => {
  const errors = {};

  if (!values.patientName.trim()) {
    errors.patientName = 'Patient name is required.';
  }

  const phoneError = validatePhone(values.phone);
  if (phoneError) {
    errors.phone = phoneError;
  }

  if (!values.doctorId) {
    errors.doctorId = 'Please select a doctor.';
  }

  if (!values.date) {
    errors.date = 'Date is required.';
  }

  if (!values.time) {
    errors.time = 'Time is required.';
  }

  if (values.note.length > NOTE_MAX_LENGTH) {
    errors.note = `Note must be ${NOTE_MAX_LENGTH} characters or fewer.`;
  }

  return errors;
};
