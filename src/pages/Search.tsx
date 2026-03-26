import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MOCK_ANIMES } from '../data/mockData';
import AnimeCard from '../components/AnimeCard';
import { motion } from 'motion/react';
import { Search as SearchIcon } from 'lucide-react';

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState(MOCK_ANIMES);

  useEffect(() => {
    const filtered = MOCK_ANIMES.filter(anime => 
      anime.title.toLowerCase().includes(query.toLowerCase()) ||
      anime.genres.some(g => g.toLowerCase().includes(query.toLowerCase()))
    );
    setResults(filtered);
  }, [query]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 px-4 md:px-12 min-h-screen"
    >
      <div className="flex items-center gap-4 mb-12">
        <SearchIcon className="w-8 h-8 text-crunchy-orange" />
        <h1 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter">
          Results for: <span className="text-crunchy-orange">"{query}"</span>
        </h1>
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {results.map((anime, index) => (
            <motion.div
              key={anime.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <AnimeCard anime={anime} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 bg-crunchy-gray rounded-full flex items-center justify-center mb-6">
            <SearchIcon className="w-10 h-10 text-crunchy-light" />
          </div>
          <h2 className="text-2xl font-black uppercase italic tracking-tighter mb-2">No results found</h2>
          <p className="text-crunchy-light max-w-md">
            We couldn't find any anime matching your search. Try different keywords or browse our popular categories.
          </p>
        </div>
      )}
    </motion.div>
  );
}
