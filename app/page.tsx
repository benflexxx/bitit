'use client';
import { useState, useEffect } from 'react';

export default function BititDashboard() {
  const [agentStatus, setAgentStatus] = useState('SYNCING...');
  const [conviction, setConviction] = useState(0);

  // Simulated polling for the dashboard
  useEffect(() => {
    setTimeout(() => {
      setAgentStatus('ACTIVE: SCANNING SOSOVALUE');
      setConviction(88);
    }, 2000);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-blue-500/30">
      {/* Top Navigation */}
      <nav className="border-b border-gray-800 p-6 flex justify-between items-center bg-[#0f0f0f]">
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 bg-blue-500 rounded-full animate-pulse"></div>
          <h1 className="text-xl font-bold tracking-tight">Bitit <span className="text-gray-500 font-normal">Terminal</span></h1>
        </div>
        <div className="flex items-center space-x-4 text-sm font-medium">
          <span className="flex items-center text-green-400">
            <span className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
            {agentStatus}
          </span>
        </div>
      </nav>

      {/* Main Grid Architecture */}
      <main className="p-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Module 1: AI Reasoning Output */}
        <div className="col-span-2 border border-gray-800 rounded-xl p-6 bg-[#121212] shadow-2xl">
          <h2 className="text-sm text-gray-400 font-semibold mb-4 tracking-widest uppercase">Live Agent Reasoning</h2>
          <div className="flex items-end space-x-4 mb-6">
            <span className="text-6xl font-light text-white">{conviction}%</span>
            <span className="text-lg text-gray-500 mb-2">Conviction Score</span>
          </div>
          <div className="p-4 bg-blue-900/10 border border-blue-500/20 rounded-lg text-blue-200 text-sm leading-relaxed">
            <p><strong>System Log:</strong> SoSoValue ETF net inflow detected at +$142M. Sentiment metrics indicate divergence from price action. Initiating crypto routing sequence for wBTC accumulation.</p>
          </div>
        </div>

        {/* Module 2: Non-Custodial Vault Management */}
        <div className="border border-gray-800 rounded-xl p-6 bg-[#121212] flex flex-col justify-between">
          <div>
            <h2 className="text-sm text-gray-400 font-semibold mb-4 tracking-widest uppercase">Vault Liquidity</h2>
            <div className="text-3xl font-medium text-white mb-1">24.50 USDC</div>
            <div className="text-xs text-gray-500 mb-8">Ready for autonomous deployment</div>
          </div>
          
          <div className="space-y-3">
            <button className="w-full bg-white text-black font-semibold py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-gray-200 transition-colors">
              <span>Deposit Crypto</span>
            </button>
            <button className="w-full bg-transparent border border-gray-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-gray-800 transition-colors">
              <span>Withdraw Crypto</span>
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}