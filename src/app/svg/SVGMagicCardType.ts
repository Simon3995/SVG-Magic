import { CardSettings } from "../util/types";
import SVGBanner from "./SVGBanner";
import SVGDiv from "./SVGDiv";
import SVGObject from "./SVGObject";

export default class SVGMagicCardType extends SVGObject {
    protected background?: SVGBanner;
    protected typeText?: SVGDiv;

    constructor(parent: SVGElement, x: number, y: number, settings: CardSettings) {
        super(parent, x, y);

        this.buildBackground(settings);
        this.buildTypeText(settings);
    }

    setColor(color: string): void {
        this.background?.setColor(color);
    }

    private buildBackground(settings: CardSettings): void {
        this.background = new SVGBanner(
            this.groupElement,
            -275, 54, 550, 52
        )
        this.setColor("#bbbbbb");
    }

    private buildTypeText(settings: CardSettings): void {
        this.typeText = new SVGDiv(this.groupElement, `
            <div class="type">${settings.type || "Card"}${settings.subtype ? " - " + settings.subtype : ""}</div>
        `, -260, 62, 520, 100);
    }
}