import { NavLink, useNavigate } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../services/storageService";

function StudentLayout({ children }) {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const logout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (!confirmLogout) return;

    logoutUser();
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    isActive
      ? "block bg-purple-700 text-white px-3 py-2 rounded"
      : "block hover:bg-purple-800 px-3 py-2 rounded";

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-purple-950 text-white p-5">
        <h2 className="text-2xl font-bold mb-2">Student Panel</h2>

        <p className="text-sm text-purple-200 mb-8">
          {currentUser?.name || "Student"}
        </p>

        <nav className="space-y-2">
          <NavLink to="/student/dashboard" className={linkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/student/attendance" className={linkClass}>
            My Attendance
          </NavLink>

          <button
            onClick={logout}
            className="mt-8 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded w-full text-left"
          >
            Logout
          </button>
        </nav>
      </aside>

      <main className="flex-1 bg-gray-100">
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="font-semibold">
            Student Attendance Management System
          </h1>

          <span className="text-gray-600">
            Logged in as: {currentUser?.name || "Student"}
          </span>
        </header>

        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}

export default StudentLayout;