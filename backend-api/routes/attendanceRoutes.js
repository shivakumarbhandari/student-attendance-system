const express = require("express");
const Attendance = require("../models/Attendance");
const Assignment = require("../models/Assignment");
const { protect, allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, async (req, res) => {
  try {
    let query = {};

    if (req.user.role === "teacher") {
      query.teacherId = req.user.teacherId;
    }

    if (req.user.role === "student") {
      query.studentId = req.user.studentId;
    }

    const attendance = await Attendance.find(query)
      .populate("studentId", "name rollNo")
      .populate("classId", "className name")
      .populate("sectionId", "sectionName name")
      .populate("teacherId", "name")
      .sort({ date: -1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

router.get("/my", protect, allowRoles("student"), async (req, res) => {
  try {
    const attendance = await Attendance.find({
      studentId: req.user.studentId,
    })
      .populate("studentId", "name rollNo")
      .populate("classId", "className name")
      .populate("sectionId", "sectionName name")
      .populate("teacherId", "name")
      .sort({ date: -1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

router.post("/", protect, allowRoles("teacher"), async (req, res) => {
  try {
    const { date, assignmentId, records } = req.body;
    let { classId, sectionId, subject } = req.body;

    if (assignmentId) {
      const assignment = await Assignment.findOne({
        _id: assignmentId,
        teacherId: req.user.teacherId,
      });

      if (!assignment) {
        return res.status(404).json({ message: "Assignment not found" });
      }

      classId = assignment.classId;
      sectionId = assignment.sectionId;
      subject = assignment.subject;
    }

    if (!date || !classId || !sectionId || !subject || !Array.isArray(records)) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const attendanceRecords = records.map((record) => ({
      studentId: record.studentId,
      assignmentId: assignmentId || null,
      classId,
      sectionId,
      teacherId: req.user.teacherId,
      subject,
      date,
      status: record.status,
    }));

    const createdAttendance = await Attendance.insertMany(attendanceRecords);

    // Remove the old records only after the new ones are saved
    await Attendance.deleteMany({
      _id: { $nin: createdAttendance.map((record) => record._id) },
      teacherId: req.user.teacherId,
      classId,
      sectionId,
      date,
      subject,
    });

    res.status(201).json(createdAttendance);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

router.put("/", protect, allowRoles("teacher"), async (req, res) => {
  try {
    const { date, classId, sectionId, records } = req.body;

    if (!date || !classId || !sectionId || !records) {
      return res.status(400).json({ message: "All fields are required" });
    }

    for (const record of records) {
      await Attendance.findOneAndUpdate(
        {
          teacherId: req.user.teacherId,
          classId,
          sectionId,
          date,
          studentId: record.studentId,
        },
        {
          status: record.status,
        }
      );
    }

    res.json({ message: "Attendance updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

router.delete("/", protect, allowRoles("teacher"), async (req, res) => {
  try {
    const { date, classId, sectionId } = req.body;

    if (!date || !classId || !sectionId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    await Attendance.deleteMany({
      teacherId: req.user.teacherId,
      classId,
      sectionId,
      date,
    });

    res.json({ message: "Attendance deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

module.exports = router;
