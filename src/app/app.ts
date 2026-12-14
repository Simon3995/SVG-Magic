import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import SVGMagicCreatureCard from './svg/SVGMagicCreatureCard';
import { sym } from './util/symbols';
import { SVGMagicInstantCard } from './svg/SVGMagicBasicCard';
import SVGMagicBasicLandCard from './svg/SVGMagicBasicLandCard';

@Component({
	imports: [RouterOutlet],
	selector: 'app-root',
	styleUrl: './app.css',
	templateUrl: './app.html',
})
export class App {
	// sorry nothing
}

document.addEventListener('DOMContentLoaded', () => {
	const canvas = document.querySelector<SVGElement>('#canvas')!;

	// const creature = new SVGMagicCreatureCard(canvas, 0, 0, {
	// 	title: 'Jorf Leafmaster, Battle Mage',
	// 	cost: `${sym('2')}${sym('r')}${sym('g')}`,
	// 	imageSrc: '/assets/test.jpg',
	// 	type: 'Creature',
	// 	subtype: 'Elf',
	// 	stats: '2/2',
	// 	description: `
	// 		<p>Haste, Flash</p>
	// 		<p>Creatures you control have +1/+1</p>
	// 		<p>${sym('r')}: 1 damage to target player or planeswalker</p>
	// 	`,
	// 	flavorText: `"When the undead army of Grothlox attacked, we had to be quick!" - Jorf Leafmaster`,
	// 	credits: 'Bedacht door Els (Niet stelen a.u.b.)',
	// });
	// creature.rotate(45);

	// const instant = new SVGMagicInstantCard(canvas, 0, 0, {
	// 	title: 'Slap in the Face',
	// 	cost: `${sym('c')}${sym('prb')}${sym('u')}`,
	// 	imageSrc: '/assets/test.jpg',
	// 	type: 'Enchantment',
	// 	subtype: 'Aura',
	// 	description: `
	// 		<p>Target player loses the game.</p>
	// 	`,
	// 	flavorText: "Aw fuck, I can't believe you've done this.",
	// 	credits: 'A cool card made by Simon',
	// });

	// instant.move(100, 0);
	// instant.rotate(45);

	// const _frenkCard = new SVGMagicCreatureCard(canvas, 0, 0, {
	// 	title: 'Willem',
	// 	cost: `${sym('w')}`,
	// 	color: `#ffffff`,
	// 	type: 'Legendary Creature',
	// 	subtype: 'Human Noble',
	// 	stats: '0/1',
	// 	description: `
	// 		<p>Banding</p>
	// 	`,
	// 	flavorText: 'His song sparked fear in the hearts of many.',
	// 	credits: '(c) Beatrix',
	// });

	const _plains = new SVGMagicBasicLandCard(canvas, -800, 0, {
		title: 'Plains',
		type: 'Basic Land',
		subtype: 'Plains',
		watermark: 'Plains',
	});
	const _island = new SVGMagicBasicLandCard(canvas, -400, 0, {
		title: 'Island',
		type: 'Basic Land',
		subtype: 'Island',
		watermark: 'Island',
	});
	const _swamp = new SVGMagicBasicLandCard(canvas, 0, 0, {
		title: 'Swamp',
		type: 'Basic Land',
		subtype: 'Swamp',
		watermark: 'Swamp',
	});
	const _mountain = new SVGMagicBasicLandCard(canvas, 400, 0, {
		title: 'Mountain',
		type: 'Basic Land',
		subtype: 'Mountain',
		watermark: 'Mountain',
	});
	const _forest = new SVGMagicBasicLandCard(canvas, 800, 0, {
		title: 'Forest',
		type: 'Basic Land',
		subtype: 'Forest',
		watermark: 'Forest',
	});
});
