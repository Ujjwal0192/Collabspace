const express = require("express");

const { adminOnly, protect } = require("../middlewares/authMiddleware");
const { getUsers, getUserById, deleteUser, updateUserRole  } = require("../controllers/userController");

const router = express.Router();

// GET /api/users          -> list users (admin only)
router.get("/", protect, adminOnly, getUsers);

// GET /api/users/:id      -> get single user (protected)
router.get("/:id", protect, getUserById);

// DELETE /api/users/:id   -> delete user (admin only)
router.delete("/:id", protect, adminOnly, deleteUser);

// PUT /api/users/:id      -> update user role (admin only)
router.put("/:id", protect, adminOnly, updateUserRole);

module.exports = router;
