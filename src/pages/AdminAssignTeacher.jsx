import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { getData, saveData } from "../services/storageService";

function AdminAssignTeacher() {
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [assignments, setAssignments] = useState([]);

  const [formData, setFormData] = useState({
    teacherId: "",
    classId: "",
    sectionId: "",
    subject: "",
  });

  useEffect(() => {
    setTeachers(getData("teachers"));
    setClasses(getData("classes"));
    setSections(getData("sections"));
    setAssignments(getData("assignments"));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // When class changes, reset section
    if (name === "classId") {
      setFormData({
        ...formData,
        classId: value,
        sectionId: "",
      });
      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const filteredSections = sections.filter(
    (section) => section.classId === formData.classId
  );

  const handleAssignTeacher = (e) => {
    e.preventDefault();

    if (
      !formData.teacherId ||
      !formData.classId ||
      !formData.sectionId ||
      !formData.subject.trim()
    ) {
      alert("All fields are required");
      return;
    }

    const duplicateAssignment = assignments.find(
      (assignment) =>
        assignment.teacherId === formData.teacherId &&
        assignment.classId === formData.classId &&
        assignment.sectionId === formData.sectionId &&
        assignment.subject.toLowerCase() === formData.subject.toLowerCase()
    );

    if (duplicateAssignment) {
      alert("This teacher is already assigned to this class, section and subject.");
      return;
    }

    const newAssignment = {
      id: "A" + Date.now().toString(),
      teacherId: formData.teacherId,
      classId: formData.classId,
      sectionId: formData.sectionId,
      subject: formData.subject,
    };

    const updatedAssignments = [...assignments, newAssignment];

    setAssignments(updatedAssignments);
    saveData("assignments", updatedAssignments);

    setFormData({
      teacherId: "",
      classId: "",
      sectionId: "",
      subject: "",
    });
  };

  const handleDeleteAssignment = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this assignment?"
    );

    if (!confirmDelete) return;

    const updatedAssignments = assignments.filter(
      (assignment) => assignment.id !== id
    );

    setAssignments(updatedAssignments);
    saveData("assignments", updatedAssignments);
  };

  const getTeacherName = (teacherId) => {
    const teacher = teachers.find((teacher) => teacher.id === teacherId);
    return teacher ? teacher.name : "Unknown Teacher";
  };

  const getClassName = (classId) => {
    const cls = classes.find((cls) => cls.id === classId);
    return cls ? cls.className : "Unknown Class";
  };

  const getSectionName = (sectionId) => {
    const section = sections.find((section) => section.id === sectionId);
    return section ? section.sectionName : "Unknown Section";
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Assign Teacher</h1>
        <p className="text-gray-600 mb-6">
          Assign teachers to their respective class, section and subject.
        </p>

        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <form
            onSubmit={handleAssignTeacher}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <select
              name="teacherId"
              className="border p-3 rounded w-full"
              value={formData.teacherId}
              onChange={handleChange}
            >
              <option value="">Select Teacher</option>
              {teachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.name}
                </option>
              ))}
            </select>

            <select
              name="classId"
              className="border p-3 rounded w-full"
              value={formData.classId}
              onChange={handleChange}
            >
              <option value="">Select Class</option>
              {classes.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.className}
                </option>
              ))}
            </select>

            <select
              name="sectionId"
              className="border p-3 rounded w-full"
              value={formData.sectionId}
              onChange={handleChange}
              disabled={!formData.classId}
            >
              <option value="">Select Section</option>
              {filteredSections.map((section) => (
                <option key={section.id} value={section.id}>
                  {section.sectionName}
                </option>
              ))}
            </select>

            <input
              type="text"
              name="subject"
              placeholder="Enter subject, example: React JS"
              className="border p-3 rounded w-full"
              value={formData.subject}
              onChange={handleChange}
            />

            <button
              type="submit"
              className="bg-blue-900 text-white px-6 py-3 rounded md:col-span-2"
            >
              Assign Teacher
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Assigned Teachers</h2>

          {assignments.length === 0 ? (
            <p className="text-gray-500">No teacher assigned yet.</p>
          ) : (
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-3 text-left">S.N.</th>
                  <th className="border p-3 text-left">Teacher</th>
                  <th className="border p-3 text-left">Class</th>
                  <th className="border p-3 text-left">Section</th>
                  <th className="border p-3 text-left">Subject</th>
                  <th className="border p-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {assignments.map((assignment, index) => (
                  <tr key={assignment.id}>
                    <td className="border p-3">{index + 1}</td>
                    <td className="border p-3">
                      {getTeacherName(assignment.teacherId)}
                    </td>
                    <td className="border p-3">
                      {getClassName(assignment.classId)}
                    </td>
                    <td className="border p-3">
                      {getSectionName(assignment.sectionId)}
                    </td>
                    <td className="border p-3">{assignment.subject}</td>
                    <td className="border p-3">
                      <button
                        onClick={() => handleDeleteAssignment(assignment.id)}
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
      </div>
    </AdminLayout>
  );
}

export default AdminAssignTeacher;