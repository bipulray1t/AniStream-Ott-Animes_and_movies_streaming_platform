import React from 'react';
import Hero from '../components/Hero';
import CategoryRow from '../components/CategoryRow';
import { MOCK_ANIMES, CATEGORIES } from '../data/mockData';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      <Hero animes={MOCK_ANIMES.slice(0, 3)} />
      
      <div className="relative -mt-20 z-10">
        {CATEGORIES.map((category) => (
          <CategoryRow key={category.id} category={category} />
        ))}
      </div>

      {/* Featured Section */}
      <section className="px-4 md:px-12 py-16 bg-crunchy-gray/30">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter leading-none">
              Stream Anywhere, <br />
              <span className="text-crunchy-orange">Anytime.</span>
            </h2>
            <p className="text-crunchy-light text-lg max-w-md">
              Watch on your TV, laptop, phone, or tablet. Download your favorite shows and watch offline with Premium.
            </p>
            <button className="bg-crunchy-orange text-white px-8 py-4 rounded font-black uppercase tracking-widest hover:bg-crunchy-orange/90 transition-all transform hover:scale-105">
              Get Started Now
            </button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl shadow-crunchy-orange/10"
          >
            <img
              src="https://picsum.photos/seed/devices/800/450"
              alt="Devices"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-crunchy-dark/80 to-transparent flex items-center justify-center">
              <div className="w-20 h-20 bg-crunchy-orange rounded-full flex items-center justify-center animate-pulse">
                <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
