import { BarChart3, CalendarDays, GraduationCap, Users } from "lucide-react";
import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import API from "../services/api";
import {
  messageError,
  messageInfo,
  pageHeaderCard,
  pageShell,
  sectionCard,
  statCard,
} from "../styles/uiStyles";

const initialDashboard = {
  totalStudents: 0,
  totalTeachers: 0,
  totalClasses: 0,
  totalSections: 0,
  totalAssignments: 0,
  totalAttendance: 0,
  presentRecords: 0,
  absentRecords: 0,
  lateRecords: 0,
};

function AdminDashboard() {
  const [dashboard, setDashboard] =
    useState(initialDashboard);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await API.get(
          "/dashboard/admin"
        );

        const data =
          response.data?.data ?? response.data;

        setDashboard({
          ...initialDashboard,
          ...(data || {}),
        });
      } catch (error) {
        console.error(
          "Admin dashboard loading error:",
          error
        );

        setError(
          error.response?.data?.message ||
            "Unable to load admin dashboard."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const cards = [
    { label: "Students", value: dashboard.totalStudents },
    { label: "Teachers", value: dashboard.totalTeachers },
    { label: "Classes", value: dashboard.totalClasses },
    { label: "Sections", value: dashboard.totalSections },
    { label: "Assignments", value: dashboard.totalAssignments },
    { label: "Attendance Records", value: dashboard.totalAttendance },
    { label: "Present", value: dashboard.presentRecords },
    { label: "Absent", value: dashboard.absentRecords },
    { label: "Late", value: dashboard.lateRecords },
  ];

  const styles = {
    page: { ...pageShell, gap: 20 },
    hero: { ...pageHeaderCard, padding: "24px 24px" },
    title: { margin: 0, fontSize: 28, fontWeight: 800, color: "#0f172a" },
    subtitle: { margin: "8px 0 0", color: "#64748b", fontSize: 14, lineHeight: 1.6 },
    heroMeta: { display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" },
    heroChip: { display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 999, background: "rgba(255,255,255,0.8)", border: "1px solid rgba(37, 99, 235, 0.14)", color: "#0f172a", fontSize: 13, fontWeight: 700 },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 },
    card: { ...statCard },
    cardLabel: { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "#64748b" },
    cardValue: { margin: "10px 0 0", fontSize: 28, fontWeight: 800, color: "#0f172a" },
    cardHint: { margin: "8px 0 0", color: "#64748b", fontSize: 12, lineHeight: 1.5 },
    section: { ...sectionCard, padding: "20px 22px" },
    sectionTitle: { margin: 0, fontSize: 18, fontWeight: 800, color: "#0f172a" },
    sectionText: { margin: "8px 0 0", color: "#64748b", fontSize: 14, lineHeight: 1.6 },
    overviewGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, marginTop: 16 },
    overviewCard: { ...sectionCard, padding: 18, display: "flex", alignItems: "flex-start", gap: 12 },
    iconWrap: { display: "inline-flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, borderRadius: 12, background: "linear-gradient(135deg, rgba(37, 99, 235, 0.12), rgba(79, 70, 229, 0.14))", color: "#2563eb" },
    overviewLabel: { margin: 0, fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#64748b" },
    overviewValue: { margin: "6px 0 0", fontSize: 16, fontWeight: 700, color: "#0f172a", lineHeight: 1.5 },
  };

  return (
    <AdminLayout>
      <section style={styles.page}>
        <div style={styles.hero}>
          <div>
            <h1 style={styles.title}>Admin Dashboard</h1>
            <p style={styles.subtitle}>Overview of students, teachers, and attendance performance.</p>
          </div>

          <div style={styles.heroMeta}>
            <div style={styles.heroChip}><Users size={15} /> {dashboard.totalStudents ?? 0} students</div>
            <div style={styles.heroChip}><GraduationCap size={15} /> {dashboard.totalTeachers ?? 0} teachers</div>
            <div style={styles.heroChip}><CalendarDays size={15} /> {dashboard.totalAttendance ?? 0} records</div>
          </div>
        </div>

        {loading && <div style={messageInfo}>Loading dashboard...</div>}

        {!loading && error && <div style={messageError}>{error}</div>}

        {!loading && !error && (
          <>
            <div style={styles.grid}>
              {cards.map((card) => (
                <article style={styles.card} key={card.label}>
                  <h3 style={styles.cardLabel}>{card.label}</h3>
                  <p style={styles.cardValue}>{card.value ?? 0}</p>
                  <p style={styles.cardHint}>Live summary</p>
                </article>
              ))}
            </div>

            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>At a glance</h2>
              <p style={styles.sectionText}>Keep track of school-wide activity and quickly identify where attention is needed.</p>

              <div style={styles.overviewGrid}>
                <article style={styles.overviewCard}>
                  <div style={styles.iconWrap}><BarChart3 size={18} /></div>
                  <div>
                    <p style={styles.overviewLabel}>Attendance Ratio</p>
                    <p style={styles.overviewValue}>{dashboard.totalAttendance ? `${Math.round(((dashboard.presentRecords || 0) / dashboard.totalAttendance) * 100)}% present` : "No data yet"}</p>
                  </div>
                </article>

                <article style={styles.overviewCard}>
                  <div style={styles.iconWrap}><CalendarDays size={18} /></div>
                  <div>
                    <p style={styles.overviewLabel}>Current Focus</p>
                    <p style={styles.overviewValue}>{(dashboard.absentRecords || 0) > 0 ? `${dashboard.absentRecords} absences need review` : "Attendance is healthy"}</p>
                  </div>
                </article>
              </div>
            </section>
          </>
        )}
      </section>
    </AdminLayout>
  );
}

export default AdminDashboard;