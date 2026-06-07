import React from 'react';
import { AlertTriangle, Shield, Bell } from 'lucide-react';
import { Alert } from '../../types';

interface AlertCardProps {
  alert?: Alert;
}

export const AlertCard: React.FC<AlertCardProps> = () => {
  const alerts = [
    { type: 'intrusion', count: 0, description: 'No intrusions detected', icon: AlertTriangle, color: 'text-red-500' },
    { type: 'animal', count: 2, description: 'Pet movements detected', icon: Shield, color: 'text-yellow-500' },
    { type: 'object', count: 1, description: 'Object displacement', icon: Bell, color: 'text-blue-500' }
  ];

  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Alerts Overview</h2>
        <div className="flex items-center text-green-400">
          <Shield className="w-5 h-5 mr-2" />
          <span className="text-sm">System Secure</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {alerts.map((alert) => {
          const Icon = alert.icon;
          return (
            <div
              key={alert.type}
              className="bg-gray-800 rounded-lg p-4 flex flex-col items-center transition-transform hover:scale-105"
            >
              <Icon className={`w-8 h-8 mb-2 ${alert.color}`} />
              <div className={`text-2xl font-bold mb-2 ${
                alert.count > 0 ? alert.color : 'text-green-500'
              }`}>
                {alert.count}
              </div>
              <div className="text-sm text-gray-400 text-center">
                {alert.description}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AlertCard;