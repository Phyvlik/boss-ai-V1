import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';
import { Toaster } from './components/ui/sonner';

// Simple Error Boundary
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('React Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          backgroundColor: '#f3f4f6',
          fontFamily: 'system-ui, sans-serif',
        }}>
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h1 style={{ fontSize: '24px', color: '#dc2626', marginBottom: '1rem' }}>
              ❌ Application Error
            </h1>
            <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
              {this.state.error?.message || 'An error occurred'}
            </p>
            <details style={{ textAlign: 'left', backgroundColor: '#fff', padding: '1rem', borderRadius: '4px', border: '1px solid #e5e7eb' }}>
              <summary style={{ cursor: 'pointer', color: '#1f2937' }}>Error Details</summary>
              <pre style={{ marginTop: '0.5rem', overflow: 'auto', color: '#7f1d1d', backgroundColor: '#fee2e2', padding: '0.5rem', borderRadius: '4px' }}>
                {this.state.error?.stack}
              </pre>
            </details>
            <p style={{ marginTop: '2rem', color: '#6b7280' }}>
              Try refreshing the page or checking the browser console (F12) for details.
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
      <Toaster position="top-right" />
    </ErrorBoundary>
  </React.StrictMode>,
);