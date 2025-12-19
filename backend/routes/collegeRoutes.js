const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const { registerCollege } = require("../controllers/collegeController");

router.post("/register", upload.single("studentExcel"), registerCollege);

module.exports = router;
