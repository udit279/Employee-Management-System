const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const employeeRoutes = require("./routes/employeeRoutes");
const departmentRoutes =
  require("./routes/departmentRoutes");
  const leaveRoutes =
  require("./routes/leaveRoutes");
const payrollRoutes =
  require("./routes/payrollRoutes");
const authRoutes =
  require("./routes/authRoutes");
const app = express();


// MIDDLEWARE
app.use(cors());
app.use(express.json());


// TEST ROUTE
app.get("/", (req, res) => {
  res.json({
    message: "EMS Backend is running"
  });
});


// EMPLOYEE ROUTES
app.use("/api/employees", employeeRoutes);
app.use(
  "/api/departments",
  departmentRoutes
);
app.use(
  "/api/leaves",
  leaveRoutes
);
app.use(
  "/api/payrolls",
  payrollRoutes
);
app.use(
  "/api/auth",
  authRoutes
);


// MONGODB CONNECTION
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {

    console.log("MongoDB connected successfully");

    app.listen(process.env.PORT || 5000, () => {

      console.log(
        `Server running on http://localhost:${process.env.PORT || 5000}`
      );

    });

  })
  .catch((error) => {

    console.error(
      "MongoDB connection failed:",
      error.message
    );

  });