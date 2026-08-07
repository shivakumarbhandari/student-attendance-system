import { GraduationCap, Search, Users } from "lucide-react";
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
  tableBase,
  tableWrap,
} from "../styles/uiStyles";

function TeacherStudents() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await API.get("/students/teacher");
        const responseData = response.data?.data ?? response.data?.students ?? response.data;
        setStudents(Array.isArray(responseData) ? responseData : []);
      } catch (error) {
        console.error("Teacher students loading error:", error);
        setError(error.response?.data?.message || "Unable to load assigned students.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const classOptions = useMemo(() => {
    const values = students
      .map((student) => student.classId?.name || student.classId?.className || student.className)
      .filter(Boolean);

    return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));
  }, [students]);

  const totalStudents = students.length;
  const totalClasses = classOptions.length;
  const totalSections = useMemo(() => {
    const values = students
      .map((student) => student.sectionId?.name || student.sectionId?.sectionName || student.sectionName)
      .filter(Boolean);

    return Array.from(new Set(values)).length;
  }, [students]);

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matches = students.filter((student) => {
      const className = student.classId?.name || student.classId?.className || student.className || "";
      const sectionName = student.sectionId?.name || student.sectionId?.sectionName || student.sectionName || "";
      const searchableText = [student.name, student.rollNo, student.email, student.phone, className, sectionName]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesQuery = !query || searchableText.includes(query);
      const matchesClass = classFilter === "all" || className === classFilter;

      return matchesQuery && matchesClass;
    });

    const sorted = [...matches].sort((a, b) => {
      const getValue = (student) => {
        switch (sortBy) {
          case "roll":
            return String(student.rollNo || "").toLowerCase();
          case "class":
            return (student.classId?.name || student.classId?.className || student.className || "").toLowerCase();
          case "section":
            return (student.sectionId?.name || student.sectionId?.sectionName || student.sectionName || "").toLowerCase();
          default:
            return (student.name || "").toLowerCase();
        }
      };

      const firstValue = getValue(a);
      const secondValue = getValue(b);
      const comparison = firstValue < secondValue ? -1 : firstValue > secondValue ? 1 : 0;
      return sortDirection === "asc" ? comparison : -comparison;
    });

    return sorted;
  }, [students, search, classFilter, sortBy, sortDirection]);

  const styles = {
    page: { ...pageShell },
    hero: { ...pageHeaderCard },
    title: { margin: 0, fontSize: 28, fontWeight: 800, color: "#0f172a" },
    subtitle: { margin: "8px 0 0", color: "#64748b", fontSize: 14, lineHeight: 1.6 },
    heroMeta: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 },
    metaPill: { display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 999, background: "rgba(37, 99, 235, 0.1)", color: "#1d4ed8", fontSize: 12, fontWeight: 700 },
    card: { ...sectionCard, display: "grid", gap: 16 },
    controls: { display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" },
    searchWrap: { position: "relative", flex: 1, minWidth: 240, maxWidth: 360 },
    searchIcon: { position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#64748b" },
    input: { ...inputBase, paddingLeft: 42, maxWidth: "100%" },
    controlsRight: { display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" },
    select: { ...inputBase, minWidth: 150, maxWidth: 220 },
    actionButton: { minHeight: 46, border: "1px solid #d7e2ef", borderRadius: 12, background: "#ffffff", color: "#0f172a", fontSize: 14, fontWeight: 700, padding: "0 14px", cursor: "pointer" },
    resultsText: { color: "#64748b", fontSize: 13, fontWeight: 600 },
    statGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 12 },
    statCard: { padding: "14px 16px", borderRadius: 16, border: "1px solid #e2e8f0", background: "linear-gradient(135deg, #f8fbff 0%, #ffffff 100%)", boxShadow: "0 10px 24px rgba(15, 23, 42, 0.04)" },
    statLabel: { color: "#64748b", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" },
    statValue: { marginTop: 6, color: "#0f172a", fontSize: 20, fontWeight: 800 },
    tableWrap: { ...tableWrap },
    table: { ...tableBase },
    th: { padding: "12px 14px", textAlign: "left", borderBottom: "1px solid #e2e8f0", color: "#475569", fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.04em" },
    td: { padding: "12px 14px", borderBottom: "1px solid #f1f5f9", color: "#334155", fontSize: 14 },
    badge: { display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 999, background: "#eff6ff", color: "#2563eb", fontSize: 12, fontWeight: 700 },
  };

  return (
    <TeacherLayout>
      <section style={styles.page}>
        <div style={styles.hero}>
          <div>
            <h1 style={styles.title}>My Students</h1>
            <p style={styles.subtitle}>A clearer overview of your assigned learners, grouped by class and section.</p>
            <div style={styles.heroMeta}>
              <span style={styles.metaPill}><Users size={14} />{totalStudents} students</span>
              <span style={styles.metaPill}><GraduationCap size={14} />{totalClasses} classes</span>
              <span style={styles.metaPill}><Users size={14} />{totalSections} sections</span>
            </div>
          </div>
        </div>

        <div style={styles.statGrid}>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Total learners</div>
            <div style={styles.statValue}>{totalStudents}</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Classes covered</div>
            <div style={styles.statValue}>{totalClasses}</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Sections covered</div>
            <div style={styles.statValue}>{totalSections}</div>
          </div>
        </div>

        <section style={styles.card}>
          <div style={styles.controls}>
            <div style={styles.searchWrap}>
              <Search size={16} style={styles.searchIcon} />
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name, roll, class, or section" style={styles.input} />
            </div>

            <div style={styles.controlsRight}>
              <select value={classFilter} onChange={(event) => setClassFilter(event.target.value)} style={styles.select}>
                <option value="all">All classes</option>
                {classOptions.map((className) => (
                  <option key={className} value={className}>{className}</option>
                ))}
              </select>

              <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} style={styles.select}>
                <option value="name">Sort by name</option>
                <option value="roll">Sort by roll no.</option>
                <option value="class">Sort by class</option>
                <option value="section">Sort by section</option>
              </select>

              <button type="button" onClick={() => setSortDirection((current) => (current === "asc" ? "desc" : "asc"))} style={styles.actionButton}>
                {sortDirection === "asc" ? "Ascending" : "Descending"}
              </button>
            </div>
          </div>

          <div style={styles.resultsText}>
            Showing {filteredStudents.length} of {students.length} students
          </div>

          {loading && <div style={messageInfo}>Loading students...</div>}
          {!loading && error && <div style={messageError}>{error}</div>}
          {!loading && !error && filteredStudents.length === 0 && <div style={messageInfo}>No students matched the current filters.</div>}

          {!loading && !error && filteredStudents.length > 0 && (
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Student</th>
                    <th style={styles.th}>Roll No.</th>
                    <th style={styles.th}>Class</th>
                    <th style={styles.th}>Section</th>
                    <th style={styles.th}>Contact</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student, index) => {
                    const className = student.classId?.name || student.classId?.className || student.className || "-";
                    const sectionName = student.sectionId?.name || student.sectionId?.sectionName || student.sectionName || "-";

                    return (
                      <tr key={student._id || student.id || index}>
                        <td style={styles.td}>
                          <div style={{ display: "grid", gap: 4 }}>
                            <div style={{ fontWeight: 700, color: "#0f172a" }}>{student.name || "-"}</div>
                            <div style={styles.badge}>{className}</div>
                          </div>
                        </td>
                        <td style={styles.td}>{student.rollNo || "-"}</td>
                        <td style={styles.td}>{className}</td>
                        <td style={styles.td}>{sectionName}</td>
                        <td style={styles.td}>
                          <div style={{ display: "grid", gap: 4 }}>
                            <div>{student.email || "-"}</div>
                            <div style={{ color: "#64748b", fontSize: 12 }}>{student.phone || "No phone listed"}</div>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </section>
    </TeacherLayout>
  );
}

export default TeacherStudents;