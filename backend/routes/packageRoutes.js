const express = require("express");
const {
  getPackages,
  createPackage,
  updatePackage,
  deletePackage,
} = require("../controllers/packageController");
const { requireAuth, requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getPackages);
router.post("/", requireAuth, requireRole("Super Admin", "Tour Manager"), createPackage);
router.put("/:id", requireAuth, requireRole("Super Admin", "Tour Manager"), updatePackage);
router.delete("/:id", requireAuth, requireRole("Super Admin"), deletePackage);

module.exports = router;
