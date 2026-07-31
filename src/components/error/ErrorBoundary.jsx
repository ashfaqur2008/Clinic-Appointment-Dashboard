import { Component } from 'react';
import FallbackUI from './FallbackUI.jsx';
import { logError } from '../../utils/logger.js';

/**
 * Class-based Error Boundary.
 * Catches render errors anywhere below it and shows the FallbackUI
 * instead of unmounting the whole app with a white screen.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    // Switch into the fallback UI on the next render.
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // Centralised error logging via the logger utility.
    logError(error, info);
  }

  render() {
    // Conditional rendering with a plain `if` statement.
    if (this.state.hasError) {
      return <FallbackUI error={this.state.error} />;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
