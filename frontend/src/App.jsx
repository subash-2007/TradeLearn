import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import LayoutShell from './components/LayoutShell';
import DashboardOverview from './components/DashboardOverview';
import TradePanel from './components/TradePanel';
import TradeHistory from './components/TradeHistory';
import Courses from './components/Courses';
import AdminConsole from './components/AdminConsole';
import AuthPage from './pages/AuthPage';

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path="/auth" element={<AuthPage />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <LayoutShell>
                <DashboardOverview />
              </LayoutShell>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <LayoutShell>
                <DashboardOverview />
              </LayoutShell>
            </ProtectedRoute>
          }
        />
        <Route
          path="/trade"
          element={
            <ProtectedRoute>
              <LayoutShell>
                <TradePanel />
              </LayoutShell>
            </ProtectedRoute>
          }
        />
        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <LayoutShell>
                <TradeHistory />
              </LayoutShell>
            </ProtectedRoute>
          }
        />
        <Route
          path="/learn"
          element={
            <ProtectedRoute>
              <LayoutShell>
                <Courses />
              </LayoutShell>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={['admin']}>
              <LayoutShell>
                <AdminConsole />
              </LayoutShell>
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);

export default App;
