import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Plus, Star, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { Anime } from '../types';
import { Link } from 'react-router-dom';
import { useWatchlist } from '../context/WatchlistContext';

interface HeroProps {
  animes: Anime[];
}

export default function Hero({ animes }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % animes.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + animes.length) % animes.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, []);

  const currentAnime = animes[currentIndex];
  const inWatchlist = isInWatchlist(currentAnime.id);

  return (
    <section className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={currentAnime.banner}
              alt={currentAnime.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-crunchy-dark via-crunchy-dark/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-crunchy-dark via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full flex flex-col justify-center px-4 md:px-12 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-crunchy-orange text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-widest">
                  Featured
                </span>
                <div className="flex items-center gap-1 text-crunchy-orange">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-bold">{currentAnime.rating}</span>
                </div>
                <span className="text-crunchy-light text-sm">• {currentAnime.year}</span>
                <span className="text-crunchy-light text-sm">• {currentAnime.episodes} Episodes</span>
              </div>

              <h1 className="text-4xl md:text-7xl font-black mb-6 leading-tight tracking-tighter uppercase italic">
                {currentAnime.title}
              </h1>

              <p className="text-crunchy-light text-lg md:text-xl mb-8 line-clamp-3 max-w-2xl leading-relaxed">
                {currentAnime.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to={`/watch/${currentAnime.id}`}
                  className="flex items-center gap-2 bg-crunchy-orange hover:bg-crunchy-orange/90 text-white px-8 py-4 rounded font-black uppercase tracking-widest transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-crunchy-orange/20"
                >
                  <Play className="w-5 h-5 fill-current" />
                  Start Watching
                </Link>
                
                <button 
                  onClick={() => inWatchlist ? removeFromWatchlist(currentAnime.id) : addToWatchlist(currentAnime.id)}
                  className="flex items-center gap-2 bg-crunchy-gray hover:bg-crunchy-gray/80 text-white px-8 py-4 rounded font-black uppercase tracking-widest transition-all transform hover:scale-105 active:scale-95 border border-white/10"
                >
                  {inWatchlist ? <Check className="w-5 h-5 text-crunchy-orange" /> : <Plus className="w-5 h-5" />}
                  {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <div className="absolute bottom-12 left-4 md:left-12 flex items-center gap-4 z-20">
        <button
          onClick={prevSlide}
          className="p-3 bg-white/10 hover:bg-crunchy-orange text-white rounded-full transition-all border border-white/10"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="p-3 bg-white/10 hover:bg-crunchy-orange text-white rounded-full transition-all border border-white/10"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
        
        <div className="flex gap-2 ml-4">
          {animes.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 rounded-full transition-all ${i === currentIndex ? 'w-8 bg-crunchy-orange' : 'w-2 bg-white/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
