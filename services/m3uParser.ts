import { Channel } from '../types';
import { ALL_CATEGORIES } from '../constants';

const capitalize = (s: string) => s && s[0].toUpperCase() + s.slice(1);

const findCategory = (groupTitle: string): string | undefined => {
    if (!groupTitle) return 'General';
    const lowerGroupTitle = groupTitle.toLowerCase();
    const category = ALL_CATEGORIES.find(cat => lowerGroupTitle.includes(cat.toLowerCase()));
    return category ? capitalize(category) : capitalize(groupTitle.split(/[,;]/)[0].trim());
};

export const parseM3U = (m3uContent: string): Channel[] => {
    const channels: Channel[] = [];
    const lines = m3uContent.split('\n');
    let currentChannelInfo: Partial<Channel> = {};

    for (const line of lines) {
        if (line.startsWith('#EXTINF:')) {
            const infoLine = line.substring(line.indexOf(' ') + 1);
            
            const tvgIdMatch = infoLine.match(/tvg-id="([^"]*)"/);
            const tvgLogoMatch = infoLine.match(/tvg-logo="([^"]*)"/);
            const groupTitleMatch = infoLine.match(/group-title="([^"]*)"/);
            const nameMatch = infoLine.match(/,(.*)/);

            const name = nameMatch ? nameMatch[1].trim() : 'Unknown Channel';
            const id = (tvgIdMatch && tvgIdMatch[1]) ? tvgIdMatch[1] : name; // Use name as fallback for ID

            currentChannelInfo = {
                id: id,
                name: name,
                logo: tvgLogoMatch ? tvgLogoMatch[1] : '',
                category: findCategory(groupTitleMatch ? groupTitleMatch[1] : '')
            };
        } else if (line.trim() && !line.startsWith('#') && currentChannelInfo.id) {
            currentChannelInfo.url = line.trim();
            channels.push(currentChannelInfo as Channel);
            currentChannelInfo = {};
        }
    }

    return channels.filter(c => c.id && c.url);
};
