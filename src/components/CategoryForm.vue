<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import { useCategoryStore } from '@/stores/category';
import { validateCategory, getErrorMessage } from '@/utils/validations';
import type { Category } from '@/types/product';

interface Props {
  product?: Category | null;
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

const store = useCategoryStore();

const isEditMode = computed(() => !!props.product);

const formData = reactive<{
  name: string
}>({
  name: props.product?.name || ''
});

const validationErrors = ref<{ field: string; message: string }[]>([]);
const isSubmitting = ref(false);
const submitMessage = ref('');
const DeleteConfirmation = ref(false);

const handleSubmit = async () => {
  // Validate form
  const validation = validateCategory(formData);

  if (!validation.isValid) {
    validationErrors.value = validation.errors;
    return;
  }

  validationErrors.value = [];
  isSubmitting.value = true;
  submitMessage.value = '';

  try {
    const productData = {
      name: formData.name
    };

    if (isEditMode.value && props.product) {
      await store.updateCategory(props.product.id, productData);
      submitMessage.value = 'Category updated successfully!';
    } else {
      await store.createCategory(productData);
      submitMessage.value = 'Category created successfully!';
      // Reset form after creation
      formData.name = '';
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
    await store.deleteCategory(props.product.id);
    submitMessage.value = 'Category deleted successfully!';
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
</script>

<template>
  <div class="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-6">
      {{ isEditMode ? 'Edit Category' : 'Create New Category' }}
    </h2>

    <!-- Status messages -->
    <div v-if="submitMessage" class="mb-4 p-4 rounded" :class="submitMessage.includes('successfully') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'">
      {{ submitMessage }}
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <!-- Name field -->
      <div>
        <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
          Category Name *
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


      <!-- Buttons -->
      <div class="flex gap-3 pt-4">
        <button
          type="submit"
          :disabled="isSubmitting"
          class="flex-1 bg-blue-500 text-white font-medium py-2 px-4 rounded-lg hover:bg-blue-600 disabled:bg-blue-300 transition-colors"
        >
          {{ isSubmitting ? 'Processing...' : isEditMode ? 'Update Category' : 'Create Category' }}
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
