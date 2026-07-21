import { useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { getData } from "../services/storageService";

function AdminAttendanceOverview() {
  const attendance = getData("attendance");
  const classes = getData("classes");
  const sections = getData("sections");
  const teachers = getData("teachers");

  const [filterDate, setFilterDate] = useState("");
  const [filterClass, setFilterClass] = useState("");
  const [filterSection, setFilterSection] = useState("");
  const [filterTeacher, setFilterTeacher] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterStudent, setFilterStudent] = useState("");

  const getClassName = (classId) => {
    const cls = classes.find((cls) => cls.id === classId);
    return cls ? cls.className : "Unknown Class";
  };

  const getSectionName = (sectionId) => {
    const section = sections.find((section) => section.id === sectionId);
    return section ? section.sectionName : "Unknown Section";
  };

  const getTeacherName = (teacherId) => {
    const teacher = teachers.find((teacher) => teacher.id === teacherId);
    return teacher ? teacher.name : "Unknown Teacher";
  };

  const filteredSections = filterClass
    ? sections.filter((section) => section.classId === filterClass)
    : sections;

  const filteredAttendance = attendance.filter((record) => {
    return (
      (filterDate === "" || record.date === filterDate) &&
      (filterClass === "" || record.classId === filterClass) &&
      (filterSection === "" || record.sectionId === filterSection) &&
      (filterTeacher === "" || record.teacherId === filterTeacher) &&
      (filterStatus === "" || record.status === filterStatus) &&
      (filterStudent === "" ||
        record.studentName.toLowerCase().includes(filterStudent.toLowerCase()))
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

  const clearFilters = () => {
    setFilterDate("");
    setFilterClass("");
    setFilterSection("");
    setFilterTeacher("");
    setFilterStatus("");
    setFilterStudent("");
  };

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
    <AdminLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Attendance Overview</h1>
        <p className="text-gray-600 mb-6">
          View all attendance records from all teachers, classes, sections and students.
        </p>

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
          <h2 className="text-xl font-semibold mb-4">Filter Attendance</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              value={filterClass}
              onChange={(e) => {
                setFilterClass(e.target.value);
                setFilterSection("");
              }}
            >
              <option value="">All Classes</option>
              {classes.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.className}
                </option>
              ))}
            </select>

            <select
              className="border p-3 rounded w-full"
              value={filterSection}
              onChange={(e) => setFilterSection(e.target.value)}
            >
              <option value="">All Sections</option>
              {filteredSections.map((section) => (
                <option key={section.id} value={section.id}>
                  {section.sectionName}
                </option>
              ))}
            </select>

            <select
              className="border p-3 rounded w-full"
              value={filterTeacher}
              onChange={(e) => setFilterTeacher(e.target.value)}
            >
              <option value="">All Teachers</option>
              {teachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.name}
                </option>
              ))}
            </select>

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
              className="bg-gray-700 text-white px-6 py-3 rounded md:col-span-3"
            >
              Clear Filters
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">All Attendance Records</h2>

          {filteredAttendance.length === 0 ? (
            <p className="text-gray-500">No attendance records found.</p>
          ) : (
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-3 text-left">S.N.</th>
                  <th className="border p-3 text-left">Date</th>
                  <th className="border p-3 text-left">Student</th>
                  <th className="border p-3 text-left">Roll No.</th>
                  <th className="border p-3 text-left">Class</th>
                  <th className="border p-3 text-left">Section</th>
                  <th className="border p-3 text-left">Teacher</th>
                  <th className="border p-3 text-left">Subject</th>
                  <th className="border p-3 text-left">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredAttendance.map((record, index) => (
                  <tr key={record.id}>
                    <td className="border p-3">{index + 1}</td>
                    <td className="border p-3">{record.date}</td>
                    <td className="border p-3">{record.studentName}</td>
                    <td className="border p-3">{record.rollNo}</td>
                    <td className="border p-3">
                      {getClassName(record.classId)}
                    </td>
                    <td className="border p-3">
                      {getSectionName(record.sectionId)}
                    </td>
                    <td className="border p-3">
                      {getTeacherName(record.teacherId)}
                    </td>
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
      </div>
    </AdminLayout>
  );
}

export default AdminAttendanceOverview;