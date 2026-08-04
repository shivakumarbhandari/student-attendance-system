const express = require("express");
const Attendance = require("../models/Attendance");
const Student = require("../models/Student");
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
      .populate("classId", "className")
      .populate("sectionId", "sectionName")
      .populate("teacherId", "name")
      .sort({ date: -1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

router.post("/", protect, allowRoles("teacher"), async (req, res) => {
  try {
    const { date, classId, sectionId, subject, records } = req.body;

    if (!date || !classId || !sectionId || !subject || !records) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const alreadyMarked = await Attendance.findOne({
      teacherId: req.user.teacherId,
      classId,
      sectionId,
      date,
    });

    if (alreadyMarked) {
      return res.status(400).json({
        message: "Attendance already marked for this date",
      });
    }

    const attendanceRecords = records.map((record) => ({
      studentId: record.studentId,
      classId,
      sectionId,
      teacherId: req.user.teacherId,
      subject,
      date,
      status: record.status,
    }));

    const createdAttendance = await Attendance.insertMany(attendanceRecords);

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