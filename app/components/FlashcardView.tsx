'use client';

import React, { useState } from 'react';
import { Card, Deck } from '../types';
import { ArrowLeft } from 'lucide-react';

interface FlashcardViewProps {
  deck: Deck;
  card: Card;
  cardIndex: number;
  totalCards: number;
  onBack: () => void;
  onNext: () => void;
}

export const FlashcardView: React.FC<FlashcardViewProps> = ({
  deck,
  card,
  cardIndex,
  totalCards,
  onBack,
  onNext,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleReveal = () => {
    setIsFlipped(true);
  };

  const handleResult = (result: 'missed' | 'got-it') => {
    // In a real app, we'd save the result here
    setIsFlipped(false);
    onNext();
  };

  return (
    <div className="flex flex-col h-full max-w-md mx-auto relative pb-24">
      {/* Header Navigation */}
      <div className="flex justify-between items-center px-4 py-6 text-blue-500 font-medium text-sm">
        <button
          onClick={onBack}
          className="flex items-center gap-1 hover:text-blue-600"
        >
          <ArrowLeft size={16} strokeWidth={2.5} />
          Back to categories
        </button>
      </div>

      {/* Progress & Reset */}
      <div className="flex justify-between items-center px-6 mb-4 text-slate-500 text-xs font-medium uppercase tracking-wide">
        <span>
          Card {cardIndex + 1} of {totalCards}
        </span>
        <button
          onClick={() => setIsFlipped(false)}
          className="text-blue-500 hover:text-blue-600"
        >
          Reset card
        </button>
      </div>

      {/* Main Card Area */}
      <div className="flex-1 px-4 flex flex-col items-center">
        <div className="w-full bg-white rounded-[2.5rem] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] p-8 min-h-[400px] flex flex-col relative transition-all duration-300">
          
          {/* Top Labels */}
          <div className="flex justify-between items-start w-full mb-12">
            <span className="text-blue-500 text-xs font-bold tracking-widest uppercase">
              {isFlipped ? card.backLanguage : card.frontLanguage}
            </span>
            <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">
              {card.categoryLabel}
            </span>
          </div>

          {/* Center Content */}
          <div className="flex-1 flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              {isFlipped ? card.backText : card.frontText}
            </h1>

            {/* Answer View Extras */}
            {isFlipped && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                {card.context && (
                  <p className="text-slate-400 text-sm mb-6 font-medium italic">
                    {card.context}
                  </p>
                )}
                
                <div className="mt-2 space-y-2">
                  <p className="text-slate-800 font-medium italic text-lg">
                    {card.exampleSentence}
                  </p>
                  <p className="text-slate-500 text-base">
                    {card.exampleTranslation}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Indicators */}
          <div className="mt-auto w-full pt-12 flex justify-between text-[10px] font-bold tracking-[0.2em] text-slate-300 uppercase">
            <span>{isFlipped ? 'Mark your answer' : 'Tap actions below'}</span>
            <span>{isFlipped ? 'Tap below' : 'Flip for answer'}</span>
          </div>
        </div>

        {/* Action Area */}
        <div className="w-full mt-6 px-2">
          {!isFlipped ? (
            <button
              onClick={handleReveal}
              className="w-full bg-blue-600 text-white font-bold text-lg py-4 rounded-2xl shadow-lg shadow-blue-600/20 active:scale-[0.98] transition-transform"
            >
              Revelar tradução
            </button>
          ) : (
            <div className="flex gap-4">
              <button
                onClick={() => handleResult('missed')}
                className="flex-1 bg-blue-100 text-blue-700 font-bold text-lg py-4 rounded-2xl active:scale-[0.98] transition-transform"
              >
                Errei
              </button>
              <button
                onClick={() => handleResult('got-it')}
                className="flex-1 bg-blue-600 text-white font-bold text-lg py-4 rounded-2xl shadow-lg shadow-blue-600/20 active:scale-[0.98] transition-transform"
              >
                Acertei
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};