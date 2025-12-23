const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const { addEmployee, getEmployees } = require("../controllers/employeeController");

router.post("/add", upload.single("profile_img"), addEmployee);
router.get("/", getEmployees);

module.exports = router;
