const express = require("express");
const Attendance = require("../models/Attendance");
const Student = require("../models/Student");
const Assignment = require("../models/Assignment");
const { protect, allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/teacher", protect, allowRoles("teacher"), async (req, res) => {
  try {
    const teacherId = req.user.teacherId;

    const assignments = await Assignment.find({ teacherId }).select(
      "classId sectionId"
    );

    const studentConditions = assignments
      .filter((assignment) => assignment.classId && assignment.sectionId)
      .map((assignment) => ({
        classId: assignment.classId,
        sectionId: assignment.sectionId,
      }));

    const [
      totalStudents,
      totalAttendance,
      presentRecords,
      absentRecords,
      lateRecords,
      records,
    ] = await Promise.all([
      studentConditions.length > 0
        ? Student.countDocuments({ $or: studentConditions })
        : 0,
      Attendance.countDocuments({ teacherId }),
      Attendance.countDocuments({ teacherId, status: "Present" }),
      Attendance.countDocuments({ teacherId, status: "Absent" }),
      Attendance.countDocuments({ teacherId, status: "Late" }),
      Attendance.find({ teacherId })
        .populate("studentId", "name rollNo")
        .populate("classId", "className name")
        .populate("sectionId", "sectionName name")
        .sort({ date: -1, createdAt: -1 }),
    ]);

    const attendancePercentage =
      totalAttendance > 0
        ? Number(((presentRecords / totalAttendance) * 100).toFixed(2))
        : 0;

    res.json({
      success: true,
      data: {
        totalStudents,
        totalAttendance,
        presentRecords,
        absentRecords,
        lateRecords,
        attendancePercentage,
        records,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to load teacher report.",
      error: error.message,
    });
  }
});

module.exports = router;
