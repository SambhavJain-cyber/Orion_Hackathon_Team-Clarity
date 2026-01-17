// src/TimetableApp.jsx
import React, { useState, useEffect, useMemo } from "react";
import { 
  Calendar, 
  Users, 
  BookOpen, 
  MapPin, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  X, 
  Download, 
  Upload, 
  Settings, 
  Play, 
  Pause,
  RefreshCw,
  User,
  GraduationCap,
  Building,
  Home,
  BarChart3,
  FileText,
  Bell,
  Plus,
  Trash2,
  Edit3,
  ArrowLeftRight,
  Shuffle
} from "lucide-react";

/**
 * Advanced Timetable Generator with Modern UI/UX
 * Features:
 * - CSV data management for subjects, teachers, rooms, batches
 * - Intelligent scheduling with constraints
 * - Live timetable management with cancellation/rescheduling
 * - Modern, responsive UI with dark theme support
 * - Real-time updates and notifications
 */

const API_PREFIX = "/api";

export default function TimetableApp() {
  // Core Data State
  const [data, setData] = useState({ subjects: [], teachers: [], rooms: [], batches: [], pending: [] });
  const [config, setConfig] = useState({
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    periods: [
      { id: 1, time: "09:00-10:00" },
      { id: 2, time: "10:00-11:00" },
      { id: 3, time: "11:00-12:00" },
      { id: 4, time: "12:00-13:00" },
      { id: 5, time: "13:00-14:00" },
      { id: 6, time: "14:00-15:00" },
      { id: 7, time: "15:00-16:00" },
      { id: 8, time: "16:00-17:00" }
    ],
    lunchPeriods: [4, 5],
    maxConsecutiveForTeacher: 2,
    preferMorningCredits: 3,
    totalWeeks: 15
  });

  // UI State
  const [activeTab, setActiveTab] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [showSwapModal, setShowSwapModal] = useState(false);

  // Scheduling State
  const [schedule, setSchedule] = useState(null);
  const [pending, setPending] = useState([]);
  const [log, setLog] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [cancellingSlot, setCancellingSlot] = useState(null);
  const [rescheduleOptions, setRescheduleOptions] = useState([]);
  const [swapOptions, setSwapOptions] = useState([]);
  const [swappingSlot, setSwappingSlot] = useState(null);
  const [googleStatus, setGoogleStatus] = useState({ configured: false, loading: true, reason: null });
  const [isSyncingGoogle, setIsSyncingGoogle] = useState(false);
  const [autoSyncGoogle, setAutoSyncGoogle] = useState(false);

  function appendLog(msg, type = "info") {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = { 
      id: Date.now(), 
      message: msg, 
      timestamp, 
      type 
    };
    setLog((s) => [logEntry, ...s].slice(0, 100));
  }

  useEffect(() => {
    fetchData();
    fetchPending();
    fetchSavedSchedule();
    fetchGoogleCalendarStatus();
    
    // Apply dark mode class
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    if (!googleStatus.configured && autoSyncGoogle) {
      setAutoSyncGoogle(false);
    }
  }, [googleStatus.configured, autoSyncGoogle]);

  // API Functions
  async function fetchData() {
    try {
      const res = await fetch(`${API_PREFIX}/data`);
      const j = await res.json();
      setData(j);
      if (j.batches.length > 0 && !selectedBatch) {
        setSelectedBatch(j.batches[0].id);
      }
      appendLog("Loaded CSV data from server.", "success");
    } catch (e) {
      appendLog("Error fetching data: " + e.message, "error");
    }
  }

  async function fetchPending() {
    try {
      const res = await fetch(`${API_PREFIX}/pending`);
      const j = await res.json();
      setPending(j || []);
    } catch (e) {
      appendLog("Error fetching pending: " + e.message, "error");
    }
  }

  async function fetchSavedSchedule() {
    try {
      const res = await fetch(`${API_PREFIX}/schedule`);
      const j = await res.json();
      if (j && j.schedule) {
        setSchedule(j.schedule);
        appendLog("Loaded saved schedule from server.", "success");
      }
    } catch (e) {
      appendLog("Error fetching saved schedule: " + e.message, "error");
    }
  }

  async function fetchGoogleCalendarStatus() {
    try {
      const res = await fetch(`${API_PREFIX}/google-calendar/status`);
      if (!res.ok) {
        throw new Error(`Status ${res.status}`);
      }
      const status = await res.json();
      setGoogleStatus({ ...status, loading: false });
    } catch (error) {
      setGoogleStatus({ configured: false, loading: false, reason: error.message });
      appendLog("Google Calendar status check failed: " + error.message, "warning");
    }
  }

  async function saveScheduleToServer() {
    if (!schedule) {
      appendLog("No schedule to save.", "warning");
      return;
    }
    try {
      const res = await fetch(`${API_PREFIX}/save-schedule`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ schedule, config, syncGoogleCalendar: autoSyncGoogle })
      });
      const j = await res.json();
      if (j.ok) {
        appendLog("Schedule saved and CSVs exported successfully!", "success");
        if (j.google && j.google.ok) {
          appendLog(`Google Calendar synced: ${j.google.total} events processed (inserted: ${j.google.inserted}, updated: ${j.google.updated}, removed: ${j.google.removed}).`, "success");
        } else if (j.google && !j.google.skipped) {
          appendLog("Google Calendar sync failed: " + (j.google.error || j.google.reason || "Unknown error"), "error");
        } else if (autoSyncGoogle && j.google && j.google.skipped) {
          appendLog("Google Calendar sync skipped: " + (j.google.reason || "Integration not ready"), "warning");
        }
      } else {
        appendLog("Error saving schedule: " + j.error, "error");
      }
    } catch (e) {
      appendLog("Network error saving schedule: " + e.message, "error");
    }
  }

  async function syncGoogleCalendar() {
    if (!schedule) {
      appendLog("No schedule to sync.", "warning");
      return;
    }
    if (!googleStatus.configured) {
      appendLog("Google Calendar is not configured on the server.", "warning");
      return;
    }

    setIsSyncingGoogle(true);
    try {
      const res = await fetch(`${API_PREFIX}/google-calendar-sync`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ schedule, config })
      });
      const j = await res.json();
      if (j.ok) {
        const result = j.result;
        appendLog(`Google Calendar synced successfully. Events processed: ${result.total} (inserted: ${result.inserted}, updated: ${result.updated}, removed: ${result.removed}).`, "success");
      } else {
        appendLog("Google Calendar sync failed: " + (j.error || "Unknown error"), "error");
      }
    } catch (error) {
      appendLog("Google Calendar sync error: " + error.message, "error");
    } finally {
      setIsSyncingGoogle(false);
      fetchGoogleCalendarStatus();
    }
  }

  // Local CSV Export Function
  function downloadScheduleCSV(batchId = null) {
    if (!schedule) {
      appendLog("No schedule to export.", "warning");
      return;
    }

    const batchesToExport = batchId ? [data.batches.find(b => b.id === batchId)] : data.batches;
    
    batchesToExport.forEach(batch => {
      if (!batch) return;
      
      const csvRows = [];
      const headers = ["Day", "Period", "Time", "Subject", "Type", "Teacher", "Room"];
      csvRows.push(headers.join(","));
      
      config.days.forEach(day => {
        config.periods.forEach(period => {
          if (config.lunchPeriods.includes(period.id)) {
            csvRows.push([day, period.id, period.time, "LUNCH", "", "", ""].join(","));
          } else {
            const slotKey = `${batch.id}-${day}-${period.id}`;
            const slot = schedule[slotKey];
            
            if (slot) {
              csvRows.push([
                day,
                period.id,
                period.time,
                slot.lesson.subjectId,
                slot.lesson.type,
                slot.teacherId,
                slot.roomId
              ].join(","));
            } else {
              csvRows.push([day, period.id, period.time, "", "", "", ""].join(","));
            }
          }
        });
      });
      
      const csvContent = csvRows.join("\\n");
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      
      link.setAttribute("href", url);
      link.setAttribute("download", `${batch.id}_timetable_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      appendLog(`Downloaded timetable CSV for ${batch.name}`, "success");
    });
  }

  // Scheduling Functions
  const timeSlots = useMemo(() => {
    const slots = [];
    config.days.forEach((day) => {
      config.periods.forEach((p) => {
        if (!config.lunchPeriods.includes(p.id)) {
          slots.push({ day, period: p.id, time: p.time, key: `${day}-${p.id}` });
        }
      });
    });
    return slots;
  }, [config]);

  function buildLessonPool(batchId) {
    const lessons = [];
    for (const s of data.subjects) {
      const theory = parseInt(s.theory) || 0;
      const practical = parseInt(s.practical) || 0;
      
      // Theory lessons
      for (let i = 0; i < theory; i++) {
        lessons.push({
          id: `${batchId}_${s.id}_T_${i}`,
          batch: batchId,
          subjectId: s.id,
          type: "theory",
          teacherId: s.fixedTeacher || "",
          roomType: "theory",
          credits: parseInt(s.credits) || 1,
          hasLab: s.hasLab === "true"
        });
      }
      
      // Practical lessons
      for (let i = 0; i < practical; i++) {
        lessons.push({
          id: `${batchId}_${s.id}_P_${i}`,
          batch: batchId,
          subjectId: s.id,
          type: "practical",
          teacherId: s.fixedTeacher || "",
          roomType: "lab",
          credits: parseInt(s.credits) || 1,
          hasLab: true
        });
      }
    }
    return lessons;
  }

  function isTeacherAvailable(teacherId, day, period, currentSchedule, excludeBatch = null) {
    for (const key of Object.keys(currentSchedule)) {
      const [batch, slotDay, slotPeriod] = key.split("-");
      if (excludeBatch && batch === excludeBatch) continue;
      if (slotDay === day && parseInt(slotPeriod) === period) {
        if (currentSchedule[key].teacherId === teacherId) {
          return false;
        }
      }
    }
    return true;
  }

  function isRoomAvailable(roomId, day, period, currentSchedule, excludeBatch = null) {
    for (const key of Object.keys(currentSchedule)) {
      const [batch, slotDay, slotPeriod] = key.split("-");
      if (excludeBatch && batch === excludeBatch) continue;
      if (slotDay === day && parseInt(slotPeriod) === period) {
        if (currentSchedule[key].roomId === roomId) {
          return false;
        }
      }
    }
    return true;
  }

  function checkTeacherConsecutiveLimit(teacherId, day, period, currentSchedule) {
    let consecutive = 1; // Current period
    
    // Check backwards
    for (let p = period - 1; p >= 1; p--) {
      if (config.lunchPeriods.includes(p)) break;
      let found = false;
      for (const key of Object.keys(currentSchedule)) {
        const [, slotDay, slotPeriod] = key.split("-");
        if (slotDay === day && parseInt(slotPeriod) === p) {
          if (currentSchedule[key].teacherId === teacherId) {
            consecutive++;
            found = true;
            break;
          }
        }
      }
      if (!found) break;
    }
    
    // Check forwards
    for (let p = period + 1; p <= 8; p++) {
      if (config.lunchPeriods.includes(p)) break;
      let found = false;
      for (const key of Object.keys(currentSchedule)) {
        const [, slotDay, slotPeriod] = key.split("-");
        if (slotDay === day && parseInt(slotPeriod) === p) {
          if (currentSchedule[key].teacherId === teacherId) {
            consecutive++;
            found = true;
            break;
          }
        }
      }
      if (!found) break;
    }
    
    return consecutive <= config.maxConsecutiveForTeacher;
  }

  function generateTimetable() {
    setIsGenerating(true);
    appendLog("Starting timetable generation...", "info");
    
    setTimeout(() => {
      try {
        const newSchedule = {};
        const unplacedLessons = [];
        
        // Build lesson pools for all batches
        const allLessons = [];
        for (const batch of data.batches) {
          const lessons = buildLessonPool(batch.id);
          allLessons.push(...lessons);
        }
        
        // Sort lessons by priority (high credits first, labs first)
        allLessons.sort((a, b) => {
          if (a.type === "practical" && b.type !== "practical") return -1;
          if (b.type === "practical" && a.type !== "practical") return 1;
          return b.credits - a.credits;
        });
        
        // Greedy scheduling with constraints
        for (const lesson of allLessons) {
          let placed = false;
          
          // Get available rooms for this lesson type
          const availableRooms = data.rooms.filter(r => r.type === lesson.roomType);
          
          // Try to place in morning slots first for high-credit subjects
          const slotsToTry = [...timeSlots];
          if (lesson.credits >= config.preferMorningCredits) {
            slotsToTry.sort((a, b) => a.period - b.period);
          }
          
          for (const slot of slotsToTry) {
            if (placed) break;
            
            const slotKey = `${lesson.batch}-${slot.day}-${slot.period}`;
            if (newSchedule[slotKey]) continue; // Slot already occupied
            
            // Check teacher availability
            if (!isTeacherAvailable(lesson.teacherId, slot.day, slot.period, newSchedule)) {
              continue;
            }
            
            // Check teacher consecutive limit
            if (!checkTeacherConsecutiveLimit(lesson.teacherId, slot.day, slot.period, newSchedule)) {
              continue;
            }
            
            // Find available room
            let assignedRoom = null;
            for (const room of availableRooms) {
              if (isRoomAvailable(room.id, slot.day, slot.period, newSchedule)) {
                assignedRoom = room.id;
                break;
              }
            }
            
            if (assignedRoom) {
              newSchedule[slotKey] = {
                lesson,
                teacherId: lesson.teacherId,
                roomId: assignedRoom,
                slot: { day: slot.day, period: slot.period, time: slot.time }
              };
              placed = true;
              appendLog(`Placed ${lesson.subjectId} (${lesson.type}) for ${lesson.batch} at ${slot.day} ${slot.time}`, "success");
            }
          }
          
          if (!placed) {
            unplacedLessons.push(lesson);
            appendLog(`Could not place ${lesson.subjectId} (${lesson.type}) for ${lesson.batch}`, "warning");
          }
        }
        
        setSchedule(newSchedule);
        appendLog(`Timetable generation completed. ${Object.keys(newSchedule).length} lessons placed, ${unplacedLessons.length} unplaced.`, "success");
        
        if (unplacedLessons.length > 0) {
          appendLog("Unplaced lessons added to pending queue for manual resolution.", "info");
        }
        
      } catch (error) {
        appendLog("Error during timetable generation: " + error.message, "error");
      } finally {
        setIsGenerating(false);
      }
    }, 100);
  }

  // Class Management Functions
  async function cancelClass(batchId, day, period) {
    const slotKey = `${batchId}-${day}-${period}`;
    const slotData = schedule[slotKey];
    
    if (!slotData) {
      appendLog("No class found in this slot to cancel.", "warning");
      return;
    }
    
    setCancellingSlot({ batchId, day, period, slotData });
    setShowCancelModal(true);
  }

  async function confirmCancelClass() {
    if (!cancellingSlot) return;
    
    const { batchId, day, period, slotData } = cancellingSlot;
    const slotKey = `${batchId}-${day}-${period}`;
    
    try {
      // Create pending request
      const pendingData = {
        batch: batchId,
        subjectId: slotData.lesson.subjectId,
        type: slotData.lesson.type,
        teacherId: slotData.teacherId,
        origDay: day,
        origPeriod: period
      };
      
      const res = await fetch(`${API_PREFIX}/pending`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pendingData)
      });
      
      if (res.ok) {
        // Remove from schedule
        const newSchedule = { ...schedule };
        delete newSchedule[slotKey];
        setSchedule(newSchedule);
        
        // Find reschedule options
        findRescheduleOptions(batchId, slotData.lesson);
        
        appendLog(`Class cancelled: ${slotData.lesson.subjectId} for ${batchId} at ${day} ${period}`, "success");
        fetchPending(); // Refresh pending list
        
        setShowCancelModal(false);
        setShowRescheduleModal(true);
      } else {
        appendLog("Error creating pending request", "error");
      }
    } catch (error) {
      appendLog("Error cancelling class: " + error.message, "error");
    }
    
    setCancellingSlot(null);
  }

  // Smart Class Swapping Function
  async function initiateSwap(batchId, day, period) {
    const slotKey = `${batchId}-${day}-${period}`;
    const slotData = schedule[slotKey];
    
    if (!slotData) {
      appendLog("No class found in this slot to swap.", "warning");
      return;
    }
    
    setSwappingSlot({ batchId, day, period, slotData });
    findSwapOptions(batchId, day, period, slotData);
    setShowSwapModal(true);
  }

  function findSwapOptions(batchId, day, period, slotData) {
    const options = [];
    const currentTeacher = slotData.teacherId;
    const currentSubject = slotData.lesson.subjectId;
    
    // Strategy 1: Check pending lectures for this batch first
    const batchPending = pending.filter(p => p.batch === batchId && p.status === 'pending');
    for (const pendingItem of batchPending) {
      const pendingTeacher = pendingItem.teacherId;
      if (isTeacherAvailable(pendingTeacher, day, period, schedule, batchId)) {
        // Check if we have appropriate room
        const requiredRoomType = pendingItem.type === 'practical' ? 'lab' : 'theory';
        const availableRoom = data.rooms.find(r => 
          r.type === requiredRoomType && 
          isRoomAvailable(r.id, day, period, schedule, batchId)
        );
        
        if (availableRoom) {
          options.push({
            type: 'pending',
            teacher: pendingTeacher,
            teacherName: data.teachers.find(t => t.id === pendingTeacher)?.name || pendingTeacher,
            subject: pendingItem.subjectId,
            lessonType: pendingItem.type,
            room: availableRoom.id,
            efficiency: 95, // High efficiency - fulfills pending requirement
            reason: `Place pending ${pendingItem.subjectId} (${pendingItem.type}) lecture`,
            pendingId: pendingItem.id
          });
        }
      }
    }

    // Strategy 2: Find teachers who can teach batch subjects and are free
    const batchSubjects = data.subjects.map(s => s.id);
    const availableTeachers = data.teachers.filter(teacher => {
      // Teacher must teach at least one subject for this batch
      const teachesForBatch = teacher.subjects.some(s => batchSubjects.includes(s));
      // Teacher must be available at this time
      const isAvailable = isTeacherAvailable(teacher.id, day, period, schedule, batchId);
      // Don't suggest same teacher
      const isDifferent = teacher.id !== currentTeacher;
      
      return teachesForBatch && isAvailable && isDifferent;
    });

    for (const teacher of availableTeachers) {
      for (const subject of teacher.subjects) {
        if (!batchSubjects.includes(subject)) continue;
        
        const subjectData = data.subjects.find(s => s.id === subject);
        if (!subjectData) continue;
        
        // Check if we can place theory or practical
        ['theory', 'practical'].forEach(lessonType => {
          if (lessonType === 'theory' && (!subjectData.theory || subjectData.theory <= 0)) return;
          if (lessonType === 'practical' && (!subjectData.practical || subjectData.practical <= 0)) return;
          
          const requiredRoomType = lessonType === 'practical' ? 'lab' : 'theory';
          const availableRoom = data.rooms.find(r => 
            r.type === requiredRoomType && 
            isRoomAvailable(r.id, day, period, schedule, batchId)
          );
          
          if (availableRoom) {
            const efficiency = calculateSwapEfficiency(subject, lessonType, period, teacher.id);
            options.push({
              type: 'alternative',
              teacher: teacher.id,
              teacherName: teacher.name,
              subject: subject,
              lessonType: lessonType,
              room: availableRoom.id,
              efficiency: efficiency,
              reason: `Alternative ${subject} (${lessonType}) with ${teacher.name}`
            });
          }
        });
      }
    }

    // Strategy 3: Smart time swapping within same day
    const daySlots = config.periods
      .filter(p => !config.lunchPeriods.includes(p.id))
      .map(p => `${batchId}-${day}-${p.id}`)
      .filter(key => key !== `${batchId}-${day}-${period}` && schedule[key]);

    for (const otherSlotKey of daySlots) {
      const otherSlot = schedule[otherSlotKey];
      const [, , otherPeriod] = otherSlotKey.split('-');
      
      // Check if we can swap teachers and subjects
      if (canSwapSlots(slotData, otherSlot, day, period, parseInt(otherPeriod), batchId)) {
        const efficiency = calculateTimeSwapEfficiency(period, parseInt(otherPeriod), slotData, otherSlot);
        options.push({
          type: 'timeswap',
          originalSlot: slotData,
          targetSlot: otherSlot,
          targetPeriod: parseInt(otherPeriod),
          targetTime: config.periods.find(p => p.id === parseInt(otherPeriod))?.time,
          efficiency: efficiency,
          reason: `Swap with ${otherSlot.lesson.subjectId} at period ${otherPeriod}`,
          swapDetails: {
            currentClass: `${slotData.lesson.subjectId} (${slotData.teacherId})`,
            targetClass: `${otherSlot.lesson.subjectId} (${otherSlot.teacherId})`,
            benefit: efficiency > 75 ? 'High efficiency gain' : 'Moderate efficiency gain'
          }
        });
      }
    }

    // Sort by efficiency (highest first)
    options.sort((a, b) => b.efficiency - a.efficiency);
    
    setSwapOptions(options.slice(0, 8)); // Limit to top 8 options
    appendLog(`Found ${options.length} swap options for ${currentSubject} at ${day} period ${period}`, "info");
  }

  function calculateSwapEfficiency(subject, lessonType, period, teacherId) {
    let efficiency = 50; // Base efficiency
    
    // Morning preference for high-credit subjects
    const subjectData = data.subjects.find(s => s.id === subject);
    if (subjectData && subjectData.credits >= config.preferMorningCredits && period <= 3) {
      efficiency += 25;
    }
    
    // Lab sessions get priority in morning
    if (lessonType === 'practical' && period <= 4) {
      efficiency += 20;
    }
    
    // Penalize late afternoon slots
    if (period >= 7) {
      efficiency -= 15;
    }
    
    // Check teacher's existing load for the day
    const teacherDayLoad = Object.keys(schedule || {})
      .filter(key => key.includes(teacherId))
      .filter(key => {
        const [, day] = key.split('-');
        return day === day; // Same day
      }).length;
    
    if (teacherDayLoad >= 4) {
      efficiency -= 10; // Teacher already has heavy load
    }
    
    return Math.max(10, Math.min(100, efficiency));
  }

  function canSwapSlots(slot1, slot2, day, period1, period2, batchId) {
    // Check if teachers are available in swapped positions
    const teacher1Available = isTeacherAvailable(slot1.teacherId, day, period2, schedule, batchId);
    const teacher2Available = isTeacherAvailable(slot2.teacherId, day, period1, schedule, batchId);
    
    if (!teacher1Available || !teacher2Available) return false;
    
    // Check room compatibility
    const room1CompatibleWithSlot2 = data.rooms.find(r => 
      r.id === slot1.roomId && 
      r.type === (slot2.lesson.type === 'practical' ? 'lab' : 'theory')
    );
    
    const room2CompatibleWithSlot1 = data.rooms.find(r => 
      r.id === slot2.roomId && 
      r.type === (slot1.lesson.type === 'practical' ? 'lab' : 'theory')
    );
    
    return room1CompatibleWithSlot2 && room2CompatibleWithSlot1;
  }

  function calculateTimeSwapEfficiency(period1, period2, slot1, slot2) {
    let efficiency = 60; // Base swap efficiency
    
    // Check if high-credit subjects benefit from morning placement
    const subject1Credits = data.subjects.find(s => s.id === slot1.lesson.subjectId)?.credits || 0;
    const subject2Credits = data.subjects.find(s => s.id === slot2.lesson.subjectId)?.credits || 0;
    
    // If high-credit subject moves to morning, increase efficiency
    if (subject1Credits >= config.preferMorningCredits && period2 <= 3 && period1 > 3) {
      efficiency += 30;
    }
    
    if (subject2Credits >= config.preferMorningCredits && period1 <= 3 && period2 > 3) {
      efficiency += 30;
    }
    
    // Practical sessions prefer morning/afternoon over evening
    if (slot1.lesson.type === 'practical' && period2 < period1 && period1 >= 7) {
      efficiency += 20;
    }
    
    if (slot2.lesson.type === 'practical' && period1 < period2 && period2 >= 7) {
      efficiency += 20;
    }
    
    // Penalize if moving from good time to bad time
    if (period1 <= 4 && period2 >= 7) efficiency -= 25;
    if (period2 <= 4 && period1 >= 7) efficiency -= 25;
    
    return Math.max(20, Math.min(100, efficiency));
  }

  async function executeSwap(option) {
    if (!swappingSlot) return;
    
    const { batchId, day, period, slotData } = swappingSlot;
    const slotKey = `${batchId}-${day}-${period}`;
    
    const newSchedule = { ...schedule };
    
    try {
      if (option.type === 'pending') {
        // Replace current class with pending lecture
        newSchedule[slotKey] = {
          lesson: {
            id: `${batchId}_${option.subject}_${option.lessonType}`,
            batch: batchId,
            subjectId: option.subject,
            type: option.lessonType,
            teacherId: option.teacher,
            roomType: option.lessonType === 'practical' ? 'lab' : 'theory'
          },
          teacherId: option.teacher,
          roomId: option.room,
          slot: { day, period, time: config.periods.find(p => p.id === period)?.time }
        };
        
        // Mark pending as resolved
        await fetch(`${API_PREFIX}/pending-action`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: option.pendingId, action: 'approve' })
        });
        
        appendLog(`Swapped to pending ${option.subject} (${option.lessonType}) with ${option.teacherName}`, "success");
        
      } else if (option.type === 'alternative') {
        // Replace with alternative subject/teacher
        newSchedule[slotKey] = {
          lesson: {
            id: `${batchId}_${option.subject}_${option.lessonType}`,
            batch: batchId,
            subjectId: option.subject,
            type: option.lessonType,
            teacherId: option.teacher,
            roomType: option.lessonType === 'practical' ? 'lab' : 'theory'
          },
          teacherId: option.teacher,
          roomId: option.room,
          slot: { day, period, time: config.periods.find(p => p.id === period)?.time }
        };
        
        appendLog(`Swapped to ${option.subject} (${option.lessonType}) with ${option.teacherName}`, "success");
        
      } else if (option.type === 'timeswap') {
        // Swap two time slots
        const targetSlotKey = `${batchId}-${day}-${option.targetPeriod}`;
        
        // Move current slot to target time
        newSchedule[targetSlotKey] = {
          ...slotData,
          slot: { 
            day, 
            period: option.targetPeriod, 
            time: option.targetTime 
          }
        };
        
        // Move target slot to current time
        newSchedule[slotKey] = {
          ...option.targetSlot,
          slot: { 
            day, 
            period, 
            time: config.periods.find(p => p.id === period)?.time 
          }
        };
        
        appendLog(`Time swap: ${slotData.lesson.subjectId} ↔ ${option.targetSlot.lesson.subjectId}`, "success");
      }
      
      setSchedule(newSchedule);
      setShowSwapModal(false);
      setSwappingSlot(null);
      setSwapOptions([]);
      
      fetchPending(); // Refresh pending list
      
    } catch (error) {
      appendLog("Error executing swap: " + error.message, "error");
    }
  }

  function findRescheduleOptions(batchId, lesson) {
    const options = [];
    
    // Find available slots for this batch
    for (const slot of timeSlots) {
      const slotKey = `${batchId}-${slot.day}-${slot.period}`;
      if (schedule && schedule[slotKey]) continue; // Slot occupied
      
      // Check teacher availability
      if (!isTeacherAvailable(lesson.teacherId, slot.day, slot.period, schedule || {}, batchId)) {
        continue;
      }
      
      // Find available room
      const availableRooms = data.rooms.filter(r => r.type === lesson.roomType);
      let hasRoom = false;
      for (const room of availableRooms) {
        if (isRoomAvailable(room.id, slot.day, slot.period, schedule || {}, batchId)) {
          hasRoom = true;
          break;
        }
      }
      
      if (hasRoom) {
        options.push({
          slot,
          confidence: "high",
          reason: "Same teacher and room available"
        });
      }
    }
    
    // If no options with same teacher, find other teachers
    if (options.length === 0) {
      const availableTeachers = data.teachers.filter(t => 
        t.subjects.includes(lesson.subjectId) && t.id !== lesson.teacherId
      );
      
      for (const teacher of availableTeachers) {
        for (const slot of timeSlots) {
          const slotKey = `${batchId}-${slot.day}-${slot.period}`;
          if (schedule && schedule[slotKey]) continue;
          
          if (isTeacherAvailable(teacher.id, slot.day, slot.period, schedule || {}, batchId)) {
            options.push({
              slot,
              teacherId: teacher.id,
              teacherName: teacher.name,
              confidence: "medium",
              reason: `Alternative teacher: ${teacher.name}`
            });
          }
        }
      }
    }
    
    setRescheduleOptions(options.slice(0, 5)); // Limit to top 5 options
  }

  async function rescheduleClass(option) {
    if (!cancellingSlot) return;
    
    const { batchId, slotData } = cancellingSlot;
    const newSlotKey = `${batchId}-${option.slot.day}-${option.slot.period}`;
    
    // Find available room
    const availableRooms = data.rooms.filter(r => r.type === slotData.lesson.roomType);
    let assignedRoom = null;
    for (const room of availableRooms) {
      if (isRoomAvailable(room.id, option.slot.day, option.slot.period, schedule || {}, batchId)) {
        assignedRoom = room.id;
        break;
      }
    }
    
    if (assignedRoom) {
      const newSchedule = { ...schedule };
      newSchedule[newSlotKey] = {
        lesson: slotData.lesson,
        teacherId: option.teacherId || slotData.teacherId,
        roomId: assignedRoom,
        slot: option.slot
      };
      
      setSchedule(newSchedule);
      appendLog(`Class rescheduled: ${slotData.lesson.subjectId} moved to ${option.slot.day} ${option.slot.time}`, "success");
      
      setShowRescheduleModal(false);
      setCancellingSlot(null);
      setRescheduleOptions([]);
    } else {
      appendLog("No room available for rescheduling", "error");
    }
  }

  // UI Helper Functions
  const getScheduleStats = () => {
    if (!schedule) return { total: 0, byBatch: {}, byTeacher: {}, roomUtilization: 0 };
    
    const stats = {
      total: Object.keys(schedule).length,
      byBatch: {},
      byTeacher: {},
      roomUtilization: 0
    };
    
    Object.values(schedule).forEach(slot => {
      stats.byBatch[slot.lesson.batch] = (stats.byBatch[slot.lesson.batch] || 0) + 1;
      stats.byTeacher[slot.teacherId] = (stats.byTeacher[slot.teacherId] || 0) + 1;
    });
    
    const totalSlots = timeSlots.length * data.batches.length;
    stats.roomUtilization = totalSlots > 0 ? Math.round((stats.total / totalSlots) * 100) : 0;
    
    return stats;
  };

  const stats = getScheduleStats();

  // Navigation and UI Components
  const TabButton = ({ id, label, icon: Icon, isActive, onClick }) => (
    <button
      onClick={() => onClick(id)}
      className={`inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
        isActive
          ? 'bg-blue-600 text-white shadow-sm'
          : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700'
      }`}
    >
      <Icon className="w-4 h-4 mr-2" />
      {label}
    </button>
  );

  const StatsCard = ({ title, value, icon: Icon, color = "blue" }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center">
        <div className={`p-2 rounded-lg bg-${color}-100 dark:bg-${color}-900`}>
          <Icon className={`w-6 h-6 text-${color}-600 dark:text-${color}-400`} />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-semibold text-gray-900 dark:text-white">{value}</p>
        </div>
      </div>
    </div>
  );

  const LogEntry = ({ entry }) => {
    const getIconAndColor = (type) => {
      switch (type) {
        case 'success': return { icon: CheckCircle, color: 'text-green-600' };
        case 'error': return { icon: AlertCircle, color: 'text-red-600' };
        case 'warning': return { icon: AlertCircle, color: 'text-yellow-600' };
        default: return { icon: Clock, color: 'text-blue-600' };
      }
    };

    const { icon: Icon, color } = getIconAndColor(entry.type);

    return (
      <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg">
        <Icon className={`w-4 h-4 mt-0.5 ${color}`} />
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-900 dark:text-white">{entry.message}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{entry.timestamp}</p>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <GraduationCap className="w-8 h-8 text-blue-600 mr-3" />
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Timetable Generator
                </h1>
              </div>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  {darkMode ? '🌞' : '🌙'}
                </button>
                
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-1 py-4">
              <TabButton 
                id="dashboard" 
                label="Dashboard" 
                icon={Home} 
                isActive={activeTab === "dashboard"} 
                onClick={setActiveTab} 
              />
              <TabButton 
                id="timetable" 
                label="Timetable" 
                icon={Calendar} 
                isActive={activeTab === "timetable"} 
                onClick={setActiveTab} 
              />
              <TabButton 
                id="data" 
                label="Data Management" 
                icon={FileText} 
                isActive={activeTab === "data"} 
                onClick={setActiveTab} 
              />
              <TabButton 
                id="pending" 
                label={`Pending (${pending.length})`} 
                icon={Bell} 
                isActive={activeTab === "pending"} 
                onClick={setActiveTab} 
              />
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard 
                  title="Total Classes" 
                  value={stats.total} 
                  icon={BookOpen} 
                  color="blue" 
                />
                <StatsCard 
                  title="Batches" 
                  value={data.batches.length} 
                  icon={Users} 
                  color="green" 
                />
                <StatsCard 
                  title="Teachers" 
                  value={data.teachers.length} 
                  icon={User} 
                  color="purple" 
                />
                <StatsCard 
                  title="Room Utilization" 
                  value={`${stats.roomUtilization}%`} 
                  icon={Building} 
                  color="orange" 
                />
              </div>

              {/* Quick Actions */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                  <Play className="w-5 h-5 mr-2" />
                  Quick Actions
                </h2>
                
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={generateTimetable}
                    disabled={isGenerating}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-colors"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Generate Timetable
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={saveScheduleToServer}
                    disabled={!schedule}
                    className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Save to Server
                  </button>

                  <button
                    onClick={syncGoogleCalendar}
                    disabled={!schedule || !googleStatus.configured || isSyncingGoogle}
                    className="inline-flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors"
                  >
                    {isSyncingGoogle ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Syncing...
                      </>
                    ) : (
                      <>
                        <Calendar className="w-4 h-4 mr-2" />
                        Sync Google Calendar
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={() => downloadScheduleCSV()}
                    disabled={!schedule}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download CSV
                  </button>
                  
                  <button
                    onClick={fetchData}
                    className="inline-flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh Data
                  </button>
                </div>

                {googleStatus.loading ? (
                  <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Checking Google Calendar integration...</p>
                ) : googleStatus.configured ? (
                  <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <label className="inline-flex items-center text-sm text-gray-700 dark:text-gray-200">
                      <input
                        type="checkbox"
                        className="mr-2 h-4 w-4"
                        checked={autoSyncGoogle}
                        onChange={(e) => setAutoSyncGoogle(e.target.checked)}
                      />
                      Auto-sync to Google Calendar whenever you save to the server
                    </label>
                    <span className="text-xs text-gray-500 dark:text-gray-400">Calendar ID: {googleStatus.calendarId || "Configured"}</span>
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-yellow-700 dark:text-yellow-300">
                    Google Calendar integration isn&apos;t configured on the server yet. Add credentials to enable sync
                    {googleStatus.reason ? ` (${googleStatus.reason})` : ""}.
                  </p>
                )}
              </div>

              {/* Activity Log */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                    <Clock className="w-5 h-5 mr-2" />
                    Activity Log
                  </h2>
                </div>
                
                <div className="max-h-96 overflow-y-auto">
                  {log.length === 0 ? (
                    <div className="p-6 text-center text-gray-500 dark:text-gray-400">
                      No activity yet. Generate a timetable to see logs.
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-200 dark:divide-gray-700">
                      {log.map((entry) => (
                        <LogEntry key={entry.id} entry={entry} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Timetable Tab */}
          {activeTab === "timetable" && (
            <div className="space-y-6">
              {/* Batch Selector */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Select Batch:
                    </label>
                    <select
                      value={selectedBatch || ""}
                      onChange={(e) => setSelectedBatch(e.target.value)}
                      className="rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    >
                      <option value="">All Batches</option>
                      {data.batches.map((batch) => (
                        <option key={batch.id} value={batch.id}>
                          {batch.name} ({batch.id})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Timetable Grid */}
              {schedule && (
                <div className="space-y-6">
                  {(selectedBatch ? [data.batches.find(b => b.id === selectedBatch)] : data.batches)
                    .filter(Boolean)
                    .map((batch) => (
                    <div key={batch.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {batch.name} ({batch.id})
                        </h3>
                        <button
                          onClick={() => downloadScheduleCSV(batch.id)}
                          disabled={!schedule}
                          className="inline-flex items-center px-3 py-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white text-sm font-medium rounded transition-colors"
                        >
                          <Download className="w-3 h-3 mr-1" />
                          CSV
                        </button>
                      </div>
                      
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                Day
                              </th>
                              {config.periods.map((period) => (
                                <th key={period.id} className={`px-4 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                                  config.lunchPeriods.includes(period.id)
                                    ? 'bg-yellow-50 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-400'
                                    : 'text-gray-500 dark:text-gray-400'
                                }`}>
                                  {config.lunchPeriods.includes(period.id) ? 'Lunch' : period.time}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {config.days.map((day) => (
                              <tr key={day} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                <td className="px-4 py-4 text-sm font-medium text-gray-900 dark:text-white">
                                  {day}
                                </td>
                                {config.periods.map((period) => {
                                  if (config.lunchPeriods.includes(period.id)) {
                                    return (
                                      <td key={period.id} className="px-4 py-4 bg-yellow-50 dark:bg-yellow-900 text-center">
                                        <span className="text-yellow-800 dark:text-yellow-400 font-medium">
                                          LUNCH
                                        </span>
                                      </td>
                                    );
                                  }
                                  
                                  const slotKey = `${batch.id}-${day}-${period.id}`;
                                  const slot = schedule[slotKey];
                                  
                                  return (
                                    <td key={period.id} className="px-4 py-4 text-sm">
                                      {slot ? (
                                        <div className="space-y-2">
                                          <div className="flex items-center justify-between">
                                            <div>
                                              <div className="font-medium text-gray-900 dark:text-white">
                                                {slot.lesson.subjectId}
                                              </div>
                                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                                {slot.lesson.type === 'theory' ? 'Theory' : 'Practical'}
                                              </div>
                                            </div>
                                            <div className="flex space-x-1">
                                              <button
                                                onClick={() => initiateSwap(batch.id, day, period.id)}
                                                className="p-1 text-blue-500 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900 rounded"
                                                title="Smart Swap Class"
                                              >
                                                <ArrowLeftRight className="w-4 h-4" />
                                              </button>
                                              <button
                                                onClick={() => cancelClass(batch.id, day, period.id)}
                                                className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900 rounded"
                                                title="Cancel Class"
                                              >
                                                <X className="w-4 h-4" />
                                              </button>
                                            </div>
                                          </div>
                                          <div className="text-xs space-y-1">
                                            <div className="flex items-center text-gray-600 dark:text-gray-400">
                                              <User className="w-3 h-3 mr-1" />
                                              {slot.teacherId}
                                            </div>
                                            <div className="flex items-center text-gray-600 dark:text-gray-400">
                                              <MapPin className="w-3 h-3 mr-1" />
                                              {slot.roomId}
                                            </div>
                                          </div>
                                        </div>
                                      ) : (
                                        <div className="text-gray-400 dark:text-gray-600 text-center">
                                          —
                                        </div>
                                      )}
                                    </td>
                                  );
                                })}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {!schedule && (
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    No Timetable Generated
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-6">
                    Generate a timetable to view the schedule here.
                  </p>
                  <button
                    onClick={generateTimetable}
                    disabled={isGenerating}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-colors"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Generate Timetable
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Data Management Tab */}
          {activeTab === "data" && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  CSV Data Management
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Manage your timetable data through CSV files. The system automatically reads data from the <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">data/</code> directory.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
                    <BookOpen className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <h3 className="font-medium text-gray-900 dark:text-white">Subjects</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{data.subjects.length} subjects</p>
                  </div>
                  
                  <div className="text-center p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
                    <User className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <h3 className="font-medium text-gray-900 dark:text-white">Teachers</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{data.teachers.length} teachers</p>
                  </div>
                  
                  <div className="text-center p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
                    <Building className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                    <h3 className="font-medium text-gray-900 dark:text-white">Rooms</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{data.rooms.length} rooms</p>
                  </div>
                  
                  <div className="text-center p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
                    <Users className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                    <h3 className="font-medium text-gray-900 dark:text-white">Batches</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{data.batches.length} batches</p>
                  </div>
                </div>
                
                <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">CSV File Locations:</h4>
                  <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                    <li><code>data/subjects.csv</code> - Subject definitions with credits, theory/practical hours</li>
                    <li><code>data/teachers.csv</code> - Teacher information and subject assignments</li>
                    <li><code>data/rooms.csv</code> - Room details including type (theory/lab) and capacity</li>
                    <li><code>data/batches.csv</code> - Batch/class information</li>
                    <li><code>exports/</code> - Generated timetable CSV files will be saved here</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Pending Tab */}
          {activeTab === "pending" && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                    <Bell className="w-5 h-5 mr-2" />
                    Pending Requests ({pending.length})
                  </h2>
                </div>
                
                {pending.length === 0 ? (
                  <div className="p-12 text-center">
                    <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No Pending Requests
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Cancelled classes will appear here for rescheduling.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-200 dark:divide-gray-700">
                    {pending.map((request) => (
                      <div key={request.id} className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                              {request.subjectId} - {request.type}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              Batch: {request.batch} • Teacher: {request.teacherId}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                              Original: {request.origDay} Period {request.origPeriod} • Requested: {new Date(request.requestedAt).toLocaleString()}
                            </p>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              request.status === 'pending' 
                                ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-400'
                                : request.status === 'approved'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-400'
                                : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-400'
                            }`}>
                              {request.status}
                            </span>
                            
                            {request.status === 'pending' && (
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => {
                                    // Handle approve action
                                    fetch(`${API_PREFIX}/pending-action`, {
                                      method: 'POST',
                                      headers: { 'Content-Type': 'application/json' },
                                      body: JSON.stringify({ id: request.id, action: 'approve' })
                                    }).then(() => fetchPending());
                                  }}
                                  className="inline-flex items-center px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded transition-colors"
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Approve
                                </button>
                                
                                <button
                                  onClick={() => {
                                    // Handle reject action
                                    fetch(`${API_PREFIX}/pending-action`, {
                                      method: 'POST',
                                      headers: { 'Content-Type': 'application/json' },
                                      body: JSON.stringify({ id: request.id, action: 'reject' })
                                    }).then(() => fetchPending());
                                  }}
                                  className="inline-flex items-center px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded transition-colors"
                                >
                                  <X className="w-4 h-4 mr-1" />
                                  Reject
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>

        {/* Cancel Class Modal */}
        {showCancelModal && cancellingSlot && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Cancel Class
                </h3>
                
                <div className="mb-6">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Are you sure you want to cancel this class?
                  </p>
                  
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <div className="font-medium text-gray-900 dark:text-white">
                      {cancellingSlot.slotData.lesson.subjectId}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {cancellingSlot.slotData.lesson.type} • {cancellingSlot.day} Period {cancellingSlot.period}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Teacher: {cancellingSlot.slotData.teacherId} • Room: {cancellingSlot.slotData.roomId}
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => {
                      setShowCancelModal(false);
                      setCancellingSlot(null);
                    }}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-medium rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  
                  <button
                    onClick={confirmCancelClass}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
                  >
                    Confirm Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reschedule Modal */}
        {showRescheduleModal && rescheduleOptions.length > 0 && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Reschedule Options
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  We found {rescheduleOptions.length} available slots for rescheduling:
                </p>
                
                <div className="space-y-3 mb-6">
                  {rescheduleOptions.map((option, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                      onClick={() => rescheduleClass(option)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {option.slot.day} • {option.slot.time}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {option.reason}
                          </div>
                          {option.teacherName && (
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              Alternative Teacher: {option.teacherName}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            option.confidence === 'high' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-400'
                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-400'
                          }`}>
                            {option.confidence} confidence
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => {
                      setShowRescheduleModal(false);
                      setCancellingSlot(null);
                      setRescheduleOptions([]);
                    }}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-medium rounded-lg transition-colors"
                  >
                    Skip Rescheduling
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Smart Swap Modal */}
        {showSwapModal && swappingSlot && swapOptions.length > 0 && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[85vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                    <ArrowLeftRight className="w-6 h-6 mr-2 text-blue-600" />
                    Smart Class Swap Options
                  </h3>
                  <button
                    onClick={() => {
                      setShowSwapModal(false);
                      setSwappingSlot(null);
                      setSwapOptions([]);
                    }}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="mb-6 bg-blue-50 dark:bg-blue-900 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                    Current Class to Swap:
                  </h4>
                  <div className="text-blue-800 dark:text-blue-200">
                    <strong>{swappingSlot.slotData.lesson.subjectId}</strong> ({swappingSlot.slotData.lesson.type})
                    <br />
                    Teacher: {swappingSlot.slotData.teacherId} • Room: {swappingSlot.slotData.roomId}
                    <br />
                    Time: {swappingSlot.day} Period {swappingSlot.period}
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  {swapOptions.map((option, index) => (
                    <div
                      key={index}
                      className={`border rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors ${
                        option.type === 'pending' 
                          ? 'border-green-200 dark:border-green-700 bg-green-50 dark:bg-green-900'
                          : option.type === 'timeswap'
                          ? 'border-purple-200 dark:border-purple-700 bg-purple-50 dark:bg-purple-900'
                          : 'border-gray-200 dark:border-gray-700'
                      }`}
                      onClick={() => executeSwap(option)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            {option.type === 'pending' && (
                              <div className="flex items-center">
                                <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                                <span className="text-sm font-medium text-green-800 dark:text-green-400 bg-green-100 dark:bg-green-800 px-2 py-1 rounded">
                                  PENDING LECTURE
                                </span>
                              </div>
                            )}
                            {option.type === 'timeswap' && (
                              <div className="flex items-center">
                                <Shuffle className="w-5 h-5 text-purple-600 mr-2" />
                                <span className="text-sm font-medium text-purple-800 dark:text-purple-400 bg-purple-100 dark:bg-purple-800 px-2 py-1 rounded">
                                  TIME SWAP
                                </span>
                              </div>
                            )}
                            {option.type === 'alternative' && (
                              <div className="flex items-center">
                                <User className="w-5 h-5 text-blue-600 mr-2" />
                                <span className="text-sm font-medium text-blue-800 dark:text-blue-400 bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">
                                  ALTERNATIVE
                                </span>
                              </div>
                            )}
                          </div>
                          
                          <div className="font-medium text-gray-900 dark:text-white mb-1">
                            {option.type === 'timeswap' ? (
                              <div>
                                <div className="text-lg">{option.swapDetails.currentClass} ↔ {option.swapDetails.targetClass}</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                  Move to Period {option.targetPeriod} ({option.targetTime})
                                </div>
                              </div>
                            ) : (
                              <div>
                                {option.subject} ({option.lessonType}) with {option.teacherName}
                                {option.room && (
                                  <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                                    • Room: {option.room}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                          
                          <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            {option.reason}
                          </div>
                          
                          {option.type === 'timeswap' && option.swapDetails.benefit && (
                            <div className="text-sm text-purple-600 dark:text-purple-400 font-medium">
                              💡 {option.swapDetails.benefit}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center ml-4">
                          <div className="text-right">
                            <div className={`text-lg font-bold ${
                              option.efficiency >= 80 
                                ? 'text-green-600 dark:text-green-400'
                                : option.efficiency >= 60
                                ? 'text-yellow-600 dark:text-yellow-400'
                                : 'text-red-600 dark:text-red-400'
                            }`}>
                              {option.efficiency}%
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              Efficiency
                            </div>
                          </div>
                          
                          <div className="ml-3">
                            <button className="flex items-center px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded transition-colors">
                              <ArrowLeftRight className="w-4 h-4 mr-1" />
                              Swap
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {swapOptions.length === 0 && (
                  <div className="text-center py-8">
                    <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No Swap Options Available
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      No suitable alternatives found for this time slot.
                    </p>
                  </div>
                )}
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => {
                      setShowSwapModal(false);
                      setSwappingSlot(null);
                      setSwapOptions([]);
                    }}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-medium rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}