const { Student, Class } = require('./models');
const { markAttendance } = require('./attendance');

async function seed() {
  const student1 = await Student.create({ name: 'Sophea', email: 'sophea@example.com' });
  const student2 = await Student.create({ name: 'Dara', email: 'dara@example.com' });
  const class1 = await Class.create({ name: 'Math 101', room: 'A1' });

  await markAttendance(student1.id, class1.id, '2025-06-17', 'present');
  await markAttendance(student2.id, class1.id, '2025-06-17', 'absent');
  await markAttendance(student1.id, class1.id, '2025-06-18', 'late');

  console.log('Seeded. Student1 id:', student1.id, 'Class1 id:', class1.id);
}

seed().then(() => process.exit());
