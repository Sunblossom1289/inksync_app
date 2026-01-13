
import React, { useState, useEffect } from 'react';
import { User, Article, Invitation } from './types';
import Dashboard from './components/Dashboard';
import ArticleEditor from './components/ArticleEditor';
import LandingPage from './components/LandingPage';
import Navigation from './components/Navigation';

// Mock Users
const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Daisy Miller', email: 'daisy@cute.com', avatar: 'https://picsum.photos/seed/daisy/100', color: '#ffafcc' },
  { id: 'u2', name: 'Oliver Twist', email: 'oliver@cute.com', avatar: 'https://picsum.photos/seed/oliver/100', color: '#a2d2ff' },
  { id: 'u3', name: 'Mochi Bear', email: 'mochi@cute.com', avatar: 'https://picsum.photos/seed/mochi/100', color: '#bde0fe' },
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);

  // Load Data
  useEffect(() => {
    const savedArticles = localStorage.getItem('cowrite_articles');
    const savedInvites = localStorage.getItem('cowrite_invites');
    const savedUser = localStorage.getItem('cowrite_user');

    if (savedArticles) setArticles(JSON.parse(savedArticles));
    if (savedInvites) setInvitations(JSON.parse(savedInvites));
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
  }, []);

  // Persist Data
  useEffect(() => {
    localStorage.setItem('cowrite_articles', JSON.stringify(articles));
    localStorage.setItem('cowrite_invites', JSON.stringify(invitations));
    if (currentUser) localStorage.setItem('cowrite_user', JSON.stringify(currentUser));
  }, [articles, invitations, currentUser]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('cowrite_user');
  };

  const createArticle = (title: string) => {
    if (!currentUser) return;
    const newArticle: Article = {
      id: Math.random().toString(36).substr(2, 9),
      title: title || 'Untitled Masterpiece',
      content: '',
      authorId: currentUser.id,
      coAuthors: [],
      status: 'draft',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setArticles([...articles, newArticle]);
    setActiveArticleId(newArticle.id);
  };

  const sendInvitation = (articleId: string, toUserId: string) => {
    if (!currentUser) return;
    const article = articles.find(a => a.id === articleId);
    if (!article) return;

    const newInvite: Invitation = {
      id: Math.random().toString(36).substr(2, 9),
      articleId,
      articleTitle: article.title,
      fromUserId: currentUser.id,
      fromUserName: currentUser.name,
      toUserId,
      status: 'pending',
      timestamp: Date.now(),
    };
    setInvitations([...invitations, newInvite]);
  };

  const handleInviteResponse = (inviteId: string, status: 'accepted' | 'rejected') => {
    setInvitations(prev => prev.map(inv => {
      if (inv.id === inviteId) {
        if (status === 'accepted') {
          // Update the article co-authors
          setArticles(arts => arts.map(art => {
            if (art.id === inv.articleId) {
              return { ...art, coAuthors: [...new Set([...art.coAuthors, inv.toUserId])] };
            }
            return art;
          }));
        }
        return { ...inv, status };
      }
      return inv;
    }));
  };

  const updateArticleContent = (id: string, content: string) => {
    setArticles(prev => prev.map(art => art.id === id ? { ...art, content, updatedAt: Date.now() } : art));
  };

  if (!currentUser) {
    return <LandingPage onLogin={handleLogin} users={MOCK_USERS} />;
  }

  const activeArticle = articles.find(a => a.id === activeArticleId);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navigation 
        user={currentUser} 
        onLogout={handleLogout} 
        invitations={invitations.filter(i => i.toUserId === currentUser.id && i.status === 'pending')}
        onResponse={handleInviteResponse}
        onBackToDashboard={() => setActiveArticleId(null)}
      />
      
      <main className="flex-1 container mx-auto p-4 md:p-8">
        {activeArticleId && activeArticle ? (
          <ArticleEditor 
            article={activeArticle} 
            onUpdate={updateArticleContent} 
            user={currentUser} 
            allUsers={MOCK_USERS}
            onInvite={sendInvitation}
            onClose={() => setActiveArticleId(null)}
          />
        ) : (
          <Dashboard 
            user={currentUser} 
            articles={articles.filter(a => a.authorId === currentUser.id || a.coAuthors.includes(currentUser.id))} 
            onCreate={createArticle}
            onSelect={setActiveArticleId}
          />
        )}
      </main>

      <footer className="p-4 text-center text-gray-400 text-sm">
        Built with ❤️ for collaborative dreamers
      </footer>
    </div>
  );
};

export default App;
