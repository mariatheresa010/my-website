import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <header class="navbar">
      <a [routerLink]="['/']" class="brand">
       
        <h3>Flower Shop</h3>
      </a>
    </header>

    <main class="content">
      <router-outlet></router-outlet>
    </main>

    <footer class="footer">
      <p>Fresh Flowers, Fresh Smiles.</p>
    </footer>
  `,
  styleUrls: ['./app.css']
})
export class App {}
