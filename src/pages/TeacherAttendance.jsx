import { CalendarDays, ClipboardCheck, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import TeacherLayout from "../layouts/TeacherLayout";
import API from "../services/api";
import {
  buttonPrimary,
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

function TeacherAttendance() {
  const [assignments, setAssignments] = useState([]);
  const [students, setStudents] = useState([]);

  const [selectedAssignmentId, setSelectedAssignmentId] =
    useState("");

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [attendanceValues, setAttendanceValues] =
    useState({});

  const [loadingAssignments, setLoadingAssignments] =
    useState(true);

  const [loadingStudents, setLoadingStudents] =
    useState(false);

  const [submitting, setSubmitting] =
    useState(false);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] =
    useState("");

  useEffect(() => {
    const fetchAssignments = async () => {
      setLoadingAssignments(true);
      setError("");

      try {
        const response = await API.get(
          "/assignments/my"
        );

        const responseData =
          response.data?.data ??
          response.data?.assignments ??
          response.data;

        setAssignments(
          Array.isArray(responseData)
            ? responseData
            : []
        );
      } catch (error) {
        console.error(
          "Assignments loading error:",
          error
        );

        setError(
          error.response?.data?.message ||
            "Unable to load your assignments."
        );
      } finally {
        setLoadingAssignments(false);
      }
    };

    fetchAssignments();
  }, []);

  useEffect(() => {
    if (!selectedAssignmentId) {
      setStudents([]);
      setAttendanceValues({});
      return;
    }

    const fetchStudents = async () => {
      setLoadingStudents(true);
      setError("");
      setSuccessMessage("");

      try {
        const response = await API.get(
          `/assignments/${selectedAssignmentId}/students`
        );

        const responseData =
          response.data?.data ??
          response.data?.students ??
          response.data;

        const studentList = Array.isArray(
          responseData
        )
          ? responseData
          : [];

        setStudents(studentList);

        const initialAttendance = {};

        studentList.forEach((student) => {
          const studentId =
            student._id || student.id;

          if (studentId) {
            initialAttendance[studentId] =
              "Present";
          }
        });

        setAttendanceValues(initialAttendance);
      } catch (error) {
        console.error(
          "Students loading error:",
          error
        );

        setStudents([]);
        setAttendanceValues({});

        setError(
          error.response?.data?.message ||
            "Unable to load students for this assignment."
        );
      } finally {
        setLoadingStudents(false);
      }
    };

    fetchStudents();
  }, [selectedAssignmentId]);

  const handleStatusChange = (
    studentId,
    status
  ) => {
    setAttendanceValues((previous) => ({
      ...previous,
      [studentId]: status,
    }));
  };

  const handleSubmitAttendance = async (
    event
  ) => {
    event.preventDefault();

    if (!selectedAssignmentId) {
      setError("Please select an assignment.");
      return;
    }

    if (!selectedDate) {
      setError("Please select an attendance date.");
      return;
    }

    if (students.length === 0) {
      setError(
        "There are no students available for attendance."
      );
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccessMessage("");

    try {
      const records = students.map((student) => {
        const studentId =
          student._id || student.id;

        return {
          studentId,
          status:
            attendanceValues[studentId] ||
            "Present",
        };
      });

      await API.post("/attendance", {
        assignmentId: selectedAssignmentId,
        date: selectedDate,
        records,
      });

      setSuccessMessage(
        "Attendance saved successfully."
      );
    } catch (error) {
      console.error(
        "Attendance submission error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Unable to save attendance."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const getAssignmentLabel = (assignment) => {
    const subject =
      assignment.subjectId?.name ||
      assignment.subject?.name ||
      assignment.subject ||
      "Subject";

    const className =
      assignment.classId?.name ||
      assignment.classId?.className ||
      assignment.className ||
      "Class";

    const sectionName =
      assignment.sectionId?.name ||
      assignment.sectionId?.sectionName ||
      assignment.sectionName ||
      "Section";

    return `${subject} - ${className} ${sectionName}`;
  };

  const selectedAssignment = useMemo(() => {
    if (!selectedAssignmentId) {
      return null;
    }

    return (
      assignments.find(
        (assignment) =>
          (assignment._id || assignment.id) === selectedAssignmentId
      ) || null
    );
  }, [assignments, selectedAssignmentId]);

  const presentCount = useMemo(
    () =>
      Object.values(attendanceValues).filter(
        (value) => value === "Present"
      ).length,
    [attendanceValues]
  );

  const styles = {
    page: { ...pageShell },
    hero: { ...pageHeaderCard },
    title: { margin: 0, fontSize: 28, fontWeight: 800, color: "#0f172a" },
    subtitle: { margin: "8px 0 0", color: "#64748b", fontSize: 14, lineHeight: 1.6 },
    formCard: { ...sectionCard, display: "grid", gap: 16 },
    summaryGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 },
    summaryCard: { ...sectionCard, padding: 18, display: "flex", alignItems: "flex-start", gap: 12 },
    iconWrap: { display: "inline-flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, borderRadius: 12, background: "linear-gradient(135deg, rgba(37, 99, 235, 0.12), rgba(79, 70, 229, 0.14))", color: "#2563eb" },
    summaryLabel: { margin: 0, fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#64748b" },
    summaryValue: { margin: "6px 0 0", fontSize: 14, fontWeight: 700, color: "#0f172a", lineHeight: 1.5 },
    controls: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 },
    label: { display: "block", marginBottom: 8, fontSize: 13, fontWeight: 700, color: "#334155" },
    input: { ...inputBase },
    select: { ...selectBase },
    helperText: { margin: 0, color: "#64748b", fontSize: 13, lineHeight: 1.5 },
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
            <h1 style={styles.title}>Mark Attendance</h1>
            <p style={styles.subtitle}>Select an assignment and mark student attendance with a simpler workflow.</p>
          </div>
        </div>

        <div style={styles.summaryGrid}>
          <article style={styles.summaryCard}>
            <div style={styles.iconWrap}><ClipboardCheck size={18} /></div>
            <div>
              <p style={styles.summaryLabel}>Assignment</p>
              <p style={styles.summaryValue}>{selectedAssignment ? getAssignmentLabel(selectedAssignment) : "Select an assignment to begin"}</p>
            </div>
          </article>

          <article style={styles.summaryCard}>
            <div style={styles.iconWrap}><Users size={18} /></div>
            <div>
              <p style={styles.summaryLabel}>Students</p>
              <p style={styles.summaryValue}>{students.length > 0 ? `${students.length} ready` : "Waiting for selection"}</p>
            </div>
          </article>

          <article style={styles.summaryCard}>
            <div style={styles.iconWrap}><CalendarDays size={18} /></div>
            <div>
              <p style={styles.summaryLabel}>Today</p>
              <p style={styles.summaryValue}>{selectedDate || "Choose a date"}</p>
            </div>
          </article>
        </div>

        {error && <div style={messageError}>{error}</div>}
        {successMessage && <div style={messageSuccess}>{successMessage}</div>}

        <section style={styles.formCard}>
          <form onSubmit={handleSubmitAttendance} style={{ display: "grid", gap: 16 }}>
            <div style={styles.controls}>
              <div>
                <label htmlFor="assignment" style={styles.label}>Assignment</label>
                <select id="assignment" value={selectedAssignmentId} onChange={(event) => setSelectedAssignmentId(event.target.value)} disabled={loadingAssignments} required style={styles.select}>
                  <option value="">{loadingAssignments ? "Loading assignments..." : "Select assignment"}</option>
                  {assignments.map((assignment) => (
                    <option key={assignment._id || assignment.id} value={assignment._id || assignment.id}>{getAssignmentLabel(assignment)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="attendance-date" style={styles.label}>Date</label>
                <input id="attendance-date" type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} required style={styles.input} />
              </div>
            </div>

            <p style={styles.helperText}>Choose an assignment, select a date, and mark each student status before saving the record.</p>

            {loadingStudents && <div style={messageInfo}>Loading students...</div>}
            {!loadingStudents && selectedAssignmentId && students.length === 0 && <div style={messageInfo}>No students found for this assignment.</div>}

            {!loadingStudents && students.length > 0 && (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                  <p style={styles.helperText}>Marked present: {presentCount} of {students.length}</p>
                </div>

                <div style={styles.tableWrap}>
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        <th style={styles.th}>Roll No.</th>
                        <th style={styles.th}>Student</th>
                        <th style={styles.th}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((student) => {
                        const studentId = student._id || student.id;
                        return (
                          <tr key={studentId}>
                            <td style={styles.td}>{student.rollNo || "-"}</td>
                            <td style={styles.td}>{student.name || "-"}</td>
                            <td style={styles.td}>
                              <select value={attendanceValues[studentId] || "Present"} onChange={(event) => handleStatusChange(studentId, event.target.value)} style={styles.select}>
                                <option value="Present">Present</option>
                                <option value="Absent">Absent</option>
                                <option value="Late">Late</option>
                                <option value="Leave">Leave</option>
                              </select>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <button type="submit" disabled={submitting} style={{ ...buttonPrimary, opacity: submitting ? 0.75 : 1 }}>
                  {submitting ? "Saving attendance..." : "Save Attendance"}
                </button>
              </>
            )}
          </form>
        </section>
      </section>
    </TeacherLayout>
  );
}

export default TeacherAttendance;