const express = require("express");

const {
  getAdminDashboard,
  getTeacherDashboard,
  getStudentDashboard,
} = require("../controllers/dashboardController");

const {
  protect,
  allowRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
  "/admin",
  protect,
  allowRoles("admin"),
  getAdminDashboard
);

router.get(
  "/teacher",
  protect,
  allowRoles("teacher"),
  getTeacherDashboard
);

router.get(
  "/student",
  protect,
  allowRoles("student"),
  getStudentDashboard
);

module.exports = router;