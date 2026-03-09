import Book from '../models/Book.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// @desc    Upload a book
// @route   POST /books
export const uploadBook = async (req, res) => {
  try {
    const { title, author, description, category } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'PDF file is required' });
    }

    const newBook = new Book({
      title,
      author,
      description,
      category,
      fileUrl: `/uploads/${req.file.filename}`,
    });

    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (error) {
    res.status(500).json({ message: 'Error uploading book', error: error.message });
  }
};

// @desc    Get all books
// @route   GET /books
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching books', error: error.message });
  }
};

// @desc    Search books
// @route   GET /books/search
export const searchBooks = async (req, res) => {
  try {
    const { q } = req.query;
    const books = await Book.find({
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { author: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } }
      ]
    }).sort({ createdAt: -1 });
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: 'Error searching books', error: error.message });
  }
};

// @desc    Get single book
// @route   GET /books/:id
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching book', error: error.message });
  }
};

// @desc    Update book and optionally PDF
// @route   PUT /books/:id
export const updateBook = async (req, res) => {
  try {
    const { title, author, description, category } = req.body;
    let book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Check if new file is uploaded
    let newFileUrl = book.fileUrl;
    if (req.file) {
      newFileUrl = `/uploads/${req.file.filename}`;

      // Delete old file
      const oldFilePath = path.join(process.cwd(), book.fileUrl);
      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }
    }

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      {
        title,
        author,
        description,
        category,
        fileUrl: newFileUrl,
      },
      { new: true, runValidators: true }
    );

    res.status(200).json(updatedBook);
  } catch (error) {
    res.status(500).json({ message: 'Error updating book', error: error.message });
  }
};

// @desc    Delete book
// @route   DELETE /books/:id
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Delete associated file
    const filePath = path.join(process.cwd(), book.fileUrl);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await Book.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting book', error: error.message });
  }
};

// @desc    Download book PDF
// @route   GET /books/download/:id
export const downloadBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const filePath = path.join(process.cwd(), book.fileUrl);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'File not found on server' });
    }

    // Set headers to force download with original book title + .pdf
    const sanitizedTitle = book.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    res.download(filePath, `${sanitizedTitle}.pdf`);
  } catch (error) {
    res.status(500).json({ message: 'Error downloading book', error: error.message });
  }
};
