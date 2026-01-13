
export type UserRole = 'author' | 'co-author' | 'viewer';

export interface User {
  id: string;
  name: string;
  avatar: string;
  email: string;
  color: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  authorId: string;
  coAuthors: string[]; // IDs of co-authors
  status: 'draft' | 'published';
  createdAt: number;
  updatedAt: number;
}

export interface Invitation {
  id: string;
  articleId: string;
  articleTitle: string;
  fromUserId: string;
  fromUserName: string;
  toUserId: string;
  status: 'pending' | 'accepted' | 'rejected';
  timestamp: number;
}

export interface Presence {
  userId: string;
  userName: string;
  color: string;
  cursorPosition?: number;
}
