<template>

    <main class="flex items-center justify-center flex-col gap-6 min-h-screen">
        <div class="bg-white p-6 justify-center items-center rounded-lg shadow-md text-center">
            <h2 class="text-2xl font-bold mb-4">Dashboard</h2>
            <p>Create new products or categories</p>

        </div>

        <!-- Showing 2 buttons for create Category or Product -->
        <div>
            <button
                class="bg-blue-500 text-white px-4 py-2 rounded-lg mr-4"
                @click="$router.push('/products/create')"
            >
                Create Product
            </button>
            <button
                class="bg-green-500 text-white px-4 py-2 rounded-lg"
                @click="$router.push('/categories/create')"
            >
                Create Category
            </button>
        </div>
    </main>


</template>