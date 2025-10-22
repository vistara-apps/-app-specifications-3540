import React, { useState } from 'react';
import { Trophy, Medal, Award, TrendingUp, Calendar, Crown } from 'lucide-react';

interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  streak: number;
  lastPlayed: string;
  nftTier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
}

const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, username: 'cryptoknight.eth', score: 487500, streak: 12, lastPlayed: '2 hours ago', nftTier: 'diamond' },
  { rank: 2, username: 'reflexmaster', score: 445200, streak: 8, lastPlayed: '5 hours ago', nftTier: 'platinum' },
  { rank: 3, username: 'vaultlegend', score: 398750, streak: 15, lastPlayed: '1 hour ago', nftTier: 'gold' },
  { rank: 4, username: 'baseplayer.base', score: 387200, streak: 6, lastPlayed: '3 hours ago', nftTier: 'gold' },
  { rank: 5, username: 'arcadepro', score: 356800, streak: 9, lastPlayed: '4 hours ago', nftTier: 'silver' },
  { rank: 6, username: 'skillmaster', score: 298500, streak: 4, lastPlayed: '6 hours ago', nftTier: 'silver' },
  { rank: 7, username: 'gamewiz', score: 276300, streak: 7, lastPlayed: '8 hours ago', nftTier: 'bronze' },
  { rank: 8, username: 'chainplayer', score: 245900, streak: 3, lastPlayed: '1 day ago', nftTier: 'bronze' },
];

export function Leaderboard() {
  const [timeFrame, setTimeFrame] = useState<'daily' | 'weekly' | 'monthly' | 'allTime'>('weekly');

  const getNftIcon = (tier: string) => {
    const colors = {
      diamond: 'text-blue-400',
      platinum: 'text-gray-300',
      gold: 'text-yellow-400',
      silver: 'text-gray-400',
      bronze: 'text-amber-600'
    };
    
    return <Award size={16} className={colors[tier as keyof typeof colors]} />;
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown size={20} className="text-yellow-400" />;
    if (rank === 2) return <Medal size={20} className="text-gray-300" />;
    if (rank === 3) return <Medal size={20} className="text-amber-600" />;
    return <span className="text-text-muted font-bold">{rank}</span>;
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold gradient-text">Global Rankings</h2>
        <p className="text-text-muted">Compete with players across the multiverse</p>
      </div>

      {/* Time Frame Selector */}
      <div className="flex justify-center">
        <div className="bg-surface rounded-lg p-1 flex">
          {[
            { key: 'daily', label: 'Daily' },
            { key: 'weekly', label: 'Weekly' },
            { key: 'monthly', label: 'Monthly' },
            { key: 'allTime', label: 'All Time' }
          ].map((option) => (
            <button
              key={option.key}
              onClick={() => setTimeFrame(option.key as any)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                timeFrame === option.key
                  ? 'bg-primary text-white'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Prize Pool Banner */}
      <div className="bg-gradient-vault rounded-lg p-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Trophy size={24} className="text-white" />
          <h3 className="text-xl font-bold text-white">Weekly Prize Pool</h3>
        </div>
        <div className="text-3xl font-bold text-white mb-1">Ξ 2.5</div>
        <div className="text-white/80 text-sm">Next tournament starts Friday</div>
      </div>

      {/* Your Stats */}
      <div className="bg-surface rounded-lg p-4">
        <h4 className="font-semibold mb-3 flex items-center gap-2">
          <TrendingUp size={16} className="text-primary" />
          Your Performance
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-primary">#847</div>
            <div className="text-xs text-text-muted">Rank</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-accent">245,600</div>
            <div className="text-xs text-text-muted">Best Score</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-success">5</div>
            <div className="text-xs text-text-muted">Win Streak</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-warning">Bronze</div>
            <div className="text-xs text-text-muted">NFT Tier</div>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="bg-surface rounded-lg overflow-hidden">
        <div className="p-4 border-b border-surface-hover">
          <h3 className="font-semibold">Top Players</h3>
        </div>
        
        <div className="divide-y divide-surface-hover">
          {mockLeaderboard.map((entry) => (
            <div key={entry.rank} className="p-4 hover:bg-surface-hover transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {/* Rank */}
                  <div className="w-8 flex justify-center">
                    {getRankIcon(entry.rank)}
                  </div>
                  
                  {/* Player Info */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-vault rounded-lg flex items-center justify-center text-white font-bold">
                      {entry.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-medium">{entry.username}</div>
                      <div className="text-sm text-text-muted flex items-center gap-2">
                        {getNftIcon(entry.nftTier)}
                        <span className="capitalize">{entry.nftTier}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Stats */}
                <div className="text-right">
                  <div className="font-bold text-lg">{entry.score.toLocaleString()}</div>
                  <div className="text-sm text-text-muted">
                    {entry.streak}x streak • {entry.lastPlayed}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="bg-surface hover:bg-surface-hover px-6 py-3 rounded-lg font-medium transition-colors">
          Load More Players
        </button>
      </div>
    </div>
  );
}