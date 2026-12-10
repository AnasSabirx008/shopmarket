import { Component } from '@angular/core';
import { AuthBar } from './components/auth-bar/auth-bar';
import { ProductList } from './components/product-list/product-list';

@Component({
  imports: [AuthBar, ProductList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
}
