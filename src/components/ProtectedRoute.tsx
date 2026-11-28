import { Navigate } from 'react-router';
import { useCurrentWorker } from '../lib/queries';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { data: worker, isPending } = useCurrentWorker({ retry: false });

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center" role="status" aria-label="Checking login">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  if (!worker) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
