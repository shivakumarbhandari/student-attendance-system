import {
  CalendarCheck,
  LayoutDashboard,
} from "lucide-react";
import DashboardLayout from "./DashboardLayout";

const navItems = [
  {
    to: "/student/dashboard",
    label: "Overview",
    icon: LayoutDashboard,
  },
  {
    to: "/student/attendance",
    label: "My Attendance",
    icon: CalendarCheck,
  },
];

function StudentLayout({ children }) {
  return (
    <DashboardLayout
      portal="Student Workspace"
      subtitle="Track your attendance and progress"
      navItems={navItems}
      accent="#0891b2"
    >
      {children}
    </DashboardLayout>
  );
}

export default StudentLayout;