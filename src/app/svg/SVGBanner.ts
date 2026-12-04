import SVGObject from "./SVGObject";

/**
 * A "banner" is a rectangle-like shape whose left and right edges bulge outward
 * slightly as circular arc segments
 */
export default class SVGBanner extends SVGObject {
    protected readonly pathElement: SVGPathElement;

    constructor(parent: SVGElement, x: number, y: number, width: number, height: number) {
        super(parent, x, y);
        this.pathElement = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        this.pathElement.setAttribute('d', SVGBanner.bannerPath(width, height));
        this.groupElement.appendChild(this.pathElement);
    }

    setColor(color: string): void {
        this.pathElement.setAttribute('fill', color);
    }

    setCornerRadius(radius: number): void {
        this.pathElement.setAttribute('stroke-linejoin', 'round');
        this.pathElement.setAttribute('stroke', this.pathElement.getAttribute('fill') || 'none');
        this.pathElement.setAttribute('stroke-width', (radius * 2).toString());
    }

    // build SVG path as string
    protected static bannerPath(width: number, height: number): string {
        const bulgeFactor = 0.25;
        const s = bulgeFactor * (height / 2);
        const h = height;
        const R = (s * s + (h / 2) * (h / 2)) / (2 * s);

        return [
            `M 0 0`,
            `L ${width} 0`,
            `A ${R} ${R} 0 0 1 ${width} ${height}`,   // right edge, bulges right
            `L 0 ${height}`,
            `A ${R} ${R} 0 0 1 0 0`,                  // left edge, bulges left
            `Z`,
        ].join(' ');
    }
}