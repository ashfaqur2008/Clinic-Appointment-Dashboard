import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './components/error/ErrorBoundary.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* ErrorBoundary wraps the whole app so any render crash shows the FallbackUI */}
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
