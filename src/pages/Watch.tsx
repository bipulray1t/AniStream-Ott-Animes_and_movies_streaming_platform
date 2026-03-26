import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_ANIMES } from '../data/mockData';
import { Play, Plus, Star, MessageSquare, Share2, ThumbsUp, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Anime } from '../types';
import { useWatchlist } from '../context/WatchlistContext';
import { cn } from '../lib/utils';

export default function Watch() {
  const { id } = useParams();
  const [anime, setAnime] = useState<Anime | null>(null);
  const { addToWatchlist, removeFromWatchlist, isInWatchlist, toggleLike, isLiked } = useWatchlist();
  const [showShareToast, setShowShareToast] = useState(false);

  useEffect(() => {
    const found = MOCK_ANIMES.find(a => a.id === id);
    if (found) setAnime(found);
    window.scrollTo(0, 0);
  }, [id]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowShareToast(true);
    setTimeout(() => setShowShareToast(false), 3000);
  };

  if (!anime) return <div className="h-screen flex items-center justify-center">Loading...</div>;

  const inWatchlist = isInWatchlist(anime.id);
  const liked = isLiked(anime.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 min-h-screen"
    >
      {/* Video Player Section */}
      <div className="w-full bg-black aspect-video max-h-[70vh] relative group">
        <img
          src={anime.banner}
          alt={anime.title}
          className="w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="w-24 h-24 bg-crunchy-orange rounded-full flex items-center justify-center transform transition-transform group-hover:scale-110 shadow-2xl shadow-crunchy-orange/40">
            <Play className="w-10 h-10 text-white fill-current ml-2" />
          </button>
        </div>
        
        {/* Player Controls Mock */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-full h-1 bg-white/20 rounded-full mb-4 overflow-hidden">
            <div className="w-1/3 h-full bg-crunchy-orange" />
          </div>
          <div className="flex items-center justify-between text-sm font-bold uppercase tracking-widest">
            <div className="flex items-center gap-4">
              <span>04:20 / 24:00</span>
              <span>S1 E1: The Beginning</span>
            </div>
            <div className="flex items-center gap-4">
              <button>Subtitles</button>
              <button>Settings</button>
              <button>Fullscreen</button>
            </div>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <h1 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter">
                {anime.title}
              </h1>
              <div className="flex items-center gap-1 text-crunchy-orange bg-crunchy-orange/10 px-3 py-1 rounded-full">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-bold">{anime.rating}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {anime.genres.map(genre => (
                <span key={genre} className="bg-crunchy-gray px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-crunchy-light border border-white/5">
                  {genre}
                </span>
              ))}
            </div>

            <p className="text-crunchy-light text-lg leading-relaxed">
              {anime.description}
            </p>
          </div>

          <div className="flex items-center gap-6 py-6 border-y border-white/5 relative">
            <button 
              onClick={() => toggleLike(anime.id)}
              className={cn(
                "flex items-center gap-2 transition-colors",
                liked ? "text-crunchy-orange" : "hover:text-crunchy-orange"
              )}
            >
              <ThumbsUp className={cn("w-5 h-5", liked && "fill-current")} />
              <span className="font-bold uppercase text-sm tracking-widest">{liked ? 'Liked' : 'Like'}</span>
            </button>
            <button 
              onClick={handleShare}
              className="flex items-center gap-2 hover:text-crunchy-orange transition-colors"
            >
              <Share2 className="w-5 h-5" />
              <span className="font-bold uppercase text-sm tracking-widest">Share</span>
            </button>
            <button 
              onClick={() => inWatchlist ? removeFromWatchlist(anime.id) : addToWatchlist(anime.id)}
              className={cn(
                "flex items-center gap-2 transition-colors",
                inWatchlist ? "text-crunchy-orange" : "hover:text-crunchy-orange"
              )}
            >
              {inWatchlist ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              <span className="font-bold uppercase text-sm tracking-widest">{inWatchlist ? 'In Watchlist' : 'Watchlist'}</span>
            </button>

            <AnimatePresence>
              {showShareToast && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute -top-12 left-0 bg-crunchy-orange text-white px-4 py-2 rounded text-xs font-bold uppercase tracking-widest shadow-lg"
                >
                  Link copied to clipboard!
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Episodes List */}
          <div className="space-y-4">
            <h2 className="text-xl font-black uppercase italic tracking-tighter border-l-4 border-crunchy-orange pl-4 mb-6">
              Episodes
            </h2>
            {[1, 2, 3, 4, 5].map(ep => (
              <div key={ep} className="flex gap-4 p-4 bg-crunchy-gray/30 rounded-lg hover:bg-crunchy-gray transition-colors cursor-pointer group">
                <div className="w-40 aspect-video rounded overflow-hidden relative flex-shrink-0">
                  <img src={anime.thumbnail} className="w-full h-full object-cover opacity-60" alt="" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-8 h-8 text-white fill-current" />
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-crunchy-orange text-xs font-bold uppercase tracking-widest mb-1">Episode {ep}</span>
                  <h4 className="font-bold text-lg mb-1">Title of the episode {ep}</h4>
                  <p className="text-crunchy-light text-sm line-clamp-1">Brief summary of what happens in this episode of {anime.title}...</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="bg-crunchy-gray p-6 rounded-xl border border-white/5">
            <h3 className="text-lg font-black uppercase italic tracking-tighter mb-4">More Like This</h3>
            <div className="space-y-4">
              {MOCK_ANIMES.filter(a => a.id !== anime.id).slice(0, 4).map(related => (
                <Link key={related.id} to={`/watch/${related.id}`} className="flex gap-3 group">
                  <div className="w-20 aspect-[2/3] rounded overflow-hidden flex-shrink-0">
                    <img src={related.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="font-bold text-sm line-clamp-2 group-hover:text-crunchy-orange transition-colors">{related.title}</h4>
                    <span className="text-crunchy-light text-[10px] uppercase font-bold tracking-widest mt-1">{related.category}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-crunchy-orange/10 p-6 rounded-xl border border-crunchy-orange/20">
            <h3 className="text-lg font-black uppercase italic tracking-tighter mb-2 text-crunchy-orange">Go Premium</h3>
            <p className="text-sm text-crunchy-light mb-4">Get ad-free access to thousands of episodes and new simulcasts!</p>
            <button className="w-full bg-crunchy-orange text-white py-3 rounded font-black uppercase tracking-widest hover:bg-crunchy-orange/90 transition-colors">
              Try Free Trial
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
