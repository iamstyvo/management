import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, File, X, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api';

const UploadBook = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    category: '',
  });
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf') {
        setError('Please select a valid PDF file.');
        setFile(null);
        return;
      }
      setError('');
      setFile(selectedFile);
    }
  };

  const clearFile = (e) => {
    e.preventDefault();
    setFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setError('A PDF file is required.');
      return;
    }

    setLoading(true);
    setError('');

    const data = new FormData();
    data.append('title', formData.title);
    data.append('author', formData.author);
    data.append('description', formData.description);
    data.append('category', formData.category);
    data.append('pdf', file);

    try {
      await api.post('/books', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Error uploading book. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <Link to="/" className="btn btn-ghost" style={{ marginBottom: '2rem' }}>
        <ArrowLeft size={18} /> Back to Collection
      </Link>
      
      <div className="form-container">
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h2 className="page-title" style={{ fontSize: '2rem' }}>Add New Book</h2>
          <p className="text-secondary">Upload a new PDF to the library collection</p>
        </div>

        {error && (
          <div style={{ padding: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="title">Book Title</label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-control"
              placeholder="e.g. The Great Gatsby"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="author">Author</label>
            <input
              type="text"
              id="author"
              name="author"
              className="form-control"
              placeholder="e.g. F. Scott Fitzgerald"
              value={formData.author}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid grid-cols-2">
            <div className="form-group">
              <label className="form-label" htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                className="form-control"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select a category</option>
                <option value="Fiction">Fiction</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Science">Science</option>
                <option value="Technology">Technology</option>
                <option value="History">History</option>
                <option value="Biography">Biography</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              className="form-control"
              placeholder="A brief summary of the book..."
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label">PDF File</label>
            
            {file ? (
              <div className="file-name-display">
                <File size={20} style={{ color: 'var(--accent-primary)' }} />
                <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {file.name}
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </span>
                <button 
                  onClick={clearFile}
                  className="btn btn-icon-only btn-ghost"
                  type="button"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <div className="file-upload-wrapper">
                <input
                  type="file"
                  accept="application/pdf"
                  className="file-upload-input"
                  onChange={handleFileChange}
                />
                <div className="file-upload-box">
                  <UploadCloud className="file-upload-icon" />
                  <span style={{ fontWeight: 500, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    Click to upload or drag and drop
                  </span>
                  <span style={{ fontSize: '0.875rem' }}>
                    PDF only (max 10MB)
                  </span>
                </div>
              </div>
            )}
          </div>

          <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem' }}>
            <Link to="/" className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
              Cancel
            </Link>
            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ flex: 2, justifyContent: 'center' }}
              disabled={loading}
            >
              {loading ? (
                <>Uploading...</>
              ) : (
                <>Upload Book to Library</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadBook;
