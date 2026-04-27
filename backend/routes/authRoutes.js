const express = require("express");
const multer = require("multer");
const { authLimiter, uploadLimiter } = require("../middlewares/rateLimitMiddleware");
const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  uploadProfileImage,
} = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    if (/^image\/(png|jpe?g|gif|webp)$/i.test(file.mimetype)) cb(null, true);
    else cb(new Error("Only image files are allowed"), false);
  },
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = express.Router();

router.post("/register", authLimiter, registerUser);
router.post("/login", authLimiter, loginUser);
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);
router.post("/upload-image", protect, uploadLimiter, upload.single("image"), uploadProfileImage);

// Public - signup profile photo before token exists
router.post("/upload-image-public", uploadLimiter, upload.single("image"), uploadProfileImage);

module.exports = router;