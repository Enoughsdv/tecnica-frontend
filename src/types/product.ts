export interface Category {
    id: number;
    name: string;
}

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    category_id: number;
    category?: Category;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}