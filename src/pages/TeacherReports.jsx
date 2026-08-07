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

function TeacherReports() {
  const [report, setReport] = useState({
    totalStudents: 0,
    totalAttendance: 0,
    presentRecords: 0,
    absentRecords: 0,
    lateRecords: 0,
    attendancePercentage: 0,
    records: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    const fetchReport = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await API.get(
          "/reports/teacher"
        );

        const responseData =
          response.data?.data ?? response.data;

        if (Array.isArray(responseData)) {
          setReport((previous) => ({
            ...previous,
            records: responseData,
          }));
        } else {
          setReport((previous) => ({
            ...previous,
            ...(responseData || {}),
            records: Array.isArray(
              responseData?.records
            )
              ? responseData.records
              : [],
          }));
        }
      } catch (error) {
        console.error(
          "Teacher report loading error:",
          error
        );

        setError(
          error.response?.data?.message ||
            "Unable to load teacher report."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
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

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();

    return report.records.filter((record) => {
      const studentName = record.studentId?.name || record.student?.name || record.studentName || "";
      const subjectName = record.subject?.name || record.subject || record.assignmentId?.subject?.name || record.assignmentId?.subject || "";
      const searchableText = `${studentName} ${subjectName}`.toLowerCase();
      const matchesQuery = !query || searchableText.includes(query);
      const matchesStatus = statusFilter === "all" || (record.status || "").toLowerCase() === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [report.records, search, statusFilter]);

  const styles = {
    page: { ...pageShell },
    hero: { ...pageHeaderCard },
    title: { margin: 0, fontSize: 28, fontWeight: 800, color: "#0f172a" },
    subtitle: { margin: "8px 0 0", color: "#64748b", fontSize: 14, lineHeight: 1.6 },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 },
    card: { ...statCard },
    cardLabel: { margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "#64748b" },
    cardValue: { margin: "10px 0 0", fontSize: 28, fontWeight: 800, color: "#0f172a" },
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
            <h1 style={styles.title}>Attendance Reports</h1>
            <p style={styles.subtitle}>View attendance summaries for your assigned students.</p>
          </div>
        </div>

        {loading && <div style={messageInfo}>Loading report...</div>}

        {!loading && error && <div style={messageError}>{error}</div>}

        {!loading && !error && (
          <>
            <div style={styles.grid}>
              <article style={styles.card}>
                <h3 style={styles.cardLabel}>Students</h3>
                <p style={styles.cardValue}>{report.totalStudents ?? 0}</p>
              </article>

              <article style={styles.card}>
                <h3 style={styles.cardLabel}>Attendance Records</h3>
                <p style={styles.cardValue}>{report.totalAttendance ?? 0}</p>
              </article>

              <article style={styles.card}>
                <h3 style={styles.cardLabel}>Present</h3>
                <p style={styles.cardValue}>{report.presentRecords ?? 0}</p>
              </article>

              <article style={styles.card}>
                <h3 style={styles.cardLabel}>Absent</h3>
                <p style={styles.cardValue}>{report.absentRecords ?? 0}</p>
              </article>

              <article style={styles.card}>
                <h3 style={styles.cardLabel}>Late</h3>
                <p style={styles.cardValue}>{report.lateRecords ?? 0}</p>
              </article>

              <article style={styles.card}>
                <h3 style={styles.cardLabel}>Attendance Percentage</h3>
                <p style={styles.cardValue}>{report.attendancePercentage ?? 0}%</p>
              </article>
            </div>

            <section style={styles.section}>
              <div style={styles.controls}>
                <div style={styles.searchWrap}>
                  <Search size={16} style={styles.searchIcon} />
                  <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by student or subject" style={styles.input} />
                </div>

                <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} style={styles.select}>
                  <option value="all">All statuses</option>
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="late">Late</option>
                  <option value="leave">Leave</option>
                </select>
              </div>

              <div style={styles.resultText}>Showing {filteredRecords.length} of {report.records.length} records</div>

              {filteredRecords.length === 0 ? (
                <p style={{ margin: 0, color: "#64748b" }}>No report records matched the current filters.</p>
              ) : (
                <div style={styles.tableWrap}>
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        <th style={styles.th}>Date</th>
                        <th style={styles.th}>Student</th>
                        <th style={styles.th}>Subject</th>
                        <th style={styles.th}>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredRecords.map((record, index) => (
                        <tr key={record._id || `${record.date}-${index}`}>
                          <td style={styles.td}>{formatDate(record.date)}</td>
                          <td style={styles.td}>{record.studentId?.name || record.student?.name || record.studentName || "-"}</td>
                          <td style={styles.td}>{record.subject?.name || record.subject || record.assignmentId?.subject?.name || record.assignmentId?.subject || "-"}</td>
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
    </TeacherLayout>
  );
}

export default TeacherReports;