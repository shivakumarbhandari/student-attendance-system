import { GraduationCap, Search, UserPlus, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import TeacherLayout from "../layouts/TeacherLayout";
import API from "../services/api";
import {
  buttonPrimary,
  buttonSecondary,
  inputBase,
  messageError,
  messageInfo,
  messageSuccess,
  pageHeaderCard,
  pageShell,
  sectionCard,
  selectBase,
  tableBase,
  tableWrap,
} from "../styles/uiStyles";

const initialForm = {
  assignmentId: "",
  name: "",
  rollNo: "",
  email: "",
  phone: "",
  username: "",
  password: "",
};

function TeacherStudents() {
  const [students, setStudents] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setError("");

    try {
      const [studentsResponse, assignmentsResponse] = await Promise.all([
        API.get("/students/teacher"),
        API.get("/assignments/my"),
      ]);

      const studentData = studentsResponse.data?.data ?? studentsResponse.data?.students ?? studentsResponse.data;
      const assignmentData = assignmentsResponse.data?.data ?? assignmentsResponse.data?.assignments ?? assignmentsResponse.data;

      setStudents(Array.isArray(studentData) ? studentData : []);
      setAssignments(Array.isArray(assignmentData) ? assignmentData : []);
    } catch (error) {
      console.error("Teacher students loading error:", error);
      setError(error.response?.data?.message || "Unable to load assigned students.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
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

  const getAssignmentLabel = (assignment) => {
    const subject = assignment.subjectId?.name || assignment.subject?.name || assignment.subject || "Subject";
    const className = assignment.classId?.name || assignment.classId?.className || assignment.className || "Class";
    const sectionName = assignment.sectionId?.name || assignment.sectionId?.sectionName || assignment.sectionName || "Section";

    return `${subject} - ${className} ${sectionName}`;
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setError("");
    setSuccess("");
  };

  const resetForm = () => {
    setFormData(initialForm);
  };

  const handleAddStudent = async (event) => {
    event.preventDefault();

    if (!formData.assignmentId) {
      setError("Please select the assigned subject, class and section.");
      return;
    }

    if (!formData.name.trim() || !formData.rollNo.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.username.trim() || !formData.password) {
      setError("Please fill in all student details.");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await API.post("/students", {
        assignmentId: formData.assignmentId,
        name: formData.name.trim(),
        rollNo: formData.rollNo.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        username: formData.username.trim(),
        password: formData.password,
      });

      setSuccess("Student added successfully.");
      resetForm();
      await fetchData();
    } catch (error) {
      console.error("Student creation error:", error);
      setError(error.response?.data?.message || "Unable to add student.");
    } finally {
      setSubmitting(false);
    }
  };

  const styles = {
    page: { ...pageShell },
    hero: { ...pageHeaderCard },
    title: { margin: 0, fontSize: 28, fontWeight: 800, color: "#0f172a" },
    subtitle: { margin: "8px 0 0", color: "#64748b", fontSize: 14, lineHeight: 1.6 },
    heroMeta: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 },
    metaPill: { display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 999, background: "rgba(37, 99, 235, 0.1)", color: "#1d4ed8", fontSize: 12, fontWeight: 700 },
    card: { ...sectionCard, display: "grid", gap: 16 },
    formCard: { ...sectionCard, display: "grid", gap: 16 },
    formHeader: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" },
    formTitle: { margin: 0, fontSize: 20, fontWeight: 800, color: "#0f172a" },
    formGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 },
    label: { display: "block", marginBottom: 8, fontSize: 13, fontWeight: 700, color: "#334155" },
    controls: { display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" },
    searchWrap: { position: "relative", flex: 1, minWidth: 240, maxWidth: 360 },
    searchIcon: { position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#64748b" },
    input: { ...inputBase, paddingLeft: 42, maxWidth: "100%" },
    formInput: { ...inputBase },
    controlsRight: { display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" },
    select: { ...inputBase, minWidth: 150, maxWidth: 220 },
    formSelect: { ...selectBase },
    buttonRow: { display: "flex", flexWrap: "wrap", gap: 10 },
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

        {error && <div style={messageError}>{error}</div>}
        {success && <div style={messageSuccess}>{success}</div>}

        <section style={styles.formCard}>
          <div style={styles.formHeader}>
            <UserPlus size={20} color="#2563eb" />
            <h2 style={styles.formTitle}>Add Student</h2>
          </div>

          <form onSubmit={handleAddStudent} style={{ display: "grid", gap: 14 }}>
            <div>
              <label htmlFor="student-assignment" style={styles.label}>Assigned subject / class / section</label>
              <select id="student-assignment" name="assignmentId" value={formData.assignmentId} onChange={handleInputChange} disabled={loading || submitting} required style={styles.formSelect}>
                <option value="">{loading ? "Loading assignments..." : "Select assigned subject"}</option>
                {assignments.map((assignment) => (
                  <option key={assignment._id || assignment.id} value={assignment._id || assignment.id}>
                    {getAssignmentLabel(assignment)}
                  </option>
                ))}
              </select>
            </div>

            <div style={styles.formGrid}>
              <div>
                <label htmlFor="student-name" style={styles.label}>Student name</label>
                <input id="student-name" name="name" type="text" value={formData.name} onChange={handleInputChange} disabled={submitting} placeholder="Student name" required style={styles.formInput} />
              </div>
              <div>
                <label htmlFor="student-roll" style={styles.label}>Roll no.</label>
                <input id="student-roll" name="rollNo" type="text" value={formData.rollNo} onChange={handleInputChange} disabled={submitting} placeholder="Roll number" required style={styles.formInput} />
              </div>
              <div>
                <label htmlFor="student-email" style={styles.label}>Email</label>
                <input id="student-email" name="email" type="email" value={formData.email} onChange={handleInputChange} disabled={submitting} placeholder="Student email" required style={styles.formInput} />
              </div>
              <div>
                <label htmlFor="student-phone" style={styles.label}>Phone</label>
                <input id="student-phone" name="phone" type="text" value={formData.phone} onChange={handleInputChange} disabled={submitting} placeholder="Phone number" required style={styles.formInput} />
              </div>
              <div>
                <label htmlFor="student-username" style={styles.label}>Username</label>
                <input id="student-username" name="username" type="text" value={formData.username} onChange={handleInputChange} disabled={submitting} placeholder="Login username" required style={styles.formInput} />
              </div>
              <div>
                <label htmlFor="student-password" style={styles.label}>Password</label>
                <input id="student-password" name="password" type="password" value={formData.password} onChange={handleInputChange} disabled={submitting} placeholder="Login password" required style={styles.formInput} />
              </div>
            </div>

            <div style={styles.buttonRow}>
              <button type="submit" disabled={submitting || loading || assignments.length === 0} style={{ ...buttonPrimary, opacity: submitting || loading || assignments.length === 0 ? 0.7 : 1 }}>
                {submitting ? "Adding student..." : "Add Student"}
              </button>
              <button type="button" onClick={resetForm} disabled={submitting} style={{ ...buttonSecondary, opacity: submitting ? 0.7 : 1 }}>
                Clear
              </button>
            </div>
          </form>

          {!loading && assignments.length === 0 && <div style={messageInfo}>No assigned class, section and subject found for your account.</div>}
        </section>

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
