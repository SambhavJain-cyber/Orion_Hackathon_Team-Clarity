const { google } = require("googleapis");
const path = require("path");

const SCOPES = ["https://www.googleapis.com/auth/calendar"];
const EVENT_PREFIX = "tt-";
const PRIVATE_MARKER = { timetable: "true" };
const DAY_OFFSETS = {
  sun: 6, // We treat Monday as base (0) so Sunday becomes the last day of previous week
  mon: 0,
  tue: 1,
  wed: 2,
  thu: 3,
  fri: 4,
  sat: 5
};

function normaliseDay(day) {
  if (!day) return null;
  const key = day.toString().trim().slice(0, 3).toLowerCase();
  return DAY_OFFSETS.hasOwnProperty(key) ? key : null;
}

function parseTimeRange(range) {
  if (!range) return null;
  const [start, end] = range.split("-").map((part) => part.trim());
  if (!start || !end) return null;
  return { start, end };
}

function getTermStartDate() {
  const fromEnv = process.env.GOOGLE_CALENDAR_START_DATE;
  if (fromEnv && !Number.isNaN(Date.parse(fromEnv))) {
    const d = new Date(fromEnv);
    d.setHours(0, 0, 0, 0);
    return alignToMonday(d);
  }
  return alignToMonday(new Date());
}

function alignToMonday(date) {
  const aligned = new Date(date);
  const day = aligned.getDay(); // 0-6 where 0 is Sunday
  const diff = day === 0 ? -6 : 1 - day; // Move back to Monday
  aligned.setDate(aligned.getDate() + diff);
  aligned.setHours(0, 0, 0, 0);
  return aligned;
}

function dateWithOffset(baseMonday, offsetDays) {
  const d = new Date(baseMonday);
  d.setDate(d.getDate() + offsetDays);
  return d;
}

function combineDateAndTime(date, timeString) {
  const [hours, minutes] = timeString.split(":" ).map((part) => parseInt(part, 10));
  const dt = new Date(date);
  dt.setHours(Number.isInteger(hours) ? hours : 0, Number.isInteger(minutes) ? minutes : 0, 0, 0);
  return dt;
}

function getGoogleCredentials() {
  if (process.env.GOOGLE_CREDENTIALS_JSON) {
    try {
      return JSON.parse(process.env.GOOGLE_CREDENTIALS_JSON);
    } catch (err) {
      throw new Error("GOOGLE_CREDENTIALS_JSON is not valid JSON");
    }
  }

  const keyFile = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (keyFile) {
    try {
      // eslint-disable-next-line global-require, import/no-dynamic-require
      return require(path.resolve(keyFile));
    } catch (err) {
      throw new Error(`Unable to load Google credentials file at ${keyFile}: ${err.message}`);
    }
  }

  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
  if (email && key) {
    return {
      client_email: email,
      private_key: key.replace(/\\n/g, "\n")
    };
  }

  return null;
}

async function getGoogleAuthClient() {
  const credentials = getGoogleCredentials();
  if (!credentials) {
    return null;
  }

  const client = new google.auth.JWT(
    credentials.client_email,
    null,
    credentials.private_key,
    SCOPES
  );

  await client.authorize();
  return client;
}

function buildEventId(batchId, day, period) {
  const raw = `${EVENT_PREFIX}${batchId}-${day}-${period}`.toLowerCase();
  return raw.replace(/[^a-z0-9\-]/g, "-");
}

function lookup(array, predicate, fallback) {
  if (!Array.isArray(array)) return fallback;
  const found = array.find(predicate);
  return found || fallback;
}

function buildEvents({ schedule, config, data, timezone, baseMonday, totalWeeks }) {
  if (!schedule || !config) return [];

  const events = [];
  const batches = new Map((data?.batches || []).map((b) => [b.id, b]));
  const subjects = new Map((data?.subjects || []).map((s) => [s.id, s]));
  const teachers = new Map((data?.teachers || []).map((t) => [t.id, t]));
  const rooms = new Map((data?.rooms || []).map((r) => [r.id, r]));

  for (const [key, value] of Object.entries(schedule)) {
    if (!value || !value.lesson) continue;
    const [batchId, dayRaw, periodRaw] = key.split("-");
    const dayKey = normaliseDay(dayRaw);
    if (!dayKey) continue;

    const periodId = Number(periodRaw);
    const period = lookup(config.periods, (p) => String(p.id) === String(periodId), null);
    if (!period || !period.time) continue;

    if (Array.isArray(config.lunchPeriods) && config.lunchPeriods.includes(period.id)) {
      continue; // Skip lunch periods
    }

    const timeRange = parseTimeRange(period.time);
    if (!timeRange) continue;

    const offset = DAY_OFFSETS[dayKey];
    const eventDate = dateWithOffset(baseMonday, offset);
    const startDateTime = combineDateAndTime(eventDate, timeRange.start);
    const endDateTime = combineDateAndTime(eventDate, timeRange.end);

    const batch = batches.get(batchId);
    const subject = subjects.get(value.lesson.subjectId);
    const teacher = teachers.get(value.teacherId);
    const room = rooms.get(value.roomId);

    const summaryParts = [batch ? batch.name : batchId];
    if (subject?.name) {
      summaryParts.push(subject.name);
    } else if (value.lesson.subjectId) {
      summaryParts.push(value.lesson.subjectId);
    }
    if (value.lesson.type) {
      summaryParts.push(`(${value.lesson.type})`);
    }

    const descriptionLines = [];
    if (subject?.name) descriptionLines.push(`Subject: ${subject.name}`);
    if (value.lesson.type) descriptionLines.push(`Type: ${value.lesson.type}`);
    if (teacher?.name || value.teacherId) descriptionLines.push(`Teacher: ${teacher?.name || value.teacherId}`);
    if (room?.name || value.roomId) descriptionLines.push(`Room: ${room?.name || value.roomId}`);
    descriptionLines.push(`Generated by TimetableApp`);

    const event = {
      id: buildEventId(batchId, dayKey, periodId),
      summary: summaryParts.filter(Boolean).join(" - "),
      description: descriptionLines.join("\n"),
      start: {
        dateTime: startDateTime.toISOString(),
        timeZone: timezone
      },
      end: {
        dateTime: endDateTime.toISOString(),
        timeZone: timezone
      },
      recurrence: [
        `RRULE:FREQ=WEEKLY;COUNT=${totalWeeks}`
      ],
      extendedProperties: {
        private: {
          ...PRIVATE_MARKER,
          batchId,
          subjectId: value.lesson.subjectId,
          period: String(period.id)
        }
      }
    };

    if (room?.name || value.roomId) {
      event.location = room?.name || value.roomId;
    }

    events.push(event);
  }

  return events;
}

async function fetchExistingTimetableEvents(calendar, calendarId) {
  const existing = new Map();
  let pageToken;

  do {
    // eslint-disable-next-line no-await-in-loop
    const res = await calendar.events.list({
      calendarId,
      privateExtendedProperty: "timetable=true",
      pageToken,
      maxResults: 2500,
      showDeleted: false,
      singleEvents: false
    });

    const items = res?.data?.items || [];
    for (const item of items) {
      if (item.id) {
        existing.set(item.id, item);
      }
    }

    pageToken = res?.data?.nextPageToken;
  } while (pageToken);

  return existing;
}

async function syncScheduleToGoogleCalendar({ schedule, config, data }) {
  if (!isGoogleCalendarConfigured()) {
    return { ok: false, skipped: true, reason: "Google Calendar not configured" };
  }

  const auth = await getGoogleAuthClient();
  if (!auth) {
    return { ok: false, skipped: true, reason: "Missing Google credentials" };
  }

  const calendarId = process.env.GOOGLE_CALENDAR_ID;
  const calendar = google.calendar({ version: "v3", auth });

  const timezone = process.env.GOOGLE_CALENDAR_TIMEZONE || "UTC";
  const totalWeeks = Number(config?.totalWeeks) || Number(process.env.GOOGLE_CALENDAR_REPEAT_WEEKS) || 12;
  const baseMonday = getTermStartDate();

  const events = buildEvents({ schedule, config, data, timezone, baseMonday, totalWeeks });
  if (events.length === 0) {
    return { ok: false, skipped: true, reason: "No schedulable events found" };
  }

  const existing = await fetchExistingTimetableEvents(calendar, calendarId);
  const nextIds = new Set(events.map((event) => event.id));

  let inserted = 0;
  let updated = 0;
  let removed = 0;

  for (const event of events) {
    try {
      if (existing.has(event.id)) {
        // eslint-disable-next-line no-await-in-loop
        await calendar.events.update({
          calendarId,
          eventId: event.id,
          requestBody: event
        });
        existing.delete(event.id);
        updated += 1;
      } else {
        // eslint-disable-next-line no-await-in-loop
        await calendar.events.insert({
          calendarId,
          requestBody: event
        });
        inserted += 1;
      }
    } catch (error) {
      return { ok: false, error: error.message };
    }
  }

  for (const [eventId] of existing) {
    if (!nextIds.has(eventId)) {
      try {
        // eslint-disable-next-line no-await-in-loop
        await calendar.events.delete({ calendarId, eventId });
        removed += 1;
      } catch (error) {
        // We continue despite deletion failures but log them
        console.warn(`Failed to delete Google Calendar event ${eventId}: ${error.message}`);
      }
    }
  }

  return {
    ok: true,
    inserted,
    updated,
    removed,
    total: events.length,
    calendarId,
    timezone,
    baseMonday: baseMonday.toISOString()
  };
}

function isGoogleCalendarConfigured() {
  try {
    const credentials = getGoogleCredentials();
    return Boolean(process.env.GOOGLE_CALENDAR_ID && credentials && credentials.client_email && credentials.private_key);
  } catch (err) {
    return false;
  }
}

function getGoogleCalendarStatus() {
  let configured = false;
  let reason = null;

  try {
    const credentials = getGoogleCredentials();
    configured = Boolean(process.env.GOOGLE_CALENDAR_ID && credentials && credentials.client_email && credentials.private_key);
    if (!configured) {
      reason = "Missing GOOGLE_CALENDAR_ID or service account credentials";
    }
  } catch (error) {
    configured = false;
    reason = error.message;
  }

  return {
    configured,
    calendarId: configured ? process.env.GOOGLE_CALENDAR_ID : null,
    timezone: process.env.GOOGLE_CALENDAR_TIMEZONE || "UTC",
    startDate: process.env.GOOGLE_CALENDAR_START_DATE || null,
    repeatWeeks: process.env.GOOGLE_CALENDAR_REPEAT_WEEKS || null,
    reason
  };
}

module.exports = {
  syncScheduleToGoogleCalendar,
  isGoogleCalendarConfigured,
  getGoogleCalendarStatus
};
