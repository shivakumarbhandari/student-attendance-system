import { useEffect, useState } from "react";
import TeacherLayout from "../layouts/TeacherLayout";
import { getCurrentUser, getData, saveData } from "../services/storageService";

function TeacherStudents() {
  const currentUser = getCurrentUser();

  const [assignments, setAssignments] = useState([]);
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [students, setStudents] = useState([]);
  const [users, setUsers] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    rollNo: "",
    email: "",
    phone: "",
    username: "",
    password: "",
  });

  useEffect(() => {
    setAssignments(getData("assignments"));
    setClasses(getData("classes"));
    setSections(getData("sections"));
    setStudents(getData("students"));
    setUsers(getData("users"));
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddStudent = (e) => {
    e.preventDefault();

    if (!teacherAssignment) {
      alert("You are not assigned to any class yet.");
      return;
    }

    if (
      !formData.name.trim() ||
      !formData.rollNo.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.username.trim() ||
      !formData.password.trim()
    ) {
      alert("All fields are required");
      return;
    }

    const duplicateRollNo = students.find(
      (student) =>
        student.rollNo === formData.rollNo &&
        student.classId === teacherAssignment.classId &&
        student.sectionId === teacherAssignment.sectionId
    );

    if (duplicateRollNo) {
      alert("This roll number already exists in this class and section.");
      return;
    }

    const duplicateUsername = users.find(
      (user) =>
        user.username.toLowerCase() === formData.username.toLowerCase()
    );

    if (duplicateUsername) {
      alert("This username already exists. Please use another username.");
      return;
    }

    const studentId = "S" + Date.now().toString();

    const newStudent = {
      id: studentId,
      name: formData.name,
      rollNo: formData.rollNo,
      email: formData.email,
      phone: formData.phone,
      username: formData.username,
      password: formData.password,
      classId: teacherAssignment.classId,
      sectionId: teacherAssignment.sectionId,
      teacherId: currentUser.teacherId,
    };

    const newUser = {
      id: "U" + Date.now().toString(),
      name: formData.name,
      username: formData.username,
      password: formData.password,
      role: "student",
      studentId: studentId,
    };

    const updatedStudents = [...students, newStudent];
    const updatedUsers = [...users, newUser];

    setStudents(updatedStudents);
    setUsers(updatedUsers);

    saveData("students", updatedStudents);
    saveData("users", updatedUsers);

    setFormData({
      name: "",
      rollNo: "",
      email: "",
      phone: "",
      username: "",
      password: "",
    });
  };

  const handleDeleteStudent = (studentId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    const updatedStudents = students.filter(
      (student) => student.id !== studentId
    );

    const updatedUsers = users.filter(
      (user) => user.studentId !== studentId
    );

    setStudents(updatedStudents);
    setUsers(updatedUsers);

    saveData("students", updatedStudents);
    saveData("users", updatedUsers);
  };

  return (
    <TeacherLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Manage Students</h1>
        <p className="text-gray-600 mb-6">
          Add and manage students for your assigned class and section.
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

            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h2 className="text-xl font-semibold mb-4">Add Student</h2>

              <form
                onSubmit={handleAddStudent}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Student Name"
                  className="border p-3 rounded w-full"
                  value={formData.name}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="rollNo"
                  placeholder="Roll Number"
                  className="border p-3 rounded w-full"
                  value={formData.rollNo}
                  onChange={handleChange}
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Student Email"
                  className="border p-3 rounded w-full"
                  value={formData.email}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="phone"
                  placeholder="Student Phone"
                  className="border p-3 rounded w-full"
                  value={formData.phone}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="username"
                  placeholder="Student Username, e.g. STU001"
                  className="border p-3 rounded w-full"
                  value={formData.username}
                  onChange={handleChange}
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Student Password"
                  className="border p-3 rounded w-full"
                  value={formData.password}
                  onChange={handleChange}
                />

                <button
                  type="submit"
                  className="bg-green-900 text-white px-6 py-3 rounded md:col-span-2"
                >
                  Add Student
                </button>
              </form>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">Student List</h2>

              {assignedStudents.length === 0 ? (
                <p className="text-gray-500">No students added yet.</p>
              ) : (
                <table className="w-full border">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-3 text-left">S.N.</th>
                      <th className="border p-3 text-left">Name</th>
                      <th className="border p-3 text-left">Roll No.</th>
                      <th className="border p-3 text-left">Email</th>
                      <th className="border p-3 text-left">Phone</th>
                      <th className="border p-3 text-left">Username</th>
                      <th className="border p-3 text-left">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {assignedStudents.map((student, index) => (
                      <tr key={student.id}>
                        <td className="border p-3">{index + 1}</td>
                        <td className="border p-3">{student.name}</td>
                        <td className="border p-3">{student.rollNo}</td>
                        <td className="border p-3">{student.email}</td>
                        <td className="border p-3">{student.phone}</td>
                        <td className="border p-3">{student.username}</td>
                        <td className="border p-3">
                          <button
                            onClick={() => handleDeleteStudent(student.id)}
                            className="bg-red-600 text-white px-4 py-2 rounded"
                          >
                            Delete
                          </button>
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

export default TeacherStudents;