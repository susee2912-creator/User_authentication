const express = require("express");
const { getProfile, updateName } = require("../controllers/profileController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", protect, getProfile);
router.put("/", protect, updateName);

module.exports = router;
