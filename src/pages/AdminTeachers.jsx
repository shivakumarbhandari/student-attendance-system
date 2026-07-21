import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { getData, saveData } from "../services/storageService";

function AdminTeachers() {
  const [teachers, setTeachers] = useState([]);
  const [users, setUsers] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    username: "",
    password: "",
  });

  useEffect(() => {
    setTeachers(getData("teachers"));
    setUsers(getData("users"));
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddTeacher = (e) => {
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

    const duplicateUsername = users.find(
      (user) =>
        user.username.toLowerCase() === formData.username.toLowerCase()
    );

    if (duplicateUsername) {
      alert("This username already exists. Please use another username.");
      return;
    }

    const teacherId = "T" + Date.now().toString();

    const newTeacher = {
      id: teacherId,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      username: formData.username,
      password: formData.password,
    };

    const newUser = {
      id: "U" + Date.now().toString(),
      name: formData.name,
      username: formData.username,
      password: formData.password,
      role: "teacher",
      teacherId: teacherId,
    };

    const updatedTeachers = [...teachers, newTeacher];
    const updatedUsers = [...users, newUser];

    setTeachers(updatedTeachers);
    setUsers(updatedUsers);

    saveData("teachers", updatedTeachers);
    saveData("users", updatedUsers);

    setFormData({
      name: "",
      email: "",
      phone: "",
      username: "",
      password: "",
    });
  };

  const handleDeleteTeacher = (teacherId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this teacher?"
    );

    if (!confirmDelete) return;

    const updatedTeachers = teachers.filter(
      (teacher) => teacher.id !== teacherId
    );

    const updatedUsers = users.filter(
      (user) => user.teacherId !== teacherId
    );

    setTeachers(updatedTeachers);
    setUsers(updatedUsers);

    saveData("teachers", updatedTeachers);
    saveData("users", updatedUsers);
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-2xl font-bold mb-2">Manage Teachers</h1>
        <p className="text-gray-600 mb-6">
          Add teachers and create their login username and password.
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
              className="bg-blue-900 text-white px-6 py-3 rounded"
            >
              Add Teacher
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
                  <tr key={teacher.id}>
                    <td className="border p-3">{index + 1}</td>
                    <td className="border p-3">{teacher.name}</td>
                    <td className="border p-3">{teacher.email}</td>
                    <td className="border p-3">{teacher.phone}</td>
                    <td className="border p-3">{teacher.username}</td>
                    <td className="border p-3">
                      <button
                        onClick={() => handleDeleteTeacher(teacher.id)}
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