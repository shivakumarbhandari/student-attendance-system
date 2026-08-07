import { CalendarDays, ClipboardList, GraduationCap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import StudentLayout from "../layouts/StudentLayout";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import {
  messageError,
  messageInfo,
  pageHeaderCard,
  pageShell,
  sectionCard,
  statusBadge,
  tableBase,
  tableWrap,
} from "../styles/uiStyles";

function StudentAttendance() {
  const { user } = useAuth();

  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await API.get("/attendance/my");

        const responseData =
          response.data?.data ?? response.data;

        const attendanceRecords = Array.isArray(responseData)
          ? responseData
          : responseData?.attendance ??
            responseData?.records ??
            [];

        setAttendance(attendanceRecords);
      } catch (error) {
        console.error("Attendance loading error:", error);

        setError(
          error.response?.data?.message ||
            "Unable to load your attendance."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, []);

  const formatDate = (dateValue) => {
    if (!dateValue) {
      return "-";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return dateValue;
    }

    return date.toLocaleDateString();
  };

  const getSubjectName = (record) => {
    return (
      record.subject?.name ||
      record.subject ||
      record.assignmentId?.subject?.name ||
      record.assignmentId?.subject ||
      "-"
    );
  };

  const getClassName = (record) => {
    return (
      record.classId?.name ||
      record.classId?.className ||
      record.className ||
      "-"
    );
  };

  const getSectionName = (record) => {
    return (
      record.sectionId?.name ||
      record.sectionId?.sectionName ||
      record.sectionName ||
      "-"
    );
  };

  const stats = useMemo(() => {
    const present = attendance.filter((record) => (record.status || "").toLowerCase() === "present").length;
    const absent = attendance.filter((record) => (record.status || "").toLowerCase() === "absent").length;
    const late = attendance.filter((record) => (record.status || "").toLowerCase() === "late").length;
    const leave = attendance.filter((record) => (record.status || "").toLowerCase() === "leave").length;

    return { present, absent, late, leave };
  }, [attendance]);

  const styles = {
    page: { ...pageShell },
    hero: { ...pageHeaderCard },
    title: { margin: 0, fontSize: 28, fontWeight: 800, color: "#0f172a" },
    subtitle: { margin: "8px 0 0", color: "#64748b", fontSize: 14, lineHeight: 1.6 },
    summaryGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 },
    summaryCard: { ...sectionCard, padding: 18, display: "flex", alignItems: "flex-start", gap: 12 },
    iconWrap: { display: "inline-flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, borderRadius: 12, background: "linear-gradient(135deg, rgba(37, 99, 235, 0.12), rgba(79, 70, 229, 0.14))", color: "#2563eb" },
    summaryLabel: { margin: 0, fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#64748b" },
    summaryValue: { margin: "6px 0 0", fontSize: 16, fontWeight: 700, color: "#0f172a" },
    section: { ...sectionCard, padding: "20px 22px" },
    sectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 16 },
    sectionTitle: { margin: 0, fontSize: 18, fontWeight: 800, color: "#0f172a" },
    sectionSubtitle: { margin: "8px 0 0", color: "#64748b", fontSize: 13, lineHeight: 1.5 },
    pill: { display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 999, background: "#f8fbff", color: "#2563eb", fontSize: 12, fontWeight: 700 },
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
            <h1 style={styles.title}>My Attendance</h1>
            <p style={styles.subtitle}>Attendance details for {user?.name || "Student"}</p>
          </div>
        </div>

        {loading && <div style={messageInfo}>Loading attendance...</div>}

        {!loading && error && <div style={messageError}>{error}</div>}

        {!loading && !error && (
          <div style={styles.summaryGrid}>
            <article style={styles.summaryCard}>
              <div style={styles.iconWrap}><ClipboardList size={18} /></div>
              <div>
                <p style={styles.summaryLabel}>Total Records</p>
                <p style={styles.summaryValue}>{attendance.length}</p>
              </div>
            </article>

            <article style={styles.summaryCard}>
              <div style={styles.iconWrap}><GraduationCap size={18} /></div>
              <div>
                <p style={styles.summaryLabel}>Present</p>
                <p style={styles.summaryValue}>{stats.present}</p>
              </div>
            </article>

            <article style={styles.summaryCard}>
              <div style={styles.iconWrap}><CalendarDays size={18} /></div>
              <div>
                <p style={styles.summaryLabel}>Absent / Late / Leave</p>
                <p style={styles.summaryValue}>{stats.absent + stats.late + stats.leave}</p>
              </div>
            </article>
          </div>
        )}

        {!loading && !error && attendance.length === 0 && (
          <div style={styles.section}>No attendance records found.</div>
        )}

        {!loading && !error && attendance.length > 0 && (
          <section style={styles.section}>
            <div style={styles.sectionHeader}>
              <div>
                <h2 style={styles.sectionTitle}>Attendance History</h2>
                <p style={styles.sectionSubtitle}>A clear view of all your recorded attendance updates.</p>
              </div>
              <div style={styles.pill}>Latest entries</div>
            </div>

            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Date</th>
                    <th style={styles.th}>Subject</th>
                    <th style={styles.th}>Class</th>
                    <th style={styles.th}>Section</th>
                    <th style={styles.th}>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {attendance.map((record, index) => (
                    <tr key={record._id || `${record.date}-${index}`}>
                      <td style={styles.td}>{formatDate(record.date)}</td>
                      <td style={styles.td}>{getSubjectName(record)}</td>
                      <td style={styles.td}>{getClassName(record)}</td>
                      <td style={styles.td}>{getSectionName(record)}</td>
                      <td style={styles.td}>
                        <span style={statusBadge(record.status)}>{record.status || "-"}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </section>
    </StudentLayout>
  );
}

export default StudentAttendance;