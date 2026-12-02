import { CardSettings, Rect } from "../util/types";
import SVGDiv from "./SVGDiv";
import SVGImage from "./SVGImage";
import SVGMagicCard from "./SVGMagicCard";
import SVGMagicCardBackground from "./SVGMagicCardBackground";
import SVGMagicCardHeader from "./SVGMagicCardHeader";
import SVGRect from "./SVGRect";
import SVGText from "./SVGText";

export default class SVGMagicCreatureCard extends SVGMagicCard {
    // protected readonly reference: SVGImage;
    protected readonly type: SVGDiv;
    protected readonly description: SVGDiv;
    protected readonly stats: SVGText;
    protected readonly credit: SVGDiv;

    protected header: SVGMagicCardHeader;
    protected background: SVGMagicCardBackground;

    constructor (parent: SVGElement, x: number, y: number, settings: CardSettings) {
        super(parent, x, y);
        
        this.background = new SVGMagicCardBackground(this.groupElement, 0, 0, settings);
        this.header = new SVGMagicCardHeader(this.groupElement, 0, 0, settings);

        // this.reference = new SVGImage(this.groupElement, "/assets/dina_soul_steeper.jpg", -315, -440, 630, 880);
        // this.reference.setOpacity(0.4);

        // type
        this.type = new SVGDiv(this.groupElement, `
            <div class="type">${settings.type || "Card"}${settings.subtype ? " - " + settings.subtype : ""}</div>
        `, -260, 62, 520, 100);

        // description
        let box: Rect = [-260, 120, 520, 280];
        this.description = new SVGDiv(this.groupElement, `
            <div class="carddesc">
                ${settings.description || "This card is without description."}
                <p class="flavor">${settings.flavorText || ""}</p>
            </div>
        `, ...box);

        // power/toughness
        this.stats = new SVGText(this.groupElement, settings.stats || "", 210, 380, 32);

        // card credits
        this.credit = new SVGDiv(this.groupElement, `
            <p class="credit">${settings.credits || "A custom SVGMagicCard"}</p>
        `, -275, 390, 520, 280);
    }
}