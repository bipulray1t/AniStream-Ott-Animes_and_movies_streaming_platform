import React, { useState } from 'react';
import { MOCK_ANIMES } from '../data/mockData';
import AnimeCard from '../components/AnimeCard';
import { motion, AnimatePresence } from 'motion/react';
import { Filter } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Browse() {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const genres = Array.from(new Set(MOCK_ANIMES.flatMap(a => a.genres)));

  const filteredAnimes = selectedGenre 
    ? MOCK_ANIMES.filter(a => a.genres.includes(selectedGenre))
    : MOCK_ANIMES;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 px-4 md:px-12 min-h-screen"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <h1 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter">
          Browse <span className="text-crunchy-orange">{selectedGenre || 'All Anime'}</span>
        </h1>
        
        <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
          <button 
            onClick={() => setSelectedGenre(null)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all",
              !selectedGenre ? "bg-crunchy-orange text-white" : "bg-crunchy-gray text-crunchy-light hover:bg-white/10"
            )}
          >
            <Filter className="w-3 h-3" />
            All Genres
          </button>
          {genres.map(genre => (
            <button 
              key={genre} 
              onClick={() => setSelectedGenre(genre)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all",
                selectedGenre === genre ? "bg-crunchy-orange text-white" : "bg-crunchy-gray text-crunchy-light hover:bg-white/10"
              )}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredAnimes.map((anime, index) => (
            <motion.div
              key={anime.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <AnimeCard anime={anime} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
