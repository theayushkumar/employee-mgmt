const db = require("../config/db");

exports.addCompany = (name) => {
  return new Promise((resolve, reject) => {
    db.query(
      "INSERT INTO companies (name) VALUES (?)",
      [name],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

exports.getCompanies = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM companies", (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};
