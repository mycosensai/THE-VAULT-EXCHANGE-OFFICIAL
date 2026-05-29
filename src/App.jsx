import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-4">THE VAULT EXCHANGE</h1>
      <p className="mb-6">Your secure cryptocurrency trading platform</p>
      <div className="bg-gray-800 p-6 rounded-lg max-w-md w-full">
        <h2 className="text-xl font-semibold mb-4">System Status</h2>
        <ul className="space-y-2">
          <li className="flex justify-between">
            <span>CoinMarketCap API:</span>
            <span className="text-green-400">Connected</span>
          </li>
          <li className="flex justify-between">
            <span>Alpha Vantage API:</span>
            <span className="text-green-400">Connected</span>
          </li>
          <li className="flex justify-between">
            <span>Treasury Wallet:</span>
            <span className="text-green-400">Secured</span>
          </li>
        </ul>
      </div>
      <footer className="mt-8 text-gray-400">
        © 2026 THE VAULT EXCHANGE - All rights reserved
      </footer>
    </div>
  );
}

export default App;