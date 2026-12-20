const express = require("express");
const cors = require("cors");
const tasks = require("./routes/tasks");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/tasks", tasks);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
