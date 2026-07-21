import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { getData, saveData } from "../services/storageService";

function AdminClasses() {
  const [className, setClassName] = useState("");
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    const storedClasses = getData("classes");
    setClasses(storedClasses);
  }, []);

  const handleAddClass = (e) => {
    e.preventDefault();

    if (!className.trim()) {
      alert("Class name is required");
      return;
    }

    const duplicateClass = classes.find(
      (cls) => cls.className.toLowerCase() === className.toLowerCase()
    );

    if (duplicateClass) {
      alert("This class already exists");
      return;
    }

    const newClass = {
      id: Date.now().toString(),
      className: className,
    };

    const updatedClasses = [...classes, newClass];

    setClasses(updatedClasses);
    saveData("classes", updatedClasses);

    setClassName("");
  };

  const handleDeleteClass = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this class?"
    );

    if (!confirmDelete) return;

    const updatedClasses = classes.filter((cls) => cls.id !== id);

    setClasses(updatedClasses);
    saveData("classes", updatedClasses);
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Manage Classes</h1>
        <p className="text-gray-600 mb-6">
          Add and manage academic classes from here.
        </p>

        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <form onSubmit={handleAddClass} className="flex gap-4">
            <input
              type="text"
              placeholder="Enter class name"
              className="border p-3 rounded w-full"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            />

            <button
              type="submit"
              className="bg-blue-900 text-white px-6 py-3 rounded"
            >
              Add Class
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Class List</h2>

          {classes.length === 0 ? (
            <p className="text-gray-500">No classes added yet.</p>
          ) : (
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-3 text-left">S.N.</th>
                  <th className="border p-3 text-left">Class Name</th>
                  <th className="border p-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {classes.map((cls, index) => (
                  <tr key={cls.id}>
                    <td className="border p-3">{index + 1}</td>
                    <td className="border p-3">{cls.className}</td>
                    <td className="border p-3">
                      <button
                        onClick={() => handleDeleteClass(cls.id)}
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

export default AdminClasses;