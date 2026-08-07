import { Building2, Layers3, Search } from "lucide-react";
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
  name: "",
  classId: "",
};

function extractList(response, key) {
  const payload = response?.data?.data ?? response?.data;

  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.[key])) {
    return payload[key];
  }

  return [];
}

function AdminSection() {
  const [sections, setSections] = useState([]);
  const [classes, setClasses] = useState([]);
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
      const [sectionsResponse, classesResponse] = await Promise.all([API.get("/sections"), API.get("/classes")]);
      setSections(extractList(sectionsResponse, "sections"));
      setClasses(extractList(classesResponse, "classes"));
    } catch (error) {
      setError(error.response?.data?.message || "Unable to load sections.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredSections = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return sections;
    }

    return sections.filter((section) => {
      const sectionName = section.name || section.sectionName || "";
      const className = section.classId?.name || section.classId?.className || section.className || "";
      return `${sectionName} ${className}`.toLowerCase().includes(query);
    });
  }, [sections, search]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleEdit = (section) => {
    setEditingId(section._id || section.id);
    setFormData({
      name: section.name || section.sectionName || "",
      classId: section.classId?._id || section.classId?.id || section.classId || "",
    });
    setError("");
    setSuccessMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.name.trim()) {
      setError("Section name is required.");
      return;
    }

    if (!formData.classId) {
      setError("Please select a class.");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccessMessage("");

    const payload = {
      name: formData.name.trim(),
      classId: formData.classId,
    };

    try {
      if (editingId) {
        await API.put(`/sections/${editingId}`, payload);
        setSuccessMessage("Section updated successfully.");
      } else {
        await API.post("/sections", payload);
        setSuccessMessage("Section created successfully.");
      }

      resetForm();
      await fetchData();
    } catch (error) {
      setError(error.response?.data?.message || "Unable to save section.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (sectionId) => {
    const confirmed = window.confirm("Are you sure you want to delete this section?");
    if (!confirmed) return;

    setDeletingId(sectionId);
    setError("");
    setSuccessMessage("");

    try {
      await API.delete(`/sections/${sectionId}`);
      setSuccessMessage("Section deleted successfully.");
      await fetchData();
    } catch (error) {
      setError(error.response?.data?.message || "Unable to delete section.");
    } finally {
      setDeletingId(null);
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
            <h1 style={styles.title}>Manage Sections</h1>
            <p style={styles.subtitle}>Create and organize sections linked to each class.</p>
          </div>
        </div>

        {error && <div style={messageError}>{error}</div>}
        {successMessage && <div style={messageSuccess}>{successMessage}</div>}

        <div style={styles.summaryGrid}>
          <article style={styles.summaryCard}>
            <div style={styles.iconWrap}><Layers3 size={18} /></div>
            <div>
              <p style={styles.summaryLabel}>Total Sections</p>
              <p style={styles.summaryValue}>{sections.length}</p>
            </div>
          </article>

          <article style={styles.summaryCard}>
            <div style={styles.iconWrap}><Building2 size={18} /></div>
            <div>
              <p style={styles.summaryLabel}>Classes Linked</p>
              <p style={styles.summaryValue}>{classes.length}</p>
            </div>
          </article>
        </div>

        <section style={styles.formCard}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#0f172a" }}>{editingId ? "Update Section" : "Add Section"}</h2>
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
            <div style={styles.formGrid}>
              <div>
                <label htmlFor="section-class" style={styles.label}>Class</label>
                <select id="section-class" name="classId" value={formData.classId} onChange={handleInputChange} required style={styles.select}>
                  <option value="">Select class</option>
                  {classes.map((classItem) => (
                    <option key={classItem._id || classItem.id} value={classItem._id || classItem.id}>
                      {classItem.name || classItem.className}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="section-name" style={styles.label}>Section name</label>
                <input id="section-name" name="name" type="text" value={formData.name} onChange={handleInputChange} placeholder="Section name" required style={styles.input} />
              </div>
            </div>

            <div style={styles.buttonRow}>
              <button type="submit" disabled={submitting} style={{ ...buttonPrimary, opacity: submitting ? 0.75 : 1 }}>
                {submitting ? "Saving..." : editingId ? "Update Section" : "Add Section"}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} style={buttonSecondary}>Cancel</button>
              )}
            </div>
          </form>
        </section>

        <section style={styles.formCard}>
          <div style={styles.listHeader}>
            <h2 style={styles.listTitle}>Section List</h2>
            <div style={styles.searchWrap}>
              <Search size={16} style={styles.searchIcon} />
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search sections" style={styles.search} />
            </div>
          </div>

          {loading && <div style={messageInfo}>Loading sections...</div>}
          {!loading && filteredSections.length === 0 && <div style={messageInfo}>No sections found.</div>}

          {!loading && filteredSections.length > 0 && (
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Section</th>
                    <th style={styles.th}>Class</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSections.map((section) => {
                    const sectionId = section._id || section.id;
                    return (
                      <tr key={sectionId}>
                        <td style={styles.td}>{section.name || section.sectionName}</td>
                        <td style={styles.td}>{section.classId?.name || section.classId?.className || section.className || "-"}</td>
                        <td style={styles.td}>
                          <div style={styles.actionCell}>
                            <button type="button" onClick={() => handleEdit(section)} style={buttonSecondary}>Edit</button>
                            <button type="button" onClick={() => handleDelete(sectionId)} disabled={deletingId === sectionId} style={{ ...buttonDanger, opacity: deletingId === sectionId ? 0.7 : 1 }}>
                              {deletingId === sectionId ? "Deleting..." : "Delete"}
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

export default AdminSection;