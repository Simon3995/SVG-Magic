import SVGObject from './SVGObject';

export default class SVGSVG extends SVGObject {
	protected readonly svgElement: SVGSVGElement;
	private loaded: boolean = false;
	private fillColor: string = '#000000';

	constructor(
		parent: SVGElement,
		src: string,
		x: number,
		y: number,
		width: number,
		height: number,
		fillColor: string = '#000000',
	) {
		super(parent, x, y);
		this.svgElement = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
		this.svgElement.setAttribute('width', width.toString());
		this.svgElement.setAttribute('height', height.toString());
		this.svgElement.setAttribute('viewBox', `0 0 ${width} ${height}`);
		this.svgElement.setAttribute('preserveAspectRatio', 'xMidYMid meet');
		this.svgElement.setAttribute('overflow', 'visible');
		this.groupElement.appendChild(this.svgElement);
		this.fillColor = fillColor;
		this.loadSVG(src);
	}

	loadSVG(src: string): void {
		fetch(src)
			.then((response) => {
				if (!response.ok) {
					throw new Error(`Failed to load SVG: ${response.status} ${response.statusText}`);
				}
				return response.text();
			})
			.then((svgText) => {
				this.embedSVG(svgText);
				this.loaded = true;
				this.applyFill(this.fillColor);
			})
			.catch((error) => {
				console.warn(`Could not load SVG ${src}:`, error);
			});
	}

	private embedSVG(svgText: string): void {
		// parse fetched SVG text
		const parser = new DOMParser();
		const doc = parser.parseFromString(svgText, 'image/svg+xml');

		// DOMParser returns a <parsererror> document on malformed input
		const parserError = doc.querySelector('parsererror');
		if (parserError) {
			console.warn('Invalid SVG content:', parserError.textContent);
			return;
		}

		const root = doc.documentElement as unknown as SVGSVGElement;

		// copy all child nodes
		Array.from(root.childNodes).forEach((node) => {
			this.svgElement.appendChild(this.svgElement.ownerDocument.importNode(node, true));
		});

		// apply fill color to all drawable elements
		this.applyFill(this.fillColor);

		// optionally propagate the source viewBox so scaling is preserved
		const viewBox = root.getAttribute('viewBox');
		if (viewBox) {
			this.svgElement.setAttribute('viewBox', viewBox);
		}
	}

	// apply fill color and remove explicitly set stroke styles
	applyFill(fillColor: string): void {
		const drawables = this.svgElement.querySelectorAll(
			'path, circle, rect, ellipse, polygon, polyline, line, text, use',
		);
		drawables.forEach((el) => {
			(el as SVGElement).setAttribute('fill', fillColor);
			(el as SVGElement).setAttribute('stroke', 'none');
		});
	}

	setFillColor(fillColor: string): void {
		this.fillColor = fillColor;
		if (this.loaded) this.applyFill(fillColor);
	}

	setWidth(width: number): void {
		this.svgElement.setAttribute('width', width.toString());
	}

	setHeight(height: number): void {
		this.svgElement.setAttribute('height', height.toString());
	}

	setOpacity(opacity: number): void {
		this.svgElement.setAttribute('style', `opacity: ${opacity}`);
	}
}
