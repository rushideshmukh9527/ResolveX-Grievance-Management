const express = require("express");
const router = express.Router();

const {
    createIssue,
    getAllIssues,
    updateIssue,
    deleteIssue
} = require("../controllers/issueController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// Create an issue (logged-in users)
router.post("/", protect, createIssue);

// View issues (logged-in users)
router.get("/", protect, getAllIssues);

// Update issue (admin only)
router.patch("/:id", protect, adminOnly, updateIssue);

// Delete issue (admin only for now)
router.delete("/:id", protect, deleteIssue);

module.exports = router;