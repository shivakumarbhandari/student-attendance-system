const express = require("express");
const Assignment = require("../models/Assignment");

const router = express.Router();

// Get all assignments
router.get("/", async (req, res) => {
  try {
    const assignments = await Assignment.find()
      .populate("teacherId", "name email phone username")
      .populate("classId", "className")
      .populate("sectionId", "sectionName")
      .sort({ createdAt: -1 });

    res.json(assignments);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Add assignment
router.post("/", async (req, res) => {
  try {
    const { teacherId, classId, sectionId, subject } = req.body || {};

    if (!teacherId || !classId || !sectionId || !subject) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingAssignment = await Assignment.findOne({
      teacherId,
      classId,
      sectionId,
      subject,
    });

    if (existingAssignment) {
      return res.status(400).json({
        message:
          "This teacher is already assigned to this class, section and subject",
      });
    }

    const assignment = await Assignment.create({
      teacherId,
      classId,
      sectionId,
      subject,
    });

    res.status(201).json({
      message: "Teacher assigned successfully",
      assignment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Delete assignment
router.delete("/:id", async (req, res) => {
  try {
    const assignment = await Assignment.findByIdAndDelete(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        message: "Assignment not found",
      });
    }

    res.json({
      message: "Assignment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

module.exports = router;