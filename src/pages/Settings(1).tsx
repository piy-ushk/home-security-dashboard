import React, { useState } from 'react';

const Settings: React.FC = () => {
    const [captureInterval, setCaptureInterval] = useState(60);
    const [sensorSensitivity, setSensorSensitivity] = useState('Medium');
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    const handleCaptureIntervalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCaptureInterval(Number(e.target.value));
    };

    const handleSensorSensitivityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSensorSensitivity(e.target.value);
    };

    const handleNotificationsToggle = () => {
        setNotificationsEnabled(!notificationsEnabled);
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Settings</h1>
            <div className="mb-6">
                <label className="block mb-2">Capture Interval (seconds):</label>
                <input
                    type="number"
                    value={captureInterval}
                    onChange={handleCaptureIntervalChange}
                    className="border rounded p-2 w-full"
                />
            </div>
            <div className="mb-6">
                <label className="block mb-2">Sensor Sensitivity:</label>
                <select
                    value={sensorSensitivity}
                    onChange={handleSensorSensitivityChange}
                    className="border rounded p-2 w-full"
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
            </div>
            <div className="mb-6">
                <label className="flex items-center">
                    <input
                        type="checkbox"
                        checked={notificationsEnabled}
                        onChange={handleNotificationsToggle}
                        className="mr-2"
                    />
                    Enable Notifications
                </label>
            </div>
            <button className="bg-blue-500 text-white rounded px-4 py-2">Save Settings</button>
        </div>
    );
};

export default Settings;