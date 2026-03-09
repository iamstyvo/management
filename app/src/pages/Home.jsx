import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Book, Download, Eye, BookOpen, Clock, FileText } from 'lucide-react';
import api from '../api';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await api.get('/books');
        setBooks(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch books. Please ensure the backend is running.');
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state animate-fade-in">
        <div className="empty-state-icon">
          <FileText size={64} />
        </div>
        <h3>Oops! Connection Error</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Digital Collection</h1>
          <p className="page-subtitle">Browse and discover books in our library</p>
        </div>
        <div className="text-secondary">
          {books.length} {books.length === 1 ? 'Book' : 'Books'}
        </div>
      </div>

      {books.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Book size={64} />
          </div>
          <h3>No books found</h3>
          <p>Your library is currently empty. Start by adding a new book.</p>
          <Link to="/upload" className="btn btn-primary">
            Upload First Book
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-4">
          {books.map((book) => (
            <div key={book._id} className="book-card">
              <div className="book-card-cover">
                <BookOpen size={48} opacity={0.5} />
              </div>
              <div className="book-card-content">
                <div className="book-category">{book.category}</div>
                <h3 className="book-title">{book.title}</h3>
                <div className="book-author">by {book.author}</div>
                <p className="book-description">{book.description}</p>
                <div className="book-card-actions">
                  <Link to={`/book/${book._id}`} className="btn btn-secondary">
                    <Eye size={16} /> View
                  </Link>
                  <a 
                    href={`http://localhost:5000/books/download/${book._id}`} 
                    className="btn btn-primary"
                  >
                    <Download size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
