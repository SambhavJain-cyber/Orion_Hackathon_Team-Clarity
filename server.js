// server.js
// Simple Node + Express server to:
// - ensure CSV data files exist under ./data
// - parse those CSV files and expose them at GET /api/data
// - create/read/update pending requests at ./data/pending.csv
// - save schedules & CSV exports to ./exports
// - endpoints used by frontend prototype

const express = require("express");
const fs = require("fs");
const path = require("path");
const {
  syncScheduleToGoogleCalendar,
  getGoogleCalendarStatus,
  isGoogleCalendarConfigured
} = require("./integrations/googleCalendar");

const app = express();
app.use(express.json({ limit: "10mb" }));

const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const EXPORT_DIR = path.join(ROOT, "exports");

// ensure directories
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
if (!fs.existsSync(EXPORT_DIR)) fs.mkdirSync(EXPORT_DIR);

// CSV helper functions (simple, assuming no commas inside values)
function readCSV(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const text = fs.readFileSync(filePath, "utf8").trim();
  if (text.length === 0) return [];
  const lines = text.split(/\r?\n/).filter(Boolean);
  const headers = lines[0].split(",");
  const rows = lines.slice(1).map((ln) => {
    const parts = ln.split(",");
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = parts[i] !== undefined ? parts[i] : "";
    });
    return obj;
  });
  return rows;
}

function writeCSV(filePath, headers, rows) {
  const lines = [headers.join(",")].concat(
    rows.map((r) => headers.map((h) => (r[h] !== undefined ? String(r[h]) : "")).join(","))
  );
  fs.writeFileSync(filePath, lines.join("\n"), "utf8");
}

// Initialize data files if missing (headers only, with tiny example rows optionally)
function ensureDataFiles() {
  // subjects.csv: id,name,theory,practical,credits,fixedTeacher,hasLab,weeklyWeeks
  const subjectsPath = path.join(DATA_DIR, "subjects.csv");
  if (!fs.existsSync(subjectsPath)) {
    writeCSV(subjectsPath,
      ["id", "name", "theory", "practical", "credits", "fixedTeacher", "hasLab", "weeklyWeeks"],
      [
        // Example row - replace with your real data; included so the app has something to show on first run
        { id: "DSA", name: "Data Structures & Algorithms", theory: 3, practical: 2, credits: 3, fixedTeacher: "Dr.Chavan", hasLab: "true", weeklyWeeks: 15 }
      ]);
    console.log("Created data/subjects.csv (edit with your own courses).");
  }

  // teachers.csv: id,name,subjects (pipe-separated)
  const teachersPath = path.join(DATA_DIR, "teachers.csv");
  if (!fs.existsSync(teachersPath)) {
    writeCSV(teachersPath,
      ["id", "name", "subjects"],
      [
        { id: "Dr.Chavan", name: "Dr. Sachin Chavan", subjects: "DSA" },
        { id: "Dr.Inje", name: "Dr. Bhushan Inje", subjects: "DCCA" }
      ]);
    console.log("Created data/teachers.csv (edit with your own teacher list).");
  }

  // rooms.csv: id,name,type,capacity
  const roomsPath = path.join(DATA_DIR, "rooms.csv");
  if (!fs.existsSync(roomsPath)) {
    writeCSV(roomsPath,
      ["id", "name", "type", "capacity"],
      [
        { id: "LR-12", name: "LR-12", type: "theory", capacity: 60 },
        { id: "DLD", name: "DLD Lab", type: "lab", capacity: 30 }
      ]);
    console.log("Created data/rooms.csv (edit with your own rooms).");
  }

  // batches.csv: id,name
  const batchesPath = path.join(DATA_DIR, "batches.csv");
  if (!fs.existsSync(batchesPath)) {
    writeCSV(batchesPath,
      ["id", "name"],
      [
        { id: "CSA", name: "BTech CS - A" },
        { id: "CSB", name: "BTech CS - B" }
      ]);
    console.log("Created data/batches.csv (edit to match your batches).");
  }

  // pending.csv: id,batch,subjectId,type,teacherId,status,requestedAt,origDay,origPeriod
  const pendingPath = path.join(DATA_DIR, "pending.csv");
  if (!fs.existsSync(pendingPath)) {
    writeCSV(pendingPath,
      ["id", "batch", "subjectId", "type", "teacherId", "status", "requestedAt", "origDay", "origPeriod"],
      []); // start empty
  }
}

ensureDataFiles();

// parse data into typed JSON
function getData() {
  const subjects = readCSV(path.join(DATA_DIR, "subjects.csv")).map((r) => ({
    id: r.id,
    name: r.name,
    theory: parseInt(r.theory) || 0,
    practical: parseInt(r.practical) || 0,
    credits: parseInt(r.credits) || 0,
    fixedTeacher: r.fixedTeacher || "",
    hasLab: String(r.hasLab).toLowerCase() === "true",
    weeklyWeeks: parseInt(r.weeklyWeeks) || 0
  }));
  const teachers = readCSV(path.join(DATA_DIR, "teachers.csv")).map((r) => ({
    id: r.id,
    name: r.name,
    subjects: r.subjects ? r.subjects.split("|").map((s) => s.trim()).filter(Boolean) : []
  }));
  const rooms = readCSV(path.join(DATA_DIR, "rooms.csv")).map((r) => ({
    id: r.id,
    name: r.name,
    type: r.type || "theory",
    capacity: parseInt(r.capacity) || 0
  }));
  const batches = readCSV(path.join(DATA_DIR, "batches.csv")).map((r) => ({ id: r.id, name: r.name }));
  const pending = readCSV(path.join(DATA_DIR, "pending.csv")).map((r) => ({ ...r }));
  return { subjects, teachers, rooms, batches, pending };
}

app.get("/api/data", (req, res) => {
  res.json(getData());
});

// pending endpoints
app.get("/api/pending", (req, res) => {
  const pending = readCSV(path.join(DATA_DIR, "pending.csv"));
  res.json(pending);
});

// create new pending (teacher cancellation request)
app.post("/api/pending", (req, res) => {
  const { batch, subjectId, type, teacherId, origDay, origPeriod } = req.body;
  if (!batch || !subjectId || !type) return res.status(400).json({ ok: false, error: "batch, subjectId and type required" });
  const id = `P_${Date.now()}`;
  const requestedAt = new Date().toISOString();
  const row = { id, batch, subjectId, type, teacherId: teacherId || "", status: "pending", requestedAt, origDay: origDay || "", origPeriod: origPeriod || "" };
  const pendingPath = path.join(DATA_DIR, "pending.csv");
  const rows = readCSV(pendingPath);
  rows.push(row);
  writeCSV(pendingPath, ["id", "batch", "subjectId", "type", "teacherId", "status", "requestedAt", "origDay", "origPeriod"], rows);
  return res.json({ ok: true, row });
});

// update pending status (approve/reject)
app.post("/api/pending-action", (req, res) => {
  const { id, action } = req.body;
  if (!id || !action) return res.status(400).json({ ok: false, error: "id and action required" });
  const pendingPath = path.join(DATA_DIR, "pending.csv");
  const rows = readCSV(pendingPath);
  const idx = rows.findIndex((r) => r.id === id);
  if (idx === -1) return res.status(404).json({ ok: false, error: "pending id not found" });
  rows[idx].status = action === "approve" ? "approved" : action === "reject" ? "rejected" : rows[idx].status;
  writeCSV(pendingPath, ["id", "batch", "subjectId", "type", "teacherId", "status", "requestedAt", "origDay", "origPeriod"], rows);
  return res.json({ ok: true, row: rows[idx] });
});

// save arbitrary CSV file under exports
app.post("/api/save-csv", (req, res) => {
  const { filename, csv } = req.body;
  if (!filename || !csv) return res.status(400).json({ ok: false, error: "filename and csv required" });
  const safe = path.basename(filename).replace(/[^a-zA-Z0-9_.-]/g, "_");
  const dest = path.join(EXPORT_DIR, safe);
  fs.writeFile(dest, csv, (err) => {
    if (err) return res.status(500).json({ ok: false, error: err.message });
    return res.json({ ok: true, file: dest });
  });
});

// Save schedule JSON + create per-batch CSV exports.
// Expects body: { schedule: { "<batch>-<day>-<period>": { lesson, teacherId, roomId, slot } }, config: { days:[], periods:[], lunchPeriods:[] } }
app.post("/api/save-schedule", async (req, res) => {
  const { schedule, config } = req.body;
  if (!schedule) return res.status(400).json({ ok: false, error: "schedule required" });
  const schedulePath = path.join(EXPORT_DIR, "schedule.json");
  fs.writeFileSync(schedulePath, JSON.stringify({ schedule, savedAt: new Date().toISOString(), config: config || {} }, null, 2), "utf8");

  // build per-batch CSVs if config is provided
  if (config && config.days && config.periods) {
    // group by batch
    const batches = {};
    for (const key of Object.keys(schedule)) {
      // key format: "BATCH-Mon-1" if frontend uses that; we'll accept both 'batch-day-period' or 'batch-Mon-1'
      const parts = key.split("-");
      const batchId = parts[0];
      if (!batches[batchId]) batches[batchId] = {};
      batches[batchId][parts.slice(1).join("-")] = schedule[key];
    }

    for (const batchId of Object.keys(batches)) {
      const rows = [];
      const header = ["day", "period", "time", "subject", "type", "teacher", "room"];
      for (const day of config.days) {
        for (const p of config.periods) {
          if (config.lunchPeriods && config.lunchPeriods.includes(p.id)) continue;
          const mapKey = `${day}-${p.id}`;
          const cell = batches[batchId][mapKey] || null;
          rows.push({
            day,
            period: p.id,
            time: p.time,
            subject: cell ? (cell.lesson ? cell.lesson.subjectId : "") : "",
            type: cell ? (cell.lesson ? cell.lesson.type : "") : "",
            teacher: cell ? (cell.teacherId || "") : "",
            room: cell ? (cell.roomId || "") : ""
          });
        }
      }
      const csvRows = rows.map((r) => [r.day, r.period, r.time, r.subject, r.type, r.teacher, r.room].join(",")).join("\n");
      const csv = header.join(",") + "\n" + csvRows;
      const fileName = `${batchId}_timetable.csv`;
      fs.writeFileSync(path.join(EXPORT_DIR, fileName), csv, "utf8");
    }
  }

  let googleSync = null;
  const shouldSync = Boolean(req.body.syncGoogleCalendar || process.env.GOOGLE_CALENDAR_AUTO_SYNC === "true");
  if (shouldSync && isGoogleCalendarConfigured()) {
    try {
      const data = getData();
      googleSync = await syncScheduleToGoogleCalendar({ schedule, config, data });
    } catch (error) {
      googleSync = { ok: false, error: error.message };
    }
  }

  return res.json({ ok: true, path: schedulePath, google: googleSync });
});

// get saved schedule if any
app.get("/api/schedule", (req, res) => {
  const schedulePath = path.join(EXPORT_DIR, "schedule.json");
  if (!fs.existsSync(schedulePath)) return res.json({ schedule: null });
  const j = JSON.parse(fs.readFileSync(schedulePath, "utf8"));
  return res.json(j);
});

app.post("/api/google-calendar-sync", async (req, res) => {
  if (!isGoogleCalendarConfigured()) {
    return res.status(400).json({ ok: false, error: "Google Calendar is not configured on the server" });
  }

  const { schedule, config } = req.body || {};
  if (!schedule || typeof schedule !== "object") {
    return res.status(400).json({ ok: false, error: "schedule payload required" });
  }

  try {
    const data = getData();
    const result = await syncScheduleToGoogleCalendar({ schedule, config: config || {}, data });
    if (!result.ok) {
      return res.status(500).json({ ok: false, error: result.error || result.reason || "Failed to sync with Google Calendar" });
    }
    return res.json({ ok: true, result });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

app.get("/api/google-calendar/status", (req, res) => {
  const status = getGoogleCalendarStatus();
  res.json(status);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  console.log(`Data files at ${DATA_DIR}; exports written to ${EXPORT_DIR}`);
});
