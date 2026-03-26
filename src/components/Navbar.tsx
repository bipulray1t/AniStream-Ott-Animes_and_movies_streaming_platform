import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, User, Bell, Play, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-12 py-4 flex items-center justify-between',
        isScrolled ? 'bg-crunchy-dark/95 backdrop-blur-md shadow-lg' : 'bg-gradient-to-b from-black/70 to-transparent'
      )}
    >
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-crunchy-orange rounded-full flex items-center justify-center">
            <Play className="text-white fill-current w-4 h-4 ml-0.5" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">ANISTREAM</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-bold uppercase tracking-wider">
          <Link to="/" className="hover:text-crunchy-orange transition-colors">Home</Link>
          <Link to="/browse" className="hover:text-crunchy-orange transition-colors">Browse</Link>
          <Link to="/manga" className="hover:text-crunchy-orange transition-colors">Manga</Link>
          <Link to="/news" className="hover:text-crunchy-orange transition-colors">News</Link>
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <div className="relative flex items-center">
          <AnimatePresence>
            {isSearchOpen && (
              <motion.form
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 240, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                onSubmit={handleSearch}
                className="absolute right-10 bg-crunchy-gray border border-white/10 rounded-full px-4 py-1.5 flex items-center"
              >
                <input
                  autoFocus
                  type="text"
                  placeholder="Search anime..."
                  className="bg-transparent border-none outline-none text-sm w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </motion.form>
            )}
          </AnimatePresence>
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>

        <button className="hidden sm:block p-2 hover:bg-white/10 rounded-full transition-colors">
          <Bookmark className="w-5 h-5" />
        </button>

        <button className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-crunchy-orange rounded-full" />
        </button>

        <button className="w-8 h-8 bg-crunchy-gray rounded-full flex items-center justify-center hover:ring-2 ring-crunchy-orange transition-all">
          <User className="w-5 h-5" />
        </button>

        <button className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors">
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
}
