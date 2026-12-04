import { CardSettings, Rect } from "../util/types";
import SVGDiv from "./SVGDiv";
import SVGObject from "./SVGObject";
import SVGRect from "./SVGRect";

export default class SVGMagicCardDescription extends SVGObject {
    protected background?: SVGRect;
    protected description?: SVGDiv;

    constructor(parent: SVGElement, x: number, y: number, settings: CardSettings) {
        super(parent, x, y);

        this.buildBackground(settings);
        this.buildDescription(settings);
    }

    setColor(color: string): void {
        this.background?.setColor(color);
    }

    private buildBackground(settings: CardSettings): void {
        this.background = new SVGRect(
            this.groupElement,
            -270, 112, 542, 271
        )
        this.setColor("#bbbbbb");
    }

    private buildDescription(settings: CardSettings): void {
        const box: Rect = [-260, 120, 520, 280];
        this.description = new SVGDiv(this.groupElement, `
            <div class="carddesc">
                ${settings.description || "This card is without description."}
                <p class="flavor">${settings.flavorText || ""}</p>
            </div>
        `, ...box);
    }
}