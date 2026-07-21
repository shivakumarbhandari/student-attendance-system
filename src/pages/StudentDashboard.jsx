import StudentLayout from "../layouts/StudentLayout";
import { getCurrentUser, getData } from "../services/storageService";

function StudentDashboard() {
  const currentUser = getCurrentUser();

  const students = getData("students");
  const attendance = getData("attendance");
  const classes = getData("classes");
  const sections = getData("sections");

  const studentProfile = students.find(
    (student) => student.id === currentUser?.studentId
  );

  const studentAttendance = attendance.filter(
    (record) => record.studentId === currentUser?.studentId
  );

  const assignedClass = classes.find(
    (cls) => cls.id === studentProfile?.classId
  );

  const assignedSection = sections.find(
    (section) => section.id === studentProfile?.sectionId
  );

  const totalDays = studentAttendance.length;

  const presentDays = studentAttendance.filter(
    (record) => record.status === "Present"
  ).length;

  const absentDays = studentAttendance.filter(
    (record) => record.status === "Absent"
  ).length;

  const lateDays = studentAttendance.filter(
    (record) => record.status === "Late"
  ).length;

  const attendancePercentage =
    totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(2) : 0;

  const recentAttendance = studentAttendance.slice(-5).reverse();

  const getStatusClass = (status) => {
    if (status === "Present") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Absent") {
      return "bg-red-100 text-red-700";
    }

    if (status === "Late") {
      return "bg-orange-100 text-orange-700";
    }

    return "bg-gray-100 text-gray-700";
  };

  return (
    <StudentLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Student Dashboard</h1>
        <p className="text-gray-600 mb-6">
          Welcome, {currentUser?.name}. Here is your attendance summary.
        </p>

        {!studentProfile ? (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 p-4 rounded">
            Student profile not found. Please contact your teacher or admin.
          </div>
        ) : (
          <>
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h2 className="text-xl font-semibold mb-4">Student Details</h2>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="border p-4 rounded">
                  <p className="text-gray-500 text-sm">Name</p>
                  <h3 className="text-lg font-bold">{studentProfile.name}</h3>
                </div>

                <div className="border p-4 rounded">
                  <p className="text-gray-500 text-sm">Roll No.</p>
                  <h3 className="text-lg font-bold">{studentProfile.rollNo}</h3>
                </div>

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
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
              <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-500">Total Days</p>
                <h2 className="text-3xl font-bold text-blue-900">
                  {totalDays}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-500">Present</p>
                <h2 className="text-3xl font-bold text-green-600">
                  {presentDays}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-500">Absent</p>
                <h2 className="text-3xl font-bold text-red-600">
                  {absentDays}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-500">Late</p>
                <h2 className="text-3xl font-bold text-orange-500">
                  {lateDays}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-500">Attendance %</p>
                <h2 className="text-3xl font-bold text-purple-700">
                  {attendancePercentage}%
                </h2>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">
                Recent Attendance Records
              </h2>

              {recentAttendance.length === 0 ? (
                <p className="text-gray-500">
                  No attendance records available yet.
                </p>
              ) : (
                <table className="w-full border">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-3 text-left">S.N.</th>
                      <th className="border p-3 text-left">Date</th>
                      <th className="border p-3 text-left">Subject</th>
                      <th className="border p-3 text-left">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentAttendance.map((record, index) => (
                      <tr key={record.id}>
                        <td className="border p-3">{index + 1}</td>
                        <td className="border p-3">{record.date}</td>
                        <td className="border p-3">{record.subject}</td>
                        <td className="border p-3">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusClass(
                              record.status
                            )}`}
                          >
                            {record.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
      </div>
    </StudentLayout>
  );
}

export default StudentDashboard;