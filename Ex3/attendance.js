const { Student, Class, AttendanceRecord } = require('./models');

// Mark attendance for a student in a class on a given date
async function markAttendance(studentId, classId, date, status = 'present') {
  return AttendanceRecord.create({ StudentId: studentId, ClassId: classId, date, status });
}

// Get attendance for a student on a specific date
async function getAttendanceForDate(studentId, date) {
  return AttendanceRecord.findAll({
    where: { StudentId: studentId, date },
    include: [Class]
  });
}

// List attendance for all students in a class
async function getClassAttendance(classId) {
  return AttendanceRecord.findAll({
    where: { ClassId: classId },
    include: [Student]
  });
}

// Get attendance summary for a student
async function getStudentSummary(studentId) {
  const records = await AttendanceRecord.findAll({ where: { StudentId: studentId } });
  const summary = { present: 0, absent: 0, late: 0 };
  records.forEach(r => { summary[r.status] = (summary[r.status] || 0) + 1; });
  return summary;
}

module.exports = { markAttendance, getAttendanceForDate, getClassAttendance, getStudentSummary };