const Employee = require("../models/employeeModel");

exports.addEmployee = async (req, res) => {
  try {
    const { name, email, company_id } = req.body;
    const profile_img = req.file ? req.file.filename : null;

    await Employee.addEmployee(name, email, company_id, profile_img);

    return res.status(200).json({
      status: 200,
      message: "Employee added successfully",
    })
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: "Server not working",
      error: error.message
    })
  }
};

exports.getEmployees = async (req, res) => {
  try {
    const result = await Employee.getAllEmployees();
    return res.status(200).json({
      status: 200,
      message: "Get all Employee data",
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
