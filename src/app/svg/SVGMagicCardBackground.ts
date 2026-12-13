import { CardSettings } from '../util/types';
import SVGObject from './SVGObject';
import SVGRect from './SVGRect';

export default class SVGMagicCardBackground extends SVGObject {
	protected border?: SVGRect;
	protected background?: SVGRect;

	constructor(parent: SVGElement, x: number, y: number, settings: CardSettings) {
		super(parent, x, y);

		this.buildBackground(settings);
	}

	setColor(color: string): void {
		this.background?.setColor(color);
	}

	protected buildBackground(settings: CardSettings) {
		this.border = new SVGRect(this.groupElement, -315, -440, 630, 880);
		this.border.setCornerRadius(30);
		this.border.setColor('#202020');

		this.background = new SVGRect(this.groupElement, -295, -420, 590, 740);
		this.background.setCornerRadius(10);
		this.background.setColor(settings.color || '#666666');
	}
}
