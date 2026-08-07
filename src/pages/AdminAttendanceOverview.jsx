import { CalendarDays, Search, UserCheck2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import API from "../services/api";
import {
  inputBase,
  messageError,
  messageInfo,
  pageHeaderCard,
  pageShell,
  sectionCard,
  selectBase,
  tableBase,
  tableWrap,
} from "../styles/uiStyles";

function AdminAttendanceOverview() {
  const [attendance, setAttendance] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("");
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
        !statusFilter ||
        record.status === statusFilter;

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
    summaryGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 },
    summaryCard: { ...sectionCard, padding: 18, display: "flex", alignItems: "flex-start", gap: 12 },
    iconWrap: { display: "inline-flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, borderRadius: 12, background: "linear-gradient(135deg, rgba(37, 99, 235, 0.12), rgba(79, 70, 229, 0.14))", color: "#2563eb" },
    summaryLabel: { margin: 0, fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#64748b" },
    summaryValue: { margin: "6px 0 0", fontSize: 16, fontWeight: 700, color: "#0f172a" },
    controls: { display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", marginBottom: 4 },
    inputWrap: { position: "relative", flex: 1, minWidth: 240, maxWidth: 340 },
    searchIcon: { position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#64748b" },
    input: { ...inputBase, paddingLeft: 42, maxWidth: "100%" },
    select: { ...selectBase, maxWidth: 220 },
    card: { ...sectionCard, display: "grid", gap: 16 },
    tableWrap: { ...tableWrap },
    table: { ...tableBase },
    th: { padding: "12px 14px", textAlign: "left", borderBottom: "1px solid #e2e8f0", color: "#475569", fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.04em" },
    td: { padding: "12px 14px", borderBottom: "1px solid #f1f5f9", color: "#334155", fontSize: 14 },
  };

  return (
    <AdminLayout>
      <section style={styles.page}>
        <div style={styles.hero}>
          <div>
            <h1 style={styles.title}>Attendance Overview</h1>
            <p style={styles.subtitle}>View attendance records for all students in a more structured view.</p>
          </div>
        </div>

        <div style={styles.summaryGrid}>
          <article style={styles.summaryCard}>
            <div style={styles.iconWrap}><UserCheck2 size={18} /></div>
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

        <section style={styles.card}>
          <div style={styles.controls}>
            <div style={styles.inputWrap}>
              <Search size={16} style={styles.searchIcon} />
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search student, roll or subject" style={styles.input} />
            </div>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} style={styles.select}>
              <option value="">All statuses</option>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Late">Late</option>
              <option value="Leave">Leave</option>
            </select>
          </div>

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
                      <td style={styles.td}>{record.status || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </section>
    </AdminLayout>
  );
}

export default AdminAttendanceOverview;