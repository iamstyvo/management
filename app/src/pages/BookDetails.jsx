import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Download, Edit, Trash2, BookOpen, Calendar, Folder, FileText } from 'lucide-react';
import api from '../api';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await api.get(`/books/${id}`);
        setBook(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch book details. It may have been removed.');
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${book.title}"? This action cannot be undone.`)) {
      setIsDeleting(true);
      try {
        await api.delete(`/books/${id}`);
        navigate('/');
      } catch (err) {
        alert('Failed to delete book. Please try again.');
        setIsDeleting(false);
      }
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="empty-state animate-fade-in">
        <div className="empty-state-icon">
          <FileText size={64} />
        </div>
        <h3>Book Not Found</h3>
        <p>{error}</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Back to Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <Link to="/" className="btn btn-ghost" style={{ marginBottom: '1rem' }}>
        <ArrowLeft size={18} /> Back to Collection
      </Link>

      <div className="details-container">
        <div className="details-cover">
          <BookOpen strokeWidth={1} size={120} style={{ color: 'var(--accent-primary)', opacity: 0.8 }} />
        </div>
        
        <div className="details-info">
          <div className="book-category" style={{ fontSize: '0.875rem' }}>{book.category}</div>
          <h1>{book.title}</h1>
          <div className="details-author">
            by <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{book.author}</span>
          </div>

          <div className="details-meta">
            <div className="meta-item">
              <Folder size={16} />
              <span className="meta-value">{book.category}</span>
            </div>
            <div className="meta-item">
              <Calendar size={16} />
              <span className="meta-value">Added {formatDate(book.createdAt)}</span>
            </div>
          </div>

          <div className="details-description">
            <h3>Synopsis</h3>
            <p>{book.description}</p>
          </div>

          <div className="details-actions">
            <a 
              href={`http://localhost:5000/books/download/${book._id}`} 
              className="btn btn-primary"
              style={{ padding: '0.75rem 1.5rem' }}
            >
              <Download size={18} /> Download PDF
            </a>
            <Link to={`/edit/${book._id}`} className="btn btn-secondary">
              <Edit size={18} /> Edit Details
            </Link>
            <button 
              className="btn btn-danger" 
              onClick={handleDelete}
              disabled={isDeleting}
            >
              <Trash2 size={18} /> {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
