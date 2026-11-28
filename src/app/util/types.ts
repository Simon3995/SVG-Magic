export interface Vec2 {
    x: number;
    y: number;
}

export interface Transform {
    translate: Vec2;
    rotate: number;
}

export interface CardSettings {
    title?: string,
    type?: string,
    subtype?: string,
    description?: string,
    power?: number,
    toughness?: number,
    credits?: string,
}

export type Rect = [number, number, number, number];