const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();

app.use(express.json());
app.use(express.urlencoded({ extended: true }))

// Routes Import
const employeeRoutes = require("./src/routes/employeeRoutes");
const companyRoutes = require("./src/routes/companyRoutes");
const authRoutes = require("./src/routes/authRoutes");

// Use Routes
app.use("/api/employees", employeeRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/auth", authRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
