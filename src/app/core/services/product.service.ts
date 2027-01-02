import { inject, Injectable } from "@angular/core";
import { ApiService } from "./api.service";
import {ProductsList, ProductsModel } from "../models/product.model";
import { Observable } from "rxjs";
import { CategoriesModel } from "../models/categories.model";

@Injectable({
    providedIn: 'root'
})
export class ProductsService {
    private apiSer = inject(ApiService);

    getProductsList(limit:number = 10, skip:number = 0): Observable<ProductsList>{
        return this.apiSer.get<ProductsList>('products', {limit, skip})
    }
    // get product details
    getProductDetails(id:number): Observable<ProductsModel>{
        return this.apiSer.get<ProductsModel>(`products/${id}`)
    }
    // search
    searchProducts(q: string, limit:number = 10, skip:number = 0): Observable<ProductsList>{
        return this.apiSer.get<ProductsList>('products/search', {q, limit, skip})
    }
    // categories
    getCategoriesList(): Observable<CategoriesModel[]>{
        return this.apiSer.get<CategoriesModel[]>('products/categories')
    }
}