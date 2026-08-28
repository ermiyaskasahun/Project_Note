const express = require("express");
const helmet = require("helmet");
const authRoutes = require("./routes/auth.routes");
const noteRoutes = require("./routes/note.routes");
const userRoutes = require("./routes/user.routes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(helmet());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    database: "mongodb",
    orm: "mongoose",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
