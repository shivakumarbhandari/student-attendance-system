import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import API from "../services/api";

function AdminTeachers() {
  const [teachers, setTeachers] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const fetchTeachers = async () => {
    try {
      const res = await API.get("/teachers");
      setTeachers(res.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to fetch teachers");
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddTeacher = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.username.trim() ||
      !formData.password.trim()
    ) {
      alert("All fields are required");
      return;
    }

    try {
      setLoading(true);

      await API.post("/teachers", formData);

      setFormData({
        name: "",
        email: "",
        phone: "",
        username: "",
        password: "",
      });

      fetchTeachers();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add teacher");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTeacher = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this teacher?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/teachers/${id}`);
      fetchTeachers();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete teacher");
    }
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Manage Teachers</h1>
        <p className="text-gray-600 mb-6">
          Add teachers and create their login username and password using MongoDB.
        </p>

        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <form
            onSubmit={handleAddTeacher}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Teacher Name"
              className="border p-3 rounded w-full"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Teacher Email"
              className="border p-3 rounded w-full"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Teacher Phone"
              className="border p-3 rounded w-full"
              value={formData.phone}
              onChange={handleChange}
            />

            <input
              type="text"
              name="username"
              placeholder="Teacher Username"
              className="border p-3 rounded w-full"
              value={formData.username}
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Teacher Password"
              className="border p-3 rounded w-full"
              value={formData.password}
              onChange={handleChange}
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-900 text-white px-6 py-3 rounded"
            >
              {loading ? "Adding..." : "Add Teacher"}
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Teacher List</h2>

          {teachers.length === 0 ? (
            <p className="text-gray-500">No teachers added yet.</p>
          ) : (
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-3 text-left">S.N.</th>
                  <th className="border p-3 text-left">Name</th>
                  <th className="border p-3 text-left">Email</th>
                  <th className="border p-3 text-left">Phone</th>
                  <th className="border p-3 text-left">Username</th>
                  <th className="border p-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {teachers.map((teacher, index) => (
                  <tr key={teacher._id}>
                    <td className="border p-3">{index + 1}</td>
                    <td className="border p-3">{teacher.name}</td>
                    <td className="border p-3">{teacher.email}</td>
                    <td className="border p-3">{teacher.phone}</td>
                    <td className="border p-3">{teacher.username}</td>
                    <td className="border p-3">
                      <button
                        onClick={() => handleDeleteTeacher(teacher._id)}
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

export default AdminTeachers;