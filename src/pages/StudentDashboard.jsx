import { CalendarDays, CheckCircle2, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import StudentLayout from "../layouts/StudentLayout";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import {
  messageError,
  messageInfo,
  pageHeaderCard,
  pageShell,
  sectionCard,
  statCard,
  statusBadge,
  tableBase,
  tableWrap,
} from "../styles/uiStyles";

const initialDashboard = {
  totalAttendance: 0,
  totalPresent: 0,
  totalAbsent: 0,
  totalLate: 0,
  totalLeave: 0,
  attendancePercentage: 0,
  recentAttendance: [],
};

function StudentDashboard() {
  const { user } = useAuth();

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
          "/dashboard/student"
        );

        const data =
          response.data?.data ?? response.data;

        setDashboard({
          ...initialDashboard,
          ...(data || {}),
          recentAttendance: Array.isArray(
            data?.recentAttendance
          )
            ? data.recentAttendance
            : [],
        });
      } catch (error) {
        console.error(
          "Student dashboard loading error:",
          error
        );

        setError(
          error.response?.data?.message ||
            "Unable to load student dashboard."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const formatDate = (dateValue) => {
    if (!dateValue) {
      return "-";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return String(dateValue);
    }

    return date.toLocaleDateString();
  };

  const styles = {
    page: { ...pageShell },
    hero: { ...pageHeaderCard },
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
    sectionSubtitle: { margin: "8px 0 0", color: "#64748b", fontSize: 13, lineHeight: 1.5 },
    tableWrap: { ...tableWrap },
    table: { ...tableBase },
    th: { padding: "12px 14px", textAlign: "left", borderBottom: "1px solid #e2e8f0", color: "#475569", fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.04em" },
    td: { padding: "12px 14px", borderBottom: "1px solid #f1f5f9", color: "#334155", fontSize: 14 },
  };

  return (
    <StudentLayout>
      <section style={styles.page}>
        <div style={styles.hero}>
          <div>
            <h1 style={styles.title}>Welcome, {user?.name || "Student"}</h1>
            <p style={styles.subtitle}>View your attendance summary and the latest records in one place.</p>
          </div>

          <div style={styles.heroMeta}>
            <div style={styles.heroChip}><TrendingUp size={15} /> {dashboard.attendancePercentage ?? 0}% attendance</div>
            <div style={styles.heroChip}><CheckCircle2 size={15} /> {dashboard.totalPresent ?? 0} present</div>
          </div>
        </div>

        {loading && <div style={messageInfo}>Loading dashboard...</div>}

        {!loading && error && <div style={messageError}>{error}</div>}

        {!loading && !error && (
          <>
            <div style={styles.grid}>
              <article style={styles.card}>
                <h3 style={styles.cardLabel}>Attendance Percentage</h3>
                <p style={styles.cardValue}>{dashboard.attendancePercentage ?? 0}%</p>
                <p style={styles.cardHint}>Overall performance so far</p>
              </article>

              <article style={styles.card}>
                <h3 style={styles.cardLabel}>Total Records</h3>
                <p style={styles.cardValue}>{dashboard.totalAttendance ?? 0}</p>
                <p style={styles.cardHint}>All attendance entries tracked</p>
              </article>

              <article style={styles.card}>
                <h3 style={styles.cardLabel}>Present</h3>
                <p style={styles.cardValue}>{dashboard.totalPresent ?? 0}</p>
                <p style={styles.cardHint}>Successful sessions attended</p>
              </article>

              <article style={styles.card}>
                <h3 style={styles.cardLabel}>Absent</h3>
                <p style={styles.cardValue}>{dashboard.totalAbsent ?? 0}</p>
                <p style={styles.cardHint}>Marked as missed</p>
              </article>

              <article style={styles.card}>
                <h3 style={styles.cardLabel}>Late</h3>
                <p style={styles.cardValue}>{dashboard.totalLate ?? 0}</p>
                <p style={styles.cardHint}>Arrived after the start</p>
              </article>

              <article style={styles.card}>
                <h3 style={styles.cardLabel}>Leave</h3>
                <p style={styles.cardValue}>{dashboard.totalLeave ?? 0}</p>
                <p style={styles.cardHint}>Approved leave entries</p>
              </article>
            </div>

            <section style={styles.section}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <h2 style={styles.sectionTitle}>Recent Attendance</h2>
                  <p style={styles.sectionSubtitle}>A quick look at your latest status updates.</p>
                </div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 999, background: "#f8fbff", color: "#2563eb", fontSize: 12, fontWeight: 700 }}>
                  <CalendarDays size={14} /> Latest records
                </div>
              </div>

              {dashboard.recentAttendance.length === 0 ? (
                <p style={{ margin: "10px 0 0", color: "#64748b" }}>No recent attendance records found.</p>
              ) : (
                <div style={styles.tableWrap}>
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        <th style={styles.th}>Date</th>
                        <th style={styles.th}>Subject</th>
                        <th style={styles.th}>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {dashboard.recentAttendance.map((record, index) => (
                        <tr key={record._id || `${record.date}-${index}`}>
                          <td style={styles.td}>{formatDate(record.date)}</td>
                          <td style={styles.td}>
                            {record.subject?.name || record.subject || record.assignmentId?.subject?.name || record.assignmentId?.subject || "-"}
                          </td>
                          <td style={styles.td}>
                            <span style={statusBadge(record.status)}>{record.status || "-"}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}
      </section>
    </StudentLayout>
  );
}

export default StudentDashboard;