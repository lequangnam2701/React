// components/ProtectedRoute.jsx
import React, { useState, useEffect } from 'react';

const ProtectedRoute = ({ children, requiredRole = "ROLE_ADMIN" }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkUserPermission();
  }, []);

  const checkUserPermission = async () => {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        setError('Chưa đăng nhập');
        setLoading(false);
        return;
      }

      const response = await fetch('http://localhost:8001/api/users/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) throw new Error('Token không hợp lệ');

      const userData = await response.json();
      setUser(userData);

      if (userData.roleName !== requiredRole) {
        setError('Không có quyền truy cập');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  
  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Truy cập bị từ chối</h2>
        <p>{error}</p>
        <button onClick={() => window.location.href = '/login'}>
          Đăng nhập
        </button>
      </div>
    );
  }

  return user?.roleName === requiredRole ? children : null;
};

export default ProtectedRoute;