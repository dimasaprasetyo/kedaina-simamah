<template>
  <div class="max-w-7xl mx-auto px-4 py-12">
    <div class="text-center mb-10">
      <h1 class="text-3xl font-bold text-gray-900">Galeri Kami</h1>
      <p class="text-gray-600 mt-2">Intip dapur dan pesanan pelanggan setia Kedaina Simamah.</p>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div v-for="(img, index) in galleryImages" :key="index" class="aspect-square bg-gray-200 rounded-lg overflow-hidden relative group cursor-pointer shadow-sm">
        <!-- Gambar Utama -->
        <img :src="img" :alt="'Galeri ' + (index + 1)" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        
        <!-- Overlay Hitam Transparan saat Hover -->
        <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition duration-300 flex items-center justify-center">
          <span class="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium tracking-wide">Lihat</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const galleryImages = ref([
  'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=600'
])
</script>