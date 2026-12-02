import { CardSettings } from "../util/types";
import SVGBanner from "./SVGBanner";
import SVGDiv from "./SVGDiv";
import SVGObject from "./SVGObject";
import SVGText from "./SVGText";

export default class SVGMagicCardHeader extends SVGObject {
    protected background?: SVGBanner;
    protected title?: SVGText;
    protected cost?: SVGDiv;

    constructor(parent: SVGElement, x: number, y: number, settings: CardSettings) {
        super(parent, x, y);

        this.buildBackground();
        this.buildTitle(settings);
        this.buildCost(settings);
    }

    setColor(color: string): void {
        this.background?.setColor(color);
    }

    private buildBackground(): void {
        this.background = new SVGBanner(
            this.groupElement,
            -275, -404, 550, 56
        )
        this.setColor("#bbbbbb");
    }

    private buildTitle(settings: CardSettings): void {
        this.title = new SVGText(
            this.groupElement,
            settings.title || "Unnamed Card",
            -265, -365,
            31,
            500,
        );
    }

    private buildCost(settings: CardSettings): void {
        this.cost = new SVGDiv(
            this.groupElement,
            `<div class="cost">${settings.cost || ""}</div>`,
            -275, -392,
            545, 100,
        );
    }
}