const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = (name, email, password) => {
  return new Promise((resolve, reject) => {
    bcrypt.hash(password, 10, (err, hash) => {
      if (err) return reject(err);

      db.query(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name, email, hash],
        (err, result) => {
          if (err) return reject(err);
          resolve(result);
        }
      );
    });
  });
};

exports.login = (email, password) => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM users WHERE email=?", [email], (err, result) => {
      if (err) return reject(err);
      if (result.length === 0)
        return reject({ status: 404, msg: "User not found" });

      const user = result[0];

      // Compare password
      bcrypt.compare(password, user.password, (err, match) => {
        if (err) return reject(err);
        if (!match)
          return reject({ status: 401, msg: "Wrong password" });

        // Generate token
        const token = jwt.sign(
          { id: user.id, email: user.email },
          process.env.JWT_SECRET,
          { expiresIn: "1d" }
        );

        resolve({ user, token });
      });
    });
  });
};
