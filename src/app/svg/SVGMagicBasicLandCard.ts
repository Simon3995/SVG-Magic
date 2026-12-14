import { CardSettings } from '../util/types';
import SVGMagicCard from './SVGMagicCard';
import SVGMagicCardBackground from './SVGMagicCardBackground';
import SVGMagicCardCredits from './SVGMagicCardCredits';
import SVGMagicCardDescription from './SVGMagicCardDescription';
import SVGMagicCardHeader from './SVGMagicCardHeader';
import SVGMagicCardImage from './SVGMagicCardImage';
import SVGMagicCardType from './SVGMagicCardType';
import SVGMagicCardWatermark from './SVGMagicCardWatermark';

export default class SVGMagicBasicLandCard extends SVGMagicCard {
	protected background: SVGMagicCardBackground;
	protected header: SVGMagicCardHeader;
	protected type: SVGMagicCardType;
	protected description: SVGMagicCardDescription;
	protected credits: SVGMagicCardCredits;
	protected image: SVGMagicCardImage;
	protected watermark: SVGMagicCardWatermark;

	constructor(parent: SVGElement, x: number, y: number, settings: CardSettings) {
		super(parent, x, y);

		this.background = new SVGMagicCardBackground(this.groupElement, 0, 0, settings);
		this.header = new SVGMagicCardHeader(this.groupElement, 0, 0, settings);
		this.type = new SVGMagicCardType(this.groupElement, 0, 0, settings);
		this.description = new SVGMagicCardDescription(this.groupElement, 0, 0, settings);
		this.credits = new SVGMagicCardCredits(this.groupElement, 0, 0, settings);
		this.image = new SVGMagicCardImage(this.groupElement, 0, 0, settings);
		this.watermark = new SVGMagicCardWatermark(this.groupElement, 0, 0, settings);

		this.setColors(settings);
	}

	private setColors(settings: CardSettings): void {
		switch (settings.watermark?.toLowerCase()) {
			case 'plains':
				this.background.setColor('#97907d');
				this.description.setColor('#d8cc93');
				this.watermark.setColor('#f2f5ec');
				break;
			case 'island':
				this.background.setColor('#4c6594');
				this.description.setColor('#adbfe5');
				this.watermark.setColor('#2149a1');
				break;
			case 'swamp':
				this.background.setColor('#555555');
				this.description.setColor('#a49e9e');
				this.watermark.setColor('#131716');
				break;
			case 'mountain':
				this.background.setColor('#724444');
				this.description.setColor('#dfa286');
				this.watermark.setColor('#bf3533');
				break;
			case 'forest':
				this.background.setColor('#436047');
				this.description.setColor('#abc2ae');
				this.watermark.setColor('#00733f');
				break;
		}
	}
}
