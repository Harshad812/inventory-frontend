interface CommonRespose {
  success: boolean;
  message: string;
}

export interface Category {
  id: string;
  name: string;
  __typename?: string;
}

export interface Product {
  id: string;
  productName: string;
  quantity: number;
  description: string;
  categories: Category[];
  __typename?: string;
}

export interface PaginatedProducts extends CommonRespose {
  products: Product[];
  totalProducts: number;
  totalPages: number;
  currentPage: number;
  __typename?: string;
}

export interface GetProductsData {
  getProducts: PaginatedProducts;
}

export interface Category extends CommonRespose {
  id: string;
  name: string;
  __typename?: string;
}

export interface CategoryDataResponse extends CommonRespose {
  categories: Category[];
}

export interface GetCategoriesData {
  getCategories: CategoryDataResponse;
}

export interface CreateProductResponse extends CommonRespose {
  product: Product;
}

export interface DeleteProductResponse extends CommonRespose {
  product: Product;
}

export interface DeleteProductData extends CommonRespose {
  deleteProduct: DeleteProductResponse;
}
