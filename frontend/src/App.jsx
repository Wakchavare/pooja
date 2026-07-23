import { Navigate, Route, Routes } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import PublicStlUploadPage from './pages/PublicStlUploadPage';
import DashboardLayout from './pages/DashboardLayout';
import StlDashboardHome from './pages/StlDashboardHome';
import StlQueueDashboard from './pages/StlQueueDashboard';
import StlJobDetailPage from './pages/StlJobDetailPage';
import DailyBatchPage from './pages/DailyBatchPage';
import StlBatchListPage from './pages/StlBatchListPage';
import StlBatchDetailPage from './pages/StlBatchDetailPage';

function Protected({ children }) {
  const { user, booting } = useAuth();
  if (booting) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/app" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/stl-upload" element={<PublicStlUploadPage />} />
      <Route
        path="/app"
        element={(
          <Protected>
            <DashboardLayout />
          </Protected>
        )}
      >
        <Route index element={<StlDashboardHome />} />
        <Route path="uploads" element={<StlQueueDashboard />} />
        <Route path="uploads/:id" element={<StlJobDetailPage />} />
        <Route path="daily-batch" element={<DailyBatchPage />} />
        <Route path="batches" element={<StlBatchListPage />} />
        <Route path="batches/:id" element={<StlBatchDetailPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/app" replace />} />
    </Routes>
  );
}
