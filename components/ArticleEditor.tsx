
import React, { useState, useEffect, useRef } from 'react';
import { Article, User, Presence } from '../types';
import { getWritingAssistance, suggestCollaborators } from '../services/geminiService';
import { Save, Send, Sparkles, UserPlus, X, ChevronLeft, Eye, Edit3, Trash2 } from 'lucide-react';

interface ArticleEditorProps {
  article: Article;
  user: User;
  allUsers: User[];
  onUpdate: (id: string, content: string) => void;
  onInvite: (articleId: string, userId: string) => void;
  onClose: () => void;
}

const ArticleEditor: React.FC<ArticleEditorProps> = ({ article, user, allUsers, onUpdate, onInvite, onClose }) => {
  const [content, setContent] = useState(article.content);
  const [isSaving, setIsSaving] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [simulatedPresences, setSimulatedPresences] = useState<Presence[]>([]);

  // Simulation: Adding other cursors
  useEffect(() => {
    if (article.coAuthors.length > 0) {
      const peers = allUsers
        .filter(u => article.coAuthors.includes(u.id))
        .map(u => ({ userId: u.id, userName: u.name, color: u.color }));
      setSimulatedPresences(peers);
    }
  }, [article.coAuthors, allUsers]);

  const handleSave = () => {
    setIsSaving(true);
    onUpdate(article.id, content);
    setTimeout(() => setIsSaving(false), 1000);
  };

  const askAi = async (task: string) => {
    setIsAiLoading(true);
    const result = await getWritingAssistance(article.title, content, task);
    setAiSuggestion(result);
    setIsAiLoading(false);
  };

  const useAiSuggestion = () => {
    if (aiSuggestion) {
      const newContent = content + '\n\n' + aiSuggestion;
      setContent(newContent);
      setAiSuggestion(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in slide-in-from-bottom-8 duration-500">
      <div className="flex items-center justify-between">
        <button 
          onClick={onClose}
          className="flex items-center gap-2 text-gray-500 hover:text-pink-500 transition-colors font-bold"
        >
          <ChevronLeft size={20} />
          Back
        </button>

        <div className="flex items-center gap-2 bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
          <button 
            onClick={() => setActiveTab('edit')}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'edit' ? 'bg-pink-500 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <Edit3 size={16} />
            Editor
          </button>
          <button 
            onClick={() => setActiveTab('preview')}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'preview' ? 'bg-pink-500 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            <Eye size={16} />
            Preview
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
             <div className="relative group">
                <img src={user.avatar} className="w-10 h-10 rounded-full border-4 border-white ring-2 ring-pink-500" alt="me" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
             </div>
             {simulatedPresences.map(p => (
               <div key={p.userId} className="relative group hover:z-20">
                  <img src={`https://picsum.photos/seed/${p.userId}/100`} className="w-10 h-10 rounded-full border-4 border-white ring-2 grayscale hover:grayscale-0 transition-all cursor-help" style={{ ringColor: p.color } as any} alt={p.userName} />
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {p.userName} is editing
                  </div>
               </div>
             ))}
             <button 
               onClick={() => setShowInviteModal(true)}
               className="w-10 h-10 rounded-full bg-gray-100 border-4 border-white flex items-center justify-center text-gray-400 hover:bg-pink-100 hover:text-pink-500 transition-all shadow-sm"
             >
               <UserPlus size={18} />
             </button>
          </div>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className={`px-6 py-2.5 rounded-2xl font-bold flex items-center gap-2 transition-all ${isSaving ? 'bg-gray-100 text-gray-400' : 'bg-white text-pink-600 hover:bg-pink-50 border border-pink-100 shadow-sm'}`}
          >
            {isSaving ? <span className="animate-spin text-lg">◌</span> : <Save size={20} />}
            {isSaving ? 'Saving...' : 'Save Draft'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr,320px] gap-6">
        <div className="space-y-4">
          <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 min-h-[70vh]">
            {activeTab === 'edit' ? (
              <div className="space-y-6">
                <h1 className="text-4xl font-black text-gray-800 border-none focus:ring-0 w-full outline-none placeholder-gray-200" contentEditable={false}>
                  {article.title}
                </h1>
                <textarea 
                  placeholder="Once upon a time..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full min-h-[500px] text-lg text-gray-700 resize-none border-none focus:ring-0 outline-none leading-relaxed placeholder-gray-300"
                />
              </div>
            ) : (
              <div className="prose prose-pink max-w-none">
                <h1 className="text-4xl font-black text-gray-800 mb-8">{article.title}</h1>
                <div className="whitespace-pre-wrap text-lg text-gray-700 leading-relaxed">
                  {content || "Start writing to see the preview! ✨"}
                </div>
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 sticky top-28">
            <div className="flex items-center gap-2 mb-4 text-purple-600">
              <Sparkles size={20} />
              <h3 className="font-bold">AI Companion</h3>
            </div>
            
            <div className="space-y-3">
              <button 
                onClick={() => askAi("Continue writing this section based on the context.")}
                disabled={isAiLoading}
                className="w-full text-left p-4 rounded-2xl bg-purple-50 hover:bg-purple-100 transition-colors group"
              >
                <p className="text-sm font-bold text-purple-700">Write Next Section</p>
                <p className="text-[10px] text-purple-400">Generate creative ideas to continue...</p>
              </button>
              <button 
                onClick={() => askAi("Summarize what I've written so far and check for flow.")}
                disabled={isAiLoading}
                className="w-full text-left p-4 rounded-2xl bg-blue-50 hover:bg-blue-100 transition-colors group"
              >
                <p className="text-sm font-bold text-blue-700">Check Flow</p>
                <p className="text-[10px] text-blue-400">Get feedback on structure...</p>
              </button>
            </div>

            {isAiLoading && (
              <div className="mt-6 flex flex-col items-center gap-3 py-6 animate-pulse">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Sparkles size={20} className="text-purple-400 animate-spin" />
                </div>
                <p className="text-xs text-gray-400 font-medium">Gemini is thinking...</p>
              </div>
            )}

            {aiSuggestion && (
              <div className="mt-6 bg-slate-50 p-4 rounded-2xl border border-slate-100 relative group">
                <button 
                  onClick={() => setAiSuggestion(null)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-red-400"
                >
                  <X size={16} />
                </button>
                <p className="text-sm text-gray-600 italic leading-relaxed line-clamp-[8]">
                  {aiSuggestion}
                </p>
                <button 
                  onClick={useAiSuggestion}
                  className="mt-4 w-full bg-purple-600 text-white text-xs py-2 rounded-xl font-bold hover:bg-purple-700 transition-colors shadow-sm"
                >
                  Insert Suggestion
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>

      {showInviteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setShowInviteModal(false)} />
          <div className="bg-white w-full max-w-md rounded-[3rem] p-8 relative z-10 shadow-2xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Invite Co-Authors</h3>
              <button onClick={() => setShowInviteModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-gray-500 text-sm mb-6">Find creators to help you bring this story to life!</p>
              
              <div className="max-h-80 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                {allUsers.filter(u => u.id !== user.id && !article.coAuthors.includes(u.id)).map(u => (
                  <div key={u.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="flex items-center gap-3">
                      <img src={u.avatar} className="w-10 h-10 rounded-full object-cover" alt={u.name} />
                      <div>
                        <p className="text-sm font-bold text-gray-800">{u.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{u.email}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => { onInvite(article.id, u.id); setShowInviteModal(false); }}
                      className="bg-white text-pink-500 border border-pink-100 p-2 rounded-xl hover:bg-pink-500 hover:text-white transition-all shadow-sm"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArticleEditor;
