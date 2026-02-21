import { defineStore } from 'pinia';
import api from '@/services/api';
import type { Product, ApiResponse } from '@/types/product';

interface ProductState {
    products: Product[];
    loading: boolean;
    error: string | null;
}

// TODO: later test with thunder client in vscode to check if the api is working correctly and if the endpoints are correct
export const useProductStore = defineStore('product', {
    state: (): ProductState => ({
        products: [],
        loading: false,
        error: null,
    }),
    actions: {
        async fetchProducts() {
            this.loading = true;
            this.error = null;

            try {
                const response = await api.get<ApiResponse<Product[]>>('/products');
                if (response.data.success) {
                    this.products = response.data.data;
                } else {
                    this.error = response.data.message;
                }
            } catch (err) {
                this.error = 'Failed to fetch products';
            } finally {
                this.loading = false;
            }
        },

        async createProduct(product: Omit<Product, 'id' | 'category'>) {
            this.loading = true;
            this.error = null;

            try {
                const response = await api.post<ApiResponse<Product>>('/products', product);
                if (response.data.success) {
                    this.products.push(response.data.data);
                    return response.data.data;
                } else {
                    this.error = response.data.message;
                    throw new Error(response.data.message);
                }
            } catch (err) {
                this.error = err instanceof Error ? err.message : 'Failed to create product';
                throw err;
            } finally {
                this.loading = false;
            }
        },

        async updateProduct(id: number, product: Omit<Product, 'id' | 'category'>) {
            this.loading = true;
            this.error = null;

            try {
                const response = await api.put<ApiResponse<Product>>(`/products/${id}`, product);
                if (response.data.success) {
                    const index = this.products.findIndex((p) => p.id === id);
                    if (index !== -1) {
                        this.products[index] = response.data.data;
                    }
                    return response.data.data;
                } else {
                    this.error = response.data.message;
                    throw new Error(response.data.message);
                }
            } catch (err) {
                this.error = err instanceof Error ? err.message : 'Failed to update product';
                throw err;
            } finally {
                this.loading = false;
            }
        },

        async deleteProduct(id: number) {
            this.loading = true;
            this.error = null;

            try {
                const response = await api.delete<ApiResponse<null>>(`/products/${id}`);
                if (response.data.success) {
                    this.products = this.products.filter((p) => p.id !== id);
                } else {
                    this.error = response.data.message;
                    throw new Error(response.data.message);
                }
            } catch (err) {
                this.error = err instanceof Error ? err.message : 'Failed to delete product';
                throw err;
            } finally {
                this.loading = false;
            }
        },
    },
});
