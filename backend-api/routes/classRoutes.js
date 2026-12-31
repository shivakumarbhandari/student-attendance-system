const express = require("express");
const ClassModel = require("../models/ClassModel");
const { protect, allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Only admins can use these routes
router.use(protect, allowRoles("admin"));

const getClassName = (body = {}) => {
  return String(body.className || body.name || "").trim();
};

// Get all classes
router.get("/", async (req, res) => {
  try {
    const classes = await ClassModel.find().sort({ createdAt: -1 });
    res.json(classes);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Add class
router.post("/", async (req, res) => {
  try {
    const className = getClassName(req.body);
    const description = String(req.body?.description || "").trim();

    if (!className) {
      return res.status(400).json({
        message: "Class name is required",
      });
    }

    const existingClass = await ClassModel.findOne({ className });

    if (existingClass) {
      return res.status(400).json({
        message: "Class already exists",
      });
    }

    const newClass = await ClassModel.create({ className, description });

    res.status(201).json(newClass);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Update class
router.put("/:id", async (req, res) => {
  try {
    const className = getClassName(req.body);
    const description = String(req.body?.description || "").trim();

    if (!className) {
      return res.status(400).json({
        message: "Class name is required",
      });
    }

    const existingClass = await ClassModel.findOne({
      _id: { $ne: req.params.id },
      className,
    });

    if (existingClass) {
      return res.status(400).json({
        message: "Class already exists",
      });
    }

    const updatedClass = await ClassModel.findByIdAndUpdate(
      req.params.id,
      { className, description },
      { new: true, runValidators: true }
    );

    if (!updatedClass) {
      return res.status(404).json({
        message: "Class not found",
      });
    }

    res.json(updatedClass);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Delete class
router.delete("/:id", async (req, res) => {
  try {
    const deletedClass = await ClassModel.findByIdAndDelete(req.params.id);

    if (!deletedClass) {
      return res.status(404).json({
        message: "Class not found",
      });
    }

    res.json({
      message: "Class deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

module.exports = router;
