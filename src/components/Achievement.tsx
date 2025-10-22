import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Award, Sparkles, ExternalLink, Crown, Star } from 'lucide-react';

interface NFTAchievement {
  id: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
  name: string;
  description: string;
  requirement: string;
  currentProgress: number;
  requiredScore: number;
  unlocked: boolean;
  minted: boolean;
  image: string;
  stats?: {
    gamesPlayed: number;
    highScore: number;
    winRate: number;
  };
}

const mockAchievements: NFTAchievement[] = [
  {
    id: '1',
    tier: 'bronze',
    name: 'First Steps',
    description: 'Your journey begins here',
    requirement: 'Reach 1,000 points',
    currentProgress: 1000,
    requiredScore: 1000,
    unlocked: true,
    minted: true,
    image: '/api/placeholder/200/200',
    stats: { gamesPlayed: 5, highScore: 1250, winRate: 60 }
  },
  {
    id: '2',
    tier: 'silver',
    name: 'Rising Star',
    description: 'Your skills are improving',
    requirement: 'Reach 10,000 points',
    currentProgress: 8500,
    requiredScore: 10000,
    unlocked: false,
    minted: false,
    image: '/api/placeholder/200/200'
  },
  {
    id: '3',
    tier: 'gold',
    name: 'Skilled Player',
    description: 'A true arcade master',
    requirement: 'Reach 50,000 points',
    currentProgress: 8500,
    requiredScore: 50000,
    unlocked: false,
    minted: false,
    image: '/api/placeholder/200/200'
  },
  {
    id: '4',
    tier: 'platinum',
    name: 'Elite Gamer',
    description: 'Among the top players',
    requirement: 'Reach 100,000 points',
    currentProgress: 8500,
    requiredScore: 100000,
    unlocked: false,
    minted: false,
    image: '/api/placeholder/200/200'
  },
  {
    id: '5',
    tier: 'diamond',
    name: 'Legend',
    description: 'The ultimate achievement',
    requirement: 'Reach 500,000 points',
    currentProgress: 8500,
    requiredScore: 500000,
    unlocked: false,
    minted: false,
    image: '/api/placeholder/200/200'
  }
];

export function Achievement() {
  const [selectedNFT, setSelectedNFT] = useState<NFTAchievement | null>(null);
  const [minting, setMinting] = useState<string | null>(null);
  const { createSession } = usePaymentContext();

  const getTierColors = (tier: string) => {
    const colors = {
      bronze: 'from-amber-600 to-amber-800',
      silver: 'from-gray-400 to-gray-600',
      gold: 'from-yellow-400 to-yellow-600',
      platinum: 'from-gray-300 to-gray-500',
      diamond: 'from-blue-400 to-purple-600'
    };
    return colors[tier as keyof typeof colors] || colors.bronze;
  };

  const getTierGlow = (tier: string) => {
    const glows = {
      bronze: 'shadow-[0_0_20px_rgb(217,119,6)]',
      silver: 'shadow-[0_0_20px_rgb(156,163,175)]',
      gold: 'shadow-[0_0_20px_rgb(250,204,21)]',
      platinum: 'shadow-[0_0_20px_rgb(209,213,219)]',
      diamond: 'shadow-[0_0_20px_rgb(96,165,250)]'
    };
    return glows[tier as keyof typeof glows] || glows.bronze;
  };

  const handleMintNFT = async (nft: NFTAchievement) => {
    if (!nft.unlocked || nft.minted) return;
    
    setMinting(nft.id);
    try {
      await createSession();
      // Simulate minting success
      setTimeout(() => {
        setMinting(null);
        alert(`Successfully minted ${nft.name} NFT!`);
      }, 2000);
    } catch (error) {
      console.error('Minting failed:', error);
      setMinting(null);
      alert('Minting failed. Please try again.');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold gradient-text">Achievement NFTs</h2>
        <p className="text-text-muted">Evolving badges that prove your skill</p>
      </div>

      {/* Progress Overview */}
      <div className="bg-surface rounded-lg p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Star size={20} className="text-primary" />
          Your Progress
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {mockAchievements.map((nft) => {
            const progress = Math.min((nft.currentProgress / nft.requiredScore) * 100, 100);
            
            return (
              <div key={nft.id} className="text-center">
                <div className={`w-12 h-12 mx-auto rounded-lg bg-gradient-to-br ${getTierColors(nft.tier)} flex items-center justify-center mb-2 ${nft.unlocked ? getTierGlow(nft.tier) : 'opacity-50'}`}>
                  {nft.minted ? (
                    <Crown size={20} className="text-white" />
                  ) : (
                    <Award size={20} className="text-white" />
                  )}
                </div>
                <div className="text-xs font-medium capitalize">{nft.tier}</div>
                <div className="text-xs text-text-muted">{progress.toFixed(0)}%</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* NFT Collection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockAchievements.map((nft) => {
          const progress = Math.min((nft.currentProgress / nft.requiredScore) * 100, 100);
          
          return (
            <div 
              key={nft.id} 
              className={`bg-surface rounded-lg overflow-hidden hover:bg-surface-hover transition-all duration-300 cursor-pointer ${nft.unlocked ? getTierGlow(nft.tier) : ''}`}
              onClick={() => setSelectedNFT(nft)}
            >
              {/* NFT Image */}
              <div className={`h-48 bg-gradient-to-br ${getTierColors(nft.tier)} relative ${!nft.unlocked ? 'opacity-50' : ''}`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Award size={48} className="mx-auto mb-2" />
                    <div className="font-bold text-xl capitalize">{nft.tier}</div>
                    <div className="text-sm opacity-90">{nft.name}</div>
                  </div>
                </div>
                
                {/* Status Badge */}
                <div className="absolute top-3 right-3">
                  {nft.minted ? (
                    <div className="bg-success/20 border border-success text-success px-2 py-1 rounded-full text-xs font-medium">
                      Minted
                    </div>
                  ) : nft.unlocked ? (
                    <div className="bg-warning/20 border border-warning text-warning px-2 py-1 rounded-full text-xs font-medium">
                      Ready
                    </div>
                  ) : (
                    <div className="bg-surface-hover/80 border border-surface-hover text-text-muted px-2 py-1 rounded-full text-xs font-medium">
                      Locked
                    </div>
                  )}
                </div>
              </div>
              
              {/* NFT Info */}
              <div className="p-4">
                <h3 className="font-semibold mb-2">{nft.name}</h3>
                <p className="text-sm text-text-muted mb-3">{nft.description}</p>
                
                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-text-muted mb-1">
                    <span>{nft.requirement}</span>
                    <span>{nft.currentProgress.toLocaleString()}/{nft.requiredScore.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-surface-hover rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full bg-gradient-to-r ${getTierColors(nft.tier)} transition-all duration-300`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                
                {/* Action Button */}
                {nft.minted ? (
                  <button className="w-full bg-success/20 border border-success text-success py-2 rounded-lg font-medium flex items-center justify-center gap-2">
                    <ExternalLink size={16} />
                    View on OpenSea
                  </button>
                ) : nft.unlocked ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMintNFT(nft);
                    }}
                    disabled={minting === nft.id}
                    className="w-full bg-gradient-vault text-white py-2 rounded-lg font-medium hover:shadow-glow transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {minting === nft.id ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Minting...
                      </>
                    ) : (
                      <>
                        <Sparkles size={16} />
                        Mint for Ξ 0.002
                      </>
                    )}
                  </button>
                ) : (
                  <button className="w-full bg-surface-hover text-text-muted py-2 rounded-lg font-medium cursor-not-allowed">
                    {(progress).toFixed(0)}% Complete
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* NFT Details Modal */}
      {selectedNFT && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold">{selectedNFT.name}</h3>
              <button 
                onClick={() => setSelectedNFT(null)}
                className="text-text-muted hover:text-text"
              >
                ✕
              </button>
            </div>
            
            {/* NFT Preview */}
            <div className={`h-64 bg-gradient-to-br ${getTierColors(selectedNFT.tier)} rounded-lg mb-4 flex items-center justify-center`}>
              <div className="text-center text-white">
                <Award size={64} className="mx-auto mb-2" />
                <div className="font-bold text-2xl capitalize">{selectedNFT.tier}</div>
              </div>
            </div>
            
            <div className="space-y-3 mb-6">
              <div>
                <div className="text-sm text-text-muted">Description</div>
                <div>{selectedNFT.description}</div>
              </div>
              
              <div>
                <div className="text-sm text-text-muted">Requirement</div>
                <div>{selectedNFT.requirement}</div>
              </div>
              
              <div>
                <div className="text-sm text-text-muted">Progress</div>
                <div>{selectedNFT.currentProgress.toLocaleString()} / {selectedNFT.requiredScore.toLocaleString()}</div>
              </div>
              
              {selectedNFT.stats && (
                <div>
                  <div className="text-sm text-text-muted mb-2">Stats</div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-surface-hover rounded p-2">
                      <div className="font-bold">{selectedNFT.stats.gamesPlayed}</div>
                      <div className="text-xs text-text-muted">Games</div>
                    </div>
                    <div className="bg-surface-hover rounded p-2">
                      <div className="font-bold">{selectedNFT.stats.highScore.toLocaleString()}</div>
                      <div className="text-xs text-text-muted">High Score</div>
                    </div>
                    <div className="bg-surface-hover rounded p-2">
                      <div className="font-bold">{selectedNFT.stats.winRate}%</div>
                      <div className="text-xs text-text-muted">Win Rate</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedNFT(null)}
                className="flex-1 bg-surface-hover hover:bg-surface px-4 py-2 rounded-lg transition-colors"
              >
                Close
              </button>
              
              {selectedNFT.minted ? (
                <button className="flex-1 bg-success/20 border border-success text-success px-4 py-2 rounded-lg">
                  View on OpenSea
                </button>
              ) : selectedNFT.unlocked ? (
                <button
                  onClick={() => {
                    handleMintNFT(selectedNFT);
                    setSelectedNFT(null);
                  }}
                  className="flex-1 bg-gradient-vault text-white px-4 py-2 rounded-lg hover:shadow-glow transition-all"
                >
                  Mint NFT
                </button>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}