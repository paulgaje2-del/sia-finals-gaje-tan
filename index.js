// index.js
const express = require('express');
const app = express();
app.use(express.json());

let users = [];
let students = [];
let attendance = [];

// Register user
app.post('/api/auth/register', (req, res) => {
  const { name, email, role } = req.body;
  users.push({ id: users.length+1, name, email, role });
  res.json({ message: "User registered", users });
});

// Add student
app.post('/api/students', (req, res) => {
  const { name, className } = req.body;
  students.push({ id: students.length+1, name, className });
  res.json({ message: "Student added", students });
});

// Record attendance
app.post('/api/attendance', (req, res) => {
  const { studentId, classId, date, status } = req.body;
  attendance.push({ id: attendance.length+1, studentId, classId, date, status });
  res.json({ message: "Attendance recorded", attendance });
});

// Reports
app.get('/api/reports/:classId', (req, res) => {
  const { classId } = req.params;
  const report = attendance.filter(a => a.classId == classId);
  res.json(report);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`SmartAttend running on port ${PORT}`));
