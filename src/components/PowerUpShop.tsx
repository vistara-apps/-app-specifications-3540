import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useGameContext } from '../context/GameContext';
import { Shield, Clock, TrendingUp, Bookmark, Package, Coins } from 'lucide-react';

interface PowerUpItem {
  id: string;
  name: string;
  description: string;
  price: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  type: 'shield' | 'timeSlow' | 'scoreBoost' | 'checkpoint';
  duration?: string;
  effect: string;
  inStock: number;
}

const powerUps: PowerUpItem[] = [
  {
    id: 'shield',
    name: 'Shield',
    description: 'Protects you from one mistake',
    price: '0.002',
    icon: Shield,
    type: 'shield',
    duration: 'One-time use',
    effect: 'Immunity to next collision',
    inStock: 5
  },
  {
    id: 'time-slow',
    name: 'Time Slow',
    description: 'Slows down time for easier navigation',
    price: '0.003',
    icon: Clock,
    type: 'timeSlow',
    duration: '5 seconds',
    effect: '70% speed reduction',
    inStock: 3
  },
  {
    id: 'score-boost',
    name: 'Score Boost',
    description: 'Double your points for a limited time',
    price: '0.002',
    icon: TrendingUp,
    type: 'scoreBoost',
    duration: '30 seconds',
    effect: '2x point multiplier',
    inStock: 8
  },
  {
    id: 'checkpoint',
    name: 'Checkpoint Save',
    description: 'Resume from your last checkpoint',
    price: '0.005',
    icon: Bookmark,
    type: 'checkpoint',
    duration: 'One-time use',
    effect: 'Continue from last save',
    inStock: 2
  }
];

export function PowerUpShop() {
  const [purchasing, setPurchasing] = useState<string | null>(null);
  const { createSession } = usePaymentContext();
  const { gameState, purchasePowerUp } = useGameContext();

  const handlePurchase = async (powerUp: PowerUpItem) => {
    setPurchasing(powerUp.id);
    try {
      await createSession();
      purchasePowerUp(powerUp.type);
      setTimeout(() => {
        setPurchasing(null);
        alert(`Successfully purchased ${powerUp.name}!`);
      }, 1500);
    } catch (error) {
      console.error('Purchase failed:', error);
      setPurchasing(null);
      alert('Purchase failed. Please try again.');
    }
  };

  const getPowerUpColor = (type: string) => {
    const colors = {
      shield: 'text-accent',
      timeSlow: 'text-warning',
      scoreBoost: 'text-success',
      checkpoint: 'text-primary'
    };
    return colors[type as keyof typeof colors] || 'text-text-muted';
  };

  const getPowerUpBg = (type: string) => {
    const colors = {
      shield: 'bg-accent/10 border-accent/20',
      timeSlow: 'bg-warning/10 border-warning/20',
      scoreBoost: 'bg-success/10 border-success/20',
      checkpoint: 'bg-primary/10 border-primary/20'
    };
    return colors[type as keyof typeof colors] || 'bg-surface border-surface-hover';
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold gradient-text">Power-Up Shop</h2>
        <p className="text-text-muted">Enhance your gameplay with tactical advantages</p>
      </div>

      {/* Current Inventory */}
      <div className="bg-surface rounded-lg p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Package size={20} className="text-primary" />
          Your Inventory
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(gameState.powerUpsInventory).map(([type, count]) => {
            const powerUp = powerUps.find(p => p.type === type);
            if (!powerUp || count === 0) return null;
            
            const Icon = powerUp.icon;
            
            return (
              <div key={type} className={`p-4 rounded-lg border ${getPowerUpBg(type)}`}>
                <div className="flex items-center justify-between mb-2">
                  <Icon size={24} className={getPowerUpColor(type)} />
                  <span className="text-lg font-bold">{count}</span>
                </div>
                <div className="text-sm font-medium">{powerUp.name}</div>
                <div className="text-xs text-text-muted">{powerUp.duration}</div>
              </div>
            );
          })}
          
          {Object.values(gameState.powerUpsInventory).every(count => count === 0) && (
            <div className="col-span-full text-center py-8 text-text-muted">
              <Package size={48} className="mx-auto mb-2 opacity-50" />
              <p>No power-ups in inventory</p>
              <p className="text-sm">Purchase some below to get started!</p>
            </div>
          )}
        </div>
      </div>

      {/* Shop Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {powerUps.map((powerUp) => {
          const Icon = powerUp.icon;
          const owned = gameState.powerUpsInventory[powerUp.type] || 0;
          
          return (
            <div key={powerUp.id} className="bg-surface rounded-lg p-6 hover:bg-surface-hover transition-colors">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${getPowerUpBg(powerUp.type)}`}>
                  <Icon size={24} className={getPowerUpColor(powerUp.type)} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{powerUp.name}</h3>
                    <div className="text-right">
                      <div className="text-lg font-bold">Ξ {powerUp.price}</div>
                      {owned > 0 && (
                        <div className="text-xs text-success">Owned: {owned}</div>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-sm text-text-muted mb-3">{powerUp.description}</p>
                  
                  <div className="grid grid-cols-2 gap-3 text-xs mb-4">
                    <div>
                      <div className="text-text-muted">Duration</div>
                      <div className="font-medium">{powerUp.duration}</div>
                    </div>
                    <div>
                      <div className="text-text-muted">Effect</div>
                      <div className="font-medium">{powerUp.effect}</div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handlePurchase(powerUp)}
                    disabled={purchasing === powerUp.id || powerUp.inStock === 0}
                    className={`w-full py-2 px-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                      powerUp.inStock === 0 
                        ? 'bg-surface-hover text-text-muted cursor-not-allowed'
                        : purchasing === powerUp.id
                        ? 'bg-surface-hover text-text-muted cursor-not-allowed'
                        : 'bg-gradient-vault text-white hover:shadow-glow'
                    }`}
                  >
                    {purchasing === powerUp.id ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : powerUp.inStock === 0 ? (
                      'Out of Stock'
                    ) : (
                      <>
                        <Coins size={16} />
                        Buy Now
                      </>
                    )}
                  </button>
                  
                  {powerUp.inStock > 0 && powerUp.inStock <= 3 && (
                    <div className="text-xs text-warning mt-2 text-center">
                      Only {powerUp.inStock} left in stock!
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bundle Offers */}
      <div className="bg-gradient-vault rounded-lg p-6">
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold text-white mb-2">Bundle Deals</h3>
          <p className="text-white/80">Save ETH with these special offers</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-2">Starter Pack</h4>
            <div className="text-sm text-white/80 mb-3">
              2x Shield + 1x Time Slow + 1x Score Boost
            </div>
            <div className="flex items-center justify-between">
              <div className="text-white/60 line-through">Ξ 0.009</div>
              <button className="bg-white text-purple-600 px-4 py-2 rounded font-medium hover:bg-white/90 transition-colors">
                Ξ 0.007
              </button>
            </div>
          </div>
          
          <div className="bg-white/10 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-2">Pro Pack</h4>
            <div className="text-sm text-white/80 mb-3">
              3x Shield + 2x Time Slow + 3x Score Boost + 1x Checkpoint
            </div>
            <div className="flex items-center justify-between">
              <div className="text-white/60 line-through">Ξ 0.021</div>
              <button className="bg-white text-purple-600 px-4 py-2 rounded font-medium hover:bg-white/90 transition-colors">
                Ξ 0.015
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Usage Tips */}
      <div className="bg-surface rounded-lg p-6">
        <h3 className="font-semibold mb-4">Power-Up Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-accent" />
              <span className="font-medium">Shield:</span>
            </div>
            <p className="text-text-muted ml-6">
              Best used when approaching difficult obstacle patterns or when you have a high combo streak.
            </p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-warning" />
              <span className="font-medium">Time Slow:</span>
            </div>
            <p className="text-text-muted ml-6">
              Perfect for navigating tight spaces or collecting multiple power-ups in sequence.
            </p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-success" />
              <span className="font-medium">Score Boost:</span>
            </div>
            <p className="text-text-muted ml-6">
              Activate during high-combo streaks to maximize point gains. Stacks with combo multipliers.
            </p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Bookmark size={16} className="text-primary" />
              <span className="font-medium">Checkpoint:</span>
            </div>
            <p className="text-text-muted ml-6">
              Use when attempting to beat your high score. Allows you to continue from where you left off.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}