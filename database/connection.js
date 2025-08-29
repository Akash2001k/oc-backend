import mongoose from "mongoose";

const connDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log("✅ Database connected successfully");
  } catch (err) {
    console.error("❌ Connection failed - " + err);
    process.exit(1); 
  }
};

export default connDB;