const express = require("express");
const bcrypt = require("bcryptjs");
const Teacher = require("../models/Teacher");
const User = require("../models/User");
const { protect, allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Only admins can use these routes
router.use(protect, allowRoles("admin"));

// Get all teachers
router.get("/", async (req, res) => {
  try {
    const teachers = await Teacher.find().sort({ createdAt: -1 });
    res.json(teachers);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Add teacher and create teacher login
router.post("/", async (req, res) => {
  try {
    const { password } = req.body || {};
    const name = String(req.body?.name || "").trim();
    const email = String(req.body?.email || "").trim();
    const phone = String(req.body?.phone || "").trim();
    const username = String(req.body?.username || "").trim();

    if (!name || !email || !username || !password) {
      return res.status(400).json({
        message: "Name, email, username and password are required",
      });
    }

    const existingUser = await User.findOne({ username });

    if (existingUser) {
      return res.status(400).json({
        message: "Username already exists",
      });
    }

    const teacher = await Teacher.create({
      name,
      email,
      phone,
      username,
    });

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      username,
      email,
      password: hashedPassword,
      role: "teacher",
      teacherId: teacher._id,
    });

    res.status(201).json({
      message: "Teacher created successfully",
      teacher,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Update teacher and teacher login
router.put("/:id", async (req, res) => {
  try {
    const name = String(req.body?.name || "").trim();
    const email = String(req.body?.email || "").trim();
    const phone = String(req.body?.phone || "").trim();
    const username = String(req.body?.username || "").trim();
    const password = String(req.body?.password || "");

    if (!name || !email || !username) {
      return res.status(400).json({
        message: "Name, email and username are required",
      });
    }

    const existingUser = await User.findOne({
      teacherId: { $ne: req.params.id },
      username,
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Username already exists",
      });
    }

    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, username },
      { new: true, runValidators: true }
    );

    if (!teacher) {
      return res.status(404).json({
        message: "Teacher not found",
      });
    }

    const userUpdates = {
      name,
      username,
      email,
    };

    if (password) {
      userUpdates.password = await bcrypt.hash(password, 10);
    }

    await User.findOneAndUpdate(
      { teacherId: req.params.id },
      userUpdates,
      { runValidators: true }
    );

    res.json(teacher);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Delete teacher and teacher login
router.delete("/:id", async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndDelete(req.params.id);

    if (!teacher) {
      return res.status(404).json({
        message: "Teacher not found",
      });
    }

    await User.deleteOne({ teacherId: req.params.id });

    res.json({
      message: "Teacher deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

module.exports = router;
