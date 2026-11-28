import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router';
import Login from './pages/auth/Login';
import Orders from './pages/orders/Orders';
import CreateOrderForm from './pages/orders/CreateOrderForm';
import ProtectedRoute from './components/ProtectedRoute';

function App() {

  // Auto-fullscreen throughout the entire app
  useEffect(() => {
    let isIntentionalExit = false;

    const enterFullscreen = async () => {
      try {
        if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } catch (err) {
        console.log('Fullscreen request failed:', err);
      }
    };

    // Try to enter fullscreen on any user interaction
    const handleUserInteraction = () => {
      enterFullscreen();
    };

    // Handle keyboard events - intercept Esc to prevent fullscreen exit
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (e.shiftKey && document.fullscreenElement) {
          // Shift+Esc: Exit fullscreen intentionally
          isIntentionalExit = true;
          document.exitFullscreen().catch((err) => {
            console.log('Exit fullscreen failed:', err);
          });
        } else if (document.fullscreenElement) {
          // Regular Esc: Prevent default (exiting fullscreen) but allow event to propagate
          // This allows UI elements like dialogs to still respond to Esc
          e.preventDefault();
          e.stopImmediatePropagation();

          // Manually dispatch a new Esc event that UI elements can catch
          // but won't trigger browser's fullscreen exit
          const newEvent = new KeyboardEvent('keydown', {
            key: 'Escape',
            code: 'Escape',
            keyCode: 27,
            which: 27,
            bubbles: true,
            cancelable: true,
          });
          e.target?.dispatchEvent(newEvent);
        }
      }
    };

    // Handle fullscreen exit - only re-enter if not intentional
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && !isIntentionalExit) {
        // User exited fullscreen accidentally, re-enter
        setTimeout(() => {
          enterFullscreen();
        }, 500);
      }
      // Reset flag after exit
      if (!document.fullscreenElement) {
        setTimeout(() => {
          isIntentionalExit = false;
        }, 1000);
      }
    };

    // Try to enter fullscreen immediately
    enterFullscreen();

    // Add listeners for user interactions (to trigger fullscreen if initial attempt failed)
    document.addEventListener('click', handleUserInteraction, { once: true });
    document.addEventListener('touchstart', handleUserInteraction, { once: true });

    // Add listener for keyboard events (capture phase to intercept before other handlers)
    document.addEventListener('keydown', handleKeyDown, true);

    // Add listener for fullscreen changes
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('touchstart', handleUserInteraction);
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/orders"
        element={
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders/new"
        element={
          <ProtectedRoute>
            <CreateOrderForm />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/orders" replace />} />
      <Route path="*" element={<Navigate to="/orders" replace />} />
    </Routes>
  );
}

export default App;
