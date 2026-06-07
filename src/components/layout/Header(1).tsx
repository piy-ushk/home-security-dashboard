import React from 'react';
import { Menu, Bell, Settings, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeaderProps {
  onMenuClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header className="bg-gray-900 border-b border-gray-800">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left section */}
        <div className="flex items-center">
          <button 
            onClick={onMenuClick}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors lg:hidden"
          >
            <Menu className="w-6 h-6 text-gray-400" />
          </button>
          
          <div className="ml-4 flex items-center space-x-3">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center"
            >
              <Bell className="w-5 h-5 text-white" />
            </motion.div>
            <h1 className="text-xl font-semibold text-white">Security Dashboard</h1>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-4">
          {/* System Status */}
          <div className="hidden sm:flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm text-gray-300">System Active</span>
          </div>

          {/* Notification Bell */}
          <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors relative">
            <Bell className="w-5 h-5 text-gray-400" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
          </button>

          {/* Settings */}
          <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-gray-400" />
          </button>

          {/* User Profile */}
          <button className="flex items-center space-x-3 p-2 hover:bg-gray-800 rounded-lg transition-colors">
            <img
              src="/avatar-placeholder.png"
              alt="User"
              className="w-8 h-8 rounded-full bg-gray-700"
            />
            <span className="text-sm text-gray-300 hidden sm:block">Admin</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>
    </header>
  );
};