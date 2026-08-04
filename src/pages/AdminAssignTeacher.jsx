import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import API from "../services/api";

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

  const [loading, setLoading] = useState(false);

  const fetchTeachers = async () => {
    const res = await API.get("/teachers");
    setTeachers(res.data);
  };

  const fetchClasses = async () => {
    const res = await API.get("/classes");
    setClasses(res.data);
  };

  const fetchSections = async () => {
    const res = await API.get("/sections");
    setSections(res.data);
  };

  const fetchAssignments = async () => {
    const res = await API.get("/assignments");
    setAssignments(res.data);
  };

  useEffect(() => {
    fetchTeachers();
    fetchClasses();
    fetchSections();
    fetchAssignments();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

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

  const filteredSections = sections.filter((section) => {
    const sectionClassId =
      typeof section.classId === "object" ? section.classId._id : section.classId;

    return sectionClassId === formData.classId;
  });

  const handleAssignTeacher = async (e) => {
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

    try {
      setLoading(true);

      await API.post("/assignments", formData);

      setFormData({
        teacherId: "",
        classId: "",
        sectionId: "",
        subject: "",
      });

      fetchAssignments();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to assign teacher");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAssignment = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this assignment?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/assignments/${id}`);
      fetchAssignments();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete assignment");
    }
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Assign Teacher</h1>
        <p className="text-gray-600 mb-6">
          Assign teachers to class, section and subject using MongoDB.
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
                <option key={teacher._id} value={teacher._id}>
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
                <option key={cls._id} value={cls._id}>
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
                <option key={section._id} value={section._id}>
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
              disabled={loading}
              className="bg-blue-900 text-white px-6 py-3 rounded md:col-span-2"
            >
              {loading ? "Assigning..." : "Assign Teacher"}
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
                  <tr key={assignment._id}>
                    <td className="border p-3">{index + 1}</td>
                    <td className="border p-3">
                      {assignment.teacherId?.name || "Unknown Teacher"}
                    </td>
                    <td className="border p-3">
                      {assignment.classId?.className || "Unknown Class"}
                    </td>
                    <td className="border p-3">
                      {assignment.sectionId?.sectionName || "Unknown Section"}
                    </td>
                    <td className="border p-3">{assignment.subject}</td>
                    <td className="border p-3">
                      <button
                        onClick={() => handleDeleteAssignment(assignment._id)}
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