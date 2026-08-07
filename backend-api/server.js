const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");

dotenv.config();

const authRoutes = require("./routes/authRoutes");
const classRoutes = require("./routes/classRoutes");
const sectionRoutes = require("./routes/sectionRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const studentRoutes = require("./routes/studentRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const reportRoutes = require("./routes/reportRoutes");

const app = express();

const PORT = process.env.PORT || 5000;
const CLIENT_URL =
  process.env.CLIENT_URL || "http://localhost:5173";

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],
  })
);

app.use(express.json({ limit: "10mb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "10mb",
  })
);

app.use(cookieParser());

if (process.env.NODE_ENV !== "production") {
  app.use((req, res, next) => {
    console.log(
      `${new Date().toISOString()} ${req.method} ${req.originalUrl}`
    );

    next();
  });
}

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message:
      "Student Attendance System API is running.",
  });
});

app.get("/api/health", (req, res) => {
  const databaseConnected =
    mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    success: databaseConnected,
    message: databaseConnected
      ? "API and database are working."
      : "API is working, but database is disconnected.",
    database: databaseConnected
      ? "connected"
      : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/sections", sectionRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reports", reportRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

app.use((error, req, res, next) => {
  console.error("Unhandled server error:", error);

  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "The provided ID is invalid.",
    });
  }

  if (error.name === "ValidationError") {
    const messages = Object.values(
      error.errors || {}
    ).map((item) => item.message);

    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors: messages,
    });
  }

  if (error.code === 11000) {
    const duplicateFields = Object.keys(
      error.keyValue || {}
    );

    return res.status(409).json({
      success: false,
      message: `Duplicate value for: ${
        duplicateFields.join(", ") ||
        "unique field"
      }.`,
    });
  }

  const statusCode =
    error.statusCode ||
    error.status ||
    500;

  return res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "Internal server error."
        : error.message,
    ...(process.env.NODE_ENV !== "production" && {
      stack: error.stack,
    }),
  });
});

const startServer = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error(
        "MONGODB_URI is missing from the .env file."
      );
    }

    await mongoose.connect(mongoUri);

    console.log("MongoDB connected successfully.");

    app.listen(PORT, () => {
      console.log(
        `Server running at http://localhost:${PORT}`
      );

      console.log(
        `Frontend allowed from ${CLIENT_URL}`
      );
    });
  } catch (error) {
    console.error(
      "Unable to start the server:",
      error.message
    );

    process.exit(1);
  }
};

mongoose.connection.on("error", (error) => {
  console.error(
    "MongoDB connection error:",
    error.message
  );
});

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected.");
});

const shutdown = async (signal) => {
  console.log(
    `${signal} received. Closing server...`
  );

  try {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
    process.exit(0);
  } catch (error) {
    console.error(
      "Shutdown error:",
      error.message
    );

    process.exit(1);
  }
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

process.on(
  "unhandledRejection",
  (reason) => {
    console.error(
      "Unhandled promise rejection:",
      reason
    );
  }
);

process.on("uncaughtException", (error) => {
  console.error(
    "Uncaught exception:",
    error
  );

  process.exit(1);
});

startServer();
