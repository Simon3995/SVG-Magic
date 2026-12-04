export interface Vec2 {
    x: number;
    y: number;
}

export interface Transform {
    translate: Vec2;
    rotate: number;
}

export type Rect = [number, number, number, number];

export interface CardSettings {
    title?: string,
    cost?: string,
    imageSrc: string,
    type?: string,
    subtype?: string,
    description?: string,
    flavorText?: string,
    stats?: string,
    credits?: string,
    image?: HTMLImageElement,
}
