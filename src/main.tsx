import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class AppErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('OctarEng App Error Caught:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleResetData = () => {
    try {
      localStorage.removeItem('octareng_session_active');
    } catch (e) {}
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-indigo-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full p-6 sm:p-8 rounded-3xl border-2 border-pink-200 shadow-xl text-center space-y-4">
            <div className="text-5xl animate-bounce">🐙</div>
            <h2 className="text-xl font-black text-slate-800">
              Đang tải lại ứng dụng OctarEng
            </h2>
            <p className="text-sm text-slate-600 font-medium">
              Hệ thống đang cập nhật phiên bản mới nhất cho bạn. Vui lòng bấm nút bên dưới để tiếp tục học tập nhé!
            </p>
            <div className="flex flex-col gap-2 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full py-3 px-4 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-extrabold rounded-2xl shadow-md shadow-pink-200 transition-all cursor-pointer"
              >
                🔄 Tải lại trang
              </button>
              <button
                type="button"
                onClick={this.handleResetData}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-2xl transition-all cursor-pointer"
              >
                Khởi động lại phiên làm việc
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// Register Service Worker for Progressive Web App (PWA) with update check
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(reg => {
      // Check for updates
      reg.update().catch(() => {});
    }).catch(err => {
      console.log('Service Worker registration skipped:', err);
    });
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>,
);

