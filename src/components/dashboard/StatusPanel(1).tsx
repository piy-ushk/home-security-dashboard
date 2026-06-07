import React from 'react';
import { Activity, Wifi, HardDrive } from 'lucide-react';

export const StatusPanel: React.FC = () => {
  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
      <h2 className="text-xl font-semibold text-white mb-6">System Status</h2>
      
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Activity className="w-5 h-5 text-green-400" />
            <span className="text-gray-300">Last Activity</span>
          </div>
          <span className="text-white font-medium">2 minutes ago</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Wifi className="w-5 h-5 text-blue-400" />
            <span className="text-gray-300">Connected Sensors</span>
          </div>
          <div className="flex items-center">
            <span className="text-white font-medium">12/12</span>
            <div className="ml-2 w-2 h-2 rounded-full bg-green-500"></div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <HardDrive className="w-5 h-5 text-purple-400" />
            <span className="text-gray-300">Storage</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-purple-500 rounded-full"
                style={{ width: '32%' }}
              />
            </div>
            <span className="text-white font-medium">32%</span>
          </div>
        </div>
      </div>
    </div>
  );
};