const express = require("express");
const router = express.Router();
const { addCompany, getCompanies } = require("../controllers/companyController");

router.post("/addCompany", addCompany);
router.get("/getCompany", getCompanies);

module.exports = router;