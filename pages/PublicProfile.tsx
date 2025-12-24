
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { User, Artwork } from '../types';
import { dbService } from '../services/dbService';
import { MasonryGrid } from '../components/MasonryGrid';

export const PublicProfile: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (username) {
      const foundUser = dbService.getUserByUsername(username);
      if (foundUser) {
        setUser(foundUser);
        setArtworks(dbService.getUserArtworks(foundUser.id));
      }
      setLoading(false);
    }
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-6xl font-serif font-bold text-gray-200 mb-6">404</h1>
        <h2 className="text-2xl font-bold mb-4">Artist Not Found</h2>
        <p className="text-gray-500 mb-8">This gallery might have been moved or archived.</p>
        <Link to="/" className="bg-black text-white px-8 py-3 rounded-full shadow-lg">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <header className="relative py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-2xl mb-8 relative">
            <img src={user.avatar || `https://picsum.photos/seed/${user.username}/400`} className="w-full h-full object-cover" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-3 tracking-tight">
            {user.username}
          </h1>
          <p className="text-gray-500 text-lg font-light mb-8 italic">"Exploring the intersection of pixels and soul."</p>
          
          <div className="flex gap-12 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-900">{artworks.length}</div>
              <div className="text-xs text-gray-400 uppercase tracking-widest">Creations</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{Math.floor(Math.random() * 500) + 50}</div>
              <div className="text-xs text-gray-400 uppercase tracking-widest">Collectors</div>
            </div>
          </div>

          <div className="mt-10 flex gap-4">
            <button className="bg-black text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-800 transition-all">Follow Artist</button>
            <button className="bg-white border border-gray-200 text-gray-600 px-8 py-3 rounded-full font-bold hover:bg-gray-50 transition-all">Contact</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-16 px-4">
        <div className="flex items-center gap-4 mb-12 border-b border-gray-100 pb-4">
          <h2 className="text-xl font-bold font-serif text-black border-b-2 border-black pb-4 -mb-[18px]">Collections</h2>
          <span className="text-gray-300 text-xl font-thin mb-4">|</span>
          <h2 className="text-xl font-bold font-serif text-gray-300 hover:text-gray-900 cursor-pointer pb-4 transition-colors">Archive</h2>
        </div>
        <MasonryGrid artworks={artworks} />
      </main>
    </div>
  );
};
