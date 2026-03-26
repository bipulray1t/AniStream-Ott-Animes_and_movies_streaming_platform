import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Twitter, Youtube, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-crunchy-gray pt-16 pb-8 px-4 md:px-12 mt-20 border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-crunchy-orange rounded-full flex items-center justify-center">
              <Play className="text-white fill-current w-4 h-4 ml-0.5" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-white">ANISTREAM</span>
          </Link>
          <p className="text-crunchy-light text-sm leading-relaxed">
            The world's largest destination for anime and manga fans. Stream thousands of episodes, read the latest manga, and stay updated with anime news.
          </p>
        </div>

        <div>
          <h4 className="text-white font-black uppercase tracking-widest mb-6 italic">Navigation</h4>
          <ul className="space-y-4 text-crunchy-light text-sm">
            <li><Link to="/browse" className="hover:text-crunchy-orange transition-colors">Browse Popular</Link></li>
            <li><Link to="/browse" className="hover:text-crunchy-orange transition-colors">New Simulcasts</Link></li>
            <li><Link to="/browse" className="hover:text-crunchy-orange transition-colors">Release Calendar</Link></li>
            <li><Link to="/news" className="hover:text-crunchy-orange transition-colors">Anime News</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-black uppercase tracking-widest mb-6 italic">Support</h4>
          <ul className="space-y-4 text-crunchy-light text-sm">
            <li><button className="hover:text-crunchy-orange transition-colors">Help Center</button></li>
            <li><button className="hover:text-crunchy-orange transition-colors">Terms of Use</button></li>
            <li><button className="hover:text-crunchy-orange transition-colors">Privacy Policy</button></li>
            <li><button className="hover:text-crunchy-orange transition-colors">Ad Choices</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-black uppercase tracking-widest mb-6 italic">Connect</h4>
          <div className="flex gap-4 mb-8">
            <button className="w-10 h-10 bg-white/5 hover:bg-crunchy-orange rounded-full flex items-center justify-center transition-all">
              <Twitter className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-white/5 hover:bg-crunchy-orange rounded-full flex items-center justify-center transition-all">
              <Youtube className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-white/5 hover:bg-crunchy-orange rounded-full flex items-center justify-center transition-all">
              <Facebook className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-white/5 hover:bg-crunchy-orange rounded-full flex items-center justify-center transition-all">
              <Instagram className="w-5 h-5" />
            </button>
          </div>
          <button className="w-full bg-crunchy-orange text-white py-3 rounded font-black uppercase tracking-widest hover:bg-crunchy-orange/90 transition-colors">
            Try Premium Free
          </button>
        </div>
      </div>

      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-crunchy-light text-xs font-bold uppercase tracking-widest">
        <p>© 2026 ANISTREAM, LLC. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
          <button className="hover:text-white transition-colors">English (US)</button>
          <button className="hover:text-white transition-colors">Cookie Consent</button>
        </div>
      </div>
    </footer>
  );
}
