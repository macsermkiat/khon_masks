export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  meta?: {
    total: number;
    page: number;
    limit: number;
  };
}

export interface CartItem {
  productId: string;
  slug: string;
  nameEn: string;
  nameTh: string;
  price: number;
  quantity: number;
  image: string;
}

export interface ProductSpecifications {
  height: string;
  width: string;
  materials: string;
  weight: string;
}
