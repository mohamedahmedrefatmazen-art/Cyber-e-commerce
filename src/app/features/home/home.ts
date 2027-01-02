import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductsService } from '../../core/services/product.service';
import { catchError, of } from 'rxjs';
import { ProductCard } from '../../shared/product-card/product-card';
import { ProductsModel } from '../../core/models/product.model';

@Component({
  imports: [ProductCard],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  error = signal(false)
  private readonly productsSer = inject(ProductsService);
  products = toSignal(this.productsSer.getProductsList().pipe(
    catchError(() => {
    this.error.set(true)
    return of(undefined)
  })));
 addToCart(product: ProductsModel) {
  console.log('buy', product.title);
}
  addToFav(product: ProductsModel){
    console.log('Favorite clicked', product.title)
  }
}

