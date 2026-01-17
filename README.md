# Advanced Timetable Generator

A comprehensive web-based timetable generator with modern UI/UX, CSV data management, and live scheduling capabilities.

## Features

### 🎯 Core Features
- **Intelligent Scheduling Algorithm** - Considers all constraints including teacher availability, room conflicts, and lab requirements
- **CSV Data Management** - Import/export data through CSV files
- **Live Timetable Management** - Cancel classes and get intelligent rescheduling suggestions
- **Modern UI/UX** - Clean, responsive interface with dark mode support
- **Multi-batch Support** - Generate timetables for multiple batches simultaneously
- **Google Calendar Sync (optional)** - Push timetables directly to a shared calendar using a service account

### 📊 Smart Scheduling Constraints
1. **High-credit subjects prioritized in morning slots** (configurable threshold)
2. **No class clashes** - prevents double-booking of teachers and rooms
3. **Maximum classroom efficiency** - optimal room utilization
4. **Teacher break management** - limits consecutive classes per teacher
5. **Lab session efficiency** - proper lab room allocation
6. **Fixed teacher assignments** - maintains teacher-subject consistency
7. **Lunch break management** - flexible lunch timing for different batches

### 🔄 Live Management Features
- **Class Cancellation** - Cancel classes with one click
- **Intelligent Rescheduling** - Automatic suggestions for cancelled classes
- **Pending Queue Management** - Track and approve rescheduling requests
- **Real-time Updates** - Live activity log and notifications

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Clone or navigate to the project directory
cd timetable3

# Install dependencies
npm install

# Start the backend server
npm run start-server

# In a new terminal, start the frontend
npm run dev
```

### Access the Application
- **Frontend**: http://localhost:5174 (or the port shown in terminal)
- **Backend API**: http://localhost:3001

### 🚀 Deploying to GitHub Pages
This repository is pre-configured with an automated GitHub Pages workflow:

1. Push to `main` (or run the workflow manually) to trigger the pipeline defined in `.github/workflows/deploy.yml`.
2. The action installs dependencies, runs `npm run build`, and publishes the `dist/` output to GitHub Pages.
3. In the repository settings (`Settings → Pages`), set the source to **GitHub Actions** if it isn’t already.
4. Your live site will be available at `https://<your-username>.github.io/Orion_Hackathon_Team-Clarity/` once the workflow succeeds.

> ℹ️ The Express backend (`server.js`) cannot run on GitHub Pages. Deploy it separately (Render, Railway, etc.) and update the frontend API base URL if you need live data. For quick demos, the static build will still show the UI, but data-dependent features require the API to be reachable.

## Data Management

### CSV File Structure

#### 📚 Subjects (`data/subjects.csv`)
```csv
id,name,theory,practical,credits,fixedTeacher,hasLab,weeklyWeeks
DSA,Data Structures & Algorithms,3,2,4,Dr.Chavan,true,15
MATHS,Engineering Mathematics-II,4,0,4,Dr.Sharma,false,15
```

#### 👨‍🏫 Teachers (`data/teachers.csv`)
```csv
id,name,subjects
Dr.Chavan,Dr. Sachin Chavan,DSA
Dr.Sharma,Dr. Priya Sharma,MATHS
```

#### 🏫 Rooms (`data/rooms.csv`)
```csv
id,name,type,capacity
LR-12,Lecture Room 12,theory,60
DSA-LAB,DSA Laboratory,lab,30
```

#### 👥 Batches (`data/batches.csv`)
```csv
id,name
CSA,BTech CS - A
CSB,BTech CS - B
```

### Updating Data
1. Edit the CSV files in the `data/` directory
2. Click "Refresh Data" in the application
3. Generate a new timetable to apply changes

## Usage Guide

### 1. Dashboard
- View statistics and system overview
- Quick actions for timetable generation
- Activity log monitoring

### 2. Generate Timetable
1. Ensure your CSV data is properly configured
2. Click "Generate Timetable" on the dashboard
3. View the generated schedule in the Timetable tab
4. Export to CSV files as needed

### 3. Live Management
- **Cancel a Class**: Click the X button on any scheduled class
- **Reschedule**: Choose from intelligent suggestions after cancellation
- **Manage Pending**: Review and approve rescheduling requests

### 4. Export Options
- **Download CSV**: Direct download to your computer
- **Save to Server**: Save and export server-side CSVs to `exports/` directory
- **Sync to Google Calendar**: Push all scheduled sessions to a shared Google Calendar (requires configuration)

When any user logs in, a pop-up highlights the Google Calendar connection status and links back to these setup steps, keeping the team aware of whether sync is active.

### 5. Google Calendar Integration (Optional)
1. Configure the backend credentials (see below)
2. Click **Sync Google Calendar** from Quick Actions or enable **Auto-sync** before saving
3. Check the activity log for sync results (inserted / updated / removed events)
4. On every login, a pop-up will remind administrators and faculty whether Calendar sync is connected and provides a quick link to this guide.

## Configuration

### Time Periods
Default periods (9 AM - 5 PM with lunch breaks):
```javascript
periods: [
  { id: 1, time: "09:00-10:00" },
  { id: 2, time: "10:00-11:00" },
  { id: 3, time: "11:00-12:00" },
  { id: 4, time: "12:00-13:00" }, // Lunch
  { id: 5, time: "13:00-14:00" }, // Lunch
  { id: 6, time: "14:00-15:00" },
  { id: 7, time: "15:00-16:00" },
  { id: 8, time: "16:00-17:00" }
]
```

### Scheduling Parameters
- **Days**: Mon-Sat (configurable)
- **Lunch Periods**: Periods 4-5 (12:00-2:00 PM)
- **Max Consecutive Classes**: 2 per teacher
- **Morning Priority Credits**: 3+ credit subjects preferred in morning

### Google Calendar (Server) Environment Variables

| Variable | Purpose | Notes |
| --- | --- | --- |
| `GOOGLE_CALENDAR_ID` | Target calendar ID (usually the calendar email) | Required |
| `GOOGLE_CREDENTIALS_JSON` | Entire service account JSON (single-line) | One of the credential options |
| `GOOGLE_APPLICATION_CREDENTIALS` | Path to a service account JSON file | Alternative to above |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Service account email address | Use with `GOOGLE_SERVICE_ACCOUNT_KEY` |
| `GOOGLE_SERVICE_ACCOUNT_KEY` | Private key (use `\n` for newlines) | Use with `GOOGLE_SERVICE_ACCOUNT_EMAIL` |
| `GOOGLE_CALENDAR_TIMEZONE` | Calendar timezone (e.g. `Asia/Kolkata`) | Optional, default `UTC` |
| `GOOGLE_CALENDAR_START_DATE` | Monday of the first timetable week (`YYYY-MM-DD`) | Optional (defaults to upcoming Monday) |
| `GOOGLE_CALENDAR_REPEAT_WEEKS` | Override number of weekly recurrences | Optional (defaults to timetable config) |
| `GOOGLE_CALENDAR_AUTO_SYNC` | Set to `true` to sync automatically on every save | Optional |

> **Important:** Share the target calendar with the service account (`client_email`) and grant at least *Make changes to events* permission.

Front-end users can manually trigger a sync or enable auto-sync from the dashboard once the server is configured.

## File Structure

```
timetable3/
├── src/
│   ├── TimetableApp.jsx    # Main React application
│   ├── main.jsx           # React entry point
│   └── index.css          # Styles with Tailwind
├── data/                  # CSV data files
│   ├── subjects.csv
│   ├── teachers.csv
│   ├── rooms.csv
│   ├── batches.csv
│   └── pending.csv
├── exports/               # Generated timetable exports
├── server.js              # Node.js backend
├── package.json
└── README.md
```

## API Endpoints

- `GET /api/data` - Fetch all CSV data
- `GET /api/pending` - Get pending rescheduling requests
- `POST /api/pending` - Create new pending request
- `POST /api/pending-action` - Approve/reject pending requests
- `POST /api/save-schedule` - Save timetable and export CSVs
- `GET /api/schedule` - Get saved timetable
- `POST /api/google-calendar-sync` - Push the current schedule to Google Calendar
- `GET /api/google-calendar/status` - Check whether Google Calendar integration is configured

## Troubleshooting

### Common Issues

**Port in use errors**:
- Frontend will automatically try the next available port
- Backend runs on port 3001 by default

**CSV data not loading**:
- Check file format and headers match exactly
- Ensure no extra commas or special characters
- Click "Refresh Data" after making changes

**Timetable generation fails**:
- Verify all subjects have assigned teachers
- Check that enough rooms are available for lab sessions
- Ensure teacher availability isn't over-constrained

**Export not working**:
- For local downloads, check browser's download settings
- For server exports, check the `exports/` directory
- For Google Calendar sync, ensure credentials are loaded and the calendar is shared with the service account; review the activity log for error messages

### Development

To modify the scheduling algorithm:
1. Edit the `generateTimetable()` function in `TimetableApp.jsx`
2. Adjust constraint weights and priorities as needed
3. Test with your specific data requirements

## Contributing

This application is designed to be easily customizable for different educational institutions. Key extension points:

- **Scheduling Algorithm**: Modify constraint weights and priorities
- **UI Components**: Add new tabs or features
- **Data Import**: Add support for other data formats
- **Notifications**: Integrate email/SMS for teacher notifications

## License

Open source - feel free to modify and use for your institution's needs.