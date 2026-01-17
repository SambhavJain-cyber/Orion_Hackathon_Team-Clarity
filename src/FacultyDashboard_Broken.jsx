// src/FacultyDashboard.jsx
import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  Users, 
  CheckSquare, 
  Bell, 
  User,
  ArrowLeftRight,
  X,
  Plus,
  Edit3,
  UserCheck,
  AlertCircle,
  Megaphone
} from 'lucide-react';

export default function FacultyDashboard({ user, onLogout }) {
  console.log('FacultyDashboard loaded for user:', user);
  
  // Define students array first
  const students = [
    { rollNo: '2021001', name: 'Rahul Sharma', batch: 'CSA', present: true },
    { rollNo: '2021002', name: 'Priya Patel', batch: 'CSA', present: true },
    { rollNo: '2021003', name: 'Amit Kumar', batch: 'CSA', present: false },
    { rollNo: '2021004', name: 'Sneha Gupta', batch: 'CSA', present: true },
    { rollNo: '2021005', name: 'Rohit Singh', batch: 'CSA', present: true }
  ];

  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedTab, setSelectedTab] = useState('home');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showSwapModal, setShowSwapModal] = useState(false);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [attendanceData, setAttendanceData] = useState(students);
  const [announcementData, setAnnouncementData] = useState({
    title: '',
    message: '',
    sendTo: 'All Batches',
    type: 'info',
    urgent: false
  });

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Mock faculty schedule - teacher-centric view
  const facultySchedule = {
    'Mon': [
      { time: '09:00-10:00', subject: 'DSA', batch: 'CSA', type: 'Theory', room: 'LR-12', students: 45 },
      { time: '10:00-11:00', subject: 'DSA', batch: 'CSB', type: 'Theory', room: 'LR-13', students: 42 },
      { time: '11:00-12:00', subject: 'DSA', batch: 'CSA', type: 'Lab', room: 'CS-LAB', students: 45 },
      { time: '14:00-15:00', subject: 'DSA', batch: 'CSB', type: 'Lab', room: 'CS-LAB', students: 42 }
    ],
    'Tue': [
      { time: '09:00-10:00', subject: 'DSA', batch: 'CSA', type: 'Theory', room: 'LR-12', students: 45 },
      { time: '10:00-11:00', subject: 'DSA', batch: 'CSB', type: 'Theory', room: 'LR-13', students: 42 },
      { time: '15:00-16:00', subject: 'DSA', batch: 'CSA', type: 'Tutorial', room: 'LR-14', students: 45 }
    ],
    'Wed': [
      { time: '09:00-10:00', subject: 'DSA', batch: 'CSB', type: 'Theory', room: 'LR-12', students: 42 },
      { time: '11:00-12:00', subject: 'DSA', batch: 'CSA', type: 'Lab', room: 'CS-LAB', students: 45 },
      { time: '14:00-15:00', subject: 'DSA', batch: 'CSB', type: 'Lab', room: 'CS-LAB', students: 42 }
    ]
  };

  const classCount = {
    total: 12,
    completed: 8,
    upcoming: 4,
    byBatch: {
      'CSA': { total: 6, completed: 4, upcoming: 2 },
      'CSB': { total: 6, completed: 4, upcoming: 2 }
    }
  };

  const upcomingClass = {
    subject: 'DSA',
    batch: 'CSA',
    type: 'Theory',
    time: '11:00 AM',
    room: 'Room 405',
    students: 45,
    duration: '1 hour'
  };

  const getCurrentDay = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[currentTime.getDay()];
  };

  const todaySchedule = facultySchedule[getCurrentDay()] || [];

  const FacultyTimetable = () => (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <h3 className="font-semibold text-gray-900 mb-4">Today's Schedule</h3>
      <div className="space-y-3">
        {todaySchedule.map((slot, index) => (
          <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-semibold text-gray-900">{slot.time}</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    slot.type === 'Lab' ? 'bg-purple-100 text-purple-800' :
                    slot.type === 'Tutorial' ? 'bg-green-100 text-green-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {slot.type}
                  </span>
                </div>
                <div className="text-lg font-medium text-gray-900">
                  {slot.subject} - {slot.batch}
                </div>
                <div className="text-sm text-gray-600">
                  {slot.room} • {slot.students} students
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    setSelectedClass(slot);
                    setShowAttendanceModal(true);
                  }}
                  className="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-lg"
                  title="Take Attendance"
                >
                  <UserCheck className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setSelectedClass(slot);
                    setShowSwapModal(true);
                  }}
                  className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg"
                  title="Swap Class"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setSelectedClass(slot);
                    setShowCancelModal(true);
                  }}
                  className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg"
                  title="Cancel Class"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {todaySchedule.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Calendar className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <div>No classes scheduled for today</div>
          </div>
        )}
      </div>
    </div>
  );

  const ClassCountView = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-lg p-4 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-4">Overall Class Statistics</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{classCount.total}</div>
            <div className="text-sm text-blue-800">Total Classes</div>
          </div>
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{classCount.completed}</div>
            <div className="text-sm text-green-800">Completed</div>
          </div>
          <div className="p-3 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">{classCount.upcoming}</div>
            <div className="text-sm text-orange-800">Upcoming</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-4">Batch-wise Statistics</h3>
        <div className="space-y-3">
          {Object.entries(classCount.byBatch).map(([batch, stats]) => (
            <div key={batch} className="p-3 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-900">Batch {batch}</span>
                <span className="text-sm text-gray-600">{stats.completed}/{stats.total}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full" 
                  style={{ width: `${(stats.completed / stats.total) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const AttendanceModal = () => (
    showAttendanceModal && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[80vh] overflow-y-auto">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Take Attendance</h3>
              <button
                onClick={() => setShowAttendanceModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {selectedClass && (
              <div className="mt-2 text-sm text-gray-600">
                {selectedClass.subject} - {selectedClass.batch} • {selectedClass.time}
              </div>
            )}
          </div>
          
          <div className="p-4">
            <div className="mb-4 flex justify-between items-center">
              <span className="text-sm text-gray-600">
                Present: {attendanceData.filter(s => s.present).length}/{attendanceData.length}
              </span>
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    const updatedData = attendanceData.map(s => ({ ...s, present: true }));
                    setAttendanceData(updatedData);
                  }}
                  className="text-xs text-green-600 hover:text-green-800"
                >
                  Mark All Present
                </button>
                <button
                  onClick={() => {
                    const updatedData = attendanceData.map(s => ({ ...s, present: false }));
                    setAttendanceData(updatedData);
                  }}
                  className="text-xs text-red-600 hover:text-red-800"
                >
                  Mark All Absent
                </button>
              </div>
            </div>
            
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {attendanceData.map((student, index) => (
                <div key={student.rollNo} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{student.name}</div>
                    <div className="text-sm text-gray-600">{student.rollNo}</div>
                  </div>
                  <button
                    onClick={() => {
                      const updatedData = [...attendanceData];
                      updatedData[index].present = !updatedData[index].present;
                      setAttendanceData(updatedData);
                    }}
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
                      student.present 
                        ? 'bg-green-500 border-green-500 text-white' 
                        : 'border-gray-300 hover:border-green-400 bg-white'
                    }`}
                  >
                    {student.present && <CheckSquare className="w-4 h-4" />}
                  </button>
                </div>
              ))}
            </div>
            
            <div className="mt-6 flex space-x-3">
              <button
                onClick={() => {
                  setShowAttendanceModal(false);
                  setAttendanceData(students); // Reset to original state
                }}
                className="flex-1 py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const presentCount = attendanceData.filter(s => s.present).length;
                  alert(`Attendance saved successfully!\nPresent: ${presentCount}/${attendanceData.length} students\nClass: ${selectedClass?.subject} - ${selectedClass?.batch}`);
                  setShowAttendanceModal(false);
                }}
                className="flex-1 py-2 px-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg"
              >
                Save Attendance ({attendanceData.filter(s => s.present).length}/{attendanceData.length})
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  );

  const AnnouncementModal = () => {
    const [announcementData, setAnnouncementData] = useState({
      title: '',
      message: '',
      sendTo: 'All Batches',
      type: 'info',
      urgent: false
    });

    return showAnnouncementModal && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Create Announcement</h3>
              <button
                onClick={() => setShowAnnouncementModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Announcement Type</label>
              <select 
                value={announcementData.type}
                onChange={(e) => setAnnouncementData({...announcementData, type: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="info">General Information</option>
                <option value="assignment">Assignment Related</option>
                <option value="exam">Exam Related</option>
                <option value="class">Class Update</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={announcementData.title}
                onChange={(e) => setAnnouncementData({...announcementData, title: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter announcement title"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea
                rows={4}
                value={announcementData.message}
                onChange={(e) => setAnnouncementData({...announcementData, message: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your message"
              ></textarea>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Send To</label>
              <select 
                value={announcementData.sendTo}
                onChange={(e) => setAnnouncementData({...announcementData, sendTo: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option>All Batches</option>
                <option>CSA Only</option>
                <option>CSB Only</option>
                <option>My DSA Students Only</option>
              </select>
            </div>
            
            <div className="flex items-center">
              <input 
                type="checkbox" 
                checked={announcementData.urgent}
                onChange={(e) => setAnnouncementData({...announcementData, urgent: e.target.checked})}
                className="rounded mr-2" 
              />
              <span className="text-sm text-gray-700">Mark as urgent (will send push notification)</span>
            </div>
            
            <div className="flex space-x-3 pt-4">
              <button
                onClick={() => setShowAnnouncementModal(false)}
                className="flex-1 py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!announcementData.title || !announcementData.message) {
                    alert('Please fill in both title and message before sending.');
                    return;
                  }
                  alert(`Announcement sent successfully!\n\nTitle: ${announcementData.title}\nType: ${announcementData.type}\nRecipients: ${announcementData.sendTo}\nUrgent: ${announcementData.urgent ? 'Yes' : 'No'}\n\nStudents will receive this announcement on their mobile app.`);
                  setShowAnnouncementModal(false);
                  setAnnouncementData({ title: '', message: '', sendTo: 'All Batches', type: 'info', urgent: false });
                }}
                disabled={!announcementData.title || !announcementData.message}
                className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium rounded-lg"
              >
                Send Announcement
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold text-gray-900">Faculty Portal</h1>
              <p className="text-sm text-gray-600">{user.name} • DSA Faculty</p>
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

          {/* Faculty Timetable */}
          <FacultyTimetable />

          {/* Upcoming Class */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">Upcoming Class</h3>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold text-green-900">
                    {upcomingClass.subject} - {upcomingClass.batch}
                  </div>
                  <div className="text-sm text-green-700 mt-1">
                    Today {upcomingClass.time} • {upcomingClass.duration}
                  </div>
                  <div className="text-sm text-green-600">
                    {upcomingClass.room} • {upcomingClass.students} students
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setSelectedClass(upcomingClass);
                      setShowSwapModal(true);
                    }}
                    className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg"
                    title="Swap"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedClass(upcomingClass);
                      setShowCancelModal(true);
                    }}
                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg"
                    title="Cancel"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setShowAttendanceModal(true)}
              className="bg-white rounded-lg p-4 shadow-sm text-center hover:shadow-md transition-shadow"
            >
              <UserCheck className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="font-medium text-gray-900">Take Attendance</div>
            </button>
            <button
              onClick={() => setShowAnnouncementModal(true)}
              className="bg-white rounded-lg p-4 shadow-sm text-center hover:shadow-md transition-shadow"
            >
              <Megaphone className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-medium text-gray-900">Announcement</div>
            </button>
          </div>
        </div>
      )}

      {selectedTab === 'classes' && (
        <div className="p-4">
          <ClassCountView />
        </div>
      )}

      {selectedTab === 'announcements' && (
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">My Announcements</h3>
            <button
              onClick={() => setShowAnnouncementModal(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              New Announcement
            </button>
          </div>
          
          <div className="space-y-3">
            {[
              { title: 'DSA Assignment Extension', type: 'assignment', date: '2025-09-27', batch: 'CSA, CSB' },
              { title: 'Lab Session Rescheduled', type: 'class', date: '2025-09-26', batch: 'CSA' },
              { title: 'Mid-term Exam Pattern', type: 'exam', date: '2025-09-25', batch: 'All' }
            ].map((announcement, index) => (
              <div key={index} className={`p-4 rounded-lg border-l-4 ${
                announcement.type === 'exam' ? 'border-red-400 bg-red-50' :
                announcement.type === 'assignment' ? 'border-yellow-400 bg-yellow-50' :
                announcement.type === 'class' ? 'border-blue-400 bg-blue-50' :
                'border-gray-400 bg-gray-50'
              }`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{announcement.title}</h4>
                    <div className="flex items-center mt-1 text-sm text-gray-600">
                      <span>{announcement.date}</span>
                      <span className="mx-2">•</span>
                      <span>Sent to: {announcement.batch}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => alert(`Announcement statistics:\n• Delivered: 45/45 students\n• Read: 42/45 students\n• Acknowledged: 38/45 students`)}
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      Stats
                    </button>
                    <button 
                      onClick={() => alert('Announcement edited successfully!')}
                      className="text-sm text-green-600 hover:text-green-800"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-medium text-gray-900 mb-3">Quick Templates</h4>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setAnnouncementData({
                    title: 'Class Cancelled',
                    message: 'Today\'s class is cancelled due to unforeseen circumstances. Make-up class will be scheduled soon.',
                    sendTo: 'All Batches',
                    type: 'class',
                    urgent: true
                  });
                  setShowAnnouncementModal(true);
                }}
                className="p-3 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 text-sm"
              >
                Class Cancellation
              </button>
              <button
                onClick={() => {
                  setAnnouncementData({
                    title: 'Assignment Reminder',
                    message: 'Reminder: Your assignment is due tomorrow. Please submit on time.',
                    sendTo: 'All Batches',
                    type: 'assignment',
                    urgent: false
                  });
                  setShowAnnouncementModal(true);
                }}
                className="p-3 bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100 text-sm"
              >
                Assignment Reminder
              </button>
              <button
                onClick={() => {
                  setAnnouncementData({
                    title: 'Exam Instructions',
                    message: 'Important instructions for the upcoming exam. Please read carefully.',
                    sendTo: 'All Batches',
                    type: 'exam',
                    urgent: false
                  });
                  setShowAnnouncementModal(true);
                }}
                className="p-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 text-sm"
              >
                Exam Instructions
              </button>
              <button
                onClick={() => {
                  setAnnouncementData({
                    title: 'General Notice',
                    message: 'General information for all students.',
                    sendTo: 'All Batches',
                    type: 'info',
                    urgent: false
                  });
                  setShowAnnouncementModal(true);
                }}
                className="p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 text-sm"
              >
                General Notice
              </button>
            </div>
          </div>
        </div>
      )}

      <AttendanceModal />
      <AnnouncementModal />
      
      {/* Cancel Class Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Cancel Class</h3>
                <button
                  onClick={() => setShowCancelModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {selectedClass && (
                <div className="mt-2 text-sm text-gray-600">
                  {selectedClass.subject} - {selectedClass.batch} • {selectedClass.time}
                </div>
              )}
            </div>
            
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Cancellation</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>Faculty unavailable - Personal emergency</option>
                  <option>Faculty unavailable - Medical leave</option>
                  <option>Room not available</option>
                  <option>Technical issues</option>
                  <option>Administrative meeting</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Optional: Add any additional information for students"
                ></textarea>
              </div>
              
              <div className="flex items-center">
                <input type="checkbox" className="rounded mr-2" defaultChecked />
                <span className="text-sm text-gray-700">Notify students immediately</span>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowCancelModal(false)}
                  className="flex-1 py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg"
                >
                  Keep Class
                </button>
                <button
                  onClick={() => {
                    alert(`Class cancelled successfully!\n\n${selectedClass?.subject} - ${selectedClass?.batch}\nTime: ${selectedClass?.time}\n\nStudents have been notified via SMS and email.`);
                    setShowCancelModal(false);
                  }}
                  className="flex-1 py-2 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg"
                >
                  Cancel Class
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Swap Class Modal */}
      {showSwapModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Swap Class</h3>
                <button
                  onClick={() => setShowSwapModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {selectedClass && (
                <div className="mt-2 text-sm text-gray-600">
                  Current: {selectedClass.subject} - {selectedClass.batch} • {selectedClass.time}
                </div>
              )}
            </div>
            
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Swap With</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>Tomorrow 10:00-11:00 AM - DSA CSA Theory</option>
                  <option>Friday 2:00-3:00 PM - DSA CSB Lab</option>
                  <option>Monday 11:00-12:00 PM - DSA CSA Lab</option>
                  <option>Wednesday 3:00-4:00 PM - DSA CSB Theory</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Swap</label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Optional: Reason for rescheduling"
                ></textarea>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center">
                  <input type="checkbox" className="rounded mr-2" defaultChecked />
                  <span className="text-sm text-gray-700">Notify affected students</span>
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="rounded mr-2" />
                  <span className="text-sm text-gray-700">Request admin approval</span>
                </div>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowSwapModal(false)}
                  className="flex-1 py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    alert(`Class swap initiated successfully!\n\nOriginal: ${selectedClass?.subject} - ${selectedClass?.batch} (${selectedClass?.time})\nSwapped with: Tomorrow 10:00-11:00 AM - DSA CSA Theory\n\nStudents have been notified of the schedule change.`);
                    setShowSwapModal(false);
                  }}
                  className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg"
                >
                  Confirm Swap
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="grid grid-cols-3 py-2">
          {[
            { id: 'home', icon: Calendar, label: 'Schedule' },
            { id: 'classes', icon: Users, label: 'Classes' },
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