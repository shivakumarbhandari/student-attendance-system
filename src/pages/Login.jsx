import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getData, setCurrentUser } from "../services/storageService";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!role) {
      setError("Please select your role");
      return;
    }

    if (!username.trim() || !password.trim()) {
      setError("Username and password are required");
      return;
    }

    const users = getData("users");

    const user = users.find(
      (u) =>
        u.username === username &&
        u.password === password &&
        u.role === role
    );

    if (!user) {
      setError("Invalid username, password, or role");
      return;
    }

    setCurrentUser(user);

    if (user.role === "admin") {
      navigate("/admin/dashboard");
    } else if (user.role === "teacher") {
      navigate("/teacher/dashboard");
    } else if (user.role === "student") {
      navigate("/student/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-md w-96"
      >
        <h1 className="text-2xl font-bold text-center mb-2">
          Attendance System
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Login with your role, username and password
        </p>

        {error && (
          <p className="bg-red-100 text-red-600 p-3 rounded mb-4">
            {error}
          </p>
        )}

        <select
          className="w-full border p-3 rounded mb-4"
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setError("");
          }}
        >
          <option value="">Select Role</option>
          <option value="admin">Admin</option>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
        </select>

        <input
          type="text"
          placeholder="Username"
          className="w-full border p-3 rounded mb-4"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            setError("");
          }}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-4"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
        />

        <button className="w-full bg-blue-900 text-white p-3 rounded hover:bg-blue-800">
          Login
        </button>

        <div className="text-sm text-gray-500 mt-5 space-y-1">
          <p className="font-semibold">Demo Login:</p>
          <p>Admin: admin / admin123</p>
          <p>Teacher: teacher1 / teacher123</p>
          <p>Student: STU001 / student123</p>
        </div>
      </form>
    </div>
  );
}

export default Login;