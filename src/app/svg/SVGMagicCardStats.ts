import { CardSettings } from "../util/types";
import SVGBanner from "./SVGBanner";
import SVGObject from "./SVGObject";
import SVGText from "./SVGText";

export default class SVGMagicCardStats extends SVGObject {
    protected background?: SVGBanner;
    protected statsText?: SVGText;

    constructor(parent: SVGElement, x: number, y: number, settings: CardSettings) {
        super(parent, x, y);

        this.buildBackground();
        this.buildTypeText(settings);
    }

    setColor(color: string): void {
        this.background?.setColor(color);
    }

    private buildBackground(): void {
        this.background = new SVGBanner(
            this.groupElement,
            180, 345, 105, 52
        )
        this.setColor("#5aaffe");
    }

    private buildTypeText(settings: CardSettings): void {
        this.statsText = new SVGText(this.groupElement, settings.stats || "", 210, 380, 32);
    }
}