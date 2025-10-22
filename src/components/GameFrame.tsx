import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useGameContext } from '../context/GameContext';
import { Play, Pause, RotateCcw, Shield, Clock, TrendingUp, Bookmark } from 'lucide-react';

interface Obstacle {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
}

interface PowerUp {
  x: number;
  y: number;
  type: 'shield' | 'timeSlow' | 'scoreBoost';
  collected: boolean;
}

export function GameFrame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const { gameState, updateScore, updateStreak, usePowerUp } = useGameContext();
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);
  
  // Game objects
  const [player, setPlayer] = useState({ x: 50, y: 250, size: 20 });
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [powerUps, setPowerUps] = useState<PowerUp[]>([]);
  const [gameSpeed, setGameSpeed] = useState(2);
  
  // Power-up states
  const [activeShield, setActiveShield] = useState(false);
  const [timeSlowActive, setTimeSlowActive] = useState(false);
  const [scoreBoostActive, setScoreBoostActive] = useState(false);

  const canvas = canvasRef.current;
  const ctx = canvas?.getContext('2d');

  // Game loop
  const gameLoop = useCallback(() => {
    if (!canvas || !ctx || !isPlaying || isPaused) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background grid
    ctx.strokeStyle = 'hsl(240, 12%, 16%)';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i < canvas.height; i += 40) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    // Draw player
    ctx.fillStyle = activeShield ? 'hsl(190, 90%, 50%)' : 'hsl(270, 85%, 60%)';
    ctx.beginPath();
    ctx.roundRect(player.x - player.size/2, player.y - player.size/2, player.size, player.size, 8);
    ctx.fill();
    
    if (activeShield) {
      ctx.strokeStyle = 'hsl(190, 90%, 50%)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.size + 10, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Update and draw obstacles
    const speed = timeSlowActive ? gameSpeed * 0.3 : gameSpeed;
    setObstacles(prev => prev.map(obstacle => ({
      ...obstacle,
      x: obstacle.x - speed
    })).filter(obstacle => obstacle.x + obstacle.width > 0));

    obstacles.forEach(obstacle => {
      ctx.fillStyle = 'hsl(0, 84%, 60%)';
      ctx.beginPath();
      ctx.roundRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height, 4);
      ctx.fill();
      
      // Collision detection
      if (!activeShield &&
          player.x < obstacle.x + obstacle.width &&
          player.x + player.size > obstacle.x &&
          player.y < obstacle.y + obstacle.height &&
          player.y + player.size > obstacle.y) {
        
        setLives(prev => {
          const newLives = prev - 1;
          if (newLives <= 0) {
            endGame();
          }
          return newLives;
        });
        setCombo(0);
        
        // Remove the obstacle that hit the player
        setObstacles(prev => prev.filter(o => o !== obstacle));
      }
    });

    // Update and draw power-ups
    setPowerUps(prev => prev.map(powerUp => ({
      ...powerUp,
      x: powerUp.x - speed
    })).filter(powerUp => powerUp.x > -30));

    powerUps.forEach(powerUp => {
      if (powerUp.collected) return;
      
      const colors = {
        shield: 'hsl(190, 90%, 50%)',
        timeSlow: 'hsl(38, 92%, 50%)',
        scoreBoost: 'hsl(142, 76%, 45%)'
      };
      
      ctx.fillStyle = colors[powerUp.type];
      ctx.beginPath();
      ctx.arc(powerUp.x, powerUp.y, 15, 0, Math.PI * 2);
      ctx.fill();
      
      // Power-up collection
      const distance = Math.sqrt(
        Math.pow(player.x - powerUp.x, 2) + Math.pow(player.y - powerUp.y, 2)
      );
      
      if (distance < 25) {
        powerUp.collected = true;
        activatePowerUp(powerUp.type);
        setCombo(prev => prev + 1);
      }
    });

    // Spawn new obstacles
    if (Math.random() < 0.02 + level * 0.005) {
      const height = 60 + Math.random() * 80;
      const y = Math.random() * (canvas.height - height);
      setObstacles(prev => [...prev, {
        x: canvas.width,
        y,
        width: 20 + Math.random() * 30,
        height,
        speed: gameSpeed
      }]);
    }

    // Spawn power-ups occasionally
    if (Math.random() < 0.005) {
      const types: PowerUp['type'][] = ['shield', 'timeSlow', 'scoreBoost'];
      setPowerUps(prev => [...prev, {
        x: canvas.width,
        y: 50 + Math.random() * (canvas.height - 100),
        type: types[Math.floor(Math.random() * types.length)],
        collected: false
      }]);
    }

    // Update score
    const basePoints = timeSlowActive ? 1 : 2;
    const multiplier = scoreBoostActive ? 2 : 1;
    const comboBonus = Math.floor(combo / 5);
    setCurrentScore(prev => prev + (basePoints * multiplier + comboBonus));

    // Level progression
    if (currentScore > level * 1000) {
      setLevel(prev => prev + 1);
      setGameSpeed(prev => Math.min(prev + 0.5, 8));
    }

    animationRef.current = requestAnimationFrame(gameLoop);
  }, [canvas, ctx, isPlaying, isPaused, player, obstacles, powerUps, activeShield, timeSlowActive, scoreBoostActive, gameSpeed, combo, level, currentScore]);

  // Mouse/touch movement
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvas || !isPlaying) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    
    setPlayer(prev => ({
      ...prev,
      x: Math.max(prev.size/2, Math.min(canvas.width - prev.size/2, x)),
      y: Math.max(prev.size/2, Math.min(canvas.height - prev.size/2, y))
    }));
  };

  const activatePowerUp = (type: PowerUp['type']) => {
    switch (type) {
      case 'shield':
        setActiveShield(true);
        setTimeout(() => setActiveShield(false), 5000);
        break;
      case 'timeSlow':
        setTimeSlowActive(true);
        setTimeout(() => setTimeSlowActive(false), 5000);
        break;
      case 'scoreBoost':
        setScoreBoostActive(true);
        setTimeout(() => setScoreBoostActive(false), 10000);
        break;
    }
  };

  const startGame = () => {
    setIsPlaying(true);
    setIsPaused(false);
    setCurrentScore(0);
    setCombo(0);
    setLives(3);
    setLevel(1);
    setGameSpeed(2);
    setObstacles([]);
    setPowerUps([]);
    setPlayer({ x: 50, y: 250, size: 20 });
    
    // Reset power-ups
    setActiveShield(false);
    setTimeSlowActive(false);
    setScoreBoostActive(false);
  };

  const pauseGame = () => {
    setIsPaused(!isPaused);
  };

  const endGame = () => {
    setIsPlaying(false);
    setIsPaused(false);
    updateScore(currentScore);
    if (currentScore > gameState.highScore) {
      updateStreak(gameState.currentStreak + 1);
    }
  };

  // Start game loop
  useEffect(() => {
    if (isPlaying && !isPaused) {
      animationRef.current = requestAnimationFrame(gameLoop);
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [gameLoop, isPlaying, isPaused]);

  // Canvas resize
  useEffect(() => {
    const handleResize = () => {
      if (canvas) {
        const container = canvas.parentElement;
        if (container) {
          canvas.width = Math.min(container.clientWidth, 800);
          canvas.height = Math.min(canvas.width * 0.6, 480);
        }
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [canvas]);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Game Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary animate-score-count">
            {currentScore.toLocaleString()}
          </div>
          <div className="text-sm text-text-muted">Score</div>
        </div>
        
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-success">
            {gameState.highScore.toLocaleString()}
          </div>
          <div className="text-sm text-text-muted">High Score</div>
        </div>
        
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-warning">{combo}</div>
          <div className="text-sm text-text-muted">Combo</div>
        </div>
        
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-accent">{level}</div>
          <div className="text-sm text-text-muted">Level</div>
        </div>
      </div>

      {/* Game Canvas */}
      <div className="relative bg-surface rounded-lg p-4">
        <canvas
          ref={canvasRef}
          className="game-canvas w-full h-auto cursor-none"
          onMouseMove={handleMouseMove}
          style={{ aspectRatio: '16/9', maxHeight: '480px' }}
        />
        
        {/* Game Overlay */}
        {!isPlaying && (
          <div className="absolute inset-4 bg-black/50 rounded-lg flex items-center justify-center">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold gradient-text">Reflex Rush</h3>
              <p className="text-text-muted max-w-md">
                Navigate through obstacles, collect power-ups, and build your combo multiplier. 
                Mouse/finger controls your movement.
              </p>
              <button
                onClick={startGame}
                className="bg-gradient-vault text-white px-8 py-3 rounded-lg font-semibold 
                         hover:shadow-glow transition-all duration-300 flex items-center gap-2 mx-auto"
              >
                <Play size={20} />
                Start Game
              </button>
            </div>
          </div>
        )}

        {/* Game Controls */}
        {isPlaying && (
          <div className="absolute top-6 right-6 flex gap-2">
            <button
              onClick={pauseGame}
              className="bg-surface-hover p-2 rounded-lg hover:bg-surface transition-colors"
            >
              {isPaused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            <button
              onClick={endGame}
              className="bg-surface-hover p-2 rounded-lg hover:bg-surface transition-colors"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        )}

        {/* Lives Display */}
        {isPlaying && (
          <div className="absolute top-6 left-6 flex gap-1">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${
                  i < lives ? 'bg-success' : 'bg-surface-hover'
                }`}
              />
            ))}
          </div>
        )}

        {/* Active Power-ups */}
        {isPlaying && (activeShield || timeSlowActive || scoreBoostActive) && (
          <div className="absolute bottom-6 left-6 flex gap-2">
            {activeShield && (
              <div className="bg-accent/20 border border-accent text-accent px-3 py-1 rounded-full text-sm flex items-center gap-1">
                <Shield size={14} />
                Shield
              </div>
            )}
            {timeSlowActive && (
              <div className="bg-warning/20 border border-warning text-warning px-3 py-1 rounded-full text-sm flex items-center gap-1">
                <Clock size={14} />
                Slow
              </div>
            )}
            {scoreBoostActive && (
              <div className="bg-success/20 border border-success text-success px-3 py-1 rounded-full text-sm flex items-center gap-1">
                <TrendingUp size={14} />
                2x Score
              </div>
            )}
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="bg-surface rounded-lg p-4">
        <h4 className="font-semibold mb-2">How to Play</h4>
        <div className="text-sm text-text-muted space-y-1">
          <p>• Move your mouse or finger to control the purple cube</p>
          <p>• Avoid red obstacles and collect power-ups</p>
          <p>• Build combos by collecting multiple items quickly</p>
          <p>• Blue shield protects from one hit</p>
          <p>• Yellow clock slows down time</p>
          <p>• Green boost doubles your score</p>
        </div>
      </div>
    </div>
  );
}