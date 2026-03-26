export interface Anime {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  banner: string;
  category: string;
  rating: number;
  year: number;
  episodes: number;
  genres: string[];
  isPremium?: boolean;
}

export interface Category {
  id: string;
  title: string;
  animes: Anime[];
}
