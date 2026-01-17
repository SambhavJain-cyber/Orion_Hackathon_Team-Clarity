// src/StudentDashboard.jsx
import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  Users, 
  MapPin, 
  Bell, 
  BarChart3, 
  User,
  ChevronRight,
  ChevronDown,
  X,
  CheckCircle,
  AlertCircle,
  Filter
} from 'lucide-react';

export default function StudentDashboard({ user, onLogout }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedTab, setSelectedTab] = useState('home');
  
  // Helper function to get current day
  const getCurrentDay = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[currentTime.getDay()];
  };
  
  const [selectedDay, setSelectedDay] = useState(() => getCurrentDay());
  const [viewMode, setViewMode] = useState('daily');
  const [expandedAnnouncements, setExpandedAnnouncements] = useState({});
  const [announcementFilter, setAnnouncementFilter] = useState('all');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  
  // Campus map state - moved to parent to persist across re-renders
  const [selectedLocation, setSelectedLocation] = useState(null);

  // Debug effect to track selectedLocation changes
  useEffect(() => {
    if (selectedLocation) {
      console.log('selectedLocation changed to:', selectedLocation.name, 'at', new Date().toLocaleTimeString());
    }
  }, [selectedLocation]);

  useEffect(() => {
    // Update time less frequently to reduce re-renders
    const timer = setInterval(() => setCurrentTime(new Date()), 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  // Close filter dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showFilterDropdown && !event.target.closest('.relative')) {
        setShowFilterDropdown(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showFilterDropdown]);

  // Complete week timetable data
  const timetable = {
    'Mon': [
      { time: '09:00-10:00', subject: 'DSA', type: 'Theory', room: 'LR-12', teacher: 'Dr. Chavan' },
      { time: '10:00-11:00', subject: 'BEEE', type: 'Theory', room: 'LR-13', teacher: 'Dr. Kumar' },
      { time: '11:00-12:00', subject: 'MATHS', type: 'Theory', room: 'LR-14', teacher: 'Dr. Sharma' },
      { time: '12:00-13:00', subject: 'LUNCH', type: 'Break', room: 'Cafeteria', teacher: '' },
      { time: '14:00-15:00', subject: 'PHYSICS', type: 'Lab', room: 'PHY-LAB', teacher: 'Dr. Verma' },
      { time: '15:00-16:00', subject: 'ENGLISH', type: 'Theory', room: 'LR-15', teacher: 'Prof. Singh' }
    ],
    'Tue': [
      { time: '09:00-10:00', subject: 'DBMS', type: 'Theory', room: 'LR-12', teacher: 'Dr. Patel' },
      { time: '10:00-11:00', subject: 'OS', type: 'Theory', room: 'LR-13', teacher: 'Dr. Mehta' },
      { time: '11:00-12:00', subject: 'DSA', type: 'Lab', room: 'CS-LAB', teacher: 'Dr. Chavan' },
      { time: '12:00-13:00', subject: 'LUNCH', type: 'Break', room: 'Cafeteria', teacher: '' },
      { time: '14:00-15:00', subject: 'DCCA', type: 'Theory', room: 'LR-14', teacher: 'Dr. Inje' },
      { time: '15:00-16:00', subject: 'BEEE', type: 'Lab', room: 'EE-LAB', teacher: 'Dr. Kumar' }
    ],
    'Wed': [
      { time: '09:00-10:00', subject: 'MATHS', type: 'Theory', room: 'LR-12', teacher: 'Dr. Sharma' },
      { time: '10:00-11:00', subject: 'DSA', type: 'Theory', room: 'LR-13', teacher: 'Dr. Chavan' },
      { time: '11:00-12:00', subject: 'PHYSICS', type: 'Theory', room: 'LR-14', teacher: 'Dr. Verma' },
      { time: '12:00-13:00', subject: 'LUNCH', type: 'Break', room: 'Cafeteria', teacher: '' },
      { time: '14:00-15:00', subject: 'DBMS', type: 'Lab', room: 'CS-LAB', teacher: 'Dr. Patel' },
      { time: '15:00-16:00', subject: 'OS', type: 'Lab', room: 'CS-LAB', teacher: 'Dr. Mehta' }
    ],
    'Thu': [
      { time: '09:00-10:00', subject: 'ENGLISH', type: 'Theory', room: 'LR-12', teacher: 'Prof. Singh' },
      { time: '10:00-11:00', subject: 'DCCA', type: 'Theory', room: 'LR-13', teacher: 'Dr. Inje' },
      { time: '11:00-12:00', subject: 'BEEE', type: 'Theory', room: 'LR-14', teacher: 'Dr. Kumar' },
      { time: '12:00-13:00', subject: 'LUNCH', type: 'Break', room: 'Cafeteria', teacher: '' },
      { time: '14:00-15:00', subject: 'MATHS', type: 'Lab', room: 'MATH-LAB', teacher: 'Dr. Sharma' },
      { time: '15:00-16:00', subject: 'PHYSICS', type: 'Lab', room: 'PHY-LAB', teacher: 'Dr. Verma' }
    ],
    'Fri': [
      { time: '09:00-10:00', subject: 'OS', type: 'Theory', room: 'LR-12', teacher: 'Dr. Mehta' },
      { time: '10:00-11:00', subject: 'DSA', type: 'Theory', room: 'LR-13', teacher: 'Dr. Chavan' },
      { time: '11:00-12:00', subject: 'DBMS', type: 'Theory', room: 'LR-14', teacher: 'Dr. Patel' },
      { time: '12:00-13:00', subject: 'LUNCH', type: 'Break', room: 'Cafeteria', teacher: '' },
      { time: '14:00-15:00', subject: 'ENGLISH', type: 'Lab', room: 'LANG-LAB', teacher: 'Prof. Singh' },
      { time: '15:00-16:00', subject: 'DCCA', type: 'Lab', room: 'EE-LAB', teacher: 'Dr. Inje' }
    ],
    'Sat': [
      { time: '09:00-10:00', subject: 'PROJECT', type: 'Work', room: 'CS-LAB', teacher: 'Dr. Chavan' },
      { time: '10:00-11:00', subject: 'PROJECT', type: 'Work', room: 'CS-LAB', teacher: 'Dr. Chavan' },
      { time: '11:00-12:00', subject: 'SEMINAR', type: 'Presentation', room: 'SEMINAR-HALL', teacher: 'Various' }
    ]
  };

  const upcomingClass = {
    subject: 'DSA',
    type: 'Theory',
    time: '11:00 AM',
    room: 'Room 405',
    teacher: 'Dr. Chavan',
    batch: user.batch
  };

  const announcements = [
    {
      id: 1,
      title: 'Mid-term Exams Schedule Released',
      content: 'Mid-term examinations will begin from 15th October. Check your individual schedules.',
      date: '2025-09-25',
      type: 'exam',
      batch: 'All'
    },
    {
      id: 2,
      title: 'DSA Assignment Due',
      content: 'Submit your Data Structures assignment by Monday 3 PM.',
      date: '2025-09-27',
      type: 'assignment',
      batch: user.batch
    },
    {
      id: 3,
      title: 'Faculty Meeting - Classes Suspended',
      content: 'All classes after 2 PM are cancelled today due to faculty meeting.',
      date: '2025-09-28',
      type: 'info',
      batch: 'All'
    }
  ];

  const attendance = {
    overall: 87,
    subjects: [
      { name: 'DSA', attended: 18, total: 20, percentage: 90 },
      { name: 'BEEE', attended: 16, total: 19, percentage: 84 },
      { name: 'MATHS', attended: 17, total: 18, percentage: 94 },
      { name: 'PHYSICS', attended: 15, total: 18, percentage: 83 },
      { name: 'DBMS', attended: 14, total: 16, percentage: 88 }
    ]
  };

  const todaySchedule = timetable[getCurrentDay()] || [];

  // Filter announcements based on selected filter
  const filteredAnnouncements = announcements.filter(announcement => {
    if (announcementFilter === 'all') return true;
    return announcement.type === announcementFilter;
  });

  const WeeklyTimetable = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const selectedSchedule = timetable[selectedDay] || [];

    // Handler for day selection with proper state update
    const handleDaySelect = (day) => {
      setSelectedDay(day);
    };

    // Handler for view mode toggle with proper state update
    const handleViewModeChange = (mode) => {
      setViewMode(mode);
    };

    return (
      <div className="bg-white rounded-lg p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Timetable</h3>
          <div className="flex space-x-2">
            <button
              onClick={() => handleViewModeChange('daily')}
              className={`px-3 py-1 text-xs rounded-full transition-colors duration-200 ${
                viewMode === 'daily' 
                  ? 'bg-blue-500 text-white shadow-sm' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Daily
            </button>
            <button
              onClick={() => handleViewModeChange('weekly')}
              className={`px-3 py-1 text-xs rounded-full transition-colors duration-200 ${
                viewMode === 'weekly' 
                  ? 'bg-blue-500 text-white shadow-sm' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Weekly
            </button>
          </div>
        </div>
        
        {viewMode === 'daily' ? (
          <>
            {/* Day Selector */}
            <div className="flex space-x-1 mb-4 overflow-x-auto">
              {days.map(day => (
                <button
                  key={day}
                  onClick={() => handleDaySelect(day)}
                  className={`flex-shrink-0 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    selectedDay === day
                      ? 'bg-blue-500 text-white shadow-md transform scale-105'
                      : day === getCurrentDay()
                      ? 'bg-blue-100 text-blue-800 border border-blue-300 hover:bg-blue-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-102'
                  }`}
                >
                  {day}
                  {day === getCurrentDay() && <span className="ml-1 text-xs">(Today)</span>}
                </button>
              ))}
            </div>

            {/* Selected Day Schedule */}
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-700 mb-2">
                Schedule for {selectedDay === getCurrentDay() ? 'Today' : selectedDay}
                <span className="ml-2 text-gray-500">
                  ({selectedSchedule.length - 1} classes)
                </span>
              </div>
              
              {selectedSchedule.length > 0 ? (
                selectedSchedule.map((slot, index) => (
                  <div key={index} className={`p-3 rounded-lg border-l-4 ${
                    slot.subject === 'LUNCH' 
                      ? 'bg-yellow-50 border-yellow-400' 
                      : slot.type === 'Lab'
                      ? 'bg-purple-50 border-purple-400'
                      : slot.type === 'Work'
                      ? 'bg-green-50 border-green-400'
                      : slot.type === 'Presentation'
                      ? 'bg-orange-50 border-orange-400'
                      : 'bg-blue-50 border-blue-400'
                  }`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-gray-900">{slot.subject}</div>
                        <div className="text-sm text-gray-600">{slot.time} • {slot.room}</div>
                        {slot.teacher && <div className="text-xs text-gray-500">{slot.teacher}</div>}
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        slot.type === 'Lab' 
                          ? 'bg-purple-100 text-purple-800'
                          : slot.type === 'Break'
                          ? 'bg-yellow-100 text-yellow-800'
                          : slot.type === 'Work'
                          ? 'bg-green-100 text-green-800'
                          : slot.type === 'Presentation'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {slot.type}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <div>No classes scheduled for {selectedDay}</div>
                </div>
              )}
            </div>
          </>
        ) : (
          /* Weekly Grid View */
          <div className="overflow-x-auto">
            <div className="min-w-full">
              <div className="grid grid-cols-6 gap-2 mb-2">
                {days.map(day => (
                  <div key={day} className={`text-center p-2 text-sm font-medium rounded ${
                    day === getCurrentDay() ? 'bg-blue-100 text-blue-800' : 'bg-gray-50 text-gray-700'
                  }`}>
                    {day}
                    {day === getCurrentDay() && <div className="text-xs text-blue-600">Today</div>}
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-6 gap-2">
                {days.map(day => (
                  <div key={day} className="space-y-1">
                    {(timetable[day] || []).map((slot, index) => (
                      <div key={index} className={`p-2 rounded text-xs ${
                        slot.subject === 'LUNCH' 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : slot.type === 'Lab'
                          ? 'bg-purple-100 text-purple-800'
                          : slot.type === 'Work'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        <div className="font-medium truncate">{slot.subject}</div>
                        <div className="text-xs opacity-75">{slot.time.split('-')[0]}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const AttendanceView = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-lg p-4 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-4">Overall Attendance</h3>
        <div className="text-center">
          <div className="text-4xl font-bold text-blue-600 mb-2">{attendance.overall}%</div>
          <div className="text-gray-600">Total Attendance</div>
          <div className={`mt-2 text-sm ${
            attendance.overall >= 85 ? 'text-green-600' : 
            attendance.overall >= 75 ? 'text-yellow-600' : 'text-red-600'
          }`}>
            {attendance.overall >= 85 ? 'Excellent' : 
             attendance.overall >= 75 ? 'Good' : 'Needs Improvement'}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-4">Subject-wise Attendance</h3>
        <div className="space-y-3">
          {attendance.subjects.map((subject, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="font-medium text-gray-900">{subject.name}</div>
                  <div className="text-sm text-gray-600">{subject.attended}/{subject.total} classes</div>
                </div>
                <div className="text-right">
                  <div className={`font-semibold ${
                    subject.percentage >= 85 ? 'text-green-600' : 
                    subject.percentage >= 75 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {subject.percentage}%
                  </div>
                  {subject.percentage < 75 && (
                    <div className="text-xs text-red-500">Need {Math.ceil((0.75 * subject.total - subject.attended) / 0.25)} more</div>
                  )}
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div 
                  className={`h-2 rounded-full ${
                    subject.percentage >= 85 ? 'bg-green-500' : 
                    subject.percentage >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${subject.percentage}%` }}
                ></div>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => alert(`${subject.name} attendance details:\n- Classes attended: ${subject.attended}\n- Total classes: ${subject.total}\n- Percentage: ${subject.percentage}%\n- Status: ${subject.percentage >= 75 ? 'Good' : 'Below requirement'}`)}
                  className="text-xs text-blue-600 hover:text-blue-800"
                >
                  View Details
                </button>
                <button
                  onClick={() => alert(`Attendance goal set for ${subject.name}! You'll be notified when you're close to the target.`)}
                  className="text-xs text-green-600 hover:text-green-800"
                >
                  Set Goal
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Attendance Insights */}
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">Attendance Insights</h4>
          <div className="space-y-1 text-sm text-blue-800">
            <div>• Best subject: MATHS (94%)</div>
            <div>• Need improvement: PHYSICS (83%)</div>
            <div>• Classes to attend this week: {todaySchedule.length - 1}</div>
          </div>
          <button
            onClick={() => alert('Weekly attendance reminder enabled! You\'ll receive notifications about upcoming classes.')}
            className="mt-2 text-xs text-blue-700 hover:text-blue-900 underline"
          >
            Enable Weekly Reminders
          </button>
        </div>
      </div>
    </div>
  );

  const CampusMap = () => {
    // Use parent state instead of local state to persist across re-renders

    const locations = [
      { id: 'library', name: 'Library', floor: 'Ground Floor', color: 'blue', hours: '8:00 AM - 8:00 PM', description: 'Study hall with 200+ books and digital resources' },
      { id: 'cafeteria', name: 'Cafeteria', floor: '1st Floor', color: 'green', hours: '8:00 AM - 6:00 PM', description: 'Food court with variety of meals and snacks' },
      { id: 'cs-labs', name: 'CS Labs', floor: '2nd Floor', color: 'purple', hours: '9:00 AM - 5:00 PM', description: '4 computer labs with latest software and hardware' },
      { id: 'admin', name: 'Admin', floor: '3rd Floor', color: 'orange', hours: '9:00 AM - 4:00 PM', description: 'Administrative offices and student services' }
    ];

    return (
      <div className="bg-white rounded-lg p-4 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-4">Campus Map & Directory</h3>
        <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-lg h-64 flex items-center justify-center mb-4">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-blue-500 mx-auto mb-2" />
            <div className="text-gray-700 font-medium">Interactive Campus Map</div>
            <div className="text-sm text-gray-500 mt-1">Tap locations below for details</div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {locations.map((location) => (
            <button
              key={location.id}
              onClick={() => setSelectedLocation(location)}
              className={`p-3 bg-${location.color}-50 rounded-lg text-center hover:bg-${location.color}-100 transition-colors`}
            >
              <div className={`font-medium text-${location.color}-900`}>{location.name}</div>
              <div className={`text-sm text-${location.color}-700`}>{location.floor}</div>
            </button>
          ))}
        </div>

        {/* Location Details Modal */}
        {selectedLocation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-sm w-full">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">{selectedLocation.name}</h3>
                  <button
                    onClick={() => setSelectedLocation(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-700">Location: </span>
                    <span className="text-sm text-gray-600">{selectedLocation.floor}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700">Hours: </span>
                    <span className="text-sm text-gray-600">{selectedLocation.hours}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700">Description: </span>
                    <span className="text-sm text-gray-600">{selectedLocation.description}</span>
                  </div>
                </div>
                
                <div className="mt-6 flex space-x-3">
                  <button
                    onClick={() => {
                      alert('Navigation started! Follow the blue path.');
                      setSelectedLocation(null);
                    }}
                    className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Get Directions
                  </button>
                  <button
                    onClick={() => setSelectedLocation(null)}
                    className="flex-1 py-2 px-4 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setSelectedTab('home')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  selectedTab === 'home' 
                    ? 'bg-blue-100 text-blue-800' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span className="text-sm font-medium">Dashboard</span>
              </button>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">Student Portal</h1>
                <p className="text-sm text-gray-600">{user.name} • {user.batch}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="p-2 text-gray-500 hover:text-gray-700"
            >
              <User className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {selectedTab === 'home' && (
        <div className="p-4 space-y-4">
          {/* Current Time */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-4">
            <div className="text-center">
              <div className="text-2xl font-bold">
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
              <div className="text-blue-100">
                {currentTime.toLocaleDateString([], { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
            </div>
          </div>

          {/* Live Timetable */}
          <WeeklyTimetable />

          {/* Upcoming Class */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">Upcoming Class</h3>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold text-green-900">LEC - {upcomingClass.subject}</div>
                  <div className="text-sm text-green-700 mt-1">
                    Today {upcomingClass.time}
                  </div>
                  <div className="text-sm text-green-600">{upcomingClass.room}</div>
                </div>
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-sm text-center">
              <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{attendance.overall}%</div>
              <div className="text-sm text-gray-600">Attendance</div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm text-center">
              <Calendar className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {todaySchedule.filter(slot => slot.subject !== 'LUNCH').length}
              </div>
              <div className="text-sm text-gray-600">Classes Today</div>
            </div>
          </div>

          {/* Weekly Summary */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">This Week's Overview</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="text-xl font-bold text-blue-600">
                  {Object.values(timetable).reduce((total, day) => 
                    total + day.filter(slot => slot.subject !== 'LUNCH').length, 0
                  )}
                </div>
                <div className="text-xs text-blue-800">Total Classes</div>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="text-xl font-bold text-purple-600">
                  {Object.values(timetable).reduce((total, day) => 
                    total + day.filter(slot => slot.type === 'Lab').length, 0
                  )}
                </div>
                <div className="text-xs text-purple-800">Lab Sessions</div>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="text-xl font-bold text-green-600">6</div>
                <div className="text-xs text-green-800">Subjects</div>
              </div>
            </div>
          </div>

          {/* Announcements */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">Recent Announcements</h3>
            <div className="space-y-3">
              {announcements.slice(0, 3).map((announcement) => (
                <div key={announcement.id} className="border-l-4 border-blue-400 bg-blue-50 p-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{announcement.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{announcement.content}</p>
                      <div className="flex items-center mt-2 text-xs text-gray-500">
                        <span>{announcement.date}</span>
                        <span className="mx-2">•</span>
                        <span>{announcement.batch}</span>
                      </div>
                    </div>
                    <Bell className="w-4 h-4 text-blue-600 ml-2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'attendance' && (
        <div className="p-4">
          <AttendanceView />
        </div>
      )}

      {selectedTab === 'map' && (
        <div className="p-4">
          <CampusMap />
        </div>
      )}

      {selectedTab === 'announcements' && (
        <div className="p-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">
                {announcementFilter === 'all' ? 'All Announcements' : 
                 announcementFilter === 'exam' ? 'Exam Announcements' :
                 announcementFilter === 'assignment' ? 'Assignment Announcements' :
                 'Info Announcements'}
                <span className="ml-2 text-sm text-gray-500">({filteredAnnouncements.length})</span>
              </h3>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => alert('Notifications enabled! You\'ll receive alerts for new announcements.')}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  Enable Notifications
                </button>
                <div className="relative">
                  <button
                    onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                    className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-300 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <Filter className="w-4 h-4" />
                    <span>Filter</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${showFilterDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {showFilterDropdown && (
                    <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                      <div className="py-1">
                        {[
                          { value: 'all', label: 'All Announcements', count: announcements.length },
                          { value: 'exam', label: 'Exams', count: announcements.filter(a => a.type === 'exam').length },
                          { value: 'assignment', label: 'Assignments', count: announcements.filter(a => a.type === 'assignment').length },
                          { value: 'info', label: 'Information', count: announcements.filter(a => a.type === 'info').length }
                        ].map((option) => (
                          <button
                            key={option.value}
                            onClick={() => {
                              setAnnouncementFilter(option.value);
                              setShowFilterDropdown(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between ${
                              announcementFilter === option.value ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
                            }`}
                          >
                            <span>{option.label}</span>
                            <span className="text-xs text-gray-500">({option.count})</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="space-y-4">
              {filteredAnnouncements.length > 0 ? filteredAnnouncements.map((announcement) => (
                  <div key={announcement.id} className={`border-l-4 p-4 rounded-lg ${
                    announcement.type === 'exam' ? 'border-red-400 bg-red-50' :
                    announcement.type === 'assignment' ? 'border-yellow-400 bg-yellow-50' :
                    'border-blue-400 bg-blue-50'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <h4 className="font-medium text-gray-900">{announcement.title}</h4>
                          <span className={`ml-2 text-xs px-2 py-1 rounded-full ${
                            announcement.type === 'exam' ? 'bg-red-100 text-red-800' :
                            announcement.type === 'assignment' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {announcement.type}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{announcement.content}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-xs text-gray-500">
                            <span>{announcement.date}</span>
                            <span className="mx-2">•</span>
                            <span>Batch: {announcement.batch}</span>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => {
                                if (announcement.type === 'assignment') {
                                  alert('Reminder set! You\'ll be notified 1 day before the deadline.');
                                } else if (announcement.type === 'exam') {
                                  alert('Exam reminder added to your calendar!');
                                } else {
                                  alert('Announcement bookmarked successfully!');
                                }
                              }}
                              className="text-xs text-blue-600 hover:text-blue-800"
                            >
                              {announcement.type === 'assignment' ? 'Set Reminder' : 
                               announcement.type === 'exam' ? 'Add to Calendar' : 
                               'Bookmark'}
                            </button>
                            <button
                              onClick={() => {
                                const subject = encodeURIComponent(announcement.title);
                                const body = encodeURIComponent(`${announcement.content}\n\nDate: ${announcement.date}\nBatch: ${announcement.batch}`);
                                window.open(`mailto:?subject=${subject}&body=${body}`);
                              }}
                              className="text-xs text-green-600 hover:text-green-800"
                            >
                              Share
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-8 text-gray-500">
                    <Bell className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                    <div>No announcements found</div>
                    <div className="text-sm">Try changing your filter selection</div>
                  </div>
                )}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="grid grid-cols-4 py-2">
          {[
            { id: 'home', icon: Calendar, label: 'Home' },
            { id: 'attendance', icon: BarChart3, label: 'Attendance' },
            { id: 'map', icon: MapPin, label: 'Campus' },
            { id: 'announcements', icon: Bell, label: 'Alerts' }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`flex flex-col items-center py-2 px-1 ${
                  selectedTab === tab.id 
                    ? 'text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Spacer for fixed bottom nav */}
      <div className="h-16"></div>
    </div>
  );
}