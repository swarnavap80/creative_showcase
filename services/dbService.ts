
import { User, Artwork } from '../types';

const USERS_KEY = 'cs_users';
const ARTWORKS_KEY = 'cs_artworks';

export const dbService = {
  getUsers: (): User[] => {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveUser: (user: User) => {
    const users = dbService.getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  getUserByUsername: (username: string): User | undefined => {
    return dbService.getUsers().find(u => u.username.toLowerCase() === username.toLowerCase());
  },

  getArtworks: (): Artwork[] => {
    const data = localStorage.getItem(ARTWORKS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveArtwork: (artwork: Artwork) => {
    const artworks = dbService.getArtworks();
    artworks.unshift(artwork); // Newest first
    localStorage.setItem(ARTWORKS_KEY, JSON.stringify(artworks));
  },

  getUserArtworks: (userId: string): Artwork[] => {
    return dbService.getArtworks().filter(a => a.userId === userId);
  },

  getRandomArtworks: (count: number): Artwork[] => {
    const artworks = dbService.getArtworks();
    return [...artworks].sort(() => 0.5 - Math.random()).slice(0, count);
  }
};
