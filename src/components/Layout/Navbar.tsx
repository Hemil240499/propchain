import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Wallet } from 'lucide-react';

declare global {
  interface Window {
    ethereum?: any;
  }
}

interface NavbarProps {
  onConnectWallet: () => false ;
  walletConnected: false;
   
}

export const Navbar: React.FC<NavbarProps> = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const [onConnectWallet, setOnConnectWallet] = useState(false);
  const [walletConnected, setWalletConnected] = useState<string | null>(null);
  const [error, setError] = useState<string>("");


  const connectWallet = async () => {
    if (typeof window.ethereum === "undefined") {
      setError("MetaMask is not installed");
      return;
    }

    try {
      const accounts: string[] = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setWalletConnected(accounts[0]);
      setError("");
      
      
    } catch (err: any) {
      if (err.code === 4001) {
        setError("User rejected the request");
      } else {
        setError("Failed to connect wallet");
      }
    }
  };

  const shortAddress = (addr: string) =>
    `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;

  return (
    <div>
    <nav className="bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                <Home className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                PropChain
              </span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                isActive('/') 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Home
            </Link>
            <Link
              to="/listings"
              className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                isActive('/listings') 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Listings
            </Link>
            <Link
              to="/favorites"
              className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                isActive('/favorites') 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Favorites
            </Link>
            <Link
              to="/dashboard"
              className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                isActive('/dashboard') 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Dashboard
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <button
                onClick={() => setOnConnectWallet(true)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                walletConnected
                  ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                  : 'bg-gradient-to-r from-blue-600 to-emerald-500 text-white hover:from-blue-700 hover:to-emerald-600 shadow-lg hover:shadow-xl transform hover:scale-105'
              }`}
            >
              <Wallet className="w-4 h-4" />
              <span className="hidden sm:block">
                {walletConnected ? 'Wallet Connected' : 'Connect Wallet'}
              </span>
            </button>
          </div>
        </div>
      </div>

      
    </nav>
    {onConnectWallet && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-4">Select Wallet</h2>

            {walletConnected ? (
              <div className="p-3 border rounded-lg bg-gray-100">
                <span>Connect Wallet -  </span> 
                <span className="font-mono">{shortAddress(walletConnected)}</span>
              </div>
            ) : (
              <>
                <button
                  onClick={connectWallet}
                  className="w-full px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                >
                  Connect MetaMask
                </button>
                {error && (
                  <div className="mt-3 text-red-600 text-sm">
                    {error.includes("MetaMask") ? (
                      <>
                        MetaMask not detected. 
                        <a
                          href="https://metamask.io/download.html"
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 underline"
                        >
                           Install MetaMask
                        </a>
                      </>
                    ) : (
                      error
                    )}
                  </div>
                )}
              </>
            )}

            <button
              onClick={() => setOnConnectWallet(false)}
               className="flex ml-auto border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors mt-5"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};