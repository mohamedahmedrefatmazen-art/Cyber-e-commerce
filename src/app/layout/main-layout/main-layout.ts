import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { RouterOutlet } from '@angular/router';
import { ProductCard } from '../../shared/product-card/product-card';
import { ProductsModel } from '../../core/models/product.model';

@Component({
  imports: [Header, RouterOutlet, Footer, ProductCard],
  selector: 'app-main-layout',
  styleUrl: './main-layout.css',
  templateUrl: './main-layout.html',
})
export class MainLayout {
  products!: ProductsModel
  
}
