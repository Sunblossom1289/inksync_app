
import React from 'react';
import { User } from '../types';
import { BookOpen, Sparkles, Users, Palette } from 'lucide-react';

interface LandingPageProps {
  onLogin: (user: User) => void;
  users: User[];
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin, users }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="container mx-auto px-6 py-12 flex-1 flex flex-col justify-center items-center text-center space-y-12">
        <div className="space-y-6 max-w-2xl animate-in fade-in slide-in-from-top-10 duration-700">
          <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-600 px-4 py-2 rounded-full font-bold text-sm mb-4">
            <Sparkles size={16} />
            Co-writing made delightful
          </div>
          <h1 className="text-6xl md:text-7xl font-black text-gray-800 leading-tight tracking-tighter">
            Where every story <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent underline decoration-pink-200 decoration-8 underline-offset-8">blooms.</span>
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed max-w-lg mx-auto">
            A cute, safe space to write, collaborate, and share articles with a community of friendly creators.
          </p>
        </div>

        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-8 py-12 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
           <div className="bg-white p-8 rounded-[3rem] shadow-sm hover:shadow-xl transition-all border border-gray-50 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-3xl flex items-center justify-center mb-6">
                <Users size={32} />
              </div>
              <h3 className="font-bold text-xl mb-2">Team Work</h3>
              <p className="text-gray-400 text-sm">Real-time collaboration with friends across the globe.</p>
           </div>
           <div className="bg-white p-8 rounded-[3rem] shadow-sm hover:shadow-xl transition-all border border-gray-50 flex flex-col items-center text-center mt-6">
              <div className="w-16 h-16 bg-pink-50 text-pink-500 rounded-3xl flex items-center justify-center mb-6">
                <BookOpen size={32} />
              </div>
              <h3 className="font-bold text-xl mb-2">Clean Editor</h3>
              <p className="text-gray-400 text-sm">Distraction-free writing experience with rich text tools.</p>
           </div>
           <div className="bg-white p-8 rounded-[3rem] shadow-sm hover:shadow-xl transition-all border border-gray-50 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-purple-50 text-purple-500 rounded-3xl flex items-center justify-center mb-6">
                <Palette size={32} />
              </div>
              <h3 className="font-bold text-xl mb-2">AI Assistant</h3>
              <p className="text-gray-400 text-sm">Get creative boosts from our integrated Gemini co-pilot.</p>
           </div>
        </div>

        <div className="bg-white p-10 rounded-[4rem] shadow-2xl w-full max-w-xl animate-in zoom-in-95 duration-500 delay-500 border border-pink-50">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Ready to start? Pick a persona!</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {users.map(u => (
              <button 
                key={u.id}
                onClick={() => onLogin(u)}
                className="group flex flex-col items-center gap-3 p-4 rounded-3xl hover:bg-pink-50 transition-all border-2 border-transparent hover:border-pink-100"
              >
                <div className="relative">
                  <img src={u.avatar} className="w-20 h-20 rounded-[2rem] object-cover ring-4 ring-white shadow-lg group-hover:scale-110 transition-transform" alt={u.name} />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
                </div>
                <div className="text-center">
                  <p className="font-bold text-gray-800 text-sm">{u.name.split(' ')[0]}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{u.email.split('@')[0]}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="fixed bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400"></div>
    </div>
  );
};

export default LandingPage;
