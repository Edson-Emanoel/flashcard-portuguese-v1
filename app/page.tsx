'use client';

import React, { useState } from 'react';
import { DECKS } from './data';
import { ViewState } from './types';
import { BottomNav } from './components/BottomNav';
import { DeckCard } from './components/DeckCard';
import { FlashcardView } from './components/FlashcardView';

export default function App() {
  const [view, setView] = useState<ViewState>('HOME');
  const [activeTab, setActiveTab] = useState('vocabulary');
  const [currentDeckId, setCurrentDeckId] = useState<string | null>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const activeDeck = DECKS.find((d) => d.id === currentDeckId);
  const activeCard = activeDeck?.cards[currentCardIndex];

  const handleStartDeck = (deckId: string) => {
    setCurrentDeckId(deckId);
    setCurrentCardIndex(0); // Reset to start
    setView('PRACTICE');
  };

  const handleBackToCategories = () => {
    setView('HOME');
    setCurrentDeckId(null);
  };

  const handleNextCard = () => {
    if (!activeDeck) return;
    
    // Cycle through cards for demo purposes
    if (currentCardIndex < activeDeck.cards.length - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      // End of deck demo - just loop back or go home
      setCurrentCardIndex(0);
      setView('HOME');
    }
  };

  return (
    // Using min-h-screen to ensure full height, matching body bg
    <div className="min-h-screen bg-[#F3F6FC] font-sans selection:bg-blue-200">
      
      {/* VIEW: HOME (Categories) */}
      {view === 'HOME' && (
        <main className="max-w-md mx-auto min-h-screen pb-32">
          {/* Header */}
          <header className="pt-12 pb-8 px-6 flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 leading-tight mb-4">
                Dive into everyday<br />
                Brazilian Portuguese.
              </h1>
              <p className="text-slate-500 text-sm leading-relaxed">
                Each deck includes essential vocabulary, example sentences, and confidence tracking. Aim for 100% mastery!
              </p>
            </div>
          </header>

          {/* Deck List */}
          <div className="px-4 flex flex-col gap-2">
            {DECKS.map((deck) => (
              <DeckCard 
                key={deck.id} 
                deck={deck} 
                onStart={handleStartDeck} 
              />
            ))}
          </div>
        </main>
      )}

      {/* VIEW: PRACTICE (Flashcards) */}
      {view === 'PRACTICE' && activeDeck && activeCard && (
        <main className="h-screen w-full">
          <FlashcardView
            deck={activeDeck}
            card={activeCard}
            cardIndex={currentCardIndex}
            totalCards={activeDeck.cards.length}
            onBack={handleBackToCategories}
            onNext={handleNextCard}
          />
        </main>
      )}

      {/* Sticky Bottom Nav */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}