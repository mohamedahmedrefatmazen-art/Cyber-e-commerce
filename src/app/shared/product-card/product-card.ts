import { Component, computed, input, output } from '@angular/core';
import { ProductsModel } from '../../core/models/product.model';
import { CurrencyPipe, DecimalPipe, NgStyle } from '@angular/common'

@Component({
  imports: [NgStyle, CurrencyPipe, DecimalPipe],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  product = input.required<ProductsModel>();
  buyNow = output<ProductsModel>();
  addToFavorite = output<ProductsModel>();
  finalprice = computed(() => {
    const price = this.product().price;
    const discount = this.product().price * (this.product().discountPercentage/100);
    return price - discount
  })
  isFav = input(false)
  onAddToCartClick(){
    if(this.product().stock > 0){
      this.buyNow.emit(this.product())
    }
  }
  onAddToFavouriteClick(){
    this.addToFavorite.emit(this.product())
  }
}
