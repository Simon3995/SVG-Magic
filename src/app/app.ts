import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Canvas } from './canvas/canvas';

@Component({
	imports: [RouterOutlet, Canvas],
	selector: 'app-root',
	styleUrl: './app.css',
	templateUrl: './app.html',
})
export class App {}
