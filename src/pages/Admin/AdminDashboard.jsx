import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import AdminSidebar from './components/AdminSidebar';
import AdminHeader from './components/AdminHeader';
import AdminDashboard1 from './AdminDashboard1';
import MovieManagement from './MovieManagement/MovieManagement';
import ShowingTimeManagement from './ShowingTimeManagement/ShowingTimeManagement';
import CinemaAnalyticsDashboard from './CinemaAnalyticsDashboard/CinemaAnalyticsDashboard';
import CinemaUserTable from './alluser/user';
import CinemaManager from './CinemaManager/CinemaManager';
import TheatreManager from './Theatres/TheatreManager.jsx';

// import UserManagement from './UserManagement';
// import CinemaManagement from './CinemaManagement';

const AdminDashboard  = () => {
  return (
    <ProtectedRoute requiredRole="ROLE_ADMIN">
      <div className="flex h-screen bg-gray-100">
        <AdminSidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <AdminHeader />
          <main className="flex-1 overflow-x-hidden overflow-y-auto  p-6">
            <Routes>
              {/* <Route path="/" element={<AdminDashboard1 />} /> */}
              <Route path="/movies" element={<MovieManagement />} />
              <Route path="/showing-times" element={<ShowingTimeManagement />}/>
              <Route path="/" element={<CinemaAnalyticsDashboard />} />
              <Route path="/users" element={<CinemaUserTable />} />
              <Route path="/CinemaManager" element={<CinemaManager />} />
              <Route path="/showing-times" element={<ShowingTimeManagement />}/>
              <Route path="/theatres" element={<TheatreManager />}/>
              {/* <Route path="/users" element={<UserManagement />} />
              <Route path="/cinemas" element={<CinemaManagement />} /> */}
            </Routes>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
};
export default AdminDashboard;