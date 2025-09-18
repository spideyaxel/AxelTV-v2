
import React, { useState, useMemo } from 'react';
import { Channel } from './types';
import { useChannels } from './hooks/useChannels';
import { useFavorites } from './hooks/useFavorites';
import Header from './components/Header';
import ChannelGrid from './components/ChannelGrid';
import VideoPlayer from './components/VideoPlayer';
import { ALL_CATEGORIES } from './constants';
import { Category } from './types';

const App: React.FC = () => {
    const channels = useChannels();
    const { favorites, toggleFavorite, isFavorite } = useFavorites();

    const [activeView, setActiveView] = useState<'home' | 'favorites'>('home');
    const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');

    const filteredChannels = useMemo(() => {
        let channelsToFilter = activeView === 'favorites'
            ? channels.filter(c => favorites.includes(c.id))
            : channels;

        if (selectedCategory !== 'All') {
            channelsToFilter = channelsToFilter.filter(channel => channel.category?.toLowerCase() === selectedCategory.toLowerCase());
        }

        if (searchTerm) {
            channelsToFilter = channelsToFilter.filter(channel =>
                channel.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        return channelsToFilter;
    }, [channels, activeView, favorites, selectedCategory, searchTerm]);

    const handleSelectChannel = (channel: Channel) => {
        setSelectedChannel(channel);
    };

    const handleClosePlayer = () => {
        setSelectedChannel(null);
    };

    const categories: Category[] = ['All', ...ALL_CATEGORIES];

    if (selectedChannel) {
        return <VideoPlayer channel={selectedChannel} onClose={handleClosePlayer} />;
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans">
            <Header
                activeView={activeView}
                setActiveView={setActiveView}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
            />
            <main className="p-4 sm:p-6 lg:p-8">
                {activeView === 'home' && (
                     <nav className="mb-6">
                        <h2 className="text-xl font-bold mb-3 text-gray-300">Categories</h2>
                        <div className="flex flex-wrap gap-2">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 ${
                                        selectedCategory === category
                                            ? 'bg-red-600 text-white'
                                            : 'bg-gray-700 hover:bg-gray-600 text-gray-200'
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </nav>
                )}
               
                <h1 className="text-3xl font-bold mb-6 text-gray-100">
                    {activeView === 'favorites' ? 'My Favorites' : 'All Channels'}
                </h1>
                
                <ChannelGrid
                    channels={filteredChannels}
                    onSelectChannel={handleSelectChannel}
                    favorites={favorites}
                    toggleFavorite={toggleFavorite}
                    isFavorite={isFavorite}
                />

                {activeView === 'favorites' && filteredChannels.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-400 text-lg">You haven't added any favorite channels yet.</p>
                        <p className="text-gray-500 mt-2">Click the heart icon on a channel to add it here.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default App;
