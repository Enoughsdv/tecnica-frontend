<script setup lang="ts">
import { onMounted } from 'vue';
import { useProductStore } from '@/stores/product';

const store = useProductStore();

onMounted(() => {
  store.fetchProducts();
});


</script>

<template>
  <h1>Product List</h1>
  <!-- TODO: Later use tailwind css -->

  <br>

  <p>{{ store.products.length }} products loaded</p>

  <table>
    <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Price</th>
        </tr>
    </thead>
    <tbody>
        <tr v-for="product in store.products" :key="product.id">
          <td>{{ product.id }}</td>
          <td>{{ product.name }}</td>
          <td>{{ product.price }}</td>
        </tr>
    </tbody>
  </table>

</template>