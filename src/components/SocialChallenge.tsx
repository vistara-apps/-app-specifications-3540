import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Swords, Users, Clock, Trophy, Send, User, Crown } from 'lucide-react';

interface Challenge {
  id: string;
  type: 'incoming' | 'sent' | 'completed';
  challenger?: string;
  challenged?: string;
  stake: string;
  stakeType: 'eth' | 'bragging' | 'nft';
  expiresAt: Date;
  status: 'pending' | 'accepted' | 'declined' | 'completed';
  winnerScore?: number;
  loserScore?: number;
  winner?: string;
}

const mockChallenges: Challenge[] = [
  {
    id: '1',
    type: 'incoming',
    challenger: 'cryptoknight.eth',
    stake: '0.005',
    stakeType: 'eth',
    expiresAt: new Date(Date.now() + 23 * 60 * 60 * 1000),
    status: 'pending'
  },
  {
    id: '2',
    type: 'sent',
    challenged: 'reflexmaster',
    stake: 'bragging rights',
    stakeType: 'bragging',
    expiresAt: new Date(Date.now() + 15 * 60 * 60 * 1000),
    status: 'pending'
  },
  {
    id: '3',
    type: 'completed',
    challenger: 'vaultlegend',
    challenged: 'you',
    stake: '0.002',
    stakeType: 'eth',
    expiresAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: 'completed',
    winnerScore: 128500,
    loserScore: 98200,
    winner: 'you'
  }
];

const mockFriends = [
  { fid: '1', username: 'cryptoknight.eth', avatar: '🏆', skillRating: 847 },
  { fid: '2', username: 'reflexmaster', avatar: '⚡', skillRating: 692 },
  { fid: '3', username: 'vaultlegend', avatar: '💎', skillRating: 758 },
  { fid: '4', username: 'baseplayer.base', avatar: '🎮', skillRating: 543 },
  { fid: '5', username: 'arcadepro', avatar: '🎯', skillRating: 612 }
];

export function SocialChallenge() {
  const [activeTab, setActiveTab] = useState<'challenges' | 'send'>('challenges');
  const [selectedFriend, setSelectedFriend] = useState<string>('');
  const [stakeAmount, setStakeAmount] = useState<string>('0.002');
  const [stakeType, setStakeType] = useState<'eth' | 'bragging'>('bragging');
  const [sending, setSending] = useState(false);
  const { createSession } = usePaymentContext();

  const handleAcceptChallenge = async (challenge: Challenge) => {
    if (challenge.stakeType === 'eth') {
      try {
        await createSession();
        alert(`Challenge accepted! You'll compete for Ξ ${challenge.stake}`);
      } catch (error) {
        alert('Failed to accept challenge. Please try again.');
        return;
      }
    } else {
      alert('Challenge accepted! Good luck!');
    }
  };

  const handleSendChallenge = async () => {
    if (!selectedFriend) return;
    
    setSending(true);
    
    try {
      if (stakeType === 'eth') {
        await createSession();
      }
      
      setTimeout(() => {
        setSending(false);
        alert('Challenge sent successfully!');
        setSelectedFriend('');
      }, 1500);
    } catch (error) {
      setSending(false);
      alert('Failed to send challenge. Please try again.');
    }
  };

  const getTimeRemaining = (expiresAt: Date) => {
    const now = new Date();
    const diff = expiresAt.getTime() - now.getTime();
    
    if (diff <= 0) return 'Expired';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const getStakeDisplay = (challenge: Challenge) => {
    switch (challenge.stakeType) {
      case 'eth': return `Ξ ${challenge.stake}`;
      case 'bragging': return 'Bragging Rights';
      case 'nft': return 'NFT Wager';
      default: return challenge.stake;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold gradient-text">Social Challenges</h2>
        <p className="text-text-muted">Challenge friends and prove your dominance</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center">
        <div className="bg-surface rounded-lg p-1 flex">
          <button
            onClick={() => setActiveTab('challenges')}
            className={`px-6 py-2 rounded-md font-medium transition-all ${
              activeTab === 'challenges'
                ? 'bg-primary text-white'
                : 'text-text-muted hover:text-text'
            }`}
          >
            Challenges
          </button>
          <button
            onClick={() => setActiveTab('send')}
            className={`px-6 py-2 rounded-md font-medium transition-all ${
              activeTab === 'send'
                ? 'bg-primary text-white'
                : 'text-text-muted hover:text-text'
            }`}
          >
            Send Challenge
          </button>
        </div>
      </div>

      {activeTab === 'challenges' ? (
        <div className="space-y-4">
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-surface rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-success">8</div>
              <div className="text-sm text-text-muted">Wins</div>
            </div>
            <div className="bg-surface rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-danger">3</div>
              <div className="text-sm text-text-muted">Losses</div>
            </div>
            <div className="bg-surface rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-warning">73%</div>
              <div className="text-sm text-text-muted">Win Rate</div>
            </div>
          </div>

          {/* Challenge List */}
          <div className="space-y-3">
            {mockChallenges.map((challenge) => (
              <div key={challenge.id} className="bg-surface rounded-lg p-4 hover:bg-surface-hover transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {/* Challenge Type Icon */}
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      challenge.type === 'incoming' ? 'bg-warning/20 text-warning' :
                      challenge.type === 'sent' ? 'bg-accent/20 text-accent' :
                      'bg-success/20 text-success'
                    }`}>
                      {challenge.type === 'incoming' ? <Swords size={20} /> :
                       challenge.type === 'sent' ? <Send size={20} /> :
                       <Trophy size={20} />}
                    </div>
                    
                    {/* Challenge Info */}
                    <div>
                      <div className="font-semibold">
                        {challenge.type === 'incoming' && `Challenge from ${challenge.challenger}`}
                        {challenge.type === 'sent' && `Challenge to ${challenge.challenged}`}
                        {challenge.type === 'completed' && `vs ${challenge.challenger}`}
                      </div>
                      
                      <div className="text-sm text-text-muted flex items-center gap-4">
                        <span>Stake: {getStakeDisplay(challenge)}</span>
                        {challenge.status !== 'completed' && (
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {getTimeRemaining(challenge.expiresAt)}
                          </span>
                        )}
                        {challenge.status === 'completed' && challenge.winner && (
                          <span className={`flex items-center gap-1 ${
                            challenge.winner === 'you' ? 'text-success' : 'text-danger'
                          }`}>
                            <Crown size={14} />
                            {challenge.winner === 'you' ? 'Victory' : 'Defeat'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex gap-2">
                    {challenge.type === 'incoming' && challenge.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleAcceptChallenge(challenge)}
                          className="bg-success hover:bg-success/80 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                        >
                          Accept
                        </button>
                        <button className="bg-surface-hover hover:bg-surface px-4 py-2 rounded-lg transition-colors">
                          Decline
                        </button>
                      </>
                    )}
                    
                    {challenge.type === 'sent' && challenge.status === 'pending' && (
                      <button className="bg-surface-hover text-text-muted px-4 py-2 rounded-lg cursor-not-allowed">
                        Waiting...
                      </button>
                    )}
                    
                    {challenge.type === 'completed' && (
                      <div className="text-right text-sm">
                        <div className="font-bold">
                          {challenge.winnerScore?.toLocaleString()} - {challenge.loserScore?.toLocaleString()}
                        </div>
                        <div className="text-text-muted">Final Score</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Send Challenge Tab */
        <div className="space-y-6">
          {/* Friend Selection */}
          <div className="bg-surface rounded-lg p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Users size={20} className="text-primary" />
              Select Opponent
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {mockFriends.map((friend) => (
                <button
                  key={friend.fid}
                  onClick={() => setSelectedFriend(friend.username)}
                  className={`p-4 rounded-lg border text-left transition-all ${
                    selectedFriend === friend.username 
                      ? 'border-primary bg-primary/10' 
                      : 'border-surface-hover hover:border-surface hover:bg-surface-hover'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-vault rounded-lg flex items-center justify-center text-white text-lg">
                      {friend.avatar}
                    </div>
                    <div>
                      <div className="font-medium">{friend.username}</div>
                      <div className="text-sm text-text-muted">Rating: {friend.skillRating}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Challenge Setup */}
          <div className="bg-surface rounded-lg p-6">
            <h3 className="font-semibold mb-4">Challenge Details</h3>
            
            <div className="space-y-4">
              {/* Stake Type */}
              <div>
                <label className="block text-sm font-medium mb-2">Stake Type</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setStakeType('bragging')}
                    className={`flex-1 p-3 rounded-lg border transition-all ${
                      stakeType === 'bragging' 
                        ? 'border-primary bg-primary/10 text-primary' 
                        : 'border-surface-hover hover:border-surface'
                    }`}
                  >
                    <div className="font-medium">Bragging Rights</div>
                    <div className="text-sm opacity-80">Free to play</div>
                  </button>
                  
                  <button
                    onClick={() => setStakeType('eth')}
                    className={`flex-1 p-3 rounded-lg border transition-all ${
                      stakeType === 'eth' 
                        ? 'border-primary bg-primary/10 text-primary' 
                        : 'border-surface-hover hover:border-surface'
                    }`}
                  >
                    <div className="font-medium">ETH Wager</div>
                    <div className="text-sm opacity-80">Winner takes all</div>
                  </button>
                </div>
              </div>
              
              {/* Stake Amount */}
              {stakeType === 'eth' && (
                <div>
                  <label className="block text-sm font-medium mb-2">Wager Amount</label>
                  <div className="flex gap-2">
                    {['0.001', '0.002', '0.005', '0.01'].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => setStakeAmount(amount)}
                        className={`px-4 py-2 rounded-lg border transition-all ${
                          stakeAmount === amount 
                            ? 'border-primary bg-primary/10 text-primary' 
                            : 'border-surface-hover hover:border-surface'
                        }`}
                      >
                        Ξ {amount}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Challenge Rules */}
              <div className="bg-surface-hover rounded-lg p-4">
                <h4 className="font-medium mb-2">Challenge Rules</h4>
                <ul className="text-sm text-text-muted space-y-1">
                  <li>• Both players have 24 hours to complete their best attempt</li>
                  <li>• Highest score wins</li>
                  <li>• Power-ups are allowed</li>
                  <li>• Winner is determined automatically</li>
                  {stakeType === 'eth' && <li>• Stakes are held in escrow until completion</li>}
                </ul>
              </div>
            </div>
          </div>

          {/* Send Button */}
          <button
            onClick={handleSendChallenge}
            disabled={!selectedFriend || sending}
            className={`w-full py-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
              !selectedFriend || sending
                ? 'bg-surface-hover text-text-muted cursor-not-allowed'
                : 'bg-gradient-vault text-white hover:shadow-glow'
            }`}
          >
            {sending ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Sending Challenge...
              </>
            ) : (
              <>
                <Send size={20} />
                Send Challenge
                {stakeType === 'eth' && ` (Ξ ${stakeAmount})`}
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}