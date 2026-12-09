import { CardSettings, Rect } from '../util/types';
import SVGMagicCard from './SVGMagicCard';
import SVGSVG from './SVGSVG';

export default class SVGMagicCardWatermark extends SVGMagicCard {
	protected watermark?: SVGSVG;

	constructor(parent: SVGElement, x: number, y: number, settings: CardSettings) {
		super(parent, x, y);

		this.buildWatermark();
	}

	protected buildWatermark() {
		const box: Rect = [-260, 120, 520, 280];
		this.watermark = new SVGSVG(this.groupElement, '/assets/svg/boros.svg', ...box, '#00000020');
	}
}
