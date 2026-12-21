
export type Item = {
    id: string;
    type: "art" | "article";
    title: string;
    body?: string;
    imageUrl?: string
    x: number; y: number; w: number; h: number;
    color?: string;
};

export type Article = {
    id: string;
    slug: string;
    title: string;
    body: string;
    imageUrl?: string;
    personal?: boolean;
    createdAt: string;
};

export type Snap = {
    id: string;
    caption: string;
    imageUrl: String;
    createdAt: string
};


