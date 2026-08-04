const express = require("express");
const bcrypt = require("bcryptjs");
const Student = require("../models/Student");
const User = require("../models/User");
const { protect, allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, async (req, res) => {
  try {
    let query = {};

    if (req.user.role === "teacher") {
      query.teacherId = req.user.teacherId;
    }

    if (req.user.role === "student") {
      query._id = req.user.studentId;
    }

    const students = await Student.find(query)
      .populate("classId", "className")
      .populate("sectionId", "sectionName")
      .populate("teacherId", "name")
      .sort({ createdAt: -1 });

    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

router.post("/", protect, allowRoles("teacher"), async (req, res) => {
  try {
    const { name, rollNo, email, phone, username, password, classId, sectionId } =
      req.body;

    if (
      !name ||
      !rollNo ||
      !email ||
      !phone ||
      !username ||
      !password ||
      !classId ||
      !sectionId
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ username });

    if (existingUser) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const duplicateRollNo = await Student.findOne({
      rollNo,
      classId,
      sectionId,
    });

    if (duplicateRollNo) {
      return res.status(400).json({
        message: "Roll number already exists in this class and section",
      });
    }

    const student = await Student.create({
      name,
      rollNo,
      email,
      phone,
      username,
      classId,
      sectionId,
      teacherId: req.user.teacherId,
    });

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      username,
      password: hashedPassword,
      role: "student",
      studentId: student._id,
    });

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

router.delete("/:id", protect, allowRoles("teacher"), async (req, res) => {
  try {
    const student = await Student.findOneAndDelete({
      _id: req.params.id,
      teacherId: req.user.teacherId,
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    await User.deleteOne({ studentId: req.params.id });

    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

module.exports = router;