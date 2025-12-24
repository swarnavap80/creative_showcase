
export interface User {
  id: string;
  username: string;
  email: string;
  password?: string;
  bio?: string;
  avatar?: string;
  joinedAt: number;
}

export interface Artwork {
  id: string;
  userId: string;
  username: string;
  imageUrl: string;
  title: string;
  description: string;
  tags: string[];
  createdAt: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
