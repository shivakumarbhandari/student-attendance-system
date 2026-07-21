import TeacherLayout from "../layouts/TeacherLayout";
import { getCurrentUser, getData } from "../services/storageService";

function TeacherDashboard() {
  const currentUser = getCurrentUser();

  const assignments = getData("assignments");
  const classes = getData("classes");
  const sections = getData("sections");
  const students = getData("students");
  const attendance = getData("attendance");

  const teacherAssignment = assignments.find(
    (assignment) => assignment.teacherId === currentUser?.teacherId
  );

  const assignedClass = classes.find(
    (cls) => cls.id === teacherAssignment?.classId
  );

  const assignedSection = sections.find(
    (section) => section.id === teacherAssignment?.sectionId
  );

  const assignedStudents = students.filter(
    (student) =>
      student.classId === teacherAssignment?.classId &&
      student.sectionId === teacherAssignment?.sectionId &&
      student.teacherId === currentUser?.teacherId
  );

  const today = new Date().toISOString().split("T")[0];

  const todayAttendance = attendance.filter(
    (record) =>
      record.teacherId === currentUser?.teacherId &&
      record.classId === teacherAssignment?.classId &&
      record.sectionId === teacherAssignment?.sectionId &&
      record.date === today
  );

  const presentToday = todayAttendance.filter(
    (record) => record.status === "Present"
  ).length;

  const absentToday = todayAttendance.filter(
    (record) => record.status === "Absent"
  ).length;

  const lateToday = todayAttendance.filter(
    (record) => record.status === "Late"
  ).length;

  return (
    <TeacherLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Teacher Dashboard</h1>
        <p className="text-gray-600 mb-6">
          Welcome, {currentUser?.name}. Here is your assigned class and attendance summary.
        </p>

        {!teacherAssignment ? (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 p-4 rounded">
            You have not been assigned to any class and section yet. Please contact admin.
          </div>
        ) : (
          <>
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h2 className="text-xl font-semibold mb-4">Assigned Class Details</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border p-4 rounded">
                  <p className="text-gray-500 text-sm">Class</p>
                  <h3 className="text-lg font-bold">
                    {assignedClass?.className || "Unknown Class"}
                  </h3>
                </div>

                <div className="border p-4 rounded">
                  <p className="text-gray-500 text-sm">Section</p>
                  <h3 className="text-lg font-bold">
                    {assignedSection?.sectionName || "Unknown Section"}
                  </h3>
                </div>

                <div className="border p-4 rounded">
                  <p className="text-gray-500 text-sm">Subject</p>
                  <h3 className="text-lg font-bold">
                    {teacherAssignment.subject}
                  </h3>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-500">Total Students</p>
                <h2 className="text-3xl font-bold text-blue-900">
                  {assignedStudents.length}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-500">Present Today</p>
                <h2 className="text-3xl font-bold text-green-600">
                  {presentToday}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-500">Absent Today</p>
                <h2 className="text-3xl font-bold text-red-600">
                  {absentToday}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-500">Late Today</p>
                <h2 className="text-3xl font-bold text-orange-500">
                  {lateToday}
                </h2>
              </div>
            </div>
          </>
        )}
      </div>
    </TeacherLayout>
  );
}

export default TeacherDashboard;