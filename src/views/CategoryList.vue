<script setup lang="ts">
import { onMounted } from 'vue';
import { useCategoryStore } from '@/stores/category';

const store = useCategoryStore();

onMounted(() => {
  store.fetchCategories();
});


</script>

<template>
  <h1>Category List</h1>
  <!-- TODO: Later use tailwind css -->

  <br>

  <p>{{ store.categories.length }} categories loaded</p>

  <table>
    <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Price</th>
        </tr>
    </thead>
    <tbody>
        <tr v-for="category in store.categories" :key="category.id">
          <td>{{ category.id }}</td>
          <td>{{ category.name }}</td>
        </tr>
    </tbody>
  </table>

</template>