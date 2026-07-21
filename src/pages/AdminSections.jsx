import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { getData, saveData } from "../services/storageService";

function AdminSections() {
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);

  const [classId, setClassId] = useState("");
  const [sectionName, setSectionName] = useState("");

  useEffect(() => {
    setClasses(getData("classes"));
    setSections(getData("sections"));
  }, []);

  const handleAddSection = (e) => {
    e.preventDefault();

    if (!classId) {
      alert("Please select a class");
      return;
    }

    if (!sectionName.trim()) {
      alert("Section name is required");
      return;
    }

    const duplicateSection = sections.find(
      (section) =>
        section.classId === classId &&
        section.sectionName.toLowerCase() === sectionName.toLowerCase()
    );

    if (duplicateSection) {
      alert("This section already exists for this class");
      return;
    }

    const newSection = {
      id: Date.now().toString(),
      classId: classId,
      sectionName: sectionName,
    };

    const updatedSections = [...sections, newSection];

    setSections(updatedSections);
    saveData("sections", updatedSections);

    setClassId("");
    setSectionName("");
  };

  const handleDeleteSection = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this section?"
    );

    if (!confirmDelete) return;

    const updatedSections = sections.filter((section) => section.id !== id);

    setSections(updatedSections);
    saveData("sections", updatedSections);
  };

  const getClassName = (id) => {
    const foundClass = classes.find((cls) => cls.id === id);
    return foundClass ? foundClass.className : "Unknown Class";
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Manage Sections</h1>
        <p className="text-gray-600 mb-6">
          Add and manage sections under each class.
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
                <option key={cls.id} value={cls.id}>
                  {cls.className}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Enter section name, example: A"
              className="border p-3 rounded w-full"
              value={sectionName}
              onChange={(e) => setSectionName(e.target.value)}
            />

            <button
              type="submit"
              className="bg-blue-900 text-white px-6 py-3 rounded"
            >
              Add Section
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
                  <tr key={section.id}>
                    <td className="border p-3">{index + 1}</td>
                    <td className="border p-3">
                      {getClassName(section.classId)}
                    </td>
                    <td className="border p-3">{section.sectionName}</td>
                    <td className="border p-3">
                      <button
                        onClick={() => handleDeleteSection(section.id)}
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