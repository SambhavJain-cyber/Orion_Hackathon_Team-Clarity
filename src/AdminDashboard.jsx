// src/AdminDashboard.jsx
import React, { useState } from 'react';
import { 
  Settings, 
  Users, 
  Calendar, 
  BarChart3, 
  User,
  GraduationCap,
  Building,
  Bell,
  FileText,
  UserPlus,
  Plus,
  X
} from 'lucide-react';
import TimetableApp from './TimetableApp';

export default function AdminDashboard({ user, onLogout }) {
  const [activeSection, setActiveSection] = useState('dashboard');

  const stats = {
    totalStudents: 387,
    totalFaculty: 24,
    totalBatches: 8,
    totalRooms: 15,
    activeClasses: 45,
    pendingRequests: 3
  };

  const recentActivity = [
    { type: 'timetable', message: 'Timetable generated for Semester 3', time: '2 hours ago' },
    { type: 'user', message: 'New faculty member added: Dr. Kumar', time: '4 hours ago' },
    { type: 'class', message: 'Class cancelled: BEEE CSA 2-3 PM', time: '6 hours ago' },
    { type: 'announcement', message: 'Mid-term schedule announced', time: '1 day ago' }
  ];

  const StatCard = ({ title, value, icon: Icon, color, subtitle }) => (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <div className="flex items-center">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
      </div>
    </div>
  );

  const DashboardOverview = () => (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Welcome, {user.name}</h1>
        <p className="text-blue-100">Manage your institution's timetables and academic schedule</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          title="Total Students" 
          value={stats.totalStudents} 
          icon={Users} 
          color="bg-blue-500"
          subtitle="Across all batches"
        />
        <StatCard 
          title="Faculty Members" 
          value={stats.totalFaculty} 
          icon={GraduationCap} 
          color="bg-green-500"
          subtitle="Active teaching staff"
        />
        <StatCard 
          title="Active Batches" 
          value={stats.totalBatches} 
          icon={Calendar} 
          color="bg-purple-500"
          subtitle="Current semester"
        />
        <StatCard 
          title="Classrooms" 
          value={stats.totalRooms} 
          icon={Building} 
          color="bg-orange-500"
          subtitle="Theory + Lab rooms"
        />
        <StatCard 
          title="Scheduled Classes" 
          value={stats.activeClasses} 
          icon={Calendar} 
          color="bg-indigo-500"
          subtitle="This week"
        />
        <StatCard 
          title="Pending Requests" 
          value={stats.pendingRequests} 
          icon={Bell} 
          color="bg-red-500"
          subtitle="Need attention"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => setActiveSection('timetable')}
            className="flex flex-col items-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
          >
            <Calendar className="w-8 h-8 text-blue-600 mb-2" />
            <span className="text-sm font-medium text-blue-900">Generate Timetable</span>
          </button>
          
          <button
            onClick={() => setActiveSection('users')}
            className="flex flex-col items-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
          >
            <UserPlus className="w-8 h-8 text-green-600 mb-2" />
            <span className="text-sm font-medium text-green-900">Manage Users</span>
          </button>
          
          <button
            onClick={() => setActiveSection('reports')}
            className="flex flex-col items-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
          >
            <BarChart3 className="w-8 h-8 text-purple-600 mb-2" />
            <span className="text-sm font-medium text-purple-900">View Reports</span>
          </button>
          
          <button
            onClick={() => setActiveSection('settings')}
            className="flex flex-col items-center p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
          >
            <Settings className="w-8 h-8 text-orange-600 mb-2" />
            <span className="text-sm font-medium text-orange-900">Settings</span>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg">
              <div className={`p-2 rounded-lg ${
                activity.type === 'timetable' ? 'bg-blue-100' :
                activity.type === 'user' ? 'bg-green-100' :
                activity.type === 'class' ? 'bg-yellow-100' :
                'bg-purple-100'
              }`}>
                {activity.type === 'timetable' && <Calendar className="w-4 h-4 text-blue-600" />}
                {activity.type === 'user' && <Users className="w-4 h-4 text-green-600" />}
                {activity.type === 'class' && <Bell className="w-4 h-4 text-yellow-600" />}
                {activity.type === 'announcement' && <FileText className="w-4 h-4 text-purple-600" />}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">{activity.message}</p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const UserManagement = () => {
    const [showAddUserModal, setShowAddUserModal] = useState(false);
    const [showUserList, setShowUserList] = useState({ type: '', show: false });

    const handleAddUser = () => {
      setShowAddUserModal(true);
    };

    const handleManageUsers = (userType) => {
      setShowUserList({ type: userType, show: true });
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">User Management</h2>
          <button 
            onClick={handleAddUser}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add User
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Students</h3>
            <div className="text-3xl font-bold text-blue-600 mb-2">{stats.totalStudents}</div>
            <p className="text-sm text-gray-600">Active students across all batches</p>
            <button 
              onClick={() => handleManageUsers('students')}
              className="mt-4 w-full py-2 px-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100"
            >
              Manage Students
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Faculty</h3>
            <div className="text-3xl font-bold text-green-600 mb-2">{stats.totalFaculty}</div>
            <p className="text-sm text-gray-600">Teaching staff members</p>
            <button 
              onClick={() => handleManageUsers('faculty')}
              className="mt-4 w-full py-2 px-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100"
            >
              Manage Faculty
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Admins</h3>
            <div className="text-3xl font-bold text-purple-600 mb-2">3</div>
            <p className="text-sm text-gray-600">System administrators</p>
            <button 
              onClick={() => handleManageUsers('admins')}
              className="mt-4 w-full py-2 px-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100"
            >
              Manage Admins
            </button>
          </div>
        </div>

        {/* Add User Modal */}
        {showAddUserModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Add New User</h3>
                  <button
                    onClick={() => setShowAddUserModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="p-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">User Type</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    <option>Student</option>
                    <option>Faculty</option>
                    <option>Admin</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter full name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter email address"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Batch/Department</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter batch or department"
                  />
                </div>
                
                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setShowAddUserModal(false)}
                    className="flex-1 py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      // Add user logic here
                      alert('User added successfully!');
                      setShowAddUserModal(false);
                    }}
                    className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg"
                  >
                    Add User
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* User List Modal */}
        {showUserList.show && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Manage {showUserList.type.charAt(0).toUpperCase() + showUserList.type.slice(1)}
                  </h3>
                  <button
                    onClick={() => setShowUserList({ type: '', show: false })}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <div key={item} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">
                          {showUserList.type === 'students' ? `Student ${item}` : 
                           showUserList.type === 'faculty' ? `Dr. Faculty ${item}` : 
                           `Admin ${item}`}
                        </div>
                        <div className="text-sm text-gray-600">
                          {showUserList.type === 'students' ? `Roll: 2021${String(item).padStart(3, '0')}` : 
                           `ID: ${showUserList.type.toUpperCase()}${String(item).padStart(3, '0')}`}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200">
                          Edit
                        </button>
                        <button className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200">
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const Reports = () => {
    const [selectedReport, setSelectedReport] = useState('utilization');
    const [dateRange, setDateRange] = useState('week');

    const handleExportReport = () => {
      alert('Report exported successfully! Check your downloads folder.');
    };

    const handleGenerateReport = () => {
      alert('Custom report generated successfully!');
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Reports & Analytics</h2>
          <div className="flex space-x-3">
            <select 
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="semester">This Semester</option>
            </select>
            <button 
              onClick={handleExportReport}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Export PDF
            </button>
          </div>
        </div>

        {/* Report Type Selector */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex space-x-4 mb-4">
            <button
              onClick={() => setSelectedReport('utilization')}
              className={`px-4 py-2 rounded-lg font-medium ${
                selectedReport === 'utilization'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Room Utilization
            </button>
            <button
              onClick={() => setSelectedReport('faculty')}
              className={`px-4 py-2 rounded-lg font-medium ${
                selectedReport === 'faculty'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Faculty Workload
            </button>
            <button
              onClick={() => setSelectedReport('attendance')}
              className={`px-4 py-2 rounded-lg font-medium ${
                selectedReport === 'attendance'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Attendance Reports
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {selectedReport === 'utilization' && (
            <>
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Room Utilization</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Theory Rooms</span>
                    <span className="text-sm font-medium text-gray-900">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Lab Rooms</span>
                    <span className="text-sm font-medium text-gray-900">72%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '72%' }}></div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Seminar Halls</span>
                    <span className="text-sm font-medium text-gray-900">60%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Peak Usage Hours</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">9:00 - 10:00 AM</span>
                    <span className="text-sm font-medium text-green-600">High</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">10:00 - 11:00 AM</span>
                    <span className="text-sm font-medium text-green-600">High</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">11:00 - 12:00 PM</span>
                    <span className="text-sm font-medium text-yellow-600">Medium</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">2:00 - 3:00 PM</span>
                    <span className="text-sm font-medium text-green-600">High</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">4:00 - 5:00 PM</span>
                    <span className="text-sm font-medium text-red-600">Low</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {selectedReport === 'faculty' && (
            <>
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Faculty Workload</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Average Hours/Week</span>
                    <span className="text-sm font-medium text-gray-900">18.5</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Max Workload</span>
                    <span className="text-sm font-medium text-gray-900">24 hrs</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Min Workload</span>
                    <span className="text-sm font-medium text-gray-900">12 hrs</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Optimal Range</span>
                    <span className="text-sm font-medium text-green-600">16-20 hrs</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Faculty Distribution</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Computer Science</span>
                    <span className="text-sm font-medium text-gray-900">8 faculty</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Electronics</span>
                    <span className="text-sm font-medium text-gray-900">6 faculty</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Mathematics</span>
                    <span className="text-sm font-medium text-gray-900">4 faculty</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Physics</span>
                    <span className="text-sm font-medium text-gray-900">3 faculty</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Others</span>
                    <span className="text-sm font-medium text-gray-900">3 faculty</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {selectedReport === 'attendance' && (
            <>
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Batch-wise Attendance</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">CSA Batch</span>
                    <span className="text-sm font-medium text-green-600">89%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '89%' }}></div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">CSB Batch</span>
                    <span className="text-sm font-medium text-green-600">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">ECA Batch</span>
                    <span className="text-sm font-medium text-yellow-600">78%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject-wise Attendance</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Data Structures</span>
                    <span className="text-sm font-medium text-green-600">92%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Database Systems</span>
                    <span className="text-sm font-medium text-green-600">88%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Operating Systems</span>
                    <span className="text-sm font-medium text-yellow-600">82%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Mathematics</span>
                    <span className="text-sm font-medium text-green-600">90%</span>
                  </div>
                </div>
                <button
                  onClick={handleGenerateReport}
                  className="mt-4 w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Generate Detailed Report
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'timetable', label: 'Timetable Management', icon: Calendar },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar Navigation */}
        <div className="w-64 bg-white shadow-sm border-r border-gray-200">
          <div className="p-6">
            <div className="flex items-center space-x-2">
              <GraduationCap className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">EduManage</span>
            </div>
            <p className="text-sm text-gray-600 mt-1">Admin Panel</p>
          </div>
          
          <nav className="px-4 pb-4">
            <div className="space-y-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeSection === item.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="bg-white shadow-sm border-b border-gray-200">
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setActiveSection('dashboard')}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                      activeSection === 'dashboard' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span className="text-sm font-medium">Dashboard</span>
                  </button>
                  <div>
                    <h1 className="text-xl font-semibold text-gray-900">
                      {navigationItems.find(item => item.id === activeSection)?.label || 'Dashboard'}
                    </h1>
                    <p className="text-sm text-gray-600">
                      {activeSection === 'dashboard' && 'Overview of your educational institution'}
                      {activeSection === 'timetable' && 'Generate and manage class schedules'}
                      {activeSection === 'users' && 'Manage students, faculty, and administrators'}
                      {activeSection === 'reports' && 'View analytics and generate reports'}
                      {activeSection === 'settings' && 'Configure system settings'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
                >
                  <User className="w-5 h-5 mr-2" />
                  {user.name}
                </button>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-6">
            {activeSection === 'dashboard' && <DashboardOverview />}
            {activeSection === 'timetable' && (
              <div className="bg-white rounded-lg shadow-sm">
                <TimetableApp />
              </div>
            )}
            {activeSection === 'users' && <UserManagement />}
            {activeSection === 'reports' && <Reports />}
            {activeSection === 'settings' && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Academic Settings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Academic Year</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                        <option>2024-2025</option>
                        <option>2025-2026</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Current Semester</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                        <option>Semester 1</option>
                        <option>Semester 2</option>
                        <option>Semester 3</option>
                        <option>Semester 4</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Class Duration (minutes)</label>
                      <input
                        type="number"
                        defaultValue="60"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Break Duration (minutes)</label>
                      <input
                        type="number"
                        defaultValue="15"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <button 
                    onClick={() => alert('Academic settings saved successfully!')}
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Save Academic Settings
                  </button>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Timetable Constraints</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Allow back-to-back lab sessions</span>
                      <input type="checkbox" className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Enforce lunch break</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Allow Saturday classes</span>
                      <input type="checkbox" className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Maximum consecutive classes</span>
                      <select className="px-2 py-1 border border-gray-300 rounded">
                        <option>3</option>
                        <option>4</option>
                        <option>5</option>
                      </select>
                    </div>
                  </div>
                  <button 
                    onClick={() => alert('Constraint settings saved successfully!')}
                    className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Save Constraints
                  </button>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Settings</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Email notifications for timetable changes</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">SMS alerts for class cancellations</span>
                      <input type="checkbox" className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Daily digest reports</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                  </div>
                  <button 
                    onClick={() => alert('Notification settings saved successfully!')}
                    className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    Save Notifications
                  </button>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">System Backup</h3>
                  <div className="flex space-x-4">
                    <button 
                      onClick={() => alert('Backup created successfully!')}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Create Backup
                    </button>
                    <button 
                      onClick={() => alert('Please select a backup file to restore.')}
                      className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                    >
                      Restore Backup
                    </button>
                    <button 
                      onClick={() => alert('System data exported successfully!')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      Export Data
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}