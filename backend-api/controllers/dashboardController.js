const ClassModel = require("../models/ClassModel");
const Section = require("../models/Section");
const Teacher = require("../models/Teacher");
const Student = require("../models/Student");
const Assignment = require("../models/Assignment");
const Attendance = require("../models/Attendance");

const getUserId = (user) => {
  return user?.teacherId || user?.studentId || user?._id || user?.id;
};

const getTodayRange = () => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(end.getDate() + 1);

  return { start, end };
};

/**
 * GET /api/dashboard/admin
 */
const getAdminDashboard = async (req, res) => {
  try {
    const [
      totalClasses,
      totalSections,
      totalTeachers,
      totalStudents,
      totalAssignments,
      totalAttendance,
      presentRecords,
      absentRecords,
      lateRecords,
    ] = await Promise.all([
      ClassModel.countDocuments(),
      Section.countDocuments(),
      Teacher.countDocuments(),
      Student.countDocuments(),
      Assignment.countDocuments(),
      Attendance.countDocuments(),
      Attendance.countDocuments({
        status: "Present",
      }),
      Attendance.countDocuments({
        status: "Absent",
      }),
      Attendance.countDocuments({
        status: "Late",
      }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalClasses,
        totalSections,
        totalTeachers,
        totalStudents,
        totalAssignments,
        totalAttendance,
        presentRecords,
        absentRecords,
        lateRecords,
      },
    });
  } catch (error) {
    console.error("Admin dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load admin dashboard.",
    });
  }
};

/**
 * GET /api/dashboard/teacher
 */
const getTeacherDashboard = async (req, res) => {
  try {
    const teacherId = getUserId(req.user);

    if (!teacherId) {
      return res.status(401).json({
        success: false,
        message: "Teacher authentication information is missing.",
      });
    }

    const assignments = await Assignment.find({
      teacherId,
    })
      .select("classId sectionId")
      .lean();

    const classIds = [
      ...new Set(
        assignments
          .map((assignment) =>
            String(assignment.classId || "")
          )
          .filter(Boolean)
      ),
    ];

    const sectionIds = [
      ...new Set(
        assignments
          .map((assignment) =>
            String(assignment.sectionId || "")
          )
          .filter(Boolean)
      ),
    ];

    const studentConditions = assignments
      .filter(
        (assignment) =>
          assignment.classId && assignment.sectionId
      )
      .map((assignment) => ({
        classId: assignment.classId,
        sectionId: assignment.sectionId,
      }));

    const { start, end } = getTodayRange();

    const [
      totalStudents,
      presentRecords,
      absentRecords,
      todayMarkedAssignments,
    ] = await Promise.all([
      studentConditions.length > 0
        ? Student.countDocuments({
            $or: studentConditions,
          })
        : 0,

      Attendance.countDocuments({
        teacherId,
        status: "Present",
      }),

      Attendance.countDocuments({
        teacherId,
        status: "Absent",
      }),

      Attendance.distinct("assignmentId", {
        teacherId,
        date: {
          $gte: start,
          $lt: end,
        },
      }),
    ]);

    const todayAttendanceCompleted =
      todayMarkedAssignments.length;

    const todayAttendancePending = Math.max(
      assignments.length -
        todayAttendanceCompleted,
      0
    );

    return res.status(200).json({
      success: true,
      data: {
        totalStudents,
        totalAssignments: assignments.length,
        totalClasses: classIds.length,
        totalSections: sectionIds.length,
        todayAttendanceCompleted,
        todayAttendancePending,
        presentRecords,
        absentRecords,
      },
    });
  } catch (error) {
    console.error("Teacher dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load teacher dashboard.",
    });
  }
};

/**
 * GET /api/dashboard/student
 */
const getStudentDashboard = async (req, res) => {
  try {
    const studentId = getUserId(req.user);

    if (!studentId) {
      return res.status(401).json({
        success: false,
        message: "Student authentication information is missing.",
      });
    }

    const attendanceFilter = {
      studentId,
    };

    const [
      totalAttendance,
      totalPresent,
      totalAbsent,
      totalLate,
      totalLeave,
      recentAttendance,
    ] = await Promise.all([
      Attendance.countDocuments(attendanceFilter),

      Attendance.countDocuments({
        ...attendanceFilter,
        status: "Present",
      }),

      Attendance.countDocuments({
        ...attendanceFilter,
        status: "Absent",
      }),

      Attendance.countDocuments({
        ...attendanceFilter,
        status: "Late",
      }),

      Attendance.countDocuments({
        ...attendanceFilter,
        status: "Leave",
      }),

      Attendance.find(attendanceFilter)
        .sort({ date: -1, createdAt: -1 })
        .limit(10)
        .lean(),
    ]);

    const attendancePercentage =
      totalAttendance > 0
        ? Number(
            (
              (totalPresent / totalAttendance) *
              100
            ).toFixed(2)
          )
        : 0;

    return res.status(200).json({
      success: true,
      data: {
        totalAttendance,
        totalPresent,
        totalAbsent,
        totalLate,
        totalLeave,
        attendancePercentage,
        recentAttendance,
      },
    });
  } catch (error) {
    console.error("Student dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load student dashboard.",
    });
  }
};

module.exports = {
  getAdminDashboard,
  getTeacherDashboard,
  getStudentDashboard,
};