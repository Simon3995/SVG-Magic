import { CardSettings } from '../util/types';
import SVGImage from './SVGImage';
import SVGMagicCard from './SVGMagicCard';

export default class SVGMagicCardWatermark extends SVGMagicCard {
	protected watermark?: SVGImage;

	constructor(parent: SVGElement, x: number, y: number, settings: CardSettings) {
		super(parent, x, y);

		this.buildWatermark();
	}

	protected buildWatermark() {
		// TODO: how to display SVGs with reduced opacity? SVGImage aint gonna cut it
	}
}
