const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

async function connectDatabase() {
  if (!MONGO_URI) {
    console.log("MONGO_URI is not set, running without a database");
    return;
  }
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error(`MongoDB connection failed: ${err.message}. Retrying in 5 seconds`);
    setTimeout(connectDatabase, 5000);
  }
}

app.listen(PORT, "0.0.0.0", () => console.log(`Listening on ${PORT}`));
connectDatabase();
