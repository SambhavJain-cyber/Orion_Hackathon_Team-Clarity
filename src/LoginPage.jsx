// src/LoginPage.jsx
import React, { useState } from 'react';
import { User, Lock, GraduationCap, Users, Settings } from 'lucide-react';

export default function LoginPage({ onLogin }) {
  const [selectedRole, setSelectedRole] = useState('student');
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);

  // Demo credentials
  const demoUsers = {
    admin: { username: 'admin', password: 'admin123', name: 'Admin User' },
    faculty1: { username: 'faculty1', password: 'faculty123', name: 'Dr. Sachin Chavan', role: 'faculty', id: 'faculty1' },
    faculty2: { username: 'faculty2', password: 'faculty123', name: 'Dr. Priya Sharma', role: 'faculty', id: 'faculty2' },
    faculty3: { username: 'faculty3', password: 'faculty123', name: 'Prof. Rajesh Kumar', role: 'faculty', id: 'faculty3' },
    student: { username: 'student', password: 'student123', name: 'Rahul Sharma', batch: 'CSA', rollNo: '2021001' }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if it's a faculty login with specific username
    if (selectedRole === 'faculty') {
      const facultyUser = Object.values(demoUsers).find(user => 
        user.role === 'faculty' && user.username === credentials.username && user.password === credentials.password
      );
      
      if (facultyUser) {
        onLogin({
          role: 'faculty',
          ...facultyUser
        });
      } else {
        alert('Invalid faculty credentials! Use: faculty1/faculty123, faculty2/faculty123, or faculty3/faculty123');
      }
    } else {
      // Handle admin and student logins as before
      const user = demoUsers[selectedRole];
      if (credentials.username === user.username && credentials.password === user.password) {
        onLogin({
          role: selectedRole,
          ...user
        });
      } else {
        alert('Invalid credentials! Use demo credentials shown below.');
      }
    }
    
    setIsLoading(false);
  };

  const roleCards = [
    {
      id: 'admin',
      title: 'Admin Dashboard',
      icon: Settings,
      description: 'Manage timetables, users, and system settings',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'faculty',
      title: 'Faculty Portal',
      icon: GraduationCap,
      description: 'View schedule, manage classes, take attendance',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'student',
      title: 'Student Portal',
      icon: Users,
      description: 'View timetable, attendance, announcements',
      color: 'from-green-500 to-green-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">EduManage</h1>
          <p className="text-gray-600">Smart Education Management System</p>
        </div>

        {/* Role Selection */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 text-center">Select Your Role</h2>
          <div className="grid grid-cols-1 gap-3">
            {roleCards.map((role) => {
              const Icon = role.icon;
              return (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`relative p-4 rounded-xl border-2 transition-all duration-200 ${
                    selectedRole === role.id
                      ? 'border-blue-500 bg-blue-50 shadow-md scale-105'
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${role.color}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-gray-900">{role.title}</h3>
                      <p className="text-sm text-gray-600">{role.description}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Demo Credentials:</h4>
            <div className="text-xs text-gray-600 space-y-1">
              <div><strong>Admin:</strong> admin / admin123</div>
              <div><strong>Faculty 1:</strong> faculty1 / faculty123 (Dr. Sachin Chavan)</div>
              <div><strong>Faculty 2:</strong> faculty2 / faculty123 (Dr. Priya Sharma)</div>
              <div><strong>Faculty 3:</strong> faculty3 / faculty123 (Prof. Rajesh Kumar)</div>
              <div><strong>Student:</strong> student / student123</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}