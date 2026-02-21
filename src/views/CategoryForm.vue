<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useCategoryStore } from '@/stores/category';
import CategoryFormComponent from '@/components/CategoryForm.vue';
import type { Category } from '@/types/product';

const router = useRouter();
const route = useRoute();
const store = useCategoryStore();

const category = ref<Category | null>(null);
const categories = ref<Category[]>([]);
const isLoading = ref(true);

onMounted(async () => {
  try {
    // Load product if in edit mode
    if (route.params.id) {
      const id = Number(route.params.id);
      category.value = store.categories.find((p) => p.id === id) || null;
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
      <CategoryFormComponent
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

