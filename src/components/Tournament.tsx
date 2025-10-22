import React, { useState, useEffect } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Trophy, Users, Clock, Coins, Target, Calendar, Play } from 'lucide-react';

interface TournamentData {
  id: string;
  name: string;
  status: 'upcoming' | 'live' | 'ended';
  startTime: Date;
  endTime: Date;
  entryFee: string;
  prizePool: string;
  participants: number;
  maxParticipants: number;
  timeRemaining?: string;
}

const mockTournaments: TournamentData[] = [
  {
    id: '1',
    name: 'Friday Lightning Rush',
    status: 'live',
    startTime: new Date('2024-01-26T18:00:00'),
    endTime: new Date('2024-01-28T23:59:59'),
    entryFee: '0.01',
    prizePool: '2.5',
    participants: 847,
    maxParticipants: 1000,
  },
  {
    id: '2',
    name: 'Base Builder Championship',
    status: 'upcoming',
    startTime: new Date('2024-02-02T18:00:00'),
    endTime: new Date('2024-02-04T23:59:59'),
    entryFee: '0.02',
    prizePool: '5.0',
    participants: 23,
    maxParticipants: 500,
  },
  {
    id: '3',
    name: 'Skill Masters Weekly',
    status: 'ended',
    startTime: new Date('2024-01-19T18:00:00'),
    endTime: new Date('2024-01-21T23:59:59'),
    entryFee: '0.01',
    prizePool: '2.1',
    participants: 654,
    maxParticipants: 1000,
  },
];

export function Tournament() {
  const [selectedTournament, setSelectedTournament] = useState<TournamentData | null>(null);
  const [joinedTournaments, setJoinedTournaments] = useState<string[]>([]);
  const [timeRemaining, setTimeRemaining] = useState<Record<string, string>>({});
  const { createSession } = usePaymentContext();

  // Calculate time remaining for live tournaments
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const remaining: Record<string, string> = {};
      
      mockTournaments.forEach(tournament => {
        if (tournament.status === 'live') {
          const diff = tournament.endTime.getTime() - now.getTime();
          if (diff > 0) {
            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            remaining[tournament.id] = `${hours}h ${minutes}m`;
          }
        } else if (tournament.status === 'upcoming') {
          const diff = tournament.startTime.getTime() - now.getTime();
          if (diff > 0) {
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            remaining[tournament.id] = `${days}d ${hours}h`;
          }
        }
      });
      
      setTimeRemaining(remaining);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleJoinTournament = async (tournament: TournamentData) => {
    try {
      await createSession();
      setJoinedTournaments(prev => [...prev, tournament.id]);
      alert(`Successfully joined ${tournament.name}!`);
    } catch (error) {
      console.error('Failed to join tournament:', error);
      alert('Failed to join tournament. Please try again.');
    }
  };

  const getStatusColor = (status: TournamentData['status']) => {
    switch (status) {
      case 'live': return 'text-success';
      case 'upcoming': return 'text-warning';
      case 'ended': return 'text-text-muted';
      default: return 'text-text-muted';
    }
  };

  const getStatusBadge = (status: TournamentData['status']) => {
    const colors = {
      live: 'bg-success/20 text-success border-success',
      upcoming: 'bg-warning/20 text-warning border-warning',
      ended: 'bg-surface-hover text-text-muted border-surface-hover'
    };
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs border ${colors[status]} uppercase font-medium`}>
        {status}
      </span>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold gradient-text">Tournaments</h2>
        <p className="text-text-muted">Compete for real prizes and eternal glory</p>
      </div>

      {/* Active Tournament Highlight */}
      {mockTournaments.find(t => t.status === 'live') && (
        <div className="bg-gradient-vault rounded-lg p-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <Trophy size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Live Tournament</h3>
                  <p className="text-white/80">Friday Lightning Rush</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">Ξ 2.5</div>
                <div className="text-white/80 text-sm">Prize Pool</div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-lg font-bold text-white">847</div>
                <div className="text-white/80 text-sm">Players</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-white">{timeRemaining['1'] || 'Calculating...'}</div>
                <div className="text-white/80 text-sm">Time Left</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-white">#23</div>
                <div className="text-white/80 text-sm">Your Rank</div>
              </div>
            </div>
            
            <button className="w-full bg-white text-purple-600 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors flex items-center justify-center gap-2">
              <Play size={20} />
              Play Tournament
            </button>
          </div>
        </div>
      )}

      {/* Tournament List */}
      <div className="space-y-4">
        {mockTournaments.map((tournament) => (
          <div key={tournament.id} className="bg-surface rounded-lg p-6 hover:bg-surface-hover transition-colors">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold">{tournament.name}</h3>
                  {getStatusBadge(tournament.status)}
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-text-muted" />
                    <span className="text-text-muted">
                      {tournament.status === 'upcoming' ? 'Starts' : 'Ends'}: {timeRemaining[tournament.id] || 'Soon'}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-text-muted" />
                    <span className="text-text-muted">
                      {tournament.participants}/{tournament.maxParticipants}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Coins size={16} className="text-text-muted" />
                    <span className="text-text-muted">Entry: Ξ {tournament.entryFee}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Trophy size={16} className="text-text-muted" />
                    <span className="text-text-muted">Prize: Ξ {tournament.prizePool}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2">
                {tournament.status === 'live' || tournament.status === 'upcoming' ? (
                  <>
                    {joinedTournaments.includes(tournament.id) ? (
                      <button 
                        className="bg-primary text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2"
                        disabled={tournament.status === 'upcoming'}
                      >
                        <Play size={16} />
                        {tournament.status === 'upcoming' ? 'Joined' : 'Play'}
                      </button>
                    ) : (
                      <button
                        onClick={() => handleJoinTournament(tournament)}
                        className="bg-accent hover:bg-accent/80 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
                        disabled={tournament.participants >= tournament.maxParticipants}
                      >
                        <Target size={16} />
                        Join (Ξ {tournament.entryFee})
                      </button>
                    )}
                  </>
                ) : (
                  <button className="bg-surface-hover text-text-muted px-6 py-2 rounded-lg font-medium cursor-not-allowed">
                    Ended
                  </button>
                )}
                
                <button
                  onClick={() => setSelectedTournament(tournament)}
                  className="bg-surface-hover hover:bg-surface px-4 py-2 rounded-lg transition-colors"
                >
                  Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Prize Distribution */}
      <div className="bg-surface rounded-lg p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Trophy size={20} className="text-primary" />
          Prize Distribution
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-lg">
            <div className="text-2xl font-bold text-yellow-400 mb-1">50%</div>
            <div className="text-sm text-text-muted">Top 10 Players</div>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-br from-gray-400/20 to-gray-500/20 rounded-lg">
            <div className="text-2xl font-bold text-gray-300 mb-1">30%</div>
            <div className="text-sm text-text-muted">Top 100 Players</div>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-br from-amber-500/20 to-amber-600/20 rounded-lg">
            <div className="text-2xl font-bold text-amber-400 mb-1">20%</div>
            <div className="text-sm text-text-muted">Random Participants</div>
          </div>
        </div>
      </div>

      {/* Tournament Details Modal */}
      {selectedTournament && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4">{selectedTournament.name}</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-text-muted">Status:</span>
                <span className={getStatusColor(selectedTournament.status)}>
                  {selectedTournament.status.charAt(0).toUpperCase() + selectedTournament.status.slice(1)}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-text-muted">Entry Fee:</span>
                <span>Ξ {selectedTournament.entryFee}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-text-muted">Prize Pool:</span>
                <span className="text-success">Ξ {selectedTournament.prizePool}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-text-muted">Participants:</span>
                <span>{selectedTournament.participants}/{selectedTournament.maxParticipants}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-text-muted">Duration:</span>
                <span>72 hours</span>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedTournament(null)}
                className="flex-1 bg-surface-hover hover:bg-surface px-4 py-2 rounded-lg transition-colors"
              >
                Close
              </button>
              
              {(selectedTournament.status === 'live' || selectedTournament.status === 'upcoming') && (
                <button
                  onClick={() => {
                    handleJoinTournament(selectedTournament);
                    setSelectedTournament(null);
                  }}
                  className="flex-1 bg-accent hover:bg-accent/80 text-white px-4 py-2 rounded-lg transition-colors"
                  disabled={joinedTournaments.includes(selectedTournament.id)}
                >
                  {joinedTournaments.includes(selectedTournament.id) ? 'Joined' : 'Join Tournament'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}