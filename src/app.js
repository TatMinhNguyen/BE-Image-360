const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const locationRoutes = require("./routes/location.routes");
const panoramaRoutes = require("./routes/panorama.routes");
const uploadRoutes = require("./routes/upload.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/admin/locations", locationRoutes);
app.use("/api/admin/panoramas", panoramaRoutes);
app.use("/api/admin/upload", uploadRoutes);
app.use("/api/auth", authRoutes);

module.exports = app;