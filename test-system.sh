#!/bin/bash

# Timetable Generator - Quick Test Script
# This script tests the complete functionality of the timetable generator

echo "🎓 Advanced Timetable Generator - System Test"
echo "============================================="

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the timetable3 directory"
    exit 1
fi

echo "📁 Checking project structure..."

# Check data files
if [ -d "data" ]; then
    echo "✅ Data directory exists"
    echo "   - Subjects: $(wc -l < data/subjects.csv) lines"
    echo "   - Teachers: $(wc -l < data/teachers.csv) lines"
    echo "   - Rooms: $(wc -l < data/rooms.csv) lines"
    echo "   - Batches: $(wc -l < data/batches.csv) lines"
else
    echo "❌ Data directory missing"
fi

# Check exports directory
if [ -d "exports" ]; then
    echo "✅ Exports directory exists"
else
    echo "❌ Exports directory missing"
fi

# Check if servers are running
echo ""
echo "🔍 Checking server status..."

# Check backend server
if curl -s http://localhost:3001/api/data > /dev/null; then
    echo "✅ Backend server is running (port 3001)"
else
    echo "❌ Backend server not responding"
    echo "   Run: npm run start-server"
fi

# Check frontend server
if curl -s http://localhost:5174 > /dev/null; then
    FRONTEND_PORT=5174
    echo "✅ Frontend server is running (port 5174)"
elif curl -s http://localhost:5173 > /dev/null; then
    FRONTEND_PORT=5173
    echo "✅ Frontend server is running (port 5173)"
else
    FRONTEND_PORT=""
    echo "❌ Frontend server not responding"
    echo "   Run: npm run dev"
fi

# Test API endpoints
echo ""
echo "🧪 Testing API endpoints..."

# Test data endpoint
if curl -s http://localhost:3001/api/data | grep -q "subjects"; then
    echo "✅ Data API working"
else
    echo "❌ Data API not working"
fi

# Test pending endpoint
if curl -s http://localhost:3001/api/pending > /dev/null; then
    echo "✅ Pending API working"
else
    echo "❌ Pending API not working"
fi

echo ""
echo "📊 Data Summary:"
echo "================"

# Parse and display data summary
if [ -f "data/subjects.csv" ]; then
    SUBJECT_COUNT=$(tail -n +2 data/subjects.csv | wc -l)
    echo "📚 Subjects: $SUBJECT_COUNT"
    
    # Show theory vs practical breakdown
    THEORY_HOURS=$(tail -n +2 data/subjects.csv | cut -d',' -f3 | awk '{sum+=$1} END {print sum}')
    PRACTICAL_HOURS=$(tail -n +2 data/subjects.csv | cut -d',' -f4 | awk '{sum+=$1} END {print sum}')
    echo "   - Total theory hours: $THEORY_HOURS"
    echo "   - Total practical hours: $PRACTICAL_HOURS"
fi

if [ -f "data/teachers.csv" ]; then
    TEACHER_COUNT=$(tail -n +2 data/teachers.csv | wc -l)
    echo "👨‍🏫 Teachers: $TEACHER_COUNT"
fi

if [ -f "data/rooms.csv" ]; then
    ROOM_COUNT=$(tail -n +2 data/rooms.csv | wc -l)
    THEORY_ROOMS=$(tail -n +2 data/rooms.csv | grep -c "theory")
    LAB_ROOMS=$(tail -n +2 data/rooms.csv | grep -c "lab")
    echo "🏫 Rooms: $ROOM_COUNT"
    echo "   - Theory rooms: $THEORY_ROOMS"
    echo "   - Lab rooms: $LAB_ROOMS"
fi

if [ -f "data/batches.csv" ]; then
    BATCH_COUNT=$(tail -n +2 data/batches.csv | wc -l)
    echo "👥 Batches: $BATCH_COUNT"
fi

echo ""
echo "🚀 Next Steps:"
echo "=============="

if curl -s http://localhost:3001/api/data > /dev/null && [ ! -z "$FRONTEND_PORT" ]; then
    echo "✅ System ready! Open http://localhost:$FRONTEND_PORT in your browser"
    echo ""
    echo "Quick Actions:"
    echo "1. Click 'Generate Timetable' to create schedules"
    echo "2. View results in the 'Timetable' tab" 
    echo "3. Test class cancellation by clicking 'X' on any class"
    echo "4. Export timetables using 'Download CSV' buttons"
else
    echo "❌ System not ready. Please start the servers first:"
    echo ""
    echo "Terminal 1: npm run start-server"
    echo "Terminal 2: npm run dev"
    echo ""
    echo "Then rerun this test script"
fi

echo ""
echo "📝 For detailed usage instructions, see README.md"