// src/types/index.ts

export interface Alert {
    id: string;
    type: 'Intrusion' | 'Animal' | 'Misplaced Object';
    timestamp: string;
    description: string;
}

export interface CameraFeed {
    id: string;
    imageUrl: string;
    timestamp: string;
    aiDescription: string;
}

export interface SensorEvent {
    id: string;
    type: string;
    timestamp: string;
    details: string;
}

export interface SystemStatus {
    lastImageCapture: string;
    lastSensorEvent: string;
    overallStatus: 'Online' | 'Offline' | 'Warning';
}

export interface User {
    id: string;
    name: string;
    avatarUrl: string;
}