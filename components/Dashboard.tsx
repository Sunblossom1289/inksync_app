
import React, { useState } from 'react';
import { User, Article } from '../types';
import { Plus, Search, FileText, Users, Clock, ArrowRight } from 'lucide-react';

interface DashboardProps {
  user: User;
  articles: Article[];
  onCreate: (title: string) => void;
  onSelect: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, articles, onCreate, onSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const filteredArticles = articles.filter(a => 
    a.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-bold text-gray-800 tracking-tight">Welcome back, {user.name.split(' ')[0]}! 👋</h2>
          <p className="text-gray-500 mt-2">What amazing story will you share with the world today?</p>
        </div>
        
        <div className="flex gap-4">
          <div className="relative group flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-pink-400 transition-colors" size={20} />
            <input 
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white pl-10 pr-4 py-3 rounded-2xl border-none focus:ring-2 focus:ring-pink-200 shadow-sm transition-all"
            />
          </div>
          <button 
            onClick={() => setIsCreating(true)}
            className="bg-pink-500 text-white px-6 py-3 rounded-2xl font-bold hover:bg-pink-600 transition-all flex items-center gap-2 shadow-lg hover:shadow-pink-200 hover:-translate-y-1 active:translate-y-0"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">New Draft</span>
          </button>
        </div>
      </header>

      {isCreating && (
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-8 rounded-3xl border-2 border-dashed border-pink-200 animate-in zoom-in-95 duration-300">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Start your next big idea</h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              autoFocus
              type="text" 
              placeholder="Enter a catchy title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onCreate(newTitle)}
              className="flex-1 px-6 py-4 rounded-2xl border-none shadow-sm focus:ring-2 focus:ring-pink-400"
            />
            <div className="flex gap-2">
              <button 
                onClick={() => { onCreate(newTitle); setIsCreating(false); setNewTitle(''); }}
                className="flex-1 sm:flex-none bg-pink-500 text-white px-8 py-4 rounded-2xl font-bold hover:bg-pink-600 transition-all"
              >
                Create
              </button>
              <button 
                onClick={() => setIsCreating(false)}
                className="flex-1 sm:flex-none bg-white text-gray-400 px-6 py-4 rounded-2xl font-bold hover:bg-gray-50 border border-gray-100"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.length === 0 ? (
          <div className="col-span-full py-20 text-center">
            <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-gray-50">
              <FileText size={32} className="text-gray-200" />
            </div>
            <p className="text-gray-400 font-medium">No articles found. Time to write one!</p>
          </div>
        ) : (
          filteredArticles.map(article => (
            <div 
              key={article.id}
              onClick={() => onSelect(article.id)}
              className="group bg-white p-6 rounded-[2.5rem] border border-gray-50 shadow-sm hover:shadow-xl hover:shadow-pink-100/30 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between min-h-[220px]"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-pink-50 rounded-full group-hover:scale-150 transition-transform duration-700 -z-0" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-2">
                    {article.authorId === user.id ? (
                      <span className="bg-pink-100 text-pink-600 text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full">Owner</span>
                    ) : (
                      <span className="bg-blue-100 text-blue-600 text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full">Collaborator</span>
                    )}
                    <span className="bg-gray-100 text-gray-500 text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full">{article.status}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 line-clamp-2 group-hover:text-pink-600 transition-colors mb-2">
                  {article.title || 'Untitled'}
                </h3>
              </div>

              <div className="relative z-10 flex items-center justify-between pt-4 border-t border-gray-50">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <img src={user.avatar} className="w-8 h-8 rounded-full border-2 border-white" alt="author" />
                    {article.coAuthors.length > 0 && (
                      <div className="w-8 h-8 rounded-full bg-pink-400 border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">
                        +{article.coAuthors.length}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 flex items-center gap-1 font-bold">
                      <Clock size={10} />
                      {new Date(article.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <ArrowRight className="text-gray-300 group-hover:text-pink-400 group-hover:translate-x-2 transition-all" size={20} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
