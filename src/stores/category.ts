import { defineStore } from 'pinia';
import api from '@/services/api';
import type { ApiResponse, Category } from '@/types/product';

interface CategoryState {
    categories: Category[];
    loading: boolean;
    error: string | null;
}

export const useCategoryStore = defineStore('category', {
    state: (): CategoryState => ({
        categories: [],
        loading: false,
        error: null,
    }),
    actions: {
        async fetchCategories() {
            this.loading = true;
            this.error = null;

            try {
                const response = await api.get<ApiResponse<Category[]>>('/categories');
                if (response.data.success) {
                    this.categories = response.data.data;
                } else {
                    this.error = response.data.message;
                }
            } catch (err) {
                this.error = 'Failed to fetch categories';
            } finally {
                this.loading = false;
            }
        },

        async createCategory(category: Omit<Category, 'id'>) {
            this.loading = true;
            this.error = null;

            try {
                const response = await api.post<ApiResponse<Category>>('/categories', category);
                if (response.data.success) {
                    this.categories.push(response.data.data);
                    return response.data.data;
                } else {
                    this.error = response.data.message;
                    throw new Error(response.data.message);
                }
            } catch (err) {
                this.error = err instanceof Error ? err.message : 'Failed to create category';
                throw err;
            } finally {
                this.loading = false;
            }
        },

        async updateCategory(id: number, category: Omit<Category, 'id'>) {
            this.loading = true;
            this.error = null;

            try {
                const response = await api.put<ApiResponse<Category>>(`/categories/${id}`, category);
                if (response.data.success) {
                    const index = this.categories.findIndex((c) => c.id === id);
                    if (index !== -1) {
                        this.categories[index] = response.data.data;
                    }
                    return response.data.data;
                } else {
                    this.error = response.data.message;
                    throw new Error(response.data.message);
                }
            } catch (err) {
                this.error = err instanceof Error ? err.message : 'Failed to update category';
                throw err;
            } finally {
                this.loading = false;
            }
        },

        async deleteCategory(id: number) {
            this.loading = true;
            this.error = null;

            try {
                const response = await api.delete<ApiResponse<null>>(`/categories/${id}`);
                if (response.data.success) {
                    this.categories = this.categories.filter((c) => c.id !== id);
                } else {
                    this.error = response.data.message;
                    throw new Error(response.data.message);
                }
            } catch (err) {
                this.error = err instanceof Error ? err.message : 'Failed to delete category';
                throw err;
            } finally {
                this.loading = false;
            }
        },
    },
});
