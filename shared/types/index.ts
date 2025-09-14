export interface Product {
    id: string;
    name: string;
    slug: string;
    description?: string;
    featuredAsset?: {
      preview: string;
    };
    variants?: ProductVariant[];
  }
  
  export interface ProductVariant {
    id: string;
    name: string;
    price: number;
    sku: string;
  }
  
  export interface ProductsResponse {
    products: {
      items: Product[];
    };
  }
  
  export interface ProductResponse {
    product: Product;
  }
  
  // Order types
  export interface OrderLine {
    id: string;
    quantity: number;
    productVariant: {
      name: string;
    };
  }
  
  export interface Order {
    id: string;
    code: string;
    totalWithTax: number;
    lines: OrderLine[];
  }
  
  export interface AddItemToOrderResponse {
    addItemToOrder: Order | ErrorResult;
  }
  
  export interface ErrorResult {
    errorCode: string;
    message: string;
  }
  
  export interface CreateAddressInput {
    fullName: string;
    streetLine1: string;
    city: string;
    postalCode: string;
    countryCode: string;
  }