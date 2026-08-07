import { BookOpen, Search, School } from "lucide-react";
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
  tableBase,
  tableWrap,
  textareaBase,
} from "../styles/uiStyles";

const emptyForm = {
  name: "",
  description: "",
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

function AdminClasses() {
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] =
    useState("");

  const fetchClasses = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await API.get("/classes");
      setClasses(extractList(response, "classes"));
    } catch (error) {
      console.error("Class loading error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load classes."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const filteredClasses = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return classes;
    }

    return classes.filter((classItem) => {
      const name =
        classItem.name || classItem.className || "";

      const description =
        classItem.description || "";

      return `${name} ${description}`
        .toLowerCase()
        .includes(query);
    });
  }, [classes, search]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleEdit = (classItem) => {
    setEditingId(classItem._id || classItem.id);

    setFormData({
      name:
        classItem.name ||
        classItem.className ||
        "",
      description: classItem.description || "",
    });

    setError("");
    setSuccessMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const name = formData.name.trim();

    if (!name) {
      setError("Class name is required.");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccessMessage("");

    const payload = {
      name,
      description: formData.description.trim(),
    };

    try {
      if (editingId) {
        const response = await API.put(
          `/classes/${editingId}`,
          payload
        );

        const updatedClass =
          response.data?.data ??
          response.data?.class ??
          response.data;

        setClasses((previous) =>
          previous.map((classItem) =>
            (classItem._id || classItem.id) ===
            editingId
              ? updatedClass
              : classItem
          )
        );

        setSuccessMessage(
          "Class updated successfully."
        );
      } else {
        const response = await API.post(
          "/classes",
          payload
        );

        const createdClass =
          response.data?.data ??
          response.data?.class ??
          response.data;

        setClasses((previous) => [
          ...previous,
          createdClass,
        ]);

        setSuccessMessage(
          "Class created successfully."
        );
      }

      resetForm();
    } catch (error) {
      console.error("Class save error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to save class."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (classId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this class?"
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(classId);
    setError("");
    setSuccessMessage("");

    try {
      await API.delete(`/classes/${classId}`);

      setClasses((previous) =>
        previous.filter(
          (classItem) =>
            (classItem._id || classItem.id) !==
            classId
        )
      );

      if (editingId === classId) {
        resetForm();
      }

      setSuccessMessage(
        "Class deleted successfully."
      );
    } catch (error) {
      console.error("Class delete error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to delete class."
      );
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
    formGrid: { display: "grid", gap: 14 },
    label: { display: "block", marginBottom: 8, fontSize: 13, fontWeight: 700, color: "#334155" },
    input: { ...inputBase },
    textarea: { ...textareaBase },
    buttonRow: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 },
    listHeader: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 12 },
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
            <h1 style={styles.title}>Manage Classes</h1>
            <p style={styles.subtitle}>Create, update, and organize school classes with a clearer admin workflow.</p>
          </div>
        </div>

        {error && <div style={messageError}>{error}</div>}
        {successMessage && <div style={messageSuccess}>{successMessage}</div>}

        <div style={styles.summaryGrid}>
          <article style={styles.summaryCard}>
            <div style={styles.iconWrap}><School size={18} /></div>
            <div>
              <p style={styles.summaryLabel}>Total Classes</p>
              <p style={styles.summaryValue}>{classes.length}</p>
            </div>
          </article>

          <article style={styles.summaryCard}>
            <div style={styles.iconWrap}><BookOpen size={18} /></div>
            <div>
              <p style={styles.summaryLabel}>Quick Notes</p>
              <p style={styles.summaryValue}>Organize academic groups</p>
            </div>
          </article>
        </div>

        <section style={styles.formCard}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#0f172a" }}>{editingId ? "Update Class" : "Add Class"}</h2>
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
            <div style={styles.formGrid}>
              <div>
                <label htmlFor="class-name" style={styles.label}>Class name</label>
                <input id="class-name" name="name" type="text" value={formData.name} onChange={handleInputChange} placeholder="For example: Class 10" required style={styles.input} />
              </div>
              <div>
                <label htmlFor="class-description" style={styles.label}>Description</label>
                <textarea id="class-description" name="description" value={formData.description} onChange={handleInputChange} placeholder="Optional description" rows="3" style={styles.textarea} />
              </div>
            </div>

            <div style={styles.buttonRow}>
              <button type="submit" disabled={submitting} style={{ ...buttonPrimary, opacity: submitting ? 0.75 : 1 }}>
                {submitting ? "Saving..." : editingId ? "Update Class" : "Add Class"}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} disabled={submitting} style={{ ...buttonSecondary, opacity: submitting ? 0.75 : 1 }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section style={styles.formCard}>
          <div style={styles.listHeader}>
            <h2 style={styles.listTitle}>Class List</h2>
            <div style={styles.searchWrap}>
              <Search size={16} style={styles.searchIcon} />
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search classes" style={styles.search} />
            </div>
          </div>

          {loading && <div style={messageInfo}>Loading classes...</div>}
          {!loading && filteredClasses.length === 0 && <div style={messageInfo}>No classes found.</div>}

          {!loading && filteredClasses.length > 0 && (
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Class</th>
                    <th style={styles.th}>Description</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredClasses.map((classItem) => {
                    const classId = classItem._id || classItem.id;
                    return (
                      <tr key={classId}>
                        <td style={styles.td}>{classItem.name || classItem.className}</td>
                        <td style={styles.td}>{classItem.description || "-"}</td>
                        <td style={styles.td}>
                          <div style={styles.actionCell}>
                            <button type="button" onClick={() => handleEdit(classItem)} style={buttonSecondary}>Edit</button>
                            <button type="button" onClick={() => handleDelete(classId)} disabled={deletingId === classId} style={{ ...buttonDanger, opacity: deletingId === classId ? 0.7 : 1 }}>
                              {deletingId === classId ? "Deleting..." : "Delete"}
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

export default AdminClasses;