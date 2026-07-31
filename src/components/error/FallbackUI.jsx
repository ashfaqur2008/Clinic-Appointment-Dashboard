import { FiAlertTriangle } from 'react-icons/fi';
import Button from '../ui/Button.jsx';

/**
 * Fallback screen rendered by the ErrorBoundary after a crash.
 */
const FallbackUI = ({ error }) => (
  <div className="fallback">
    <div className="fallback__card">
      <div className="fallback__icon">
        <FiAlertTriangle />
      </div>
      <h1 className="fallback__title">Something went wrong</h1>
      <p className="fallback__message">
        This section could not be displayed. The rest of the page is still working.
      </p>
      {/* Conditional rendering with && — details only when an error exists */}
      {error && (
        <details className="fallback__details">
          <summary>Show error details</summary>
          <pre>{error.message}</pre>
        </details>
      )}
      <Button variant="primary" onClick={() => window.location.reload()}>
        Reload Page
      </Button>
    </div>
  </div>
);

export default FallbackUI;
