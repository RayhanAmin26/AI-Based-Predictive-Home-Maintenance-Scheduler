const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const applianceRoutes = require("./routes/appliances");
const schedulerRoutes = require("./routes/scheduler");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/appliances", applianceRoutes);
app.use("/api/scheduler", schedulerRoutes);

app.listen(3000, () =>
  console.log("Backend running http://localhost:3000")
);
