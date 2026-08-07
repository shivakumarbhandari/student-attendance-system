import { BookOpen, Search, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import API from "../services/api";
import {
  buttonDanger,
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

const emptyForm = {
  teacherId: "",
  classId: "",
  sectionId: "",
  subject: "",
};

function extractList(response, key) {
  const payload = response?.data?.data ?? response?.data;

  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.[key])) return payload[key];
  return [];
}

function AdminAssignTeacher() {
  const [assignments, setAssignments] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setError("");

    try {
      const [assignmentsResponse, teachersResponse, classesResponse, sectionsResponse] = await Promise.all([
        API.get("/assignments"),
        API.get("/teachers"),
        API.get("/classes"),
        API.get("/sections"),
      ]);

      setAssignments(extractList(assignmentsResponse, "assignments"));
      setTeachers(extractList(teachersResponse, "teachers"));
      setClasses(extractList(classesResponse, "classes"));
      setSections(extractList(sectionsResponse, "sections"));
    } catch (error) {
      console.error("Teacher assignment loading error:", error);
      setError(error.response?.data?.message || "Unable to load teacher assignments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const availableSections = useMemo(() => {
    if (!formData.classId) return [];

    return sections.filter((section) => {
      const sectionClassId = section.classId?._id || section.classId?.id || section.classId;
      return sectionClassId === formData.classId;
    });
  }, [sections, formData.classId]);

  const filteredAssignments = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return assignments;

    return assignments.filter((assignment) => {
      const teacherName = assignment.teacherId?.name || assignment.teacher?.name || assignment.teacherName || "";
      const className = assignment.classId?.name || assignment.classId?.className || assignment.className || "";
      const sectionName = assignment.sectionId?.name || assignment.sectionId?.sectionName || assignment.sectionName || "";
      const subject = assignment.subjectId?.name || assignment.subject?.name || assignment.subject || "";
      return `${teacherName} ${className} ${sectionName} ${subject}`.toLowerCase().includes(query);
    });
  }, [assignments, search]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => {
      if (name === "classId") {
        return { ...previous, classId: value, sectionId: "" };
      }
      return { ...previous, [name]: value };
    });
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleEdit = (assignment) => {
    const teacherId = assignment.teacherId?._id || assignment.teacherId?.id || assignment.teacherId || "";
    const classId = assignment.classId?._id || assignment.classId?.id || assignment.classId || "";
    const sectionId = assignment.sectionId?._id || assignment.sectionId?.id || assignment.sectionId || "";

    setEditingId(assignment._id || assignment.id);
    setFormData({
      teacherId,
      classId,
      sectionId,
      subject: assignment.subjectId?.name || assignment.subject?.name || assignment.subject || "",
    });
    setError("");
    setSuccessMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.teacherId) {
      setError("Please select a teacher.");
      return;
    }
    if (!formData.classId) {
      setError("Please select a class.");
      return;
    }
    if (!formData.sectionId) {
      setError("Please select a section.");
      return;
    }
    if (!formData.subject.trim()) {
      setError("Subject is required.");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccessMessage("");

    const payload = {
      teacherId: formData.teacherId,
      classId: formData.classId,
      sectionId: formData.sectionId,
      subject: formData.subject.trim(),
    };

    try {
      if (editingId) {
        const response = await API.put(`/assignments/${editingId}`, payload);
        const updatedAssignment = response.data?.data ?? response.data?.assignment ?? response.data;
        setAssignments((previous) => previous.map((assignment) => (assignment._id || assignment.id) === editingId ? updatedAssignment : assignment));
        setSuccessMessage("Teacher assignment updated successfully.");
      } else {
        const response = await API.post("/assignments", payload);
        const createdAssignment = response.data?.data ?? response.data?.assignment ?? response.data;
        setAssignments((previous) => [...previous, createdAssignment]);
        setSuccessMessage("Teacher assigned successfully.");
      }
      resetForm();
    } catch (error) {
      console.error("Teacher assignment save error:", error);
      setError(error.response?.data?.message || "Unable to save teacher assignment.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (assignmentId) => {
    const confirmed = window.confirm("Are you sure you want to remove this teacher assignment?");
    if (!confirmed) return;

    setDeletingId(assignmentId);
    setError("");
    setSuccessMessage("");

    try {
      await API.delete(`/assignments/${assignmentId}`);
      setAssignments((previous) => previous.filter((assignment) => (assignment._id || assignment.id) !== assignmentId));
      if (editingId === assignmentId) resetForm();
      setSuccessMessage("Teacher assignment removed successfully.");
    } catch (error) {
      console.error("Teacher assignment delete error:", error);
      setError(error.response?.data?.message || "Unable to remove teacher assignment.");
    } finally {
      setDeletingId(null);
    }
  };

  const getTeacherName = (assignment) => assignment.teacherId?.name || assignment.teacher?.name || assignment.teacherName || "-";
  const getClassName = (assignment) => assignment.classId?.name || assignment.classId?.className || assignment.className || "-";
  const getSectionName = (assignment) => assignment.sectionId?.name || assignment.sectionId?.sectionName || assignment.sectionName || "-";
  const getSubjectName = (assignment) => assignment.subjectId?.name || assignment.subject?.name || assignment.subject || "-";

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
    formCard: { ...sectionCard, display: "grid", gap: 16 },
    formGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 },
    label: { display: "block", marginBottom: 8, fontSize: 13, fontWeight: 700, color: "#334155" },
    input: { ...inputBase },
    select: { ...selectBase },
    buttonRow: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 },
    listHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 12 },
    listTitle: { margin: 0, fontSize: 18, fontWeight: 800, color: "#0f172a" },
    searchWrap: { position: "relative", minWidth: 240, maxWidth: 280 },
    searchIcon: { position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#64748b" },
    search: { ...inputBase, paddingLeft: 42, maxWidth: "100%" },
    tableWrap: { ...tableWrap },
    table: { ...tableBase },
    th: { padding: "12px 14px", textAlign: "left", borderBottom: "1px solid #e2e8f0", color: "#475569", fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.04em" },
    td: { padding: "12px 14px", borderBottom: "1px solid #f1f5f9", color: "#334155", fontSize: 14 },
    actionCell: { display: "flex", gap: 8, flexWrap: "wrap" },
  };

  return (
    <AdminLayout>
      <section style={styles.page}>
        <div style={styles.hero}>
          <div>
            <h1 style={styles.title}>Assign Teachers</h1>
            <p style={styles.subtitle}>Link teachers to classes, sections, and subjects with clarity.</p>
          </div>
        </div>

        {error && <div style={messageError}>{error}</div>}
        {successMessage && <div style={messageSuccess}>{successMessage}</div>}

        <div style={styles.summaryGrid}>
          <article style={styles.summaryCard}>
            <div style={styles.iconWrap}><Users size={18} /></div>
            <div>
              <p style={styles.summaryLabel}>Active Assignments</p>
              <p style={styles.summaryValue}>{assignments.length}</p>
            </div>
          </article>

          <article style={styles.summaryCard}>
            <div style={styles.iconWrap}><BookOpen size={18} /></div>
            <div>
              <p style={styles.summaryLabel}>Subjects Managed</p>
              <p style={styles.summaryValue}>{new Set(assignments.map((assignment) => assignment.subjectId?.name || assignment.subject?.name || assignment.subject || "").filter(Boolean)).size}</p>
            </div>
          </article>
        </div>

        <section style={styles.formCard}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#0f172a" }}>{editingId ? "Update Assignment" : "Create Assignment"}</h2>
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
            <div style={styles.formGrid}>
              <div>
                <label htmlFor="assignment-teacher" style={styles.label}>Teacher</label>
                <select id="assignment-teacher" name="teacherId" value={formData.teacherId} onChange={handleInputChange} required style={styles.select}>
                  <option value="">Select teacher</option>
                  {teachers.map((teacher) => (
                    <option key={teacher._id || teacher.id} value={teacher._id || teacher.id}>{teacher.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="assignment-class" style={styles.label}>Class</label>
                <select id="assignment-class" name="classId" value={formData.classId} onChange={handleInputChange} required style={styles.select}>
                  <option value="">Select class</option>
                  {classes.map((classItem) => (
                    <option key={classItem._id || classItem.id} value={classItem._id || classItem.id}>{classItem.name || classItem.className}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="assignment-section" style={styles.label}>Section</label>
                <select id="assignment-section" name="sectionId" value={formData.sectionId} onChange={handleInputChange} disabled={!formData.classId} required style={styles.select}>
                  <option value="">{formData.classId ? "Select section" : "Select class first"}</option>
                  {availableSections.map((section) => (
                    <option key={section._id || section.id} value={section._id || section.id}>{section.name || section.sectionName}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="assignment-subject" style={styles.label}>Subject</label>
                <input id="assignment-subject" name="subject" type="text" value={formData.subject} onChange={handleInputChange} placeholder="For example: Mathematics" required style={styles.input} />
              </div>
            </div>

            <div style={styles.buttonRow}>
              <button type="submit" disabled={submitting} style={{ ...buttonPrimary, opacity: submitting ? 0.75 : 1 }}>
                {submitting ? "Saving..." : editingId ? "Update Assignment" : "Assign Teacher"}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} style={buttonSecondary}>Cancel</button>
              )}
            </div>
          </form>
        </section>

        <section style={styles.formCard}>
          <div style={styles.listHeader}>
            <h2 style={styles.listTitle}>Teacher Assignments</h2>
            <div style={styles.searchWrap}>
              <Search size={16} style={styles.searchIcon} />
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search assignments" style={styles.search} />
            </div>
          </div>

          {loading && <div style={messageInfo}>Loading teacher assignments...</div>}
          {!loading && filteredAssignments.length === 0 && <div style={messageInfo}>No teacher assignments found.</div>}

          {!loading && filteredAssignments.length > 0 && (
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Teacher</th>
                    <th style={styles.th}>Class</th>
                    <th style={styles.th}>Section</th>
                    <th style={styles.th}>Subject</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAssignments.map((assignment) => {
                    const assignmentId = assignment._id || assignment.id;
                    return (
                      <tr key={assignmentId}>
                        <td style={styles.td}>{getTeacherName(assignment)}</td>
                        <td style={styles.td}>{getClassName(assignment)}</td>
                        <td style={styles.td}>{getSectionName(assignment)}</td>
                        <td style={styles.td}>{getSubjectName(assignment)}</td>
                        <td style={styles.td}>
                          <div style={styles.actionCell}>
                            <button type="button" onClick={() => handleEdit(assignment)} style={buttonSecondary}>Edit</button>
                            <button type="button" onClick={() => handleDelete(assignmentId)} disabled={deletingId === assignmentId} style={{ ...buttonDanger, opacity: deletingId === assignmentId ? 0.7 : 1 }}>
                              {deletingId === assignmentId ? "Removing..." : "Delete"}
                            </button>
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
    </AdminLayout>
  );
}

export default AdminAssignTeacher;