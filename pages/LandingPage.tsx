
import React, { useEffect, useState } from 'react';
import { MasonryGrid } from '../components/MasonryGrid';
import { dbService } from '../services/dbService';
import { Artwork } from '../types';
import { Link } from 'react-router-dom';

export const LandingPage: React.FC = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);

  useEffect(() => {
    // Load some random artworks to showcase
    setArtworks(dbService.getRandomArtworks(15));
  }, []);

  return (
    <div className="pb-20">
      <div className="relative h-[500px] overflow-hidden bg-gray-900 flex items-center justify-center">
        <div className="absolute inset-0 opacity-40">
           <img src="https://picsum.photos/1920/1080?grayscale&blur=2" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-serif text-white font-bold mb-6 tracking-tight">
            Curate Your <span className="italic text-indigo-400">Creative</span> Legacy
          </h1>
          <p className="text-gray-200 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto font-light">
            The minimal digital sanctuary for artists to archive their masterpieces and share their vision with the world.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup" className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-all shadow-xl hover:-translate-y-1">
              Start Your Gallery
            </Link>
            <a href="#discover" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/30 text-white font-medium rounded-full hover:bg-white/10 transition-all">
              Discover Artists
            </a>
          </div>
        </div>
      </div>

      <div id="discover" className="max-w-7xl mx-auto pt-20 px-4">
        <div className="flex items-end justify-between mb-12 border-b border-gray-100 pb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">Editor's Picks</h2>
            <p className="text-gray-500">Selected masterpieces from our growing creative community.</p>
          </div>
          <div className="hidden md:flex gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><i className="fa-solid fa-arrow-left"></i></button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><i className="fa-solid fa-arrow-right"></i></button>
          </div>
        </div>
        <MasonryGrid artworks={artworks} />
      </div>
    </div>
  );
};
