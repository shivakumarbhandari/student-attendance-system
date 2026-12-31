const express = require("express");
const Assignment = require("../models/Assignment");
const Student = require("../models/Student");
const { protect, allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

const getUserId = (user) => {
  return user?.teacherId || user?._id || user?.id;
};

const populateAssignment = (query) => {
  return query
    .populate("teacherId", "name email phone username")
    .populate("classId", "className name")
    .populate("sectionId", "sectionName name");
};

// Get all assignments
router.get("/", protect, allowRoles("admin"), async (req, res) => {
  try {
    const assignments = await populateAssignment(
      Assignment.find().sort({ createdAt: -1 })
    );

    res.json(assignments);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Get assignments for logged-in teacher
router.get("/my", protect, allowRoles("teacher"), async (req, res) => {
  try {
    const teacherId = getUserId(req.user);

    const assignments = await populateAssignment(
      Assignment.find({ teacherId }).sort({ createdAt: -1 })
    );

    res.json(assignments);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Get students for a teacher assignment
router.get("/:id/students", protect, allowRoles("teacher"), async (req, res) => {
  try {
    const teacherId = getUserId(req.user);

    const assignment = await Assignment.findOne({
      _id: req.params.id,
      teacherId,
    });

    if (!assignment) {
      return res.status(404).json({
        message: "Assignment not found",
      });
    }

    const students = await Student.find({
      classId: assignment.classId,
      sectionId: assignment.sectionId,
    })
      .populate("classId", "className name")
      .populate("sectionId", "sectionName name")
      .sort({ rollNo: 1, name: 1 });

    res.json(students);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Add assignment
router.post("/", protect, allowRoles("admin"), async (req, res) => {
  try {
    const { teacherId, classId, sectionId } = req.body || {};
    const subject = String(req.body?.subject || "").trim();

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

    const createdAssignment = await Assignment.create({
      teacherId,
      classId,
      sectionId,
      subject,
    });

    const assignment = await populateAssignment(
      Assignment.findById(createdAssignment._id)
    );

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

// Update assignment
router.put("/:id", protect, allowRoles("admin"), async (req, res) => {
  try {
    const { teacherId, classId, sectionId } = req.body || {};
    const subject = String(req.body?.subject || "").trim();

    if (!teacherId || !classId || !sectionId || !subject) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingAssignment = await Assignment.findOne({
      _id: { $ne: req.params.id },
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

    const assignment = await populateAssignment(
      Assignment.findByIdAndUpdate(
        req.params.id,
        { teacherId, classId, sectionId, subject },
        { new: true, runValidators: true }
      )
    );

    if (!assignment) {
      return res.status(404).json({
        message: "Assignment not found",
      });
    }

    res.json({
      message: "Assignment updated successfully",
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
router.delete("/:id", protect, allowRoles("admin"), async (req, res) => {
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
