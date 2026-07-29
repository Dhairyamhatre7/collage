import { Link } from 'react-router-dom';
import { Globe, Mail, MessageCircle, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background pt-16 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold tracking-tight text-white mb-4">Event<span className="text-primaryHover">Campus</span></h3>
            <p className="text-textMuted max-w-sm">
              The ultimate platform for college event management. Discover, register, and experience the best moments of your college life.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/events" className="text-textMuted hover:text-white transition-colors">Explore Events</Link></li>
              <li><Link to="/members" className="text-textMuted hover:text-white transition-colors">Member Directory</Link></li>
              <li><Link to="/login" className="text-textMuted hover:text-white transition-colors">Sign In</Link></li>
              <li><Link to="/register" className="text-textMuted hover:text-white transition-colors">Create Account</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-textMuted hover:text-white transition-colors">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-textMuted hover:text-white transition-colors">
                <Mail className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-textMuted hover:text-white transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center">
          <p className="text-textMuted text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} EventCampus. All rights reserved.
          </p>
          <p className="text-textMuted text-sm flex items-center">
            Made with <Heart className="h-4 w-4 mx-1 text-red-500 animate-pulse" /> by students, for students.
          </p>
        </div>
      </div>
    </footer>
  );
}
