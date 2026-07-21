import { useEffect, useState } from "react";
import TeacherLayout from "../layouts/TeacherLayout";
import { getCurrentUser, getData, saveData } from "../services/storageService";

function TeacherAttendance() {
  const currentUser = getCurrentUser();

  const [assignments, setAssignments] = useState([]);
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const [selectedDate, setSelectedDate] = useState("");
  const [attendanceData, setAttendanceData] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    setAssignments(getData("assignments"));
    setClasses(getData("classes"));
    setSections(getData("sections"));
    setStudents(getData("students"));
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

  const assignedStudents = students.filter(
    (student) =>
      student.classId === teacherAssignment?.classId &&
      student.sectionId === teacherAssignment?.sectionId &&
      student.teacherId === currentUser?.teacherId
  );

  const handleDateChange = (date) => {
    setSelectedDate(date);

    if (!teacherAssignment || !date) {
      setAttendanceData({});
      setIsEditMode(false);
      return;
    }

    const existingRecords = attendance.filter(
      (record) =>
        record.teacherId === currentUser.teacherId &&
        record.classId === teacherAssignment.classId &&
        record.sectionId === teacherAssignment.sectionId &&
        record.date === date
    );

    if (existingRecords.length > 0) {
      const existingAttendanceData = {};

      existingRecords.forEach((record) => {
        existingAttendanceData[record.studentId] = record.status;
      });

      setAttendanceData(existingAttendanceData);
      setIsEditMode(true);
    } else {
      setAttendanceData({});
      setIsEditMode(false);
    }
  };

  const handleStatusChange = (studentId, status) => {
    setAttendanceData({
      ...attendanceData,
      [studentId]: status,
    });
  };

  const handleSaveAttendance = () => {
    if (!teacherAssignment) {
      alert("You are not assigned to any class yet.");
      return;
    }

    if (!selectedDate) {
      alert("Please select attendance date.");
      return;
    }

    if (assignedStudents.length === 0) {
      alert("No students found in your assigned class and section.");
      return;
    }

    const alreadyMarked = attendance.some(
      (record) =>
        record.teacherId === currentUser.teacherId &&
        record.classId === teacherAssignment.classId &&
        record.sectionId === teacherAssignment.sectionId &&
        record.date === selectedDate
    );

    if (alreadyMarked) {
      alert("Attendance is already marked for this date. Please update it instead.");
      return;
    }

    const newAttendanceRecords = assignedStudents.map((student) => ({
      id: "AT" + Date.now().toString() + student.id,
      studentId: student.id,
      studentName: student.name,
      rollNo: student.rollNo,
      classId: teacherAssignment.classId,
      sectionId: teacherAssignment.sectionId,
      teacherId: currentUser.teacherId,
      subject: teacherAssignment.subject,
      date: selectedDate,
      status: attendanceData[student.id] || "Absent",
    }));

    const updatedAttendance = [...attendance, ...newAttendanceRecords];

    setAttendance(updatedAttendance);
    saveData("attendance", updatedAttendance);

    alert("Attendance saved successfully.");
    setIsEditMode(true);
  };

  const handleUpdateAttendance = () => {
    if (!selectedDate) {
      alert("Please select attendance date.");
      return;
    }

    const updatedAttendance = attendance.map((record) => {
      if (
        record.teacherId === currentUser.teacherId &&
        record.classId === teacherAssignment.classId &&
        record.sectionId === teacherAssignment.sectionId &&
        record.date === selectedDate
      ) {
        return {
          ...record,
          status: attendanceData[record.studentId] || "Absent",
        };
      }

      return record;
    });

    setAttendance(updatedAttendance);
    saveData("attendance", updatedAttendance);

    alert("Attendance updated successfully.");
  };

  const handleDeleteAttendance = () => {
    if (!selectedDate) {
      alert("Please select attendance date.");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete attendance for this date?"
    );

    if (!confirmDelete) return;

    const updatedAttendance = attendance.filter(
      (record) =>
        !(
          record.teacherId === currentUser.teacherId &&
          record.classId === teacherAssignment.classId &&
          record.sectionId === teacherAssignment.sectionId &&
          record.date === selectedDate
        )
    );

    setAttendance(updatedAttendance);
    saveData("attendance", updatedAttendance);

    setAttendanceData({});
    setIsEditMode(false);

    alert("Attendance deleted successfully.");
  };

  return (
    <TeacherLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Mark Attendance</h1>
        <p className="text-gray-600 mb-6">
          Mark, update, or delete attendance for your assigned class and section.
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

            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <label className="block mb-2 font-semibold">
                Select Attendance Date
              </label>

              <input
                type="date"
                className="border p-3 rounded w-full md:w-80"
                value={selectedDate}
                onChange={(e) => handleDateChange(e.target.value)}
              />

              {selectedDate && isEditMode && (
                <p className="mt-3 text-orange-600 font-semibold">
                  Attendance is already marked for this date. You can update it.
                </p>
              )}

              {selectedDate && !isEditMode && (
                <p className="mt-3 text-green-600 font-semibold">
                  Attendance is not marked yet. You can save new attendance.
                </p>
              )}
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">Student List</h2>

              {assignedStudents.length === 0 ? (
                <p className="text-gray-500">
                  No students found. Please add students first.
                </p>
              ) : (
                <>
                  <table className="w-full border">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border p-3 text-left">S.N.</th>
                        <th className="border p-3 text-left">Roll No.</th>
                        <th className="border p-3 text-left">Student Name</th>
                        <th className="border p-3 text-left">Present</th>
                        <th className="border p-3 text-left">Absent</th>
                        <th className="border p-3 text-left">Late</th>
                      </tr>
                    </thead>

                    <tbody>
                      {assignedStudents.map((student, index) => (
                        <tr key={student.id}>
                          <td className="border p-3">{index + 1}</td>
                          <td className="border p-3">{student.rollNo}</td>
                          <td className="border p-3">{student.name}</td>

                          <td className="border p-3">
                            <input
                              type="radio"
                              name={`attendance-${student.id}`}
                              checked={attendanceData[student.id] === "Present"}
                              onChange={() =>
                                handleStatusChange(student.id, "Present")
                              }
                            />
                          </td>

                          <td className="border p-3">
                            <input
                              type="radio"
                              name={`attendance-${student.id}`}
                              checked={
                                attendanceData[student.id] === "Absent" ||
                                !attendanceData[student.id]
                              }
                              onChange={() =>
                                handleStatusChange(student.id, "Absent")
                              }
                            />
                          </td>

                          <td className="border p-3">
                            <input
                              type="radio"
                              name={`attendance-${student.id}`}
                              checked={attendanceData[student.id] === "Late"}
                              onChange={() =>
                                handleStatusChange(student.id, "Late")
                              }
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="mt-6 flex gap-4">
                    {!isEditMode ? (
                      <button
                        onClick={handleSaveAttendance}
                        className="bg-green-900 text-white px-6 py-3 rounded"
                      >
                        Save Attendance
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={handleUpdateAttendance}
                          className="bg-blue-900 text-white px-6 py-3 rounded"
                        >
                          Update Attendance
                        </button>

                        <button
                          onClick={handleDeleteAttendance}
                          className="bg-red-600 text-white px-6 py-3 rounded"
                        >
                          Delete Attendance
                        </button>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </TeacherLayout>
  );
}

export default TeacherAttendance;