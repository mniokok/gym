import { Component } from '@angular/core';
import { Boto } from './boto/boto';

@Component({
  selector: 'app-root',
  imports: [Boto],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
