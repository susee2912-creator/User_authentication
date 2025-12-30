const express = require("express");
const { getAllUsers, toggleBlock, deleteUser } = require("../controllers/adminController");
const { protect } = require("../middlewares/authMiddleware");
const { authorize } = require("../middlewares/authorize");

const router = express.Router();

router.get("/users", protect, authorize("ADMIN"), getAllUsers);
router.put("/block/:id", protect, authorize("ADMIN"), toggleBlock);
router.delete("/user/:id", protect, authorize("ADMIN"), deleteUser);

module.exports = router;
