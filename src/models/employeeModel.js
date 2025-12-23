const db = require("../config/db");

exports.addEmployee = (name, email, company_id, profile_img) => {
  return new Promise((resolve, reject) => {
    db.query(
      "INSERT INTO employees (name, email, company_id, profile_img) VALUES (?, ?, ?, ?)",
      [name, email, company_id, profile_img],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

exports.getAllEmployees = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `SELECT e.*, c.name AS company_name 
       FROM employees e 
       JOIN companies c ON e.company_id = c.id`,
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};
