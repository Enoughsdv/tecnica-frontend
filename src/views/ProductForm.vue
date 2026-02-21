<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useProductStore } from '@/stores/product';
import ProductFormComponent from '@/components/ProductForm.vue';
import type { Product, Category } from '@/types/product';

const router = useRouter();
const route = useRoute();
const store = useProductStore();

const product = ref<Product | null>(null);
const categories = ref<Category[]>([]);
const isLoading = ref(true);

onMounted(async () => {
  try {
    // Load product if in edit mode
    if (route.params.id) {
      const id = Number(route.params.id);
      product.value = store.products.find((p) => p.id === id) || null;
    }

    // TODO: Load categories from API
    // For now, you'll need to add a getCategories action to the store
    // and call it here: categories.value = await store.getCategories();
  } finally {
    isLoading.value = false;
  }
});

const handleSubmit = () => {
  router.push('/');
};

const handleCancel = () => {
  router.push('/');
};

const handleDelete = () => {
  router.push('/');
};
</script>

<template>
  <div class="min-h-screen bg-gray-100 py-8">
    <div v-if="isLoading" class="text-center">
      <p>Loading...</p>
    </div>
    <div v-else>
      <ProductFormComponent
        :product="product"
        :categories="categories"
        @submit="handleSubmit"
        @cancel="handleCancel"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<style scoped>
/* Page-level styles can go here */
</style>

