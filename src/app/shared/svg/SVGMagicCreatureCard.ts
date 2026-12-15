import { CardSettings } from '../util/types';
import SVGMagicCard from './SVGMagicCard';
import SVGMagicCardBackground from './SVGMagicCardBackground';
import SVGMagicCardCredits from './SVGMagicCardCredits';
import SVGMagicCardDescription from './SVGMagicCardDescription';
import SVGMagicCardHeader from './SVGMagicCardHeader';
import SVGMagicCardImage from './SVGMagicCardImage';
import SVGMagicCardStats from './SVGMagicCardStats';
import SVGMagicCardType from './SVGMagicCardType';
import SVGMagicCardWatermark from './SVGMagicCardWatermark';

export default class SVGMagicCreatureCard extends SVGMagicCard {
	protected header: SVGMagicCardHeader;
	protected background: SVGMagicCardBackground;
	protected type: SVGMagicCardType;
	protected description: SVGMagicCardDescription;
	protected stats: SVGMagicCardStats;
	protected credits: SVGMagicCardCredits;
	protected image: SVGMagicCardImage;
	protected watermark: SVGMagicCardWatermark;

	constructor(parent: SVGElement, x: number, y: number, settings: CardSettings) {
		super(parent, x, y);

		this.background = new SVGMagicCardBackground(this.groupElement, 0, 0, settings);
		this.header = new SVGMagicCardHeader(this.groupElement, 0, 0, settings);
		this.type = new SVGMagicCardType(this.groupElement, 0, 0, settings);
		this.description = new SVGMagicCardDescription(this.groupElement, 0, 0, settings);
		this.stats = new SVGMagicCardStats(this.groupElement, 0, 0, settings);
		this.credits = new SVGMagicCardCredits(this.groupElement, 0, 0, settings);
		this.image = new SVGMagicCardImage(this.groupElement, 0, 0, settings);
		this.watermark = new SVGMagicCardWatermark(this.groupElement, 0, 0, settings);
	}
}
