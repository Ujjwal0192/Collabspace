const express = require("express");
const multer = require("multer");
const { protect } = require("../middlewares/authMiddleware");
const { uploadLimiter } = require("../middlewares/rateLimitMiddleware");
const { uploadImage } = require("../controllers/imageController");

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    if (/^image\/(png|jpe?g|gif|webp)$/i.test(file.mimetype)) cb(null, true);
    else cb(new Error("Only image files are allowed"), false);
  },
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = express.Router();

// Protected + rate limited - no anonymous uploads
router.post("/upload", protect, uploadLimiter, upload.single("image"), uploadImage);

module.exports = router;
