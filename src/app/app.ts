import { Component, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import SVGMagicCreatureCard from './svg/SVGMagicCreatureCard';
import { sym } from './util/symbols';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // sorry nothing
}

document.addEventListener("DOMContentLoaded", () => {
    const svgCanvas = document.querySelector<SVGElement>("#canvas")!;    
    const mtgCard = new SVGMagicCreatureCard(svgCanvas, 0, 0, {
		title: "Jorf Leafmaster, Battle Mage",
		cost: `${sym('2')}${sym('r')}${sym('g')}`,
		imageSrc: "/assets/test.jpg",
		type: "Creature",
		subtype: "Elf",
		stats: "2/2",
		description: `
			<p>Haste, Flash</p>
			<p>Creatures you control have +1/+1</p>
			<p>${sym('r')}: 1 damage to target player or planeswalker</p>
		`,
		flavorText: `"When the undead army of Grothlox attacked, we had to be quick!" - Jorf Leafmaster`,
		credits: "Bedacht door Els (Niet stelen a.u.b.)",
    });
	mtgCard.rotate(20);
});