<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue';
import { useProductStore } from '@/stores/product';
import { validateProduct, getErrorMessage } from '@/utils/validations';
import type { Product, Category } from '@/types/product';
import { useCategoryStore } from '@/stores/category';

interface Props {
  product?: Product | null;
  categories?: Category[];
}

interface Emits {
  (e: 'submit'): void;
  (e: 'cancel'): void;
  (e: 'delete'): void;
}

const props = withDefaults(defineProps<Props>(), {
  product: null,
  categories: () => [],
});

const emit = defineEmits<Emits>();

const store = useProductStore();

const isEditMode = computed(() => !!props.product);

const formData = reactive<{
  name: string;
  description: string;
  price: string;
  stock: string;
  category_id: string;
}>({
  name: props.product?.name || '',
  description: props.product?.description || '',
  price: props.product?.price?.toString() || '',
  stock: props.product?.stock?.toString() || '',
  category_id: props.product?.category_id?.toString() || '',
});

const validationErrors = ref<{ field: string; message: string }[]>([]);
const isSubmitting = ref(false);
const submitMessage = ref('');
const DeleteConfirmation = ref(false);

const handleSubmit = async () => {
  // Validate form
  const validation = validateProduct(formData);

  if (!validation.isValid) {
    validationErrors.value = validation.errors;
    return;
  }

  validationErrors.value = [];
  isSubmitting.value = true;
  submitMessage.value = '';

  try {
    const productData = {
      name: formData.name,
      description: formData.description,
      price: Number(formData.price),
      stock: Number(formData.stock),
      category_id: Number(formData.category_id),
    };

    if (isEditMode.value && props.product) {
      await store.updateProduct(props.product.id, productData);
      submitMessage.value = 'Product updated successfully!';
    } else {
      await store.createProduct(productData);
      submitMessage.value = 'Product created successfully!';
      // Reset form after creation
      formData.name = '';
      formData.description = '';
      formData.price = '';
      formData.stock = '';
      formData.category_id = '';
    }

    setTimeout(() => {
      emit('submit');
    }, 1000);
  } catch (error) {
    submitMessage.value =
      error instanceof Error ? error.message : 'An error occurred';
  } finally {
    isSubmitting.value = false;
  }
};

const handleDelete = async () => {
  if (!props.product) return;

  if (!DeleteConfirmation.value) {
    DeleteConfirmation.value = true;
    return;
  }

  isSubmitting.value = true;
  submitMessage.value = '';

  try {
    await store.deleteProduct(props.product.id);
    submitMessage.value = 'Product deleted successfully!';
    setTimeout(() => {
      emit('delete');
    }, 1000);
  } catch (error) {
    submitMessage.value =
      error instanceof Error ? error.message : 'Failed to delete product';
  } finally {
    isSubmitting.value = false;
    DeleteConfirmation.value = false;
  }
};

const handleCancel = () => {
  validationErrors.value = [];
  emit('cancel');
};

const categoryStore = useCategoryStore();

onMounted(() => {
  categoryStore.fetchCategories();
});

</script>

<template>
  <div class="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-6">
      {{ isEditMode ? 'Edit Product' : 'Create New Product' }}
    </h2>

    <!-- Status messages -->
    <div v-if="submitMessage" class="mb-4 p-4 rounded" :class="submitMessage.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'">
      {{ submitMessage }}
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <!-- Name field -->
      <div>
        <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
          Product Name *
        </label>
        <input
          id="name"
          v-model="formData.name"
          type="text"
          placeholder="Enter product name"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          :class="{ 'border-red-500': getErrorMessage(validationErrors, 'name') }"
        />
        <p v-if="getErrorMessage(validationErrors, 'name')" class="text-red-500 text-sm mt-1">
          {{ getErrorMessage(validationErrors, 'name') }}
        </p>
      </div>

      <!-- Description field -->
      <div>
        <label for="description" class="block text-sm font-medium text-gray-700 mb-1">
          Description *
        </label>
        <textarea
          id="description"
          v-model="formData.description"
          placeholder="Enter product description"
          rows="4"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          :class="{ 'border-red-500': getErrorMessage(validationErrors, 'description') }"
        ></textarea>
        <p v-if="getErrorMessage(validationErrors, 'description')" class="text-red-500 text-sm mt-1">
          {{ getErrorMessage(validationErrors, 'description') }}
        </p>
      </div>

      <!-- Price field -->
      <div>
        <label for="price" class="block text-sm font-medium text-gray-700 mb-1">
          Price *
        </label>
        <input
          id="price"
          v-model="formData.price"
          type="number"
          step="0.01"
          placeholder="0.00"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          :class="{ 'border-red-500': getErrorMessage(validationErrors, 'price') }"
        />
        <p v-if="getErrorMessage(validationErrors, 'price')" class="text-red-500 text-sm mt-1">
          {{ getErrorMessage(validationErrors, 'price') }}
        </p>
      </div>
      <!-- Stock field -->
      <div>
        <label for="stock" class="block text-sm font-medium text-gray-700 mb-1">
          Stock *
        </label>
        <input
          id="stock"
          v-model="formData.stock"
          type="number"
          min="0"
          step="1"
          placeholder="0"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          :class="{ 'border-red-500': getErrorMessage(validationErrors, 'stock') }"
        />
        <p v-if="getErrorMessage(validationErrors, 'stock')" class="text-red-500 text-sm mt-1">
          {{ getErrorMessage(validationErrors, 'stock') }}
        </p>
      </div>

    <!-- <tbody>
        <tr v-for="category in store.categories" :key="category.id">
          <td>{{ category.id }}</td>
          <td>{{ category.name }}</td>
        </tr>
    </tbody> -->

      <!-- Category field -->
      <div>
        <label for="category" class="block text-sm font-medium text-gray-700 mb-1">
          Category *
        </label>
        <select
          id="category"
          v-model="formData.category_id"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          :class="{ 'border-red-500': getErrorMessage(validationErrors, 'category_id') }"
        >
          <option value="">Select a category</option>
          <option v-for="category in categoryStore.categories" :key="category.id" :value="category.id">
            {{ category.name }}
          </option>
        </select>
        <p v-if="getErrorMessage(validationErrors, 'category_id')" class="text-red-500 text-sm mt-1">
          {{ getErrorMessage(validationErrors, 'category_id') }}
        </p>
      </div>

      <!-- Buttons -->
      <div class="flex gap-3 pt-4">
        <button
          type="submit"
          :disabled="isSubmitting"
          class="flex-1 bg-blue-500 text-white font-medium py-2 px-4 rounded-lg hover:bg-blue-600 disabled:bg-blue-300 transition-colors"
        >
          {{ isSubmitting ? 'Processing...' : isEditMode ? 'Update Product' : 'Create Product' }}
        </button>

        <button
          type="button"
          @click="handleCancel"
          :disabled="isSubmitting"
          class="flex-1 bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded-lg hover:bg-gray-400 disabled:bg-gray-200 transition-colors"
        >
          Cancel
        </button>

        <button
          v-if="isEditMode"
          type="button"
          @click="handleDelete"
          :disabled="isSubmitting"
          class="flex-1 font-medium py-2 px-4 rounded-lg transition-colors"
          :class="
            DeleteConfirmation
              ? 'bg-red-600 text-white hover:bg-red-700'
              : 'bg-red-100 text-red-700 hover:bg-red-200'
          "
        >
          {{ DeleteConfirmation ? 'Confirm Delete?' : 'Delete' }}
        </button>
      </div>
    </form>
  </div>
</template>
