import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import TeacherLayout from "../layouts/TeacherLayout";
import API from "../services/api";
import {
  inputBase,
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

function TeacherDashboard() {
  const [attendance, setAttendance] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await API.get(
          "/attendance"
        );

        const responseData =
          response.data?.data ??
          response.data?.attendance ??
          response.data?.records ??
          response.data;

        setAttendance(
          Array.isArray(responseData)
            ? responseData
            : []
        );
      } catch (error) {
        console.error(
          "Attendance loading error:",
          error
        );

        setError(
          error.response?.data?.message ||
            "Unable to load attendance."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, []);

  const filteredAttendance = useMemo(() => {
    const normalizedSearch = search
      .trim()
      .toLowerCase();

    return attendance.filter((record) => {
      const studentName =
        record.studentId?.name ||
        record.student?.name ||
        record.studentName ||
        "";

      const rollNo =
        record.studentId?.rollNo ||
        record.student?.rollNo ||
        record.rollNo ||
        "";

      const subjectName =
        record.subject?.name ||
        record.subject ||
        record.assignmentId?.subject?.name ||
        record.assignmentId?.subject ||
        "";

      const matchesSearch =
        !normalizedSearch ||
        studentName
          .toLowerCase()
          .includes(normalizedSearch) ||
        String(rollNo)
          .toLowerCase()
          .includes(normalizedSearch) ||
        String(subjectName)
          .toLowerCase()
          .includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "all" ||
        (record.status || "").toLowerCase() === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [attendance, search, statusFilter]);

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
    statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 },
    statCard: { ...statCard },
    statLabel: { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "#64748b" },
    statValue: { margin: "10px 0 0", fontSize: 28, fontWeight: 800, color: "#0f172a" },
    section: { ...sectionCard, padding: "20px 22px", display: "grid", gap: 16 },
    controls: { display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" },
    searchWrap: { position: "relative", flex: 1, minWidth: 240, maxWidth: 340 },
    searchIcon: { position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#64748b" },
    input: { ...inputBase, paddingLeft: 42, maxWidth: "100%" },
    select: { ...inputBase, minWidth: 180, maxWidth: 220 },
    resultText: { color: "#64748b", fontSize: 13, fontWeight: 600 },
    tableWrap: { ...tableWrap },
    table: { ...tableBase },
    th: { padding: "12px 14px", textAlign: "left", borderBottom: "1px solid #e2e8f0", color: "#475569", fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.04em" },
    td: { padding: "12px 14px", borderBottom: "1px solid #f1f5f9", color: "#334155", fontSize: 14 },
  };

  return (
    <TeacherLayout>
      <section style={styles.page}>
        <div style={styles.hero}>
          <div>
            <h1 style={styles.title}>Attendance Overview</h1>
            <p style={styles.subtitle}>Track recent attendance activity for your assigned students in one place.</p>
          </div>
        </div>

        <div style={styles.statsGrid}>
          <article style={styles.statCard}>
            <h3 style={styles.statLabel}>Present</h3>
            <p style={styles.statValue}>{stats.present}</p>
          </article>
          <article style={styles.statCard}>
            <h3 style={styles.statLabel}>Absent</h3>
            <p style={styles.statValue}>{stats.absent}</p>
          </article>
          <article style={styles.statCard}>
            <h3 style={styles.statLabel}>Late</h3>
            <p style={styles.statValue}>{stats.late}</p>
          </article>
          <article style={styles.statCard}>
            <h3 style={styles.statLabel}>Leave</h3>
            <p style={styles.statValue}>{stats.leave}</p>
          </article>
        </div>

        <section style={styles.section}>
          <div style={styles.controls}>
            <div style={styles.searchWrap}>
              <Search size={16} style={styles.searchIcon} />
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search student, roll or subject" style={styles.input} />
            </div>

            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} style={styles.select}>
              <option value="all">All statuses</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="late">Late</option>
              <option value="leave">Leave</option>
            </select>
          </div>

          <div style={styles.resultText}>Showing {filteredAttendance.length} of {attendance.length} records</div>

          {loading && <div style={messageInfo}>Loading attendance...</div>}
          {!loading && error && <div style={messageError}>{error}</div>}
          {!loading && !error && filteredAttendance.length === 0 && <div style={messageInfo}>No attendance records found.</div>}

          {!loading && !error && filteredAttendance.length > 0 && (
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Date</th>
                    <th style={styles.th}>Student</th>
                    <th style={styles.th}>Roll No.</th>
                    <th style={styles.th}>Class</th>
                    <th style={styles.th}>Section</th>
                    <th style={styles.th}>Subject</th>
                    <th style={styles.th}>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredAttendance.map((record, index) => (
                    <tr key={record._id || `${record.date}-${index}`}>
                      <td style={styles.td}>{formatDate(record.date)}</td>
                      <td style={styles.td}>{record.studentId?.name || record.student?.name || record.studentName || "-"}</td>
                      <td style={styles.td}>{record.studentId?.rollNo || record.student?.rollNo || record.rollNo || "-"}</td>
                      <td style={styles.td}>{record.classId?.name || record.classId?.className || record.className || "-"}</td>
                      <td style={styles.td}>{record.sectionId?.name || record.sectionId?.sectionName || record.sectionName || "-"}</td>
                      <td style={styles.td}>{record.subject?.name || record.subject || record.assignmentId?.subject?.name || record.assignmentId?.subject || "-"}</td>
                      <td style={styles.td}><span style={statusBadge(record.status)}>{record.status || "-"}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </section>
    </TeacherLayout>
  );
}

export default TeacherDashboard;