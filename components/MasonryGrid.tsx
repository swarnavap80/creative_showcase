
import React from 'react';
import { Artwork } from '../types';
import { Link } from 'react-router-dom';

interface MasonryGridProps {
  artworks: Artwork[];
}

export const MasonryGrid: React.FC<MasonryGridProps> = ({ artworks }) => {
  if (artworks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <i className="fa-solid fa-cloud-moon text-5xl mb-4"></i>
        <p className="text-xl">The gallery is currently empty.</p>
      </div>
    );
  }

  return (
    <div className="masonry-grid px-4">
      {artworks.map((art) => (
        <div key={art.id} className="masonry-item group relative overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-all duration-300">
          <img 
            src={art.imageUrl} 
            alt={art.title} 
            className="w-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
            <h3 className="text-lg font-bold font-serif mb-1">{art.title}</h3>
            <p className="text-xs text-gray-300 mb-3 line-clamp-2">{art.description}</p>
            <div className="flex items-center justify-between">
              <Link to={`/profile/${art.username}`} className="text-xs hover:underline flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center text-[8px]">
                  {art.username.charAt(0).toUpperCase()}
                </div>
                @{art.username}
              </Link>
              <div className="flex gap-1">
                {art.tags.slice(0, 2).map(tag => (
                  <span key={tag} className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full">#{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
