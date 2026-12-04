import { CardSettings } from "../util/types";
import SVGImage from "./SVGImage";
import SVGObject from "./SVGObject";

export default class SVGMagicCardImage extends SVGObject {
    protected image?: SVGImage;

    constructor (parent: SVGElement, x: number, y: number, settings: CardSettings) {
        super(parent, x, y);

        this.buildImage(settings);
    }

    buildImage(settings: CardSettings): void {
        this.image = new SVGImage(this.groupElement, settings.imageSrc, -270, -340, 540, 385);
    }
}