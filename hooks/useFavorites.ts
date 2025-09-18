
import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'axeltv-favorites';

export const useFavorites = () => {
    const [favorites, setFavorites] = useState<string[]>([]);

    useEffect(() => {
        try {
            const storedFavorites = localStorage.getItem(FAVORITES_KEY);
            if (storedFavorites) {
                setFavorites(JSON.parse(storedFavorites));
            }
        } catch (error) {
            console.error("Failed to load favorites from localStorage:", error);
            setFavorites([]);
        }
    }, []);

    const saveFavorites = (newFavorites: string[]) => {
        try {
            setFavorites(newFavorites);
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
        } catch (error) {
            console.error("Failed to save favorites to localStorage:", error);
        }
    };

    const toggleFavorite = useCallback((channelId: string) => {
        setFavorites(prevFavorites => {
            const newFavorites = prevFavorites.includes(channelId)
                ? prevFavorites.filter(id => id !== channelId)
                : [...prevFavorites, channelId];
            saveFavorites(newFavorites);
            return newFavorites;
        });
    }, []);

    const isFavorite = useCallback((channelId: string) => {
        return favorites.includes(channelId);
    }, [favorites]);

    return { favorites, toggleFavorite, isFavorite };
};
