import { CardSettings, Rect } from '../util/types';
import SVGMagicCard from './SVGMagicCard';
import SVGSVG from './SVGSVG';

export default class SVGMagicCardWatermark extends SVGMagicCard {
	protected watermark?: SVGSVG;

	constructor(parent: SVGElement, x: number, y: number, settings: CardSettings) {
		super(parent, x, y);

		if (settings.watermark) this.buildWatermark(settings);
	}

	protected buildWatermark(settings: CardSettings): void {
		const box: Rect = [-270, 112, 542, 271];
		this.watermark = new SVGSVG(
			this.groupElement,
			`/assets/svg/${settings.watermark?.toLowerCase()}.svg`,
			...box,
			'#00000020',
		);
	}

	setColor(color: string): void {
		this.watermark?.setFillColor(color);
	}
}
