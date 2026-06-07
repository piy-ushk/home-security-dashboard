import React from 'react';
import AlertCard from '../components/dashboard/AlertCard';
import { useAlerts } from '../utils/api';

const Alerts: React.FC = () => {
    const { alerts, loading, error } = useAlerts();

    if (loading) {
        return <div>Loading alerts...</div>;
    }

    if (error) {
        return <div>Error loading alerts: {error.message}</div>;
    }

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Alerts</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {alerts.map(alert => (
                    <AlertCard key={alert.id} alert={alert} />
                ))}
            </div>
        </div>
    );
};

export default Alerts;