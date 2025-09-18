
import React from 'react';
import { Channel } from '../types';
import ChannelCard from './ChannelCard';

interface ChannelGridProps {
    channels: Channel[];
    onSelectChannel: (channel: Channel) => void;
    favorites: string[];
    toggleFavorite: (channelId: string) => void;
    isFavorite: (channelId: string) => boolean;
}

const ChannelGrid: React.FC<ChannelGridProps> = ({ channels, onSelectChannel, favorites, toggleFavorite, isFavorite }) => {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-4 sm:gap-6">
            {channels.map(channel => (
                <ChannelCard
                    key={channel.id}
                    channel={channel}
                    onSelectChannel={onSelectChannel}
                    isFavorite={isFavorite(channel.id)}
                    onToggleFavorite={() => toggleFavorite(channel.id)}
                />
            ))}
        </div>
    );
};

export default ChannelGrid;
