export interface ProductsModel {
    id: number,
    title: string,
    description: string,
    category: string,
    price: number,
    discountPercentage: number,
    rating: number,
    stock: string,
    tags: string[],
    brand: string,
    sku: string,
    weight: number,
    dimensions: DimensionsModel,
    warrantyInformation: string,
    shippingInformation: string,
    availabilityStatusL:  'In Stock' | 'Low Stock',
    reviews: ReviewsModel[],
    returnPolicy: string,
    minimumOrderQuantity: number,
    meta: MetaModel,
    images: string[],
    thumbnail: string[]
}
export interface ProductsList {
    products: ProductsModel[]
    "total": number,
    "skip": number,
    "limit": number
}
export interface DimensionsModel{
    width: number,
    height: number,
    depth: number
}

export interface ReviewsModel{
    rating: number,
    comment: string,
    date: string,
    reviewerName: string,
    reviewerEmail: string
}

export interface MetaModel{
    createdAt: string,
    updatedAt: string,
    barcode: string,
    qrCode: string
}