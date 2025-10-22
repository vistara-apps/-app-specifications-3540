import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-surface/50 backdrop-blur-lg border-b border-surface-hover sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-vault rounded-lg flex items-center justify-center">
              <Zap size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold gradient-text">ArcadeVault</h1>
              <p className="text-xs text-text-muted">Play. Earn. Prove.</p>
            </div>
          </div>
          
          {/* Wallet Connection */}
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}