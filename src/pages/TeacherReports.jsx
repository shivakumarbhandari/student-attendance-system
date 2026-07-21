import { useEffect, useState } from "react";
import TeacherLayout from "../layouts/TeacherLayout";
import { getCurrentUser, getData } from "../services/storageService";

function TeacherReports() {
  const currentUser = getCurrentUser();

  const [assignments, setAssignments] = useState([]);
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const [filterDate, setFilterDate] = useState("");
  const [filterStudent, setFilterStudent] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    setAssignments(getData("assignments"));
    setClasses(getData("classes"));
    setSections(getData("sections"));
    setAttendance(getData("attendance"));
  }, []);

  const teacherAssignment = assignments.find(
    (assignment) => assignment.teacherId === currentUser?.teacherId
  );

  const assignedClass = classes.find(
    (cls) => cls.id === teacherAssignment?.classId
  );

  const assignedSection = sections.find(
    (section) => section.id === teacherAssignment?.sectionId
  );

  const teacherAttendance = attendance.filter(
    (record) =>
      record.teacherId === currentUser?.teacherId &&
      record.classId === teacherAssignment?.classId &&
      record.sectionId === teacherAssignment?.sectionId
  );

  const filteredAttendance = teacherAttendance.filter((record) => {
    return (
      (filterDate === "" || record.date === filterDate) &&
      (filterStudent === "" ||
        record.studentName.toLowerCase().includes(filterStudent.toLowerCase())) &&
      (filterStatus === "" || record.status === filterStatus)
    );
  });

  const totalRecords = filteredAttendance.length;

  const presentCount = filteredAttendance.filter(
    (record) => record.status === "Present"
  ).length;

  const absentCount = filteredAttendance.filter(
    (record) => record.status === "Absent"
  ).length;

  const lateCount = filteredAttendance.filter(
    (record) => record.status === "Late"
  ).length;

  const attendancePercentage =
    totalRecords > 0 ? ((presentCount / totalRecords) * 100).toFixed(2) : 0;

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

  const clearFilters = () => {
    setFilterDate("");
    setFilterStudent("");
    setFilterStatus("");
  };

  return (
    <TeacherLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Attendance Reports</h1>
        <p className="text-gray-600 mb-6">
          View and filter attendance reports for your assigned class and section.
        </p>

        {!teacherAssignment ? (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 p-4 rounded">
            You have not been assigned to any class and section yet. Please contact admin.
          </div>
        ) : (
          <>
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h2 className="text-xl font-semibold mb-4">
                Assigned Class Details
              </h2>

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

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-500">Total Records</p>
                <h2 className="text-3xl font-bold text-blue-900">
                  {totalRecords}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-500">Present</p>
                <h2 className="text-3xl font-bold text-green-600">
                  {presentCount}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-500">Absent</p>
                <h2 className="text-3xl font-bold text-red-600">
                  {absentCount}
                </h2>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-500">Attendance %</p>
                <h2 className="text-3xl font-bold text-orange-500">
                  {attendancePercentage}%
                </h2>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h2 className="text-xl font-semibold mb-4">Filter Reports</h2>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input
                  type="date"
                  className="border p-3 rounded w-full"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                />

                <input
                  type="text"
                  placeholder="Search student name"
                  className="border p-3 rounded w-full"
                  value={filterStudent}
                  onChange={(e) => setFilterStudent(e.target.value)}
                />

                <select
                  className="border p-3 rounded w-full"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="">All Status</option>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                </select>

                <button
                  onClick={clearFilters}
                  className="bg-gray-700 text-white px-6 py-3 rounded"
                >
                  Clear Filters
                </button>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">Attendance Records</h2>

              {filteredAttendance.length === 0 ? (
                <p className="text-gray-500">No attendance records found.</p>
              ) : (
                <table className="w-full border">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-3 text-left">S.N.</th>
                      <th className="border p-3 text-left">Date</th>
                      <th className="border p-3 text-left">Roll No.</th>
                      <th className="border p-3 text-left">Student Name</th>
                      <th className="border p-3 text-left">Subject</th>
                      <th className="border p-3 text-left">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredAttendance.map((record, index) => (
                      <tr key={record.id}>
                        <td className="border p-3">{index + 1}</td>
                        <td className="border p-3">{record.date}</td>
                        <td className="border p-3">{record.rollNo}</td>
                        <td className="border p-3">{record.studentName}</td>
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
    </TeacherLayout>
  );
}

export default TeacherReports;