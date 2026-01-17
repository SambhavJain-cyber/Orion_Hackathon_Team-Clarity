// src/FacultyDashboard.jsx
import React, { useState, useEffect, useMemo, useCallback } from 'react';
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
  Megaphone,
  Home,
  BarChart3,
  FileText
} from 'lucide-react';

export default function FacultyDashboard({ user, onLogout }) {
  console.log('FacultyDashboard loaded for user:', user);
  console.log('FacultyDashboard component rendering...');
  
  // Get faculty-specific schedule based on logged-in user
  const getFacultySchedule = (facultyName) => {
    const schedules = {
      'Dr. Sachin Chavan': {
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
        ],
        'Thu': [
          { time: '10:00-11:00', subject: 'DSA', batch: 'CSA', type: 'Theory', room: 'LR-13', students: 45 },
          { time: '14:00-15:00', subject: 'DSA', batch: 'CSB', type: 'Tutorial', room: 'LR-15', students: 42 }
        ],
        'Fri': [
          { time: '09:00-10:00', subject: 'DSA', batch: 'CSB', type: 'Theory', room: 'LR-12', students: 42 },
          { time: '10:00-11:00', subject: 'DSA', batch: 'CSA', type: 'Theory', room: 'LR-13', students: 45 },
          { time: '11:00-12:00', subject: 'DSA', batch: 'CSA', type: 'Lab', room: 'CS-LAB', students: 45 }
        ],
        'Sat': [
          { time: '09:00-10:00', subject: 'DSA', batch: 'CSA', type: 'Project', room: 'CS-LAB', students: 45 },
          { time: '10:00-11:00', subject: 'DSA', batch: 'CSB', type: 'Project', room: 'CS-LAB', students: 42 }
        ]
      },
      'Dr. Priya Sharma': {
        'Mon': [
          { time: '09:00-10:00', subject: 'DBMS', batch: 'CSD', type: 'Theory', room: 'LR-16', students: 38 },
          { time: '11:00-12:00', subject: 'DBMS', batch: 'IT-A', type: 'Lab', room: 'CS-LAB2', students: 35 },
          { time: '14:00-15:00', subject: 'DBMS', batch: 'CSD', type: 'Tutorial', room: 'LR-17', students: 38 }
        ],
        'Tue': [
          { time: '09:00-10:00', subject: 'DBMS', batch: 'IT-A', type: 'Theory', room: 'LR-16', students: 35 },
          { time: '10:00-11:00', subject: 'DBMS', batch: 'CSD', type: 'Lab', room: 'CS-LAB2', students: 38 },
          { time: '15:00-16:00', subject: 'DBMS', batch: 'IT-A', type: 'Tutorial', room: 'LR-18', students: 35 }
        ],
        'Wed': [
          { time: '10:00-11:00', subject: 'DBMS', batch: 'CSD', type: 'Theory', room: 'LR-16', students: 38 },
          { time: '11:00-12:00', subject: 'DBMS', batch: 'IT-A', type: 'Lab', room: 'CS-LAB2', students: 35 },
          { time: '14:00-15:00', subject: 'DBMS', batch: 'CSD', type: 'Lab', room: 'CS-LAB2', students: 38 }
        ],
        'Thu': [
          { time: '09:00-10:00', subject: 'DBMS', batch: 'IT-A', type: 'Theory', room: 'LR-17', students: 35 },
          { time: '11:00-12:00', subject: 'DBMS', batch: 'CSD', type: 'Tutorial', room: 'LR-18', students: 38 }
        ],
        'Fri': [
          { time: '10:00-11:00', subject: 'DBMS', batch: 'IT-A', type: 'Theory', room: 'LR-16', students: 35 },
          { time: '11:00-12:00', subject: 'DBMS', batch: 'CSD', type: 'Lab', room: 'CS-LAB2', students: 38 },
          { time: '14:00-15:00', subject: 'DBMS', batch: 'IT-A', type: 'Project', room: 'CS-LAB2', students: 35 }
        ],
        'Sat': [
          { time: '09:00-10:00', subject: 'DBMS', batch: 'CSD', type: 'Project', room: 'CS-LAB2', students: 38 },
          { time: '10:00-11:00', subject: 'DBMS', batch: 'IT-A', type: 'Project', room: 'CS-LAB2', students: 35 }
        ]
      },
      'Prof. Rajesh Kumar': {
        'Mon': [
          { time: '10:00-11:00', subject: 'OS', batch: 'CSA', type: 'Theory', room: 'LR-19', students: 45 },
          { time: '11:00-12:00', subject: 'OS', batch: 'CSB', type: 'Lab', room: 'CS-LAB3', students: 42 },
          { time: '15:00-16:00', subject: 'OS', batch: 'CSA', type: 'Tutorial', room: 'LR-20', students: 45 }
        ],
        'Tue': [
          { time: '09:00-10:00', subject: 'OS', batch: 'CSB', type: 'Theory', room: 'LR-19', students: 42 },
          { time: '11:00-12:00', subject: 'OS', batch: 'CSA', type: 'Lab', room: 'CS-LAB3', students: 45 },
          { time: '14:00-15:00', subject: 'OS', batch: 'CSB', type: 'Tutorial', room: 'LR-21', students: 42 }
        ],
        'Wed': [
          { time: '09:00-10:00', subject: 'OS', batch: 'CSA', type: 'Theory', room: 'LR-19', students: 45 },
          { time: '10:00-11:00', subject: 'OS', batch: 'CSB', type: 'Lab', room: 'CS-LAB3', students: 42 },
          { time: '15:00-16:00', subject: 'OS', batch: 'CSA', type: 'Lab', room: 'CS-LAB3', students: 45 }
        ],
        'Thu': [
          { time: '09:00-10:00', subject: 'OS', batch: 'CSB', type: 'Theory', room: 'LR-20', students: 42 },
          { time: '11:00-12:00', subject: 'OS', batch: 'CSA', type: 'Tutorial', room: 'LR-21', students: 45 }
        ],
        'Fri': [
          { time: '09:00-10:00', subject: 'OS', batch: 'CSA', type: 'Theory', room: 'LR-19', students: 45 },
          { time: '10:00-11:00', subject: 'OS', batch: 'CSB', type: 'Lab', room: 'CS-LAB3', students: 42 },
          { time: '14:00-15:00', subject: 'OS', batch: 'CSA', type: 'Project', room: 'CS-LAB3', students: 45 }
        ],
        'Sat': [
          { time: '09:00-10:00', subject: 'OS', batch: 'CSB', type: 'Project', room: 'CS-LAB3', students: 42 },
          { time: '10:00-11:00', subject: 'OS', batch: 'CSA', type: 'Project', room: 'CS-LAB3', students: 45 }
        ]
      }
    };
    
    return schedules[facultyName] || schedules['Dr. Sachin Chavan']; // Default fallback
  };
  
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
  const [showBatchDetailsModal, setShowBatchDetailsModal] = useState(false);
  const [showStudentsModal, setShowStudentsModal] = useState(false);
  const [selectedBatchForAction, setSelectedBatchForAction] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [attendanceData, setAttendanceData] = useState(students);
  const [announcementData, setAnnouncementData] = useState({
    title: '',
    message: '',
    sendTo: 'All Batches',
    type: 'info',
    urgent: false
  });
  
  // Attendance tab state - moved to parent to persist across re-renders
  const [selectedSlotIndex, setSelectedSlotIndex] = useState(null);
  const [slotAttendanceData, setSlotAttendanceData] = useState([]);
  
  // Swap requests state - manage incoming and outgoing swap requests
  const [swapRequests, setSwapRequests] = useState([]);
  const [demoDataLoaded, setDemoDataLoaded] = useState(false);

  // Notifications state - manage notifications for faculty
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  
  // Cancelled classes state - track cancelled/rescheduled classes
  const [cancelledClasses, setCancelledClasses] = useState([]);  useEffect(() => {
    // Update time less frequently to reduce re-renders
    const timer = setInterval(() => setCurrentTime(new Date()), 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  // Set selected day to current day after component mounts
  useEffect(() => {
    setSelectedDay(getCurrentDay());
  }, []);

  // Lock body scroll when any modal is open
  useEffect(() => {
    const isAnyModalOpen = showCancelModal || showSwapModal || showAttendanceModal || showAnnouncementModal || showBatchDetailsModal || showStudentsModal;
    
    if (isAnyModalOpen) {
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = '15px'; // Prevent layout shift
    } else {
      // Restore body scroll
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [showCancelModal, showSwapModal, showAttendanceModal, showAnnouncementModal, showBatchDetailsModal, showStudentsModal]);

  // Initialize faculty schedule based on logged-in user (using old static function initially)
  const [facultySchedule, setFacultySchedule] = useState(() => getFacultySchedule(user.name));

  // Complete institution schedule for swap requests - using state to allow modifications
  const [institutionSchedule, setInstitutionSchedule] = useState({
    'Mon': [
      { time: '09:00-10:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSA', room: 'LR-12' },
      { time: '09:00-10:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'CSD', room: 'LR-16' },
      { time: '10:00-11:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSB', room: 'LR-13' },
      { time: '10:00-11:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSA', room: 'LR-19' },
      { time: '11:00-12:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSA', room: 'CS-LAB' },
      { time: '11:00-12:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'IT-A', room: 'CS-LAB2' },
      { time: '11:00-12:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSB', room: 'CS-LAB3' },
      { time: '14:00-15:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSB', room: 'CS-LAB' },
      { time: '14:00-15:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'CSD', room: 'LR-17' },
      { time: '15:00-16:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSA', room: 'LR-20' }
    ],
    'Tue': [
      { time: '09:00-10:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSA', room: 'LR-12' },
      { time: '09:00-10:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'IT-A', room: 'LR-16' },
      { time: '09:00-10:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSB', room: 'LR-19' },
      { time: '10:00-11:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSB', room: 'LR-13' },
      { time: '10:00-11:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'CSD', room: 'CS-LAB2' },
      { time: '11:00-12:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSA', room: 'CS-LAB3' },
      { time: '14:00-15:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSB', room: 'LR-21' },
      { time: '15:00-16:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSA', room: 'LR-14' },
      { time: '15:00-16:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'IT-A', room: 'LR-18' }
    ],
    'Wed': [
      { time: '09:00-10:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSB', room: 'LR-12' },
      { time: '09:00-10:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSA', room: 'LR-19' },
      { time: '10:00-11:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'CSD', room: 'LR-16' },
      { time: '10:00-11:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSB', room: 'CS-LAB3' },
      { time: '11:00-12:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSA', room: 'CS-LAB' },
      { time: '11:00-12:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'IT-A', room: 'CS-LAB2' },
      { time: '14:00-15:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSB', room: 'CS-LAB' },
      { time: '14:00-15:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'CSD', room: 'CS-LAB2' },
      { time: '15:00-16:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSA', room: 'CS-LAB3' }
    ],
    'Thu': [
      { time: '09:00-10:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'IT-A', room: 'LR-17' },
      { time: '09:00-10:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSB', room: 'LR-20' },
      { time: '10:00-11:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSA', room: 'LR-13' },
      { time: '11:00-12:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'CSD', room: 'LR-18' },
      { time: '11:00-12:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSA', room: 'LR-21' },
      { time: '14:00-15:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSB', room: 'LR-15' }
    ],
    'Fri': [
      { time: '09:00-10:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSB', room: 'LR-12' },
      { time: '09:00-10:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSA', room: 'LR-19' },
      { time: '10:00-11:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSA', room: 'LR-13' },
      { time: '10:00-11:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'IT-A', room: 'LR-16' },
      { time: '10:00-11:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSB', room: 'CS-LAB3' },
      { time: '11:00-12:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSA', room: 'CS-LAB' },
      { time: '11:00-12:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'CSD', room: 'CS-LAB2' },
      { time: '14:00-15:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'IT-A', room: 'CS-LAB2' },
      { time: '14:00-15:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSA', room: 'CS-LAB3' }
    ],
    'Sat': [
      { time: '09:00-10:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSA', room: 'CS-LAB' },
      { time: '09:00-10:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'CSD', room: 'CS-LAB2' },
      { time: '09:00-10:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSB', room: 'CS-LAB3' },
      { time: '10:00-11:00', faculty: 'Dr. Sachin Chavan', subject: 'DSA', batch: 'CSB', room: 'CS-LAB' },
      { time: '10:00-11:00', faculty: 'Dr. Priya Sharma', subject: 'DBMS', batch: 'IT-A', room: 'CS-LAB2' },
      { time: '10:00-11:00', faculty: 'Prof. Rajesh Kumar', subject: 'OS', batch: 'CSA', room: 'CS-LAB3' }
    ]
  });

  // Dynamic function to generate faculty schedule from institution schedule
  const generateFacultySchedule = useCallback((facultyName) => {
    const facultySchedule = {};
    
    Object.keys(institutionSchedule).forEach(day => {
      facultySchedule[day] = institutionSchedule[day]
        .filter(slot => slot.faculty === facultyName)
        .map(slot => ({
          time: slot.time,
          subject: slot.subject,
          batch: slot.batch,
          type: slot.subject === 'DSA' ? 'Theory' : slot.subject === 'DBMS' ? 'Lab' : 'Theory',
          room: slot.room,
          students: slot.batch === 'CSA' ? 45 : slot.batch === 'CSB' ? 42 : slot.batch === 'CSD' ? 38 : 35
        }));
    });
    
    return facultySchedule;
  }, [institutionSchedule]);

  // Add view mode state for weekly/daily view
  const [viewMode, setViewMode] = useState('daily');
  const [selectedDay, setSelectedDay] = useState('Mon');

  // Load demo data only once on component mount
  useEffect(() => {
    if (!demoDataLoaded && swapRequests.length === 0) {
      setSwapRequests([
        {
          id: 1,
          requester: 'Dr. Priya Sharma',
          requestedFaculty: user.name,
          requesterClass: { time: '10:00-11:00', subject: 'DBMS', batch: 'CSD', room: 'CS-LAB2' },
          targetClass: { time: '09:00-10:00', subject: 'DSA', batch: 'CSA', room: 'LR-12' },
          reason: 'Need to attend department meeting at 10 AM',
          status: 'pending',
          date: '2025-02-28',
          notifyStudents: true
        },
        {
          id: 2,
          requester: 'Prof. Rajesh Kumar',
          requestedFaculty: user.name,
          requesterClass: { time: '11:00-12:00', subject: 'OS', batch: 'CSA', room: 'CS-LAB3' },
          targetClass: { time: '14:00-15:00', subject: 'DSA', batch: 'CSB', room: 'CS-LAB' },
          reason: 'Personal emergency - need to leave early',
          status: 'pending',
          date: '2025-03-01',
          notifyStudents: true
        }
      ]);
      setDemoDataLoaded(true);
    }
  }, [demoDataLoaded, swapRequests.length, user.name]);

  // Update faculty schedule when institution schedule changes
  useEffect(() => {
    setFacultySchedule(generateFacultySchedule(user.name));
  }, [institutionSchedule, user.name, generateFacultySchedule]);

  // Dynamic class count based on faculty's actual schedule
  const classCount = useMemo(() => {
    let totalClasses = 0;
    let completedClasses = 0;
    const batchCounts = {};
    
    // Calculate from faculty's actual schedule
    Object.values(facultySchedule).forEach(dayClasses => {
      dayClasses.forEach(cls => {
        totalClasses++;
        // Assume classes before current time are completed (simplified logic)
        if (Math.random() > 0.3) completedClasses++; // Mock completed for demo
        
        if (!batchCounts[cls.batch]) {
          batchCounts[cls.batch] = { total: 0, completed: 0, subject: cls.subject };
        }
        batchCounts[cls.batch].total++;
        if (Math.random() > 0.3) batchCounts[cls.batch].completed++;
      });
    });
    
    return {
      total: totalClasses,
      completed: completedClasses,
      upcoming: totalClasses - completedClasses,
      byBatch: batchCounts
    };
  }, [facultySchedule]);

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

  // Function to handle class swapping/rescheduling
  const handleClassSwap = (originalClass, newTimeSlot, newRoom, day) => {
    setFacultySchedule(prevSchedule => {
      const updatedSchedule = { ...prevSchedule };
      
      // Find and update the class in the schedule
      if (updatedSchedule[day]) {
        const classIndex = updatedSchedule[day].findIndex(
          cls => cls.time === originalClass.time && 
                 cls.subject === originalClass.subject && 
                 cls.batch === originalClass.batch
        );
        
        if (classIndex !== -1) {
          updatedSchedule[day][classIndex] = {
            ...updatedSchedule[day][classIndex],
            time: newTimeSlot,
            room: newRoom
          };
        }
      }
      
      return updatedSchedule;
    });
  };

  // Function to handle class cancellation
  const handleClassCancel = (classToCancel, day, rescheduleInfo = null) => {
    // Update institution schedule (global timetable)
    setInstitutionSchedule(prevInstitutionSchedule => {
      const updatedInstitutionSchedule = { ...prevInstitutionSchedule };
      
      if (updatedInstitutionSchedule[day]) {
        // Remove the cancelled class from institution schedule
        updatedInstitutionSchedule[day] = updatedInstitutionSchedule[day].filter(
          slot => !(slot.faculty === user.name &&
                   slot.time === classToCancel.time && 
                   slot.subject === classToCancel.subject && 
                   slot.batch === classToCancel.batch)
        );
        
        // If rescheduling, add the class to the new slot in institution schedule
        if (rescheduleInfo) {
          const [rescheduleDay, rescheduleTime, rescheduleRoom] = rescheduleInfo.slot.split('-');
          if (!updatedInstitutionSchedule[rescheduleDay]) {
            updatedInstitutionSchedule[rescheduleDay] = [];
          }
          
          updatedInstitutionSchedule[rescheduleDay].push({
            faculty: user.name,
            subject: classToCancel.subject,
            batch: classToCancel.batch,
            room: rescheduleRoom,
            time: rescheduleTime
          });
        }
      }
      
      return updatedInstitutionSchedule;
    });

    // Update faculty schedule (local view)
    setFacultySchedule(prevSchedule => {
      const updatedSchedule = { ...prevSchedule };
      
      if (updatedSchedule[day]) {
        // Remove the cancelled class
        updatedSchedule[day] = updatedSchedule[day].filter(
          cls => !(cls.time === classToCancel.time && 
                   cls.subject === classToCancel.subject && 
                   cls.batch === classToCancel.batch)
        );
        
        // If rescheduling, add the class to the new slot
        if (rescheduleInfo) {
          const [rescheduleDay, rescheduleTime, rescheduleRoom] = rescheduleInfo.slot.split('-');
          if (!updatedSchedule[rescheduleDay]) {
            updatedSchedule[rescheduleDay] = [];
          }
          
          updatedSchedule[rescheduleDay].push({
            ...classToCancel,
            time: rescheduleTime,
            room: rescheduleRoom
          });
        }
      }
      
      return updatedSchedule;
    });

    // Create notification for affected students
    const studentNotification = {
      id: Date.now() + Math.random(),
      targetGroup: `${classToCancel.batch} students`, // This would target all students in the batch
      faculty: user.name,
      classDetails: classToCancel,
      day: day,
      type: rescheduleInfo ? 'rescheduled' : 'cancelled',
      message: rescheduleInfo 
        ? `🔄 CLASS RESCHEDULED\n\n📚 ${classToCancel.subject} - ${classToCancel.batch}\n⏰ Original: ${day} ${classToCancel.time} (${classToCancel.room})\n🆕 New: ${rescheduleInfo.slot.split('-')[0]} ${rescheduleInfo.slot.split('-')[1]} (${rescheduleInfo.slot.split('-')[2]})\n👨‍🏫 Faculty: ${user.name}\n📅 Date: ${rescheduleInfo.date}`
        : `❌ CLASS CANCELLED\n\n📚 ${classToCancel.subject} - ${classToCancel.batch}\n⏰ Time: ${day} ${classToCancel.time}\n🏫 Room: ${classToCancel.room}\n👨‍🏫 Faculty: ${user.name}`,
      timestamp: new Date().toISOString(),
      read: false,
      rescheduleInfo: rescheduleInfo
    };

    // Add notification (in real app, this would be sent to backend and pushed to all affected students)
    setNotifications(prev => [...prev, studentNotification]);

    // Create notification for other faculty members (awareness)
    const facultyNotification = {
      id: Date.now() + Math.random() + 1,
      targetGroup: 'All Faculty',
      message: rescheduleInfo
        ? `${user.name} rescheduled ${classToCancel.subject}-${classToCancel.batch} from ${day} ${classToCancel.time} to ${rescheduleInfo.slot.split('-')[0]} ${rescheduleInfo.slot.split('-')[1]}`
        : `${user.name} cancelled ${classToCancel.subject}-${classToCancel.batch} on ${day} ${classToCancel.time}`,
      type: 'info',
      timestamp: new Date().toISOString(),
      read: false,
      classDetails: classToCancel,
      rescheduleInfo: rescheduleInfo
    };

    setNotifications(prev => [...prev, facultyNotification]);

    // Track cancelled/rescheduled class for audit trail
    const cancelRecord = {
      id: Date.now(),
      originalClass: classToCancel,
      day: day,
      action: rescheduleInfo ? 'rescheduled' : 'cancelled',
      timestamp: new Date().toISOString(),
      rescheduleInfo: rescheduleInfo,
      reason: 'User cancellation' // This could be passed from the modal
    };

    setCancelledClasses(prev => [...prev, cancelRecord]);
  };

  const todaySchedule = facultySchedule[getCurrentDay()] || [];



  const WeeklyTimetable = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const selectedSchedule = facultySchedule[selectedDay] || [];
    const currentDay = getCurrentDay(); // Calculate once to avoid multiple calls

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
          <h3 className="font-semibold text-gray-900">My Timetable</h3>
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
                      : day === currentDay
                      ? 'bg-blue-100 text-blue-800 border border-blue-300 hover:bg-blue-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-102'
                  }`}
                >
                  {day}
                  {day === currentDay && <span className="ml-1 text-xs">(Today)</span>}
                </button>
              ))}
            </div>

            {/* Selected Day Schedule */}
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-700 mb-2">
                Schedule for {selectedDay === currentDay ? 'Today' : selectedDay}
                <span className="ml-2 text-gray-500">
                  ({selectedSchedule.length} classes)
                </span>
              </div>
              
              {selectedSchedule.length > 0 ? (
                selectedSchedule.map((slot, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-semibold text-gray-900">{slot.time}</span>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            slot.type === 'Lab' ? 'bg-purple-100 text-purple-800' :
                            slot.type === 'Tutorial' ? 'bg-green-100 text-green-800' :
                            slot.type === 'Project' ? 'bg-orange-100 text-orange-800' :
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
                            setSelectedClass({...slot, day: selectedDay});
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
                    day === currentDay ? 'bg-blue-100 text-blue-800' : 'bg-gray-50 text-gray-700'
                  }`}>
                    {day}
                    {day === currentDay && <div className="text-xs text-blue-600">Today</div>}
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-6 gap-2">
                {days.map(day => (
                  <div key={day} className="space-y-1">
                    {(facultySchedule[day] || []).map((slot, index) => (
                      <div 
                        key={index} 
                        className={`p-2 rounded text-xs cursor-pointer hover:shadow-sm transition-shadow ${
                          slot.type === 'Lab' ? 'bg-purple-100 text-purple-800 hover:bg-purple-200' :
                          slot.type === 'Tutorial' ? 'bg-green-100 text-green-800 hover:bg-green-200' :
                          slot.type === 'Project' ? 'bg-orange-100 text-orange-800 hover:bg-orange-200' :
                          'bg-blue-100 text-blue-800 hover:bg-blue-200'
                        }`}
                        onClick={() => {
                          setSelectedClass({...slot, day: day});
                          setShowSwapModal(true);
                        }}
                        title="Click to swap this class"
                      >
                        <div className="font-medium truncate">{slot.subject}</div>
                        <div className="text-xs opacity-75">{slot.time.split('-')[0]}</div>
                        <div className="text-xs opacity-75">{slot.batch}</div>
                      </div>
                    ))}
                    {(facultySchedule[day] || []).length === 0 && (
                      <div className="p-2 text-xs text-gray-400 text-center">No classes</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const AttendanceModal = () => (
    showAttendanceModal && (
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setShowAttendanceModal(false);
          }
        }}
      >
        <div 
          className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[80vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Take Attendance</h3>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowAttendanceModal(false);
                }}
                className="text-gray-400 hover:text-gray-600"
                type="button"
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
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const updatedData = attendanceData.map(s => ({ ...s, present: true }));
                    setAttendanceData(updatedData);
                  }}
                  className="text-xs text-green-600 hover:text-green-800"
                >
                  Mark All Present
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const updatedData = attendanceData.map(s => ({ ...s, present: false }));
                    setAttendanceData(updatedData);
                  }}
                  className="text-xs text-red-600 hover:text-red-800"
                >
                  Mark All Absent
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <div className="space-y-3 pr-2">
                {attendanceData.map((student, index) => (
                  <div 
                    key={student.rollNo} 
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <div className="font-medium text-gray-900">{student.name}</div>
                      <div className="text-sm text-gray-600">{student.rollNo}</div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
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
            </div>
            
            <div className="mt-6 flex space-x-3">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowAttendanceModal(false);
                  setAttendanceData(students); // Reset to original state
                }}
                className="flex-1 py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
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

  const SwapModal = () => {
    const [swapData, setSwapData] = useState({
      currentClass: selectedClass,
      selectedSlot: null,
      targetFaculty: '',
      reason: '',
      notifyStudents: true
    });

    // Get the selected class day or fallback to current day
    const targetDay = selectedClass?.day || getCurrentDay();
    
    // Get all slots for the target day from institution schedule
    const daySlots = institutionSchedule[targetDay] || [];
    
    // Filter out the current user's slot and show available faculty slots
    const availableFacultySlots = daySlots.filter(slot => 
      slot.faculty !== user.name && // Current faculty (dynamic based on logged-in user)
      slot.time !== selectedClass?.time
    );

    return showSwapModal && (
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setShowSwapModal(false);
          }
        }}
      >
        <div 
          className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Swap Class Request</h3>
                {selectedClass && (
                  <p className="text-sm text-gray-600 mt-1">
                    Current: {selectedClass.subject} - {selectedClass.batch} • {selectedClass.time} • {selectedClass.room}
                  </p>
                )}
              </div>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowSwapModal(false);
                }}
                className="text-gray-400 hover:text-gray-600 p-1"
                type="button"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Scrollable Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-200px)]">
            <div className="p-6 space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <ArrowLeftRight className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-blue-900">Faculty Class Swap</h4>
                    <p className="text-sm text-blue-800 mt-1">
                      Select a faculty member's slot on {targetDay} to send a swap request. They will be notified and can approve or decline.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Available Faculty Slots on {targetDay}
                </label>
                <div className="max-h-64 overflow-y-auto border border-gray-200 rounded-lg">
                  <div className="p-2">
                    {availableFacultySlots.length > 0 ? (
                      <div className="space-y-2">
                        {availableFacultySlots.map((slot, index) => (
                          <div
                            key={index}
                            onClick={() => setSwapData(prev => ({ 
                              ...prev, 
                              selectedSlot: slot,
                              targetFaculty: slot.faculty
                            }))}
                            className={`p-4 border rounded-lg cursor-pointer transition-all ${
                              swapData.selectedSlot?.time === slot.time && swapData.selectedSlot?.faculty === slot.faculty
                                ? 'border-blue-500 bg-blue-50 shadow-md ring-2 ring-blue-200'
                                : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                            }`}
                          >
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <div className="font-semibold text-gray-900">{slot.time}</div>
                                <div className="text-sm text-gray-600 mt-1">{slot.subject} - {slot.batch}</div>
                                <div className="text-sm text-gray-500">{slot.room}</div>
                              </div>
                              <div className="text-right ml-4">
                                <div className="font-medium text-blue-600">{slot.faculty}</div>
                                <div className="text-xs text-gray-500 mt-1">
                                  {swapData.selectedSlot?.time === slot.time && swapData.selectedSlot?.faculty === slot.faculty 
                                    ? 'Selected' 
                                    : 'Click to select'
                                  }
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <Calendar className="w-10 h-10 mx-auto mb-3 text-gray-300" />
                        <div className="font-medium">No faculty slots available</div>
                        <div className="text-sm mt-1">No other faculty slots available on {targetDay}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {swapData.selectedSlot && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <CheckSquare className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <h4 className="font-medium text-green-900 mb-3">Swap Request Summary</h4>
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-white rounded-lg p-3 border border-green-200">
                            <div className="text-xs font-medium text-green-700 uppercase tracking-wide mb-1">Your Class</div>
                            <div className="font-medium text-gray-900">{selectedClass?.subject} - {selectedClass?.batch}</div>
                            <div className="text-sm text-gray-600">{selectedClass?.time} • {selectedClass?.room}</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border border-green-200">
                            <div className="text-xs font-medium text-green-700 uppercase tracking-wide mb-1">Their Class</div>
                            <div className="font-medium text-gray-900">{swapData.selectedSlot.subject} - {swapData.selectedSlot.batch}</div>
                            <div className="text-sm text-gray-600">{swapData.selectedSlot.time} • {swapData.selectedSlot.room}</div>
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-medium text-green-800">
                            Requesting swap with: <span className="font-semibold">{swapData.selectedSlot.faculty}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for Swap Request
              </label>
              <textarea
                value={swapData.reason}
                onChange={(e) => setSwapData(prev => ({ ...prev, reason: e.target.value }))}
                placeholder="Enter reason for requesting this class swap..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                rows="3"
              />
            </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="notifyStudentsSwap"
                  checked={swapData.notifyStudents}
                  onChange={(e) => setSwapData(prev => ({ ...prev, notifyStudents: e.target.checked }))}
                  className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="notifyStudentsSwap" className="text-sm text-gray-700">
                  Notify students about the swap if approved
                </label>
              </div>
            </div>
          </div>
          
          {/* Fixed Footer */}
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowSwapModal(false);
                  setSwapData({ currentClass: null, selectedSlot: null, targetFaculty: '', reason: '', notifyStudents: true });
                }}
                className="flex-1 py-3 px-4 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (!swapData.selectedSlot || !swapData.reason.trim()) {
                    alert('Please select a faculty slot and provide a reason');
                    return;
                  }
                  
                  // Send swap request
                  const swapRequest = {
                    requester: user.name, // Current faculty (dynamic)
                    requestedFaculty: swapData.targetFaculty,
                    requesterClass: selectedClass,
                    targetClass: swapData.selectedSlot,
                    reason: swapData.reason,
                    notifyStudents: swapData.notifyStudents,
                    status: 'pending',
                    date: new Date().toISOString()
                  };
                  
                  // In a real app, this would be sent to backend
                  console.log('Swap request sent:', swapRequest);
                  
                  alert(`Swap request sent successfully!\n\nTo: ${swapData.targetFaculty}\nYour Class: ${selectedClass?.subject} - ${selectedClass?.batch} (${selectedClass?.time})\nTheir Class: ${swapData.selectedSlot.subject} - ${swapData.selectedSlot.batch} (${swapData.selectedSlot.time})\nReason: ${swapData.reason}\n\nWaiting for ${swapData.targetFaculty}'s approval.`);
                  setShowSwapModal(false);
                  setSwapData({ currentClass: null, selectedSlot: null, targetFaculty: '', reason: '', notifyStudents: true });
                }}
                disabled={!swapData.selectedSlot || !swapData.reason.trim()}
                className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors"
              >
                Send Swap Request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Tab Content Components
  const AttendanceSection = () => {
    // Get today's classes only
    const currentDay = useMemo(() => getCurrentDay(), []);
    const todaySlots = useMemo(() => {
      return facultySchedule[currentDay] || [];
    }, [currentDay, facultySchedule]);

    // Student data for each slot based on batch and subject
    const getSlotStudents = useCallback((slot) => {
      const studentsByBatchSubject = {
        'CSA-DSA': [
          { rollNo: '2021001', name: 'Rahul Sharma', present: true },
          { rollNo: '2021002', name: 'Priya Patel', present: true },
          { rollNo: '2021003', name: 'Amit Kumar', present: false },
          { rollNo: '2021004', name: 'Sneha Gupta', present: true },
          { rollNo: '2021005', name: 'Rohit Singh', present: true }
        ],
        'CSB-DSA': [
          { rollNo: '2021021', name: 'Arjun Singh', present: true },
          { rollNo: '2021022', name: 'Kavya Reddy', present: false },
          { rollNo: '2021023', name: 'Ravi Teja', present: true },
          { rollNo: '2021024', name: 'Anisha Patel', present: true }
        ],
        'CSD-DSA': [
          { rollNo: '2021041', name: 'Aditi Sharma', present: true },
          { rollNo: '2021042', name: 'Karan Malhotra', present: true },
          { rollNo: '2021043', name: 'Priyanka Singh', present: false }
        ],
        'CSA-DBMS': [
          { rollNo: '2021001', name: 'Rahul Sharma', present: true },
          { rollNo: '2021002', name: 'Priya Patel', present: false },
          { rollNo: '2021003', name: 'Amit Kumar', present: true },
          { rollNo: '2021004', name: 'Sneha Gupta', present: true }
        ],
        'CSB-DBMS': [
          { rollNo: '2021021', name: 'Arjun Singh', present: true },
          { rollNo: '2021022', name: 'Kavya Reddy', present: false },
          { rollNo: '2021023', name: 'Ravi Teja', present: true }
        ]
      };
      
      const key = `${slot.batch}-${slot.subject}`;
      const students = studentsByBatchSubject[key];
      
      if (students) {
        return students;
      }
      
      // Fallback: return default students for any slot to ensure testing works
      return [
        { rollNo: '2021001', name: 'Student 1', present: true },
        { rollNo: '2021002', name: 'Student 2', present: true },
        { rollNo: '2021003', name: 'Student 3', present: false },
        { rollNo: '2021004', name: 'Student 4', present: true }
      ];
    }, []);

    const handleSlotSelect = useCallback((slot) => {
      setSelectedSlotIndex(slot);
      const students = getSlotStudents(slot);
      setSlotAttendanceData(students);
    }, [getSlotStudents, setSelectedSlotIndex, setSlotAttendanceData]);

    const toggleAttendance = useCallback((index) => {
      const updatedData = [...slotAttendanceData];
      updatedData[index].present = !updatedData[index].present;
      setSlotAttendanceData(updatedData);
    }, [slotAttendanceData, setSlotAttendanceData]);

    return (
      <div className="space-y-4">
        {/* Today's Classes */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-3">Today's Classes ({currentDay})</h3>
          {todaySlots.length > 0 ? (
            <div className="grid grid-cols-1 gap-3">
              {todaySlots.map((slot, index) => (
                <button
                  key={`today-slot-${index}`}
                  onClick={() => handleSlotSelect(slot)}
                  className={`p-4 text-left border rounded-lg transition-colors ${
                    selectedSlotIndex === slot
                      ? 'bg-blue-50 border-blue-300 shadow-sm'
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">
                        {slot.subject} - {slot.batch}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {slot.time} • {slot.room}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Take Attendance</div>
                      {selectedSlotIndex === slot && (
                        <div className="text-xs text-blue-600 mt-1">Selected</div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <div className="font-medium">No classes today</div>
              <div className="text-sm mt-1">Enjoy your day off!</div>
            </div>
          )}
        </div>

        {/* Attendance for Selected Slot */}
        {selectedSlotIndex && (
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-semibold text-gray-900">
                  {selectedSlotIndex.subject} - {selectedSlotIndex.batch}
                </h3>
                <div className="text-sm text-gray-600">
                  {selectedSlotIndex.time} • {selectedSlotIndex.room}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  Present: {slotAttendanceData.filter(s => s.present).length}/{slotAttendanceData.length} students
                </div>
              </div>
              <button 
                onClick={() => {
                  const presentCount = slotAttendanceData.filter(s => s.present).length;
                  alert(`Attendance saved for ${selectedSlotIndex.subject} - ${selectedSlotIndex.batch}!\nPresent: ${presentCount}/${slotAttendanceData.length} students`);
                }}
                className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700"
              >
                Save Attendance
              </button>
            </div>
            
            <div className="space-y-2">
              {slotAttendanceData.map((student, index) => (
                <div key={student.rollNo} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{student.name}</div>
                    <div className="text-sm text-gray-600">{student.rollNo}</div>
                  </div>
                  <button
                    onClick={() => toggleAttendance(index)}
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

            {slotAttendanceData.length === 0 && (
              <div className="text-center py-6 text-gray-500">
                <Users className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <div>No students found for this slot</div>
              </div>
            )}
          </div>
        )}

        {!selectedSlotIndex && (
          <div className="bg-white rounded-lg p-8 shadow-sm text-center">
            <Clock className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <h3 className="font-medium text-gray-900 mb-1">Select a Class</h3>
            <p className="text-gray-500">Choose a class above to mark attendance</p>
          </div>
        )}
      </div>
    );
  };

  const ClassStatsSection = () => {
    const [selectedTimeframe, setSelectedTimeframe] = useState('semester');
    
    // Generate batch stats based on faculty's actual teaching schedule
    const batchStats = useMemo(() => {
      const stats = [];
      const batchData = {};
      
      // Collect data from faculty's schedule
      Object.values(facultySchedule).forEach(dayClasses => {
        dayClasses.forEach(cls => {
          if (!batchData[cls.batch]) {
            batchData[cls.batch] = {
              batch: cls.batch,
              subject: cls.subject,
              totalClasses: 0,
              completedClasses: 0,
              students: cls.students || 30,
              type: cls.type || 'Theory'
            };
          }
          batchData[cls.batch].totalClasses++;
          // Mock completed classes (in real app, this would come from attendance data)
          if (Math.random() > 0.25) batchData[cls.batch].completedClasses++;
        });
      });
      
      // Convert to array and add calculated fields
      Object.values(batchData).forEach(batch => {
        stats.push({
          ...batch,
          upcomingClasses: batch.totalClasses - batch.completedClasses,
          attendance: `${Math.floor(75 + Math.random() * 20)}%`, // Mock attendance
          avgMarks: Math.floor(65 + Math.random() * 25), // Mock average marks
          lastClass: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        });
      });
      
      return stats.sort((a, b) => a.batch.localeCompare(b.batch));
    }, [facultySchedule]);
    
    // If no batches found, show message
    if (batchStats.length === 0) {
      return (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Class Statistics</h3>
          <div className="text-center py-8 text-gray-500">
            <BarChart3 className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <div className="font-medium">No classes found</div>
            <div className="text-sm mt-1">Class statistics will appear here</div>
          </div>
        </div>
      );
    }

    const getAttendanceColor = (attendance) => {
      const value = parseInt(attendance);
      if (value >= 85) return 'text-green-600 bg-green-50';
      if (value >= 75) return 'text-yellow-600 bg-yellow-50';
      return 'text-red-600 bg-red-50';
    };

    const getProgressColor = (completed, total) => {
      const percentage = (completed / total) * 100;
      if (percentage >= 85) return 'bg-green-500';
      if (percentage >= 70) return 'bg-yellow-500';
      return 'bg-red-500';
    };

    return (
      <div className="space-y-6">
        {/* Header with Filters */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Class Statistics Overview</h3>
              <p className="text-sm text-gray-600 mt-1">Track your teaching progress and student performance</p>
            </div>
            <div className="flex space-x-2">
              <select
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="semester">This Semester</option>
                <option value="month">This Month</option>
                <option value="week">This Week</option>
              </select>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Classes</p>
                <p className="text-2xl font-bold">{batchStats.reduce((sum, stat) => sum + stat.totalClasses, 0)}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Completed</p>
                <p className="text-2xl font-bold">{batchStats.reduce((sum, stat) => sum + stat.completedClasses, 0)}</p>
              </div>
              <CheckSquare className="w-8 h-8 text-green-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">Upcoming</p>
                <p className="text-2xl font-bold">{batchStats.reduce((sum, stat) => sum + stat.upcomingClasses, 0)}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Total Students</p>
                <p className="text-2xl font-bold">{batchStats.reduce((sum, stat) => sum + stat.students, 0)}</p>
              </div>
              <Users className="w-8 h-8 text-purple-200" />
            </div>
          </div>
        </div>

        {/* Detailed Statistics */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900">Batch-wise Performance</h4>
          </div>
          
          <div className="divide-y divide-gray-200">
            {batchStats.map((stat, index) => (
              <div key={stat.batch} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <span className="text-blue-600 font-semibold text-sm">{stat.batch}</span>
                        </div>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-900">{stat.subject}</h5>
                        <p className="text-sm text-gray-600">{stat.students} students • Last class: {stat.lastClass}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAttendanceColor(stat.attendance)}`}>
                      {stat.attendance} attendance
                    </span>
                    <span className="text-sm text-gray-600">Avg: {stat.avgMarks}%</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{stat.totalClasses}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide">Total Classes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{stat.completedClasses}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide">Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">{stat.upcomingClasses}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide">Upcoming</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium text-gray-900">
                      {Math.round((stat.completedClasses / stat.totalClasses) * 100)}%
                    </span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(stat.completedClasses, stat.totalClasses)}`}
                      style={{ 
                        width: `${(stat.completedClasses / stat.totalClasses) * 100}%`,
                        animationDelay: `${index * 200}ms`
                      }}
                    ></div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-4 flex space-x-2">
                  <button 
                    onClick={() => {
                      setSelectedBatchForAction(stat);
                      setShowBatchDetailsModal(true);
                    }}
                    className="px-3 py-1 text-xs bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors"
                  >
                    View Details
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedBatchForAction(stat);
                      setSelectedTab('attendance');
                    }}
                    className="px-3 py-1 text-xs bg-green-50 text-green-600 rounded-full hover:bg-green-100 transition-colors"
                  >
                    Take Attendance
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedBatchForAction(stat);
                      setShowStudentsModal(true);
                    }}
                    className="px-3 py-1 text-xs bg-gray-50 text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    View Students
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const AnnouncementSection = () => {
    const [announcements, setAnnouncements] = useState([
      {
        id: 1,
        title: 'Mid-term Exam Schedule',
        message: 'Mid-term examinations will be conducted from March 15-20, 2025.',
        batch: 'All Batches',
        type: 'important',
        date: '2025-02-28',
        urgent: true
      },
      {
        id: 2,
        title: 'Lab Session Cancelled',
        message: 'Tomorrow\'s lab session for CSA batch is cancelled due to technical issues.',
        batch: 'CSA',
        type: 'info',
        date: '2025-02-27',
        urgent: false
      }
    ]);

    const [showCreateForm, setShowCreateForm] = useState(false);
    const [newAnnouncement, setNewAnnouncement] = useState({
      title: '',
      message: '',
      batch: 'All Batches',
      type: 'info',
      urgent: false
    });

    const batches = ['All Batches', 'CSA', 'CSB', 'CSD', 'IT-A', 'IT-B'];

    const handleCreateAnnouncement = () => {
      if (newAnnouncement.title && newAnnouncement.message) {
        const announcement = {
          id: Date.now(),
          ...newAnnouncement,
          date: new Date().toISOString().split('T')[0]
        };
        setAnnouncements([announcement, ...announcements]);
        setNewAnnouncement({ title: '', message: '', batch: 'All Batches', type: 'info', urgent: false });
        setShowCreateForm(false);
        alert('Announcement created successfully!');
      }
    };

    return (
      <div className="space-y-4">
        {/* Create Announcement Button */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create New Announcement
          </button>
        </div>

        {/* Create Form */}
        {showCreateForm && (
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4">Create Announcement</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={newAnnouncement.title}
                  onChange={(e) => setNewAnnouncement(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter announcement title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  value={newAnnouncement.message}
                  onChange={(e) => setNewAnnouncement(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows="3"
                  placeholder="Enter announcement message"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Target Batch</label>
                  <select
                    value={newAnnouncement.batch}
                    onChange={(e) => setNewAnnouncement(prev => ({ ...prev, batch: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {batches.map(batch => (
                      <option key={batch} value={batch}>{batch}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <select
                    value={newAnnouncement.type}
                    onChange={(e) => setNewAnnouncement(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="info">Info</option>
                    <option value="important">Important</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="urgent"
                  checked={newAnnouncement.urgent}
                  onChange={(e) => setNewAnnouncement(prev => ({ ...prev, urgent: e.target.checked }))}
                  className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="urgent" className="text-sm text-gray-700">Mark as urgent</label>
              </div>
              
              <div className="flex space-x-3 pt-2">
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1 py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateAnnouncement}
                  className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg"
                >
                  Create Announcement
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Announcements List */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Recent Announcements</h3>
          
          <div className="space-y-3">
            {announcements.map(announcement => (
              <div key={announcement.id} className={`border rounded-lg p-4 ${
                announcement.urgent ? 'border-red-200 bg-red-50' : 'border-gray-200'
              }`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-gray-900">{announcement.title}</h4>
                      {announcement.urgent && <AlertCircle className="w-4 h-4 text-red-500" />}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{announcement.message}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>To: {announcement.batch}</span>
                      <span>{announcement.date}</span>
                      <span className={`px-2 py-1 rounded-full ${
                        announcement.type === 'urgent' ? 'bg-red-100 text-red-700' :
                        announcement.type === 'important' ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {announcement.type}
                      </span>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-red-600">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const SwapRequestsSection = () => {
    const pendingRequests = swapRequests.filter(req => req.status === 'pending' && req.requestedFaculty === user.name);
    const resolvedRequests = swapRequests.filter(req => req.status !== 'pending' && req.requestedFaculty === user.name);
    const sentRequests = swapRequests.filter(req => req.requester === user.name);

    const handleSwapResponse = (requestId, response) => {
      const request = swapRequests.find(req => req.id === requestId);
      
      // Update swap request status
      setSwapRequests(prev => prev.map(req => 
        req.id === requestId 
          ? { ...req, status: response, responseDate: new Date().toISOString() }
          : req
      ));
      
      // Create notification for the requesting faculty
      const notification = {
        id: Date.now() + Math.random(),
        targetFaculty: request.requester,
        message: response === 'approved' 
          ? `Your swap request has been APPROVED by ${user.name}! Your ${request.requesterClass.subject} class (${request.requesterClass.time}) has been swapped with their ${request.targetClass.subject} class (${request.targetClass.time}).`
          : `Your swap request has been DECLINED by ${user.name}. Your original class schedule remains unchanged.`,
        type: response === 'approved' ? 'success' : 'warning',
        timestamp: new Date().toISOString(),
        read: false,
        swapDetails: {
          requesterClass: request.requesterClass,
          targetClass: request.targetClass,
          approved: response === 'approved'
        }
      };
      
      // Add notification (in real app, this would be sent to backend to notify the other faculty)
      setNotifications(prev => [...prev, notification]);
      
      if (response === 'approved') {
        // Update the institution schedule by swapping the faculty assignments
        setInstitutionSchedule(prev => {
          const newSchedule = { ...prev };
          
          // Find and swap classes in all days
          Object.keys(newSchedule).forEach(day => {
            newSchedule[day] = newSchedule[day].map(slot => {
              // Find the requester's class and assign it to current user
              if (slot.faculty === request.requester && 
                  slot.time === request.requesterClass.time &&
                  slot.subject === request.requesterClass.subject &&
                  slot.batch === request.requesterClass.batch) {
                return { ...slot, faculty: user.name };
              }
              // Find current user's class and assign it to requester
              else if (slot.faculty === user.name &&
                       slot.time === request.targetClass.time &&
                       slot.subject === request.targetClass.subject &&
                       slot.batch === request.targetClass.batch) {
                return { ...slot, faculty: request.requester };
              }
              return slot;
            });
          });
          
          return newSchedule;
        });
        
        alert(`✅ Swap Request APPROVED!\n\n🔄 Classes Swapped:\n• Your ${request.targetClass.subject} - ${request.targetClass.batch} (${request.targetClass.time})\n• Their ${request.requesterClass.subject} - ${request.requesterClass.batch} (${request.requesterClass.time})\n\n📧 ${request.requester} has been notified\n📚 Students will be informed of the change\n🔄 Your timetable has been updated`);
      } else {
        alert(`❌ Swap Request DECLINED\n\n📧 ${request.requester} has been notified\n📅 Your original schedule remains unchanged`);
      }
    };

    return (
      <div className="space-y-6">
        {/* Incoming Requests */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Incoming Swap Requests</h3>
                <p className="text-sm text-gray-600 mt-1">Requests from other faculty to swap classes with you</p>
              </div>
              {pendingRequests.length > 0 && (
                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                  {pendingRequests.length} pending
                </span>
              )}
            </div>
          </div>

          <div className="p-6">
            {pendingRequests.length > 0 ? (
              <div className="space-y-4">
                {pendingRequests.map((request) => (
                  <div key={request.id} className="border border-orange-200 bg-orange-50 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                          <ArrowLeftRight className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">Swap Request from {request.requester}</h4>
                          <p className="text-sm text-gray-600 mt-1">Requested on {new Date(request.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-medium">
                        Pending Response
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-4 border border-orange-200">
                        <div className="text-xs font-medium text-orange-700 uppercase tracking-wide mb-2">Their Class</div>
                        <div className="font-medium text-gray-900">{request.requesterClass.subject} - {request.requesterClass.batch}</div>
                        <div className="text-sm text-gray-600">{request.requesterClass.time} • {request.requesterClass.room}</div>
                      </div>
                      <div className="bg-white rounded-lg p-4 border border-orange-200">
                        <div className="text-xs font-medium text-orange-700 uppercase tracking-wide mb-2">Your Class</div>
                        <div className="font-medium text-gray-900">{request.targetClass.subject} - {request.targetClass.batch}</div>
                        <div className="text-sm text-gray-600">{request.targetClass.time} • {request.targetClass.room}</div>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-orange-200 mb-4">
                      <div className="text-xs font-medium text-orange-700 uppercase tracking-wide mb-2">Reason</div>
                      <p className="text-sm text-gray-700">{request.reason}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-600">
                        <Bell className="w-4 h-4 mr-1" />
                        {request.notifyStudents ? 'Students will be notified' : 'Students will not be notified'}
                      </div>
                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleSwapResponse(request.id, 'declined')}
                          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-lg transition-colors"
                        >
                          Decline
                        </button>
                        <button
                          onClick={() => handleSwapResponse(request.id, 'approved')}
                          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
                        >
                          Approve Swap
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <ArrowLeftRight className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <div className="font-medium">No incoming swap requests</div>
                <div className="text-sm mt-1">Other faculty swap requests will appear here</div>
              </div>
            )}
          </div>
        </div>

        {/* Resolved Requests */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Resolved Requests</h3>
                <p className="text-sm text-gray-600 mt-1">Previously handled swap requests</p>
              </div>
              {resolvedRequests.length > 0 && (
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                  {resolvedRequests.length} resolved
                </span>
              )}
            </div>
          </div>

          <div className="p-6">
            {resolvedRequests.length > 0 ? (
              <div className="space-y-4">
                {resolvedRequests.map((request) => (
                  <div key={request.id} className={`border rounded-lg p-6 ${
                    request.status === 'approved' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                  }`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          request.status === 'approved' ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          {request.status === 'approved' ? (
                            <CheckSquare className="w-5 h-5 text-green-600" />
                          ) : (
                            <X className="w-5 h-5 text-red-600" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">
                            Swap Request from {request.requester} - {request.status.toUpperCase()}
                          </h4>
                          <p className="text-sm text-gray-600 mt-1">
                            Requested on {new Date(request.date).toLocaleDateString()}
                          </p>
                          {request.responseDate && (
                            <p className="text-sm text-gray-600">
                              Responded on {new Date(request.responseDate).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        request.status === 'approved' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className={`rounded-lg p-4 border ${
                        request.status === 'approved' ? 'bg-white border-green-200' : 'bg-white border-red-200'
                      }`}>
                        <div className={`text-xs font-medium uppercase tracking-wide mb-2 ${
                          request.status === 'approved' ? 'text-green-700' : 'text-red-700'
                        }`}>
                          Their Class
                        </div>
                        <div className="font-medium text-gray-900">{request.requesterClass.subject} - {request.requesterClass.batch}</div>
                        <div className="text-sm text-gray-600">{request.requesterClass.time} • {request.requesterClass.room}</div>
                      </div>
                      <div className={`rounded-lg p-4 border ${
                        request.status === 'approved' ? 'bg-white border-green-200' : 'bg-white border-red-200'
                      }`}>
                        <div className={`text-xs font-medium uppercase tracking-wide mb-2 ${
                          request.status === 'approved' ? 'text-green-700' : 'text-red-700'
                        }`}>
                          Your Class
                        </div>
                        <div className="font-medium text-gray-900">{request.targetClass.subject} - {request.targetClass.batch}</div>
                        <div className="text-sm text-gray-600">{request.targetClass.time} • {request.targetClass.room}</div>
                      </div>
                    </div>

                    <div className={`rounded-lg p-4 border mt-4 ${
                      request.status === 'approved' ? 'bg-white border-green-200' : 'bg-white border-red-200'
                    }`}>
                      <div className={`text-xs font-medium uppercase tracking-wide mb-2 ${
                        request.status === 'approved' ? 'text-green-700' : 'text-red-700'
                      }`}>
                        Reason
                      </div>
                      <p className="text-sm text-gray-700">{request.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <div className="font-medium">No resolved requests</div>
                <div className="text-sm mt-1">Approved or declined requests will appear here</div>
              </div>
            )}
          </div>
        </div>

        {/* Sent Requests */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Your Sent Requests</h3>
                <p className="text-sm text-gray-600 mt-1">Swap requests you've sent to other faculty</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            {sentRequests.length > 0 ? (
              <div className="space-y-4">
                {sentRequests.map((request) => (
                  <div key={request.id} className={`border rounded-lg p-4 ${
                    request.status === 'pending' ? 'border-blue-200 bg-blue-50' :
                    request.status === 'approved' ? 'border-green-200 bg-green-50' :
                    'border-red-200 bg-red-50'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Request to {request.requestedFaculty}</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Swap {request.requesterClass.subject} - {request.requesterClass.batch} ({request.requesterClass.time})
                          with {request.targetClass.subject} - {request.targetClass.batch} ({request.targetClass.time})
                        </p>
                        <p className="text-xs text-gray-500 mt-2">Sent on {new Date(request.date).toLocaleDateString()}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        request.status === 'pending' ? 'bg-blue-100 text-blue-700' :
                        request.status === 'approved' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <div className="font-medium">No sent requests</div>
                <div className="text-sm mt-1">Your swap requests to other faculty will appear here</div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const CancelModal = () => {
    const [cancelData, setCancelData] = useState({
      reason: '',
      notifyStudents: true,
      rescheduleNow: false,
      rescheduleSlot: '',
      rescheduleDate: ''
    });

    const availableSlots = [
      { day: 'Mon', time: '14:00-15:00', room: 'LR-15' },
      { day: 'Mon', time: '16:00-17:00', room: 'LR-16' },
      { day: 'Tue', time: '13:00-14:00', room: 'LR-17' },
      { day: 'Tue', time: '16:00-17:00', room: 'LR-18' },
      { day: 'Wed', time: '13:00-14:00', room: 'LR-19' },
      { day: 'Wed', time: '15:00-16:00', room: 'LR-20' },
      { day: 'Thu', time: '14:00-15:00', room: 'LR-21' },
      { day: 'Thu', time: '16:00-17:00', room: 'LR-22' },
      { day: 'Fri', time: '13:00-14:00', room: 'LR-23' },
      { day: 'Fri', time: '16:00-17:00', room: 'LR-24' }
    ];

    return showCancelModal && (
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setShowCancelModal(false);
          }
        }}
      >
        <div 
          className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Cancel Class</h3>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowCancelModal(false);
                }}
                className="text-gray-400 hover:text-gray-600"
                type="button"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {selectedClass && (
              <div className="mt-2 text-sm text-gray-600">
                {selectedClass.subject} - {selectedClass.batch} • {selectedClass.time} • {selectedClass.room}
              </div>
            )}
          </div>
          
          <div className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for Cancellation *
              </label>
              <textarea
                value={cancelData.reason}
                onChange={(e) => setCancelData(prev => ({ ...prev, reason: e.target.value }))}
                placeholder="Enter reason for cancelling the class..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                rows="3"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="notifyStudents"
                checked={cancelData.notifyStudents}
                onChange={(e) => setCancelData(prev => ({ ...prev, notifyStudents: e.target.checked }))}
                className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="notifyStudents" className="text-sm text-gray-700">
                Notify students about the cancellation
              </label>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex items-center mb-3">
                <input
                  type="checkbox"
                  id="rescheduleNow"
                  checked={cancelData.rescheduleNow}
                  onChange={(e) => setCancelData(prev => ({ ...prev, rescheduleNow: e.target.checked }))}
                  className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="rescheduleNow" className="text-sm font-medium text-gray-700">
                  Reschedule this class now
                </label>
              </div>

              {cancelData.rescheduleNow && (
                <div className="space-y-3 ml-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Available Time Slots
                    </label>
                    <select
                      value={cancelData.rescheduleSlot}
                      onChange={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setCancelData(prev => ({ ...prev, rescheduleSlot: e.target.value }));
                      }}
                      onFocus={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      onBlur={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      onMouseDown={(e) => {
                        e.stopPropagation();
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select available time slot...</option>
                      {availableSlots.map((slot, index) => (
                        <option key={index} value={`${slot.day}-${slot.time}-${slot.room}`}>
                          {slot.day} • {slot.time} • {slot.room}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Reschedule Date
                    </label>
                    <input
                      type="date"
                      value={cancelData.rescheduleDate}
                      onChange={(e) => setCancelData(prev => ({ ...prev, rescheduleDate: e.target.value }))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>
              )}
            </div>
            
            <div className="mt-6 flex space-x-3">
              <button
                onClick={() => {
                  setShowCancelModal(false);
                  setCancelData({ reason: '', notifyStudents: true, rescheduleNow: false, rescheduleSlot: '', rescheduleDate: '' });
                }}
                className="flex-1 py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!cancelData.reason.trim()) {
                    alert('Please provide a reason for cancellation');
                    return;
                  }
                  
                  if (cancelData.rescheduleNow && (!cancelData.rescheduleSlot || !cancelData.rescheduleDate)) {
                    alert('Please select reschedule slot and date');
                    return;
                  }
                  
                  const currentDay = getCurrentDay();
                  const actualDay = facultySchedule[currentDay] ? currentDay : 'Mon';
                  
                  // Handle the cancellation with optional rescheduling
                  const rescheduleInfo = cancelData.rescheduleNow ? {
                    slot: cancelData.rescheduleSlot,
                    date: cancelData.rescheduleDate
                  } : null;
                  
                  handleClassCancel(selectedClass, actualDay, rescheduleInfo);
                  
                  let message = cancelData.rescheduleNow 
                    ? `✅ CLASS RESCHEDULED SUCCESSFULLY!\n\n📚 Class: ${selectedClass?.subject} - ${selectedClass?.batch}\n⏰ Original: ${selectedClass?.time} • ${selectedClass?.room}\n🔄 Reason: ${cancelData.reason}`
                    : `❌ CLASS CANCELLED SUCCESSFULLY!\n\n📚 Class: ${selectedClass?.subject} - ${selectedClass?.batch}\n⏰ Time: ${selectedClass?.time} • ${selectedClass?.room}\n📝 Reason: ${cancelData.reason}`;
                  
                  if (cancelData.rescheduleNow) {
                    const [day, time, room] = cancelData.rescheduleSlot.split('-');
                    message += `\n\n🆕 Rescheduled to: ${day} • ${time} • ${room}\n📅 Date: ${cancelData.rescheduleDate}`;
                  }
                  
                  message += `\n\n🔔 ${cancelData.notifyStudents ? 'Students have been notified' : 'Students will not be notified'}`;
                  message += `\n📊 Timetables updated instantly for all affected students`;
                  message += `\n🔄 Your schedule has been refreshed automatically`;
                  
                  alert(message);
                  setShowCancelModal(false);
                  setCancelData({ reason: '', notifyStudents: true, rescheduleNow: false, rescheduleSlot: '', rescheduleDate: '' });
                }}
                disabled={!cancelData.reason.trim() || (cancelData.rescheduleNow && (!cancelData.rescheduleSlot || !cancelData.rescheduleDate))}
                className="flex-1 py-2 px-4 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium rounded-lg"
              >
                {cancelData.rescheduleNow ? 'Cancel & Reschedule' : 'Cancel Class'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Batch Details Modal
  const BatchDetailsModal = () => {
    if (!showBatchDetailsModal || !selectedBatchForAction) return null;

    const batch = selectedBatchForAction;
    const recentClasses = [
      { date: '2025-02-27', topic: 'Binary Search Trees', attendance: '28/32', status: 'completed' },
      { date: '2025-02-24', topic: 'Graph Algorithms', attendance: '30/32', status: 'completed' },
      { date: '2025-02-22', topic: 'Dynamic Programming', attendance: '27/32', status: 'completed' },
      { date: '2025-02-20', topic: 'Sorting Algorithms', attendance: '31/32', status: 'completed' },
      { date: '2025-03-01', topic: 'Advanced Trees', attendance: '-', status: 'upcoming' }
    ];

    return (
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setShowBatchDetailsModal(false);
            setSelectedBatchForAction(null);
          }
        }}
      >
        <div 
          className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{batch.batch} - Detailed Statistics</h3>
                <p className="text-sm text-gray-600 mt-1">{batch.subject}</p>
              </div>
              <button
                onClick={() => {
                  setShowBatchDetailsModal(false);
                  setSelectedBatchForAction(null);
                }}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Summary Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">{batch.totalClasses}</div>
                <div className="text-xs text-gray-600">Total Classes</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-green-600">{batch.completedClasses}</div>
                <div className="text-xs text-gray-600">Completed</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">{batch.students}</div>
                <div className="text-xs text-gray-600">Students</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-purple-600">{batch.avgMarks}%</div>
                <div className="text-xs text-gray-600">Avg Marks</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Course Progress</span>
                <span className="font-medium">{Math.round((batch.completedClasses / batch.totalClasses) * 100)}%</span>
              </div>
              <div className="bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(batch.completedClasses / batch.totalClasses) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Recent Classes */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Recent Classes</h4>
              <div className="space-y-2">
                {recentClasses.map((classItem, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{classItem.topic}</div>
                      <div className="text-sm text-gray-600">{classItem.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">{classItem.attendance}</div>
                      <div className={`text-xs px-2 py-1 rounded-full ${
                        classItem.status === 'completed' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {classItem.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-gray-200">
            <button
              onClick={() => {
                setShowBatchDetailsModal(false);
                setSelectedBatchForAction(null);
              }}
              className="w-full py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Students List Modal
  const StudentsModal = () => {
    if (!showStudentsModal || !selectedBatchForAction) return null;

    const batch = selectedBatchForAction;
    const students = [
      { rollNo: '2021001', name: 'Rahul Sharma', attendance: '85%', lastSeen: '2025-02-27', marks: 78 },
      { rollNo: '2021002', name: 'Priya Patel', attendance: '92%', lastSeen: '2025-02-27', marks: 85 },
      { rollNo: '2021003', name: 'Amit Kumar', attendance: '76%', lastSeen: '2025-02-26', marks: 72 },
      { rollNo: '2021004', name: 'Sneha Gupta', attendance: '88%', lastSeen: '2025-02-27', marks: 82 },
      { rollNo: '2021005', name: 'Rohit Singh', attendance: '94%', lastSeen: '2025-02-27', marks: 88 },
      { rollNo: '2021006', name: 'Anisha Reddy', attendance: '82%', lastSeen: '2025-02-25', marks: 75 },
      { rollNo: '2021007', name: 'Karan Malhotra', attendance: '79%', lastSeen: '2025-02-27', marks: 70 },
      { rollNo: '2021008', name: 'Divya Sharma', attendance: '91%', lastSeen: '2025-02-27', marks: 87 }
    ];

    const getAttendanceColor = (attendance) => {
      const value = parseInt(attendance);
      if (value >= 85) return 'text-green-600 bg-green-50';
      if (value >= 75) return 'text-yellow-600 bg-yellow-50';
      return 'text-red-600 bg-red-50';
    };

    return (
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setShowStudentsModal(false);
            setSelectedBatchForAction(null);
          }
        }}
      >
        <div 
          className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{batch.batch} - Student List</h3>
                <p className="text-sm text-gray-600 mt-1">{batch.subject} • {students.length} students</p>
              </div>
              <button
                onClick={() => {
                  setShowStudentsModal(false);
                  setSelectedBatchForAction(null);
                }}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Summary */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <div className="text-lg font-bold text-blue-600">{students.length}</div>
                <div className="text-xs text-gray-600">Total Students</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <div className="text-lg font-bold text-green-600">
                  {students.filter(s => parseInt(s.attendance) >= 85).length}
                </div>
                <div className="text-xs text-gray-600">Good Attendance</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <div className="text-lg font-bold text-orange-600">
                  {Math.round(students.reduce((sum, s) => sum + s.marks, 0) / students.length)}%
                </div>
                <div className="text-xs text-gray-600">Class Average</div>
              </div>
            </div>

            {/* Students List */}
            <div className="space-y-3">
              {students.map((student, index) => (
                <div key={student.rollNo} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-semibold text-sm">{index + 1}</span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{student.name}</div>
                      <div className="text-sm text-gray-600">{student.rollNo}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">{student.marks}%</div>
                      <div className="text-xs text-gray-500">Average</div>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getAttendanceColor(student.attendance)}`}>
                      {student.attendance}
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">{student.lastSeen}</div>
                      <div className="text-xs text-gray-500">Last seen</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 border-t border-gray-200">
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setSelectedBatchForAction(batch);
                  setShowStudentsModal(false);
                  setSelectedTab('attendance');
                }}
                className="flex-1 py-2 px-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg"
              >
                Take Attendance
              </button>
              <button
                onClick={() => {
                  setShowStudentsModal(false);
                  setSelectedBatchForAction(null);
                }}
                className="flex-1 py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg"
              >
                Close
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
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setSelectedTab('home')}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-blue-100 text-blue-800"
              >
                <Calendar className="w-4 h-4" />
                <span className="text-sm font-medium">Dashboard</span>
              </button>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">Faculty Portal</h1>
                <p className="text-sm text-gray-600">{user.name} • DSA Faculty</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-500 hover:text-gray-700"
              >
                <Bell className="w-5 h-5" />
                {notifications.filter(n => n.targetFaculty === user.name && !n.read).length > 0 && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white font-bold">
                      {notifications.filter(n => n.targetFaculty === user.name && !n.read).length}
                    </span>
                  </div>
                )}
              </button>
              <button
                onClick={onLogout}
                className="p-2 text-gray-500 hover:text-gray-700"
              >
                <User className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications Panel */}
      {showNotifications && (
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="max-w-md">
            <h3 className="font-semibold text-gray-900 mb-3">Notifications</h3>
            {notifications.filter(n => n.targetFaculty === user.name).length > 0 ? (
              <div className="space-y-3">
                {notifications
                  .filter(n => n.targetFaculty === user.name)
                  .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                  .slice(0, 5)
                  .map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-3 rounded-lg border ${
                        notification.read 
                          ? 'bg-gray-50 border-gray-200' 
                          : notification.type === 'success'
                          ? 'bg-green-50 border-green-200'
                          : 'bg-orange-50 border-orange-200'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className={`text-sm ${notification.read ? 'text-gray-700' : 'text-gray-900 font-medium'}`}>
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(notification.timestamp).toLocaleString()}
                          </p>
                        </div>
                        {!notification.read && (
                          <button
                            onClick={() => {
                              setNotifications(prev => prev.map(n => 
                                n.id === notification.id ? { ...n, read: true } : n
                              ));
                            }}
                            className="ml-2 text-xs text-blue-600 hover:text-blue-800"
                          >
                            Mark Read
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No notifications</p>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="p-4 space-y-4">
        {/* Current Time - Centered Header */}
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

        {/* Tab Content */}
        {selectedTab === 'home' && (
          <>
            {/* Faculty Timetable */}
            <WeeklyTimetable />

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
          </>
        )}

        {/* Take Attendance Tab */}
        {selectedTab === 'attendance' && (
          <AttendanceSection />
        )}

        {/* Class Count Tab */}
        {selectedTab === 'stats' && (
          <ClassStatsSection />
        )}

        {/* Swap Requests Tab */}
        {selectedTab === 'swaps' && (
          <SwapRequestsSection />
        )}

        {/* Announcements Tab */}
        {selectedTab === 'announcements' && (
          <AnnouncementSection />
        )}
      </div>

      <AttendanceModal />
      <SwapModal />
      <CancelModal />
      <BatchDetailsModal />
      <StudentsModal />

      {/* Spacer for any fixed elements */}
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-40">
        <div className="flex justify-around max-w-xl mx-auto">
          <button 
            onClick={() => setSelectedTab('home')}
            className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors ${
              selectedTab === 'home' 
                ? 'text-blue-600 bg-blue-50' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Home className="w-4 h-4 mb-1" />
            <span className="text-xs font-medium">Home</span>
          </button>
          
          <button 
            onClick={() => setSelectedTab('attendance')}
            className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors ${
              selectedTab === 'attendance' 
                ? 'text-blue-600 bg-blue-50' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <UserCheck className="w-4 h-4 mb-1" />
            <span className="text-xs font-medium">Attendance</span>
          </button>
          
          <button 
            onClick={() => setSelectedTab('stats')}
            className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors ${
              selectedTab === 'stats' 
                ? 'text-blue-600 bg-blue-50' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <BarChart3 className="w-4 h-4 mb-1" />
            <span className="text-xs font-medium">Class Count</span>
          </button>
          
          <button 
            onClick={() => setSelectedTab('swaps')}
            className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors relative ${
              selectedTab === 'swaps' 
                ? 'text-blue-600 bg-blue-50' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <ArrowLeftRight className="w-4 h-4 mb-1" />
            <span className="text-xs font-medium">Swaps</span>
            {swapRequests.filter(req => req.status === 'pending' && req.requestedFaculty === user.name).length > 0 && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-bold">
                  {swapRequests.filter(req => req.status === 'pending' && req.requestedFaculty === user.name).length}
                </span>
              </div>
            )}
          </button>
          
          <button 
            onClick={() => setSelectedTab('announcements')}
            className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors ${
              selectedTab === 'announcements' 
                ? 'text-blue-600 bg-blue-50' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Megaphone className="w-4 h-4 mb-1" />
            <span className="text-xs font-medium">Announcements</span>
          </button>
        </div>
      </div>

      <div className="h-20"></div>
    </div>
  );
}