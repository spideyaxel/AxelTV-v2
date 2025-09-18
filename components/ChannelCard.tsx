import React from 'react';
import { Channel } from '../types';
import { StarIcon } from './Icons';

interface ChannelCardProps {
    channel: Channel;
    onSelectChannel: (channel: Channel) => void;
    isFavorite: boolean;
    onToggleFavorite: () => void;
}

const ChannelCard: React.FC<ChannelCardProps> = ({ channel, onSelectChannel, isFavorite, onToggleFavorite }) => {
    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent card click when toggling favorite
        onToggleFavorite();
    };

    return (
        <div
            className="group relative bg-gray-800 rounded-lg overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-red-900/50 cursor-pointer"
            onClick={() => onSelectChannel(channel)}
            role="button"
            aria-label={`Play ${channel.name}`}
            tabIndex={0}
            onKeyPress={(e) => { if (e.key === 'Enter') onSelectChannel(channel) }}
        >
            <div className="aspect-video w-full flex items-center justify-center bg-gray-700 p-1">
                <p className="text-white text-center font-semibold text-sm break-words">
                    {channel.name}
                </p>
            </div>
            <button
                onClick={handleFavoriteClick}
                className="absolute top-2 right-2 p-1.5 bg-gray-900/50 rounded-full text-white hover:text-red-500 transition-colors duration-200 z-10"
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
                <StarIcon filled={isFavorite} />
            </button>
        </div>
    );
};

export default ChannelCard;
