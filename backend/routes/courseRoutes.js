
const express = require("express");

const router = express.Router();

const {
  createCourse,
  getCourses,
  getCourseById,
} = require("../controllers/courseController");

const {
  verifyToken,
  allowRole,
} = require("../middleware/authMiddleware");

// Instructor or admin can create courses
router.post(
  "/",
  verifyToken,
  allowRole("instructor", "admin"),
  createCourse
);

// Logged-in users can view all courses
router.get("/", verifyToken, getCourses);

// View one course
router.get("/:id", verifyToken, getCourseById);

module.exports = router;
