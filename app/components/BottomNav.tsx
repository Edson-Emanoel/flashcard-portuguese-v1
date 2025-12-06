'use client';

import React from 'react';
import { Home, Brain, Pencil, TrendingUp } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'vocabulary', label: 'Vocabulary', icon: Brain },
    { id: 'verbs', label: 'Verbs', icon: Pencil }, // Using Pencil as a proxy for "Verbs" writing icon
    { id: 'progress', label: 'Progress', icon: TrendingUp },
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 px-4 z-50">
      <div className="bg-white rounded-xl [ shadow-xl shadow-blue-900/10 border border-slate-100 flex justify-between items-center px-6 py-3 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className="flex flex-col items-center gap-1 min-w-16"
            >
              <div
                className={`p-1.5 rounded-xl transition-all duration-200 ${
                  isActive ? 'bg-blue-50' : 'bg-transparent'
                }`}
              >
                <Icon
                  size={24}
                  className={`transition-colors duration-200 ${
                    isActive ? 'text-blue-500 fill-blue-500/20' : 'text-slate-400'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </div>
              <span
                className={`text-[10px] font-medium transition-colors duration-200 ${
                  isActive ? 'text-blue-600' : 'text-slate-400'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};