import React from 'react';
import { motion } from 'motion/react';
import { Play, Plus, Star, Crown, Check } from 'lucide-react';
import { Anime } from '../types';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

import { useWatchlist } from '../context/WatchlistContext';

interface AnimeCardProps {
  anime: Anime;
}

export default function AnimeCard({ anime }: AnimeCardProps) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const inWatchlist = isInWatchlist(anime.id);

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative flex-shrink-0 w-[200px] md:w-[240px] aspect-[2/3] rounded-lg overflow-hidden bg-crunchy-gray cursor-pointer"
    >
      <Link to={`/watch/${anime.id}`}>
        <img
          src={anime.thumbnail}
          alt={anime.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

        {/* Premium Badge */}
        {anime.isPremium && (
          <div className="absolute top-2 left-2 bg-crunchy-orange p-1 rounded shadow-lg">
            <Crown className="w-3 h-3 text-white fill-current" />
          </div>
        )}

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform">
          <h3 className="text-sm md:text-base font-bold line-clamp-2 mb-1 group-hover:text-crunchy-orange transition-colors">
            {anime.title}
          </h3>
          
          <div className="flex items-center gap-2 text-[10px] md:text-xs text-crunchy-light">
            <div className="flex items-center gap-0.5 text-crunchy-orange">
              <Star className="w-3 h-3 fill-current" />
              <span>{anime.rating}</span>
            </div>
            <span>•</span>
            <span>{anime.year}</span>
            <span>•</span>
            <span>{anime.episodes} Eps</span>
          </div>

          <div className="mt-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="bg-white text-black p-2 rounded-full hover:bg-crunchy-orange hover:text-white transition-colors">
              <Play className="w-3 h-3 fill-current" />
            </button>
            <button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                inWatchlist ? removeFromWatchlist(anime.id) : addToWatchlist(anime.id);
              }}
              className={cn(
                "p-2 rounded-full border transition-colors",
                inWatchlist ? "bg-crunchy-orange text-white border-crunchy-orange" : "bg-crunchy-gray text-white border-white/20 hover:border-crunchy-orange"
              )}
            >
              {inWatchlist ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
