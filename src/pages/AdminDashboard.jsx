import AdminLayout from "../layouts/AdminLayout";
import { getData } from "../services/storageService";

function AdminDashboard() {
  const classes = getData("classes");
  const sections = getData("sections");
  const teachers = getData("teachers");
  const students = getData("students");
  const attendance = getData("attendance");
  const assignments = getData("assignments");

  const presentCount = attendance.filter(
    (record) => record.status === "Present"
  ).length;

  const absentCount = attendance.filter(
    (record) => record.status === "Absent"
  ).length;

  const lateCount = attendance.filter(
    (record) => record.status === "Late"
  ).length;

  return (
    <AdminLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-600 mb-6">
          Welcome to the admin dashboard. Here is the complete system overview.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-500">Total Classes</p>
            <h2 className="text-3xl font-bold text-blue-900">
              {classes.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-500">Total Sections</p>
            <h2 className="text-3xl font-bold text-green-700">
              {sections.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-500">Total Teachers</p>
            <h2 className="text-3xl font-bold text-purple-700">
              {teachers.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-500">Total Students</p>
            <h2 className="text-3xl font-bold text-orange-600">
              {students.length}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-500">Teacher Assignments</p>
            <h2 className="text-3xl font-bold text-blue-700">
              {assignments.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-500">Present Records</p>
            <h2 className="text-3xl font-bold text-green-600">
              {presentCount}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-500">Absent Records</p>
            <h2 className="text-3xl font-bold text-red-600">
              {absentCount}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-500">Late Records</p>
            <h2 className="text-3xl font-bold text-orange-500">
              {lateCount}
            </h2>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-semibold mb-4">System Summary</h2>

          <table className="w-full border">
            <tbody>
              <tr>
                <td className="border p-3 font-semibold">Total Attendance Records</td>
                <td className="border p-3">{attendance.length}</td>
              </tr>

              <tr>
                <td className="border p-3 font-semibold">Total Classes</td>
                <td className="border p-3">{classes.length}</td>
              </tr>

              <tr>
                <td className="border p-3 font-semibold">Total Sections</td>
                <td className="border p-3">{sections.length}</td>
              </tr>

              <tr>
                <td className="border p-3 font-semibold">Total Teachers</td>
                <td className="border p-3">{teachers.length}</td>
              </tr>

              <tr>
                <td className="border p-3 font-semibold">Total Students</td>
                <td className="border p-3">{students.length}</td>
              </tr>

              <tr>
                <td className="border p-3 font-semibold">Teacher Assignments</td>
                <td className="border p-3">{assignments.length}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;