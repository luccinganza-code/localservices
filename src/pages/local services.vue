<template>
  <div class="min-h-screen bg-gray-100">

    <!-- Hero Section -->
    <div class="bg-blue-700 text-white py-16 px-6 text-center">
      <h1 class="text-5xl font-extrabold mb-4">
        Our Services
      </h1>

      <p class="text-lg text-blue-100 max-w-2xl mx-auto">
        Find trusted professionals for your home and business needs.
      </p>
    </div>

    <!-- Search -->
    <div class="max-w-3xl mx-auto px-6 mt-10">
      <input
        v-model="search"
        type="text"
        placeholder="Search services..."
        class="w-full p-4 rounded-2xl border border-gray-300 shadow-md focus:outline-none focus:ring-4 focus:ring-blue-300"
      />
    </div>

    <!-- Services Grid -->
    <div
      class="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
    >
      <div
        v-for="service in filteredServices"
        :key="service.id"
        class="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden"
      >
        <!-- Card Image -->
        <img
          :src="service.image"
          alt="service image"
          class="w-full h-56 object-cover"
        />

        <!-- Card Content -->
        <div class="p-6">
          <h2 class="text-2xl font-bold text-blue-700 mb-4">
            {{ service.title }}
          </h2>

          <p class="text-gray-600 leading-7 mb-6">
            {{ service.description }}
          </p>

          <button
            class="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl font-semibold transition"
          >
            View Service
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const search = ref('')

const services = [
  {
    id: 1,
    title: 'Plumbing',
    description: 'Professional plumbing services near you.',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Electrician',
    description: 'Trusted electrical repair and installation.',
    image:
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Cleaning',
    description: 'Home and office cleaning services.',
    image:
      'https://images.unsplash.com/photo-1581579188871-45ea61f2a2a4?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Painting',
    description: 'Interior and exterior painting experts.',
    image:
      'https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'Carpentry',
    description: 'Custom furniture and woodwork services.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 6,
    title: 'Gardening',
    description: 'Professional garden maintenance services.',
    image:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1200&auto=format&fit=crop',
  },
]

const filteredServices = computed(() => {
  return services.filter(service =>
    service.title.toLowerCase().includes(search.value.toLowerCase())
  )
})
</script>