require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;

async function start() {
  let uri = process.env.MONGO_URI;
  if (!uri) {
    // No database address given: use a temporary MongoDB inside this computer
    const { MongoMemoryServer } = require("mongodb-memory-server");
    const memory = await MongoMemoryServer.create();
    uri = memory.getUri("taskflow");
    console.log("Using temporary in-memory MongoDB (data resets when the server stops)");
  }
  await mongoose.connect(uri);
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
}

start().catch((err) => {
  console.error("Could not start:", err.message);
  process.exit(1);
});
