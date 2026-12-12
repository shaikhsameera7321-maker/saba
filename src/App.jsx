import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/layout/ProtectedRoute.jsx';
import DashboardLayout from './components/layout/DashboardLayout.jsx';
import Login from './pages/auth/Login.jsx';
import Signup from './pages/auth/Signup.jsx';
import EmployeeDashboard from './pages/employee/EmployeeDashboard.jsx';
import SubmitRequest from './pages/employee/SubmitRequest.jsx';
import MyRequests from './pages/employee/MyRequests.jsx';
import RequestDetails from './pages/employee/RequestDetails.jsx';
import ManagerDashboard from './pages/manager/ManagerDashboard.jsx';
import PendingApprovals from './pages/manager/PendingApprovals.jsx';
import ReviewRequest from './pages/manager/ReviewRequest.jsx';
import TeamRequests from './pages/manager/TeamRequests.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import ManageEmployees from './pages/admin/ManageEmployees.jsx';
import ManageDepartments from './pages/admin/ManageDepartments.jsx';
import Analytics from './pages/admin/Analytics.jsx';
import Notifications from './pages/Notifications.jsx';
import NotFound from './pages/NotFound.jsx';
import { useAuth } from './hooks/useAuth.js';
import { getDashboardPath } from './utils/roleHelpers.js';

export default function App() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route element={<ProtectedRoute />}><Route element={<DashboardLayout />}>
        <Route path="/employee" element={<ProtectedRoute allowedRoles={['Employee']} />}><Route index element={<EmployeeDashboard />} /><Route path="submit" element={<SubmitRequest />} /><Route path="requests" element={<MyRequests />} /></Route>
        <Route path="/manager" element={<ProtectedRoute allowedRoles={['Manager']} />}><Route index element={<ManagerDashboard />} /><Route path="approvals" element={<PendingApprovals />} /><Route path="review/:id" element={<ReviewRequest />} /><Route path="team" element={<TeamRequests />} /></Route>
        <Route path="/admin" element={<ProtectedRoute allowedRoles={['Admin']} />}><Route index element={<AdminDashboard />} /><Route path="employees" element={<ManageEmployees />} /><Route path="departments" element={<ManageDepartments />} /><Route path="analytics" element={<Analytics />} /></Route>
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/requests/:id" element={<RequestDetails />} />
      </Route></Route>
      <Route path="/" element={<Navigate to={user ? getDashboardPath(user.role) : '/login'} replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
