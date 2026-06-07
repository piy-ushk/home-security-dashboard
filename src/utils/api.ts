import { useState, useEffect } from 'react';
import { Alert, CameraFeed, SystemStatus } from '../types';

// Mock data for demonstration
const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'Intrusion',
    timestamp: new Date().toISOString(),
    description: 'Motion detected in living room'
  },
  {
    id: '2',
    type: 'Animal',
    timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    description: 'Pet movement detected in kitchen'
  }
];

const mockCameraFeeds: CameraFeed[] = [
  {
    id: '1',
    imageUrl: '/captured_images/img_20250514_185115_951.jpg',
    timestamp: new Date().toISOString(),
    aiDescription: 'Living room - no unusual activity detected'
  },
  {
    id: '2',
    imageUrl: '/captured_images/img_20250514_185135_819.jpg',
    timestamp: new Date(Date.now() - 2 * 60000).toISOString(),
    aiDescription: 'Kitchen - pet detected near food bowl'
  }
];

const mockSystemStatus: SystemStatus = {
  lastImageCapture: new Date(Date.now() - 30000).toISOString(),
  lastSensorEvent: new Date(Date.now() - 120000).toISOString(),
  overallStatus: 'Online'
};

// API functions
export const fetchAlerts = async (): Promise<Alert[]> => {
  try {
    // In production, this would be a real API call
    // const response = await fetch(`${API_BASE_URL}/alerts`);
    // return await response.json();

    // For demo purposes, return mock data
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockAlerts), 500);
    });
  } catch (error) {
    console.error('Error fetching alerts:', error);
    return [];
  }
};

export const fetchCameraFeeds = async (): Promise<CameraFeed[]> => {
  try {
    // In production, this would be a real API call
    // const response = await fetch(`${API_BASE_URL}/camera-feeds`);
    // return await response.json();

    // For demo purposes, return mock data
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockCameraFeeds), 500);
    });
  } catch (error) {
    console.error('Error fetching camera feeds:', error);
    return [];
  }
};

export const fetchSystemStatus = async (): Promise<SystemStatus> => {
  try {
    // In production, this would be a real API call
    // const response = await fetch(`${API_BASE_URL}/system-status`);
    // return await response.json();

    // For demo purposes, return mock data
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockSystemStatus), 500);
    });
  } catch (error) {
    console.error('Error fetching system status:', error);
    return mockSystemStatus;
  }
};

// Custom hooks for data fetching
export const useAlerts = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadAlerts = async () => {
      try {
        setLoading(true);
        const data = await fetchAlerts();
        setAlerts(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    loadAlerts();
  }, []);

  return { alerts, loading, error };
};

export const useCameraFeeds = () => {
  const [feeds, setFeeds] = useState<CameraFeed[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadFeeds = async () => {
      try {
        setLoading(true);
        const data = await fetchCameraFeeds();
        setFeeds(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    loadFeeds();
  }, []);

  return { feeds, loading, error };
};

export const useSystemStatus = () => {
  const [status, setStatus] = useState<SystemStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadStatus = async () => {
      try {
        setLoading(true);
        const data = await fetchSystemStatus();
        setStatus(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    loadStatus();
  }, []);

  return { status, loading, error };
};