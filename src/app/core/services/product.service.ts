import { inject, Injectable } from "@angular/core";
import { ApiService } from "./api.service";
import { ProductsModel } from "../models/product.model";

@Injectable({
    providedIn: 'root'
})
export class ProductsService {
    private apiSer = inject(ApiService);

    getProductsList(){
        this.apiSer.get<ProductsModel>('products').subscribe()
    }
}