import {
  BookOpen,
  CalendarCheck,
  GraduationCap,
  LayoutDashboard,
  Network,
  Users,
} from "lucide-react";
import DashboardLayout from "./DashboardLayout";

const navItems = [
  {
    to: "/admin/dashboard",
    label: "Overview",
    icon: LayoutDashboard,
  },
  {
    to: "/admin/classes",
    label: "Classes",
    icon: GraduationCap,
  },
  {
    to: "/admin/sections",
    label: "Sections",
    icon: Network,
  },
  {
    to: "/admin/teachers",
    label: "Teachers",
    icon: Users,
  },
  {
    to: "/admin/assignments",
    label: "Assignments",
    icon: BookOpen,
  },
  {
    to: "/admin/attendance",
    label: "Attendance",
    icon: CalendarCheck,
  },
];

function AdminLayout({ children }) {
  return (
    <DashboardLayout
      portal="Admin Workspace"
      subtitle="Manage school operations and records"
      navItems={navItems}
      accent="#2563eb"
    >
      {children}
    </DashboardLayout>
  );
}

export default AdminLayout;