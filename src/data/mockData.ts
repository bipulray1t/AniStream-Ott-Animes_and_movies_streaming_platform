import { Anime, Category } from '../types';

export const MOCK_ANIMES: Anime[] = [
  {
    id: '1',
    title: 'Shadow of the Blade',
    description: 'In a world where shadows come to life, one warrior must master the art of the blade to save his village from an ancient curse.',
    thumbnail: 'https://picsum.photos/seed/anime1/400/600',
    banner: 'https://picsum.photos/seed/anime1-banner/1920/1080',
    category: 'Action',
    rating: 4.8,
    year: 2024,
    episodes: 24,
    genres: ['Action', 'Fantasy', 'Adventure'],
    isPremium: true
  },
  {
    id: '2',
    title: 'Cyber Neon: 2077',
    description: 'A hacker discovers a secret that could bring down the mega-corporations ruling the neon-lit streets of Neo-Tokyo.',
    thumbnail: 'https://picsum.photos/seed/anime2/400/600',
    banner: 'https://picsum.photos/seed/anime2-banner/1920/1080',
    category: 'Sci-Fi',
    rating: 4.5,
    year: 2023,
    episodes: 12,
    genres: ['Sci-Fi', 'Cyberpunk', 'Thriller'],
    isPremium: false
  },
  {
    id: '3',
    title: 'Spirit Bound',
    description: 'A young girl discovers she can communicate with spirits and must help them find peace before the spirit world collapses.',
    thumbnail: 'https://picsum.photos/seed/anime3/400/600',
    banner: 'https://picsum.photos/seed/anime3-banner/1920/1080',
    category: 'Supernatural',
    rating: 4.9,
    year: 2024,
    episodes: 26,
    genres: ['Supernatural', 'Drama', 'Mystery'],
    isPremium: true
  },
  {
    id: '4',
    title: 'High School Magic',
    description: 'At a school for the magically gifted, a student with no powers discovers a unique ability that changes everything.',
    thumbnail: 'https://picsum.photos/seed/anime4/400/600',
    banner: 'https://picsum.photos/seed/anime4-banner/1920/1080',
    category: 'School',
    rating: 4.2,
    year: 2023,
    episodes: 13,
    genres: ['Comedy', 'Magic', 'School'],
    isPremium: false
  },
  {
    id: '5',
    title: 'Ocean Drifters',
    description: 'A crew of sky-pirates explores the vast floating islands of the upper atmosphere in search of legendary treasure.',
    thumbnail: 'https://picsum.photos/seed/anime5/400/600',
    banner: 'https://picsum.photos/seed/anime5-banner/1920/1080',
    category: 'Adventure',
    rating: 4.7,
    year: 2024,
    episodes: 24,
    genres: ['Adventure', 'Steampunk', 'Action'],
    isPremium: true
  },
  {
    id: '6',
    title: 'Mecha Vanguard',
    description: 'Humanity\'s last stand against alien invaders depends on a group of young pilots and their experimental giant robots.',
    thumbnail: 'https://picsum.photos/seed/anime6/400/600',
    banner: 'https://picsum.photos/seed/anime6-banner/1920/1080',
    category: 'Mecha',
    rating: 4.4,
    year: 2023,
    episodes: 50,
    genres: ['Mecha', 'Sci-Fi', 'War'],
    isPremium: false
  }
];

export const CATEGORIES: Category[] = [
  { id: 'cat1', title: 'Trending Now', animes: MOCK_ANIMES.slice(0, 4) },
  { id: 'cat2', title: 'New Releases', animes: MOCK_ANIMES.slice(2, 6) },
  { id: 'cat3', title: 'Action Packed', animes: [MOCK_ANIMES[0], MOCK_ANIMES[4], MOCK_ANIMES[5]] },
  { id: 'cat4', title: 'Supernatural & Mystery', animes: [MOCK_ANIMES[2], MOCK_ANIMES[3]] }
];
