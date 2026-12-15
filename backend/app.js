const express = require("express");
const cors = require("cors");
const homeRoutes = require("./routes/homeRoutes");
const packageRoutes = require("./routes/packageRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.use("/api", homeRoutes);
app.use("/api/packages", packageRoutes);
app.use("/api", adminRoutes);

module.exports = app;
