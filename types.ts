
export interface Channel {
    id: string;
    name: string;
    logo: string;
    url: string;
    category?: string;
}

export type Category = 'News' | 'Sports' | 'Music' | 'Lifestyle' | 'Kids' | 'Movies' | 'Animation' | 'General' | 'Business' | 'Science' | 'Documentary' | 'Entertainment' | 'Religious' | 'Culture' | 'Education' | 'All' | 'Comedy' | 'Classic' | 'Relax' | 'Legislative'
