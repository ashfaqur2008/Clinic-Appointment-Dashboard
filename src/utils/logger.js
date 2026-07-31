/**
 * Tiny logging helper — keeps console usage in one place so it is easy
 * to swap for a real monitoring service later.
 */
export const logError = (error, info = {}) => {
  // eslint-disable-next-line no-console
  console.error('[MediCare Clinic] Error captured:', error, info);
};
