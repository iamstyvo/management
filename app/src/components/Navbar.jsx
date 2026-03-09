import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Plus, Library } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          <Library className="navbar-brand-icon" size={28} />
          Library<span className="brand-dot">.</span>
        </Link>
        
        <div className="nav-links">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            <BookOpen size={18} />
            Collection
          </Link>
          <Link 
            to="/upload" 
            className="nav-button"
          >
            <Plus size={18} />
            Add Book
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
