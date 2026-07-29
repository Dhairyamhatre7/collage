import { Link } from 'react-router-dom';
import { Calendar, User, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Calendar className="h-6 w-6 text-primaryHover" />
            <span className="text-xl font-bold tracking-tight text-white">Event<span className="text-primaryHover">Campus</span></span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/events" className="text-sm font-medium text-textMuted hover:text-white transition-colors">Events</Link>
            <Link to="/members" className="text-sm font-medium text-textMuted hover:text-white transition-colors">Members</Link>
            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-sm font-medium text-white hover:text-primaryHover transition-colors">Sign In</Link>
              <Link to="/register" className="px-4 py-2 rounded-full bg-primary hover:bg-primaryHover text-white text-sm font-medium transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/25">Get Started</Link>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-textMuted hover:text-white">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden glass-nav border-t border-white/5 bg-surface/95">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/events" className="block px-3 py-2 text-base font-medium text-textMuted hover:text-white">Events</Link>
            <Link to="/login" className="block px-3 py-2 text-base font-medium text-primaryHover">Sign In</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
