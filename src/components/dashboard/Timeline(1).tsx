import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Camera, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';

interface TimelineEvent {
    id: string;
    timestamp: string;
    imageUrl: string;
    type: 'motion' | 'alert' | 'sensor';
    description: string;
}

interface TimelineProps {
    onImageClick?: (imageUrl: string) => void;
}

export const Timeline: React.FC<TimelineProps> = ({ onImageClick }) => {
    const [scrollPosition, setScrollPosition] = useState(0);
    
    const events: TimelineEvent[] = [
        {
            id: '1',
            timestamp: new Date().toISOString(),
            imageUrl: '/captured_images/img_20250514_185115_951.jpg',
            type: 'motion',
            description: 'Motion detected in living room'
        },
        {
            id: '2',
            timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
            imageUrl: '/captured_images/img_20250514_185135_819.jpg',
            type: 'alert',
            description: 'Unusual activity detected'
        },
        // Add more events as needed
    ];

    const scroll = (direction: 'left' | 'right') => {
        const newPosition = direction === 'left'
            ? Math.max(0, scrollPosition - 300)
            : scrollPosition + 300;
        setScrollPosition(newPosition);
    };

    return (
        <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Recent Activity</h2>
                <div className="flex space-x-2">
                    <button
                        onClick={() => scroll('left')}
                        className="p-2 rounded-lg bg-gray-800 text-gray-400 hover:text-white transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="p-2 rounded-lg bg-gray-800 text-gray-400 hover:text-white transition-colors"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="relative overflow-hidden">
                <motion.div
                    className="flex space-x-4"
                    animate={{ x: -scrollPosition }}
                    transition={{ type: "spring", damping: 20 }}
                >
                    {events.map((event) => (
                        <motion.div
                            key={event.id}
                            className="flex-none w-64 cursor-pointer"
                            whileHover={{ scale: 1.02 }}
                            onClick={() => onImageClick?.(event.imageUrl)}
                        >
                            <div className="relative aspect-video rounded-lg overflow-hidden">
                                <img
                                    src={event.imageUrl}
                                    alt={event.description}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-2 left-2 right-2">
                                    <div className="flex items-center space-x-1 text-white/80 text-sm mb-1">
                                        {event.type === 'motion' && <Camera className="w-4 h-4" />}
                                        {event.type === 'alert' && <AlertTriangle className="w-4 h-4 text-red-400" />}
                                        <span>{format(new Date(event.timestamp), 'HH:mm:ss')}</span>
                                    </div>
                                    <p className="text-white text-sm line-clamp-2">{event.description}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};