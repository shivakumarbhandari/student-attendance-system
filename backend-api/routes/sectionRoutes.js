const express = require("express");
const Section = require("../models/Section");
const { protect, allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Only admins can use these routes
router.use(protect, allowRoles("admin"));

const getSectionName = (body = {}) => {
  return String(body.sectionName || body.name || "").trim();
};

const populateSectionClass = (query) => {
  return query.populate("classId", "className name");
};

// Get all sections
router.get("/", async (req, res) => {
  try {
    const sections = await Section.find()
      .populate("classId", "className name")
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
    const { classId } = req.body || {};
    const sectionName = getSectionName(req.body);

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

    const createdSection = await Section.create({
      classId,
      sectionName,
    });

    const section = await populateSectionClass(
      Section.findById(createdSection._id)
    );

    res.status(201).json(section);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Update section
router.put("/:id", async (req, res) => {
  try {
    const { classId } = req.body || {};
    const sectionName = getSectionName(req.body);

    if (!classId || !sectionName) {
      return res.status(400).json({
        message: "Class and section name are required",
      });
    }

    const existingSection = await Section.findOne({
      _id: { $ne: req.params.id },
      classId,
      sectionName,
    });

    if (existingSection) {
      return res.status(400).json({
        message: "This section already exists for selected class",
      });
    }

    const section = await populateSectionClass(
      Section.findByIdAndUpdate(
        req.params.id,
        { classId, sectionName },
        { new: true, runValidators: true }
      )
    );

    if (!section) {
      return res.status(404).json({
        message: "Section not found",
      });
    }

    res.json(section);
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
