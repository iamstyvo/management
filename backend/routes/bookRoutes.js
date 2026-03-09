import express from 'express';
import {
  uploadBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  downloadBook,
  searchBooks
} from '../controllers/bookController.js';
import upload from '../uploads/uploadConfig.js';

const router = express.Router();

router.route('/')
  .post(upload.single('pdf'), uploadBook)
  .get(getBooks);

router.route('/search')
  .get(searchBooks);

router.route('/:id')
  .get(getBookById)
  .put(upload.single('pdf'), updateBook)
  .delete(deleteBook);

router.route('/download/:id')
  .get(downloadBook);

export default router;
