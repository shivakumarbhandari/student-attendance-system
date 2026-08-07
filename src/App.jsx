import { Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";

const renderProtectedRoute = (element, allowedRoles = []) => (
  <ProtectedRoute allowedRoles={allowedRoles}>{element}</ProtectedRoute>
);

import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";

import AdminDashboard from "./pages/AdminDashboard";
import AdminClasses from "./pages/AdminClasses";
import AdminSection from "./pages/AdminSection";
import AdminTeacher from "./pages/AdminTeacher";
import AdminAssignTeacher from "./pages/AdminAssignTeacher";
import AdminAttendanceOverview from "./pages/AdminAttendanceOverview";

import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherStudents from "./pages/TeacherStudents";
import TeacherAttendance from "./pages/TeacherAttendance";
import TeacherReports from "./pages/TeacherReports";

import StudentDashboard from "./pages/StudentDashboard";
import StudentAttendance from "./pages/StudentAttendance";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      <Route path="/login" element={<Login />} />

      <Route
        path="/unauthorized"
        element={<Unauthorized />}
      />

      <Route
        path="/admin/dashboard"
        element={renderProtectedRoute(<AdminDashboard />, ["admin"])}
      />

      <Route
        path="/admin/classes"
        element={renderProtectedRoute(<AdminClasses />, ["admin"])}
      />

      <Route
        path="/admin/sections"
        element={renderProtectedRoute(<AdminSection />, ["admin"])}
      />

      <Route
        path="/admin/teachers"
        element={renderProtectedRoute(<AdminTeacher />, ["admin"])}
      />

      <Route
        path="/admin/assignments"
        element={renderProtectedRoute(<AdminAssignTeacher />, ["admin"])}
      />

      <Route
        path="/admin/attendance"
        element={renderProtectedRoute(<AdminAttendanceOverview />, ["admin"])}
      />

      <Route
        path="/teacher/dashboard"
        element={renderProtectedRoute(<TeacherDashboard />, ["teacher"])}
      />

      <Route
        path="/teacher/students"
        element={renderProtectedRoute(<TeacherStudents />, ["teacher"])}
      />

      <Route
        path="/teacher/attendance"
        element={renderProtectedRoute(<TeacherAttendance />, ["teacher"])}
      />

      <Route
        path="/teacher/reports"
        element={renderProtectedRoute(<TeacherReports />, ["teacher"])}
      />

      <Route
        path="/student/dashboard"
        element={renderProtectedRoute(<StudentDashboard />, ["student"])}
      />

      <Route
        path="/student/attendance"
        element={renderProtectedRoute(<StudentAttendance />, ["student"])}
      />

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />
    </Routes>
  );
}

export default App;