import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  author: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  fileUrl: {
    type: String,
    required: true, // Path to the uploaded PDF file
  },
}, {
  timestamps: true,
});

const Book = mongoose.model('Book', bookSchema);

export default Book;
