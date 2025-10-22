import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { GameFrame } from './components/GameFrame';
import { Leaderboard } from './components/Leaderboard';
import { Tournament } from './components/Tournament';
import { Achievement } from './components/Achievement';
import { PowerUpShop } from './components/PowerUpShop';
import { SocialChallenge } from './components/SocialChallenge';
import { Header } from './components/Header';
import { GameProvider } from './context/GameContext';
import { Trophy, Gamepad2, Users, ShoppingBag, Target, Award } from 'lucide-react';

type Tab = 'game' | 'leaderboard' | 'tournament' | 'achievements' | 'shop' | 'challenges';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('game');

  const tabs = [
    { id: 'game' as const, name: 'Play', icon: Gamepad2 },
    { id: 'leaderboard' as const, name: 'Rankings', icon: Trophy },
    { id: 'tournament' as const, name: 'Tournaments', icon: Users },
    { id: 'achievements' as const, name: 'NFTs', icon: Award },
    { id: 'shop' as const, name: 'Shop', icon: ShoppingBag },
    { id: 'challenges' as const, name: 'Challenges', icon: Target },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'game':
        return <GameFrame />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'tournament':
        return <Tournament />;
      case 'achievements':
        return <Achievement />;
      case 'shop':
        return <PowerUpShop />;
      case 'challenges':
        return <SocialChallenge />;
      default:
        return <GameFrame />;
    }
  };

  return (
    <GameProvider>
      <div className="min-h-screen bg-bg">
        <Header />
        
        {/* Main Content */}
        <main className="container mx-auto px-4 pb-20 pt-4">
          {renderContent()}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-surface/80 backdrop-blur-lg border-t border-surface-hover">
          <div className="container mx-auto px-4">
            <div className="flex justify-around py-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
                      isActive 
                        ? 'text-primary bg-primary/10' 
                        : 'text-text-muted hover:text-text hover:bg-surface-hover'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="text-xs mt-1 font-medium">{tab.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </div>
    </GameProvider>
  );
}

export default App;