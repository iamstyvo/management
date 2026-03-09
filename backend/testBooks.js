import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Book from './models/Book.js';
dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log("MongoDB connection works!");
    try {
      // Search for a specific book by title
      const searchTerm = "The Great Gatsby"; // Change this to search for different books
      console.log(`Searching for books matching title: "${searchTerm}"`);

      // Using a case-insensitive regex to search for partial matches
      const searchResults = await Book.find({
        title: { $regex: searchTerm, $options: 'i' }
      });

      if (searchResults.length > 0) {
        console.log("✅ Search successful! Found:", searchResults);
      } else {
        console.log(`❌ No books found matching "${searchTerm}".`);
      }

      console.log("\n--- Fetching all books ---");
      const books = await Book.find().sort({ createdAt: -1 });
      console.log(`Total books in database: ${books.length}`);
      // console.log("All books:", books);
    } catch (err) {
      console.error("Mongoose error:", err);
    }
    mongoose.connection.close();
  })
  .catch(err => console.error("Connection failed:", err));
