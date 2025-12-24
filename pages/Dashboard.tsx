
import React, { useState, useEffect } from 'react';
import { User, Artwork } from '../types';
import { dbService } from '../services/dbService';
import { geminiService } from '../services/geminiService';
import { MasonryGrid } from '../components/MasonryGrid';

interface DashboardProps {
  user: User;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  
  // Form state
  const [preview, setPreview] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<string[]>([]);

  useEffect(() => {
    setArtworks(dbService.getUserArtworks(user.id));
  }, [user.id]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      setPreview(base64);
      setAnalyzing(true);
      
      // AI Analysis
      const analysis = await geminiService.analyzeImage(base64);
      setTitle(analysis.title);
      setDescription(analysis.description);
      setTags(analysis.tags);
      setAnalyzing(false);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!preview) return;

    setIsUploading(true);
    const newArt: Artwork = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      username: user.username,
      imageUrl: preview,
      title: title || 'Untitled',
      description: description || 'No description provided.',
      tags: tags,
      createdAt: Date.now()
    };

    setTimeout(() => {
      dbService.saveArtwork(newArt);
      setArtworks([newArt, ...artworks]);
      setIsUploading(false);
      setShowUploadModal(false);
      resetForm();
    }, 1000);
  };

  const resetForm = () => {
    setPreview(null);
    setTitle('');
    setDescription('');
    setTags([]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2">My Studio</h1>
          <p className="text-gray-500">Welcome back, {user.username}. What are you adding today?</p>
        </div>
        <button 
          onClick={() => setShowUploadModal(true)}
          className="bg-black text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-2xl transition-all flex items-center gap-2 w-fit"
        >
          <i className="fa-solid fa-plus"></i> New Creation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <div className="glass p-6 rounded-2xl border border-gray-100 sticky top-24">
            <div className="flex flex-col items-center mb-8">
              <div className="w-24 h-24 rounded-full bg-black flex items-center justify-center text-white text-4xl font-bold mb-4 overflow-hidden border-4 border-white shadow-xl">
                {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : user.username.charAt(0).toUpperCase()}
              </div>
              <h3 className="font-serif font-bold text-xl">@{user.username}</h3>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">Digital Creator</p>
            </div>
            
            <div className="space-y-4 pt-6 border-t border-gray-100">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total Artworks</span>
                <span className="font-bold">{artworks.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Member Since</span>
                <span className="font-bold">{new Date(user.joinedAt).getFullYear()}</span>
              </div>
              <div className="pt-4">
                 <button className="w-full text-sm text-gray-600 border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                    Edit Profile
                 </button>
              </div>
            </div>
          </div>
        </aside>

        <main className="md:col-span-3">
          <MasonryGrid artworks={artworks} />
        </main>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !isUploading && setShowUploadModal(false)}></div>
          <div className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="text-xl font-serif font-bold">New Showcase</h3>
              <button onClick={() => setShowUploadModal(false)} className="text-gray-400 hover:text-black transition-colors"><i className="fa-solid fa-xmark text-xl"></i></button>
            </div>
            
            <form onSubmit={handleUpload} className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="aspect-square bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center overflow-hidden relative group">
                    {preview ? (
                      <>
                        <img src={preview} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <label className="cursor-pointer bg-white text-black px-4 py-2 rounded-full text-sm font-bold shadow-lg">Change Photo</label>
                        </div>
                      </>
                    ) : (
                      <div className="text-center p-6">
                        <i className="fa-solid fa-camera-retro text-4xl text-gray-300 mb-4"></i>
                        <p className="text-sm text-gray-500">Drag & drop or <span className="text-indigo-600 font-bold">browse</span></p>
                      </div>
                    )}
                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={handleFileChange} />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Title</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        required 
                        value={title} 
                        onChange={e => setTitle(e.target.value)}
                        placeholder={analyzing ? "AI is thinking..." : "Catchy title..."}
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black transition-all"
                      />
                      {analyzing && <i className="fa-solid fa-sparkles text-indigo-500 absolute right-4 top-1/2 -translate-y-1/2 animate-pulse"></i>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Description</label>
                    <textarea 
                      rows={3} 
                      value={description} 
                      onChange={e => setDescription(e.target.value)}
                      placeholder="Share the story behind this piece..."
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black transition-all resize-none"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Tags</label>
                    <div className="flex flex-wrap gap-2">
                       {tags.map((tag, i) => (
                         <span key={i} className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full border border-indigo-100">#{tag}</span>
                       ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex gap-4">
                <button 
                  type="submit" 
                  disabled={!preview || isUploading || analyzing}
                  className="flex-grow bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 shadow-xl disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                >
                  {isUploading ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-cloud-arrow-up"></i> Publish Showcase</>}
                </button>
              </div>
              <p className="text-[10px] text-gray-400 mt-4 text-center">AI analysis powered by Gemini for artistic enhancements.</p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
