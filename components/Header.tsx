
import React from 'react';
import { SearchIcon, StarIcon, HomeIcon } from './Icons';

interface HeaderProps {
    activeView: 'home' | 'favorites';
    setActiveView: (view: 'home' | 'favorites') => void;
    searchTerm: string;
    setSearchTerm: (term: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, searchTerm, setSearchTerm }) => {
    return (
        <header className="bg-gray-900/80 backdrop-blur-md sticky top-0 z-50 p-4 sm:px-6 lg:px-8 border-b border-gray-700">
            <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <h1 className="text-3xl font-bold text-red-600">AxelTV</h1>
                    <nav className="flex items-center gap-2 sm:gap-4">
                         <button 
                            onClick={() => setActiveView('home')}
                            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeView === 'home' ? 'bg-red-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
                        >
                            <HomeIcon />
                            <span className="hidden sm:inline">Home</span>
                        </button>
                        <button 
                            onClick={() => setActiveView('favorites')}
                            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeView === 'favorites' ? 'bg-red-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}
                        >
                           <StarIcon filled={activeView === 'favorites'} />
                           <span className="hidden sm:inline">Favorites</span>
                        </button>
                    </nav>
                </div>
                <div className="relative w-full sm:w-auto sm:max-w-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon />
                    </div>
                    <input
                        type="text"
                        placeholder="Search channels..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-gray-800 border border-gray-600 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                    />
                </div>
            </div>
        </header>
    );
};

export default Header;
