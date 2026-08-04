const express = require("express");
const Section = require("../models/Section");

const router = express.Router();

// Get all sections
router.get("/", async (req, res) => {
  try {
    const sections = await Section.find()
      .populate("classId", "className")
      .sort({ createdAt: -1 });

    res.json(sections);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Add section
router.post("/", async (req, res) => {
  try {
    const { classId, sectionName } = req.body || {};

    if (!classId || !sectionName) {
      return res.status(400).json({
        message: "Class and section name are required",
      });
    }

    const existingSection = await Section.findOne({
      classId,
      sectionName,
    });

    if (existingSection) {
      return res.status(400).json({
        message: "This section already exists for selected class",
      });
    }

    const section = await Section.create({
      classId,
      sectionName,
    });

    res.status(201).json(section);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Delete section
router.delete("/:id", async (req, res) => {
  try {
    const deletedSection = await Section.findByIdAndDelete(req.params.id);

    if (!deletedSection) {
      return res.status(404).json({
        message: "Section not found",
      });
    }

    res.json({
      message: "Section deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

module.exports = router;