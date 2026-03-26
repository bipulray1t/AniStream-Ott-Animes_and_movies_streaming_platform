import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AnimeCard from './AnimeCard';
import { Category } from '../types';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface CategoryRowProps {
  category: Category;
}

export default function CategoryRow({ category }: CategoryRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="py-8 px-4 md:px-12 group/row">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter border-l-4 border-crunchy-orange pl-4">
          {category.title}
        </h2>
        <Link 
          to="/browse"
          className="text-crunchy-orange text-sm font-bold hover:underline uppercase tracking-widest"
        >
          View All
        </Link>
      </div>

      <div className="relative">
        {/* Scroll Buttons */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-2 bg-crunchy-orange text-white rounded-full opacity-0 group-hover/row:opacity-100 transition-opacity shadow-xl hidden md:block"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-2 bg-crunchy-orange text-white rounded-full opacity-0 group-hover/row:opacity-100 transition-opacity shadow-xl hidden md:block"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Cards Container */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {category.animes.map((anime, index) => (
            <motion.div
              key={anime.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="snap-start"
            >
              <AnimeCard anime={anime} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
