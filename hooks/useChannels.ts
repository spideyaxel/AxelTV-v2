
import { useState, useEffect } from 'react';
import { Channel } from '../types';
import { M3U_CONTENT } from '../constants';
import { parseM3U } from '../services/m3uParser';

export const useChannels = (): Channel[] => {
    const [channels, setChannels] = useState<Channel[]>([]);

    useEffect(() => {
        const parsedChannels = parseM3U(M3U_CONTENT);
        setChannels(parsedChannels);
    }, []);

    return channels;
};
