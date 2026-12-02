import { CardSettings } from "../util/types";
import SVGObject from "./SVGObject";
import SVGRect from "./SVGRect";

export default class SVGMagicCardBackground extends SVGObject {
    protected background?: SVGRect;

    constructor(parent: SVGElement, x: number, y: number, settings: CardSettings) {
        super(parent, x, y);

        this.buildBackground();
        this.setColor("#dddddd");
    }

    setColor(color: string): void {
        this.background?.setColor(color);
    }

    protected buildBackground() {
        this.background = new SVGRect(this.groupElement, -315, -440, 630, 880);
        this.background.setCornerRadius(30);
    }
}