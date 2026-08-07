import { GraduationCap, UserRoundPlus } from "lucide-react";
import { useEffect, useState } from "react";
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
  tableBase,
  tableWrap,
} from "../styles/uiStyles";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  username: "",
  password: "",
};

function AdminTeacher() {
  const [teachers, setTeachers] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const extractTeachers = (response) => {
    const data = response.data?.data ?? response.data;

    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.teachers)) return data.teachers;
    return [];
  };

  const fetchTeachers = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await API.get("/teachers");
      setTeachers(extractTeachers(response));
    } catch (error) {
      setError(error.response?.data?.message || "Unable to load teachers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const resetForm = () => {
    setFormData(initialForm);
    setEditingId("");
  };

  const handleEdit = (teacher) => {
    setEditingId(teacher._id || teacher.id);
    setFormData({
      name: teacher.name || "",
      email: teacher.email || "",
      phone: teacher.phone || "",
      username: teacher.username || "",
      password: "",
    });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.name.trim()) {
      setError("Teacher name is required.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Teacher email is required.");
      return;
    }

    if (!formData.username.trim()) {
      setError("Username is required.");
      return;
    }

    if (!editingId && !formData.password) {
      setError("Password is required.");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      username: formData.username.trim(),
    };

    if (formData.password) {
      payload.password = formData.password;
    }

    try {
      if (editingId) {
        await API.put(`/teachers/${editingId}`, payload);
        setSuccess("Teacher updated successfully.");
      } else {
        await API.post("/teachers", payload);
        setSuccess("Teacher created successfully.");
      }

      resetForm();
      await fetchTeachers();
    } catch (error) {
      setError(error.response?.data?.message || "Unable to save teacher.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (teacherId) => {
    const confirmed = window.confirm("Are you sure you want to delete this teacher?");
    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await API.delete(`/teachers/${teacherId}`);
      setSuccess("Teacher deleted successfully.");
      await fetchTeachers();
    } catch (error) {
      setError(error.response?.data?.message || "Unable to delete teacher.");
    }
  };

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
    buttonRow: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 },
    sectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 12 },
    sectionTitle: { margin: 0, fontSize: 18, fontWeight: 800, color: "#0f172a" },
    sectionSubtitle: { margin: "8px 0 0", color: "#64748b", fontSize: 13, lineHeight: 1.5 },
    pill: { display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 999, background: "#f8fbff", color: "#2563eb", fontSize: 12, fontWeight: 700 },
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
            <h1 style={styles.title}>Manage Teachers</h1>
            <p style={styles.subtitle}>Maintain teacher records with a cleaner and more structured form.</p>
          </div>
        </div>

        {error && <div style={messageError}>{error}</div>}
        {success && <div style={messageSuccess}>{success}</div>}

        <div style={styles.summaryGrid}>
          <article style={styles.summaryCard}>
            <div style={styles.iconWrap}><GraduationCap size={18} /></div>
            <div>
              <p style={styles.summaryLabel}>Registered Teachers</p>
              <p style={styles.summaryValue}>{teachers.length}</p>
            </div>
          </article>

          <article style={styles.summaryCard}>
            <div style={styles.iconWrap}><UserRoundPlus size={18} /></div>
            <div>
              <p style={styles.summaryLabel}>Quick Add</p>
              <p style={styles.summaryValue}>Manage accounts</p>
            </div>
          </article>
        </div>

        <section style={styles.formCard}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#0f172a" }}>{editingId ? "Update Teacher" : "Add Teacher"}</h2>
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
            <div style={styles.formGrid}>
              <div>
                <label style={styles.label}>Teacher name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Teacher name" required style={styles.input} />
              </div>
              <div>
                <label style={styles.label}>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" required style={styles.input} />
              </div>
              <div>
                <label style={styles.label}>Phone</label>
                <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" style={styles.input} />
              </div>
              <div>
                <label style={styles.label}>Username</label>
                <input type="text" name="username" value={formData.username} onChange={handleChange} placeholder="Username" required style={styles.input} />
              </div>
              <div>
                <label style={styles.label}>{editingId ? "New password" : "Password"}</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder={editingId ? "Leave blank to keep current password" : "Password"} required={!editingId} style={styles.input} />
              </div>
            </div>

            <div style={styles.buttonRow}>
              <button type="submit" disabled={submitting} style={{ ...buttonPrimary, opacity: submitting ? 0.75 : 1 }}>
                {submitting ? "Saving..." : editingId ? "Update Teacher" : "Add Teacher"}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} style={buttonSecondary}>Cancel</button>
              )}
            </div>
          </form>
        </section>

        <section style={styles.formCard}>
          <div style={styles.sectionHeader}>
            <div>
              <h2 style={styles.sectionTitle}>Teacher Directory</h2>
              <p style={styles.sectionSubtitle}>Review teacher accounts and manage records in one place.</p>
            </div>
            <div style={styles.pill}>Active records</div>
          </div>

          {loading && <div style={messageInfo}>Loading teachers...</div>}
          {!loading && teachers.length === 0 && <div style={messageInfo}>No teachers found.</div>}

          {!loading && teachers.length > 0 && (
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Email</th>
                    <th style={styles.th}>Phone</th>
                    <th style={styles.th}>Username</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {teachers.map((teacher) => {
                    const teacherId = teacher._id || teacher.id;
                    return (
                      <tr key={teacherId}>
                        <td style={styles.td}>{teacher.name || "-"}</td>
                        <td style={styles.td}>{teacher.email || "-"}</td>
                        <td style={styles.td}>{teacher.phone || "-"}</td>
                        <td style={styles.td}>{teacher.username || "-"}</td>
                        <td style={styles.td}>
                          <div style={styles.actionCell}>
                            <button type="button" onClick={() => handleEdit(teacher)} style={buttonSecondary}>Edit</button>
                            <button type="button" onClick={() => handleDelete(teacherId)} style={buttonDanger}>Delete</button>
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

export default AdminTeacher;