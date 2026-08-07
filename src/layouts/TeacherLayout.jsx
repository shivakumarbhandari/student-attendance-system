import {
  BarChart3,
  CalendarCheck,
  LayoutDashboard,
  Users,
} from "lucide-react";
import DashboardLayout from "./DashboardLayout";

const navItems = [
  {
    to: "/teacher/dashboard",
    label: "Overview",
    icon: LayoutDashboard,
  },
  {
    to: "/teacher/students",
    label: "Students / Add",
    icon: Users,
  },
  {
    to: "/teacher/attendance",
    label: "Mark Attendance",
    icon: CalendarCheck,
  },
  {
    to: "/teacher/reports",
    label: "Performance Reports",
    icon: BarChart3,
  },
];

function TeacherLayout({ children }) {
  return (
    <DashboardLayout
      portal="Teacher Workspace"
      subtitle="Manage classes, attendance, and reports"
      navItems={navItems}
      accent="#4f46e5"
    >
      {children}
    </DashboardLayout>
  );
}

export default TeacherLayout;
