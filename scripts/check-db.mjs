// Usage: npm run db:check   — verifies MONGODB_URI from .env.local without printing it.
import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "admission_portal";
if (!uri) {
  console.error("✗ MONGODB_URI is not set in .env.local");
  process.exit(1);
}
try {
  await mongoose.connect(uri, { dbName, serverSelectionTimeoutMS: 10000 });
  const count = await mongoose.connection.db.collection("enquiries").countDocuments();
  console.log(`✓ Connected to MongoDB — database "${dbName}", ${count} enquiries stored.`);
} catch (err) {
  console.error("✗ Could not connect:", err.message.replace(uri, "<MONGODB_URI>"));
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
