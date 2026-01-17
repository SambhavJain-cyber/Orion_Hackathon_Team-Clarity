// src/App.jsx
import React, { useState, useEffect } from 'react';
import LoginPage from './LoginPage';
import AdminDashboard from './AdminDashboard';
import StudentDashboard from './StudentDashboard';
import FacultyDashboard from './FacultyDashboard';

export default function App() {
  console.log('App component loaded');
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in (stored in localStorage)
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('currentUser');
      }
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (userData) => {
    console.log('Login attempt with data:', userData);
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Route to appropriate dashboard based on user role
  try {
    switch (user.role) {
      case 'admin':
        return <AdminDashboard user={user} onLogout={handleLogout} />;
      case 'student':
        return <StudentDashboard user={user} onLogout={handleLogout} />;
      case 'faculty':
        return <FacultyDashboard user={user} onLogout={handleLogout} />;
      default:
        console.error('Unknown user role:', user.role);
        handleLogout(); // Logout user with invalid role
        return <LoginPage onLogin={handleLogin} />;
    }
  } catch (error) {
    console.error('Error rendering dashboard:', error);
    handleLogout();
    return (
      <div className="min-h-screen bg-red-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-semibold text-red-600 mb-2">Application Error</h1>
          <p className="text-red-500 mb-4">Something went wrong. Please try logging in again.</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Reload Application
          </button>
        </div>
      </div>
    );
  }
}