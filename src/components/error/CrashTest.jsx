import { useState } from 'react';
import Button from '../ui/Button.jsx';

/**
 * Crash Test button — intentionally throws during render so the
 * ErrorBoundary can demonstrate its FallbackUI.
 */
const CrashTest = () => {
  const [shouldCrash, setShouldCrash] = useState(false);

  // Throwing during render is what Error Boundaries catch
  // (they do NOT catch errors thrown inside event handlers).
  if (shouldCrash) {
    throw new Error('Crash Test: intentional error thrown to demo the Error Boundary.');
  }

  return (
    <Button variant="danger" onClick={() => setShouldCrash(true)}>
      Crash Test
    </Button>
  );
};

export default CrashTest;
