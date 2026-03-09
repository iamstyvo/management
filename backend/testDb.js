import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
.then(async () => {
  console.log("MongoDB connection works!");
  const collections = await mongoose.connection.db.listCollections().toArray();
  console.log("Collections:", collections.map(c => c.name));
  mongoose.connection.close();
})
.catch(err => console.error("Connection failed:", err));
