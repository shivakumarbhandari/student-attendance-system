import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import API from "../services/api";

function AdminSections() {
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);

  const [classId, setClassId] = useState("");
  const [sectionName, setSectionName] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchClasses = async () => {
    try {
      const res = await API.get("/classes");
      setClasses(res.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to fetch classes");
    }
  };

  const fetchSections = async () => {
    try {
      const res = await API.get("/sections");
      setSections(res.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to fetch sections");
    }
  };

  useEffect(() => {
    fetchClasses();
    fetchSections();
  }, []);

  const handleAddSection = async (e) => {
    e.preventDefault();

    if (!classId || !sectionName.trim()) {
      alert("Class and section name are required");
      return;
    }

    try {
      setLoading(true);

      await API.post("/sections", {
        classId,
        sectionName,
      });

      setClassId("");
      setSectionName("");
      fetchSections();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add section");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSection = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this section?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/sections/${id}`);
      fetchSections();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete section");
    }
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Manage Sections</h1>
        <p className="text-gray-600 mb-6">
          Add and manage sections using MongoDB database.
        </p>

        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <form
            onSubmit={handleAddSection}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <select
              className="border p-3 rounded w-full"
              value={classId}
              onChange={(e) => setClassId(e.target.value)}
            >
              <option value="">Select Class</option>
              {classes.map((cls) => (
                <option key={cls._id} value={cls._id}>
                  {cls.className}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Enter section name, e.g. A"
              className="border p-3 rounded w-full"
              value={sectionName}
              onChange={(e) => setSectionName(e.target.value)}
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-900 text-white px-6 py-3 rounded"
            >
              {loading ? "Adding..." : "Add Section"}
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Section List</h2>

          {sections.length === 0 ? (
            <p className="text-gray-500">No sections added yet.</p>
          ) : (
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-3 text-left">S.N.</th>
                  <th className="border p-3 text-left">Class</th>
                  <th className="border p-3 text-left">Section</th>
                  <th className="border p-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {sections.map((section, index) => (
                  <tr key={section._id}>
                    <td className="border p-3">{index + 1}</td>
                    <td className="border p-3">
                      {section.classId?.className || "Unknown Class"}
                    </td>
                    <td className="border p-3">{section.sectionName}</td>
                    <td className="border p-3">
                      <button
                        onClick={() => handleDeleteSection(section._id)}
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

export default AdminSections;