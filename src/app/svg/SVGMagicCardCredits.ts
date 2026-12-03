import { CardSettings } from "../util/types";
import SVGDiv from "./SVGDiv";
import SVGObject from "./SVGObject";

export default class SVGMagicCardCredits extends SVGObject {
    protected creditsText?: SVGDiv;

    constructor (parent: SVGElement, x: number, y: number, settings: CardSettings) {
        super(parent, x, y);

        this.buildCreditsText(settings);
    }

    protected buildCreditsText(settings: CardSettings) {
        this.creditsText = new SVGDiv(this.groupElement, `
            <p class="credit">${settings.credits || "A custom SVGMagicCard"}</p>
        `, -275, 390, 520, 280);
    }
}