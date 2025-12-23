const Company = require("../models/companyModel");

exports.addCompany = async (req, res) => {
  try {
    await Company.addCompany(req.body.name);
    return res.status(200).json({
      status: 200,
      message: "Company added",
    })
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: "Server not working",
      error: error.message
    })
  }
};

exports.getCompanies = async (req, res) => {
  try {
    const result = await Company.getCompanies();
    return res.status(200).json({
      status: 200,
      message: "Get all companies data",
      data: result
    })
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: "Server not working",
      error: error.message
    })
  }
};
