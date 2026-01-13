
import React, { useState } from 'react';
import { User, Invitation } from '../types';
import { Bell, LogOut, Layout, BookOpen } from 'lucide-react';

interface NavigationProps {
  user: User;
  onLogout: () => void;
  invitations: Invitation[];
  onResponse: (id: string, status: 'accepted' | 'rejected') => void;
  onBackToDashboard: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ user, onLogout, invitations, onResponse, onBackToDashboard }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center border-b border-pink-100 cute-shadow">
      <div 
        className="flex items-center gap-2 cursor-pointer group"
        onClick={onBackToDashboard}
      >
        <div className="bg-pink-400 p-2 rounded-xl text-white group-hover:scale-110 transition-transform">
          <BookOpen size={24} />
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
          CoWrite
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors relative"
          >
            <Bell size={24} className="text-gray-600" />
            {invitations.length > 0 && (
              <span className="absolute top-1 right-1 w-5 h-5 bg-red-400 text-white text-[10px] flex items-center justify-center rounded-full font-bold border-2 border-white animate-bounce">
                {invitations.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 p-4 z-50">
              <h3 className="font-bold text-gray-800 mb-4 px-2">Collaborations</h3>
              {invitations.length === 0 ? (
                <p className="text-center text-gray-500 text-sm py-8">No pending invitations ✨</p>
              ) : (
                <div className="space-y-3 max-h-[400px] overflow-y-auto">
                  {invitations.map(inv => (
                    <div key={inv.id} className="bg-pink-50 p-4 rounded-2xl border border-pink-100">
                      <p className="text-sm mb-3">
                        <span className="font-bold text-pink-600">{inv.fromUserName}</span> invited you to collaborate on <span className="italic">"{inv.articleTitle}"</span>
                      </p>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => onResponse(inv.id, 'accepted')}
                          className="flex-1 bg-pink-400 text-white text-xs py-2 rounded-xl font-bold hover:bg-pink-500"
                        >
                          Accept
                        </button>
                        <button 
                          onClick={() => onResponse(inv.id, 'rejected')}
                          className="flex-1 bg-white text-gray-500 text-xs py-2 rounded-xl font-bold border border-gray-200 hover:bg-gray-50"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <img src={user.avatar} className="w-10 h-10 rounded-2xl object-cover ring-2 ring-pink-100" alt={user.name} />
          <div className="hidden md:block">
            <p className="text-sm font-bold text-gray-800">{user.name}</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Author</p>
          </div>
          <button 
            onClick={onLogout}
            className="ml-2 p-2 rounded-full text-gray-400 hover:text-red-400 transition-colors"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
