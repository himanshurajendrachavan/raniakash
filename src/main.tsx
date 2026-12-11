import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Prevent third-party browser extensions (e.g., MetaMask inpage.js) injected into
// iframe previews from surfacing unrelated extension connection errors in the app.
const isExtensionError = (source?: string, stack?: string, message?: string) => {
  const combined = `${source || ''} ${stack || ''}`;
  return (
    combined.includes('chrome-extension://') ||
    combined.includes('moz-extension://') ||
    (message || '').includes('Failed to connect to MetaMask')
  );
};

window.addEventListener(
  'error',
  (event) => {
    if (isExtensionError(event.filename, event.error?.stack, event.message)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true
);

window.addEventListener(
  'unhandledrejection',
  (event) => {
    const reason = event.reason as {message?: string; stack?: string} | string | undefined;
    const msg = typeof reason === 'string' ? reason : reason?.message;
    const stack = typeof reason === 'object' ? reason?.stack : '';
    if (isExtensionError('', stack, msg)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true
);

createRoot(document.getElementById('root')!).render(<App />);
