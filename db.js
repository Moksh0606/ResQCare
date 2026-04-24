import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://Moksh_Shah:Moksh0506@ac-wv8j2it-shard-00-00.zz6vqmb.mongodb.net:27017,ac-wv8j2it-shard-00-01.zz6vqmb.mongodb.net:27017,ac-wv8j2it-shard-00-02.zz6vqmb.mongodb.net:27017/hospitalDB?ssl=true&replicaSet=atlas-gp785x-shard-0&authSource=admin&appName=Cluster0");
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ DB Connection Failed:", err.message);
    process.exit(1);
  }
};