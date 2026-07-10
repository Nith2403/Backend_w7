const express = require('express');
const { markAttendance, getAttendanceForDate, getClassAttendance, getStudentSummary } = require('./attendance');

const app = express();
app.use(express.json());

// POST /attendance?studentId=1&classId=1&date=2025-06-17&status=present
app.post('/attendance', async (req, res) => {
  try {
    const { studentId, classId, date, status } = req.query;
    const record = await markAttendance(studentId, classId, date, status);
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /attendance?studentId=1&date=2025-06-17
app.get('/attendance', async (req, res) => {
  const { studentId, date } = req.query;
  const records = await getAttendanceForDate(studentId, date);
  res.json(records);
});

// GET /classes/:id/attendance
app.get('/classes/:id/attendance', async (req, res) => {
  const records = await getClassAttendance(req.params.id);
  res.json(records);
});

// GET /students/:id/attendance
app.get('/students/:id/attendance', async (req, res) => {
  const summary = await getStudentSummary(req.params.id);
  res.json(summary);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));