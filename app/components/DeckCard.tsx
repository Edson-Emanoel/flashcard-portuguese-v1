'use client';

import React from 'react';
import { Deck } from '../types';
import { ArrowRight } from 'lucide-react';

interface DeckCardProps {
  deck: Deck;
  onStart: (deckId: string) => void;
}

export const DeckCard: React.FC<DeckCardProps> = ({ deck, onStart }) => {
  const percentage = Math.round((deck.masteredCards / deck.totalCards) * 100);

  return (
    <div className="bg-white rounded-4xl p-4 shadow-sm border border-slate-100 mb-4 transition-transform active:scale-[0.98]">
      <div className="flex items-start gap-3 mb-3">
        <div className="text-4xl">{deck.icon}</div>
        <div>
          <h3 className="text-xl font-bold text-slate-900">{deck.title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed mt-1">
            {deck.description}
          </p>
        </div>
      </div>

      <div className="bg-blue-50/50 rounded-2xl p-4 mb-5">
        <div className="flex justify-between items-center mb-2">
          <span className="text-blue-700 font-bold text-sm">
            {deck.masteredCards} / {deck.totalCards} mastered
          </span>
        </div>
        <div className="w-full bg-blue-100 rounded-full h-2.5">
          <div
            className="bg-blue-500 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <div className="mt-1 text-xs text-blue-400 font-medium">
          {percentage}% mastery
        </div>
      </div>

      <button
        onClick={() => onStart(deck.id)}
        className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:text-blue-700 transition-all p-[.30rem] duration-200 rounded-sm cursor-pointer"
      >
        Start practicing <ArrowRight size={16} strokeWidth={3} />
      </button>
    </div>
  );
};