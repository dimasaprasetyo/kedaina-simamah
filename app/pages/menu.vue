<template>
  <div class="max-w-7xl mx-auto px-4 py-12">
    <div class="text-center mb-10">
      <h1 class="text-3xl font-bold text-gray-900">Daftar Menu Tersedia</h1>
      <p class="text-gray-600 mt-2">Pilihan masakan yang bisa Anda pesan hari ini.</p>
    </div>

    <div class="flex flex-wrap justify-center gap-3 mb-10">
      <button 
        v-for="cat in categories" :key="cat"
        @click="activeCategory = cat"
        :class="['px-6 py-2 rounded-full font-medium transition', activeCategory === cat ? 'bg-orange-600 text-white shadow-md' : 'bg-white border text-gray-600 hover:bg-orange-50']"
      >
        {{ cat }}
      </button>
    </div>

    <!-- Menu Grid -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
      <div v-for="menu in filteredMenus" :key="menu.id" class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
        
        <!-- Gambar Menu -->
        <div class="h-40 overflow-hidden relative">
          <img :src="menu.image" :alt="menu.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
        
        <div class="p-4 text-center">
          <h3 class="font-bold text-gray-800 mb-1">{{ menu.name }}</h3>
          <span class="text-xs text-orange-600 font-bold uppercase tracking-wider bg-orange-50 px-2 py-1 rounded-md">{{ menu.category }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const categories = ['Semua', 'Protein', 'Sayur', 'Pendamping']
const activeCategory = ref('Semua')

const allMenus = ref([
  { 
    id: 1, name: 'Ayam Bakar Madu', category: 'Protein', 
    image: 'https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg?auto=compress&cs=tinysrgb&w=500' 
  },
  { 
    id: 2, name: 'Rendang Daging', category: 'Protein', 
    image: 'https://images.pexels.com/photos/674574/pexels-photo-674574.jpeg?auto=compress&cs=tinysrgb&w=500'
  },
  { 
    id: 3, name: 'Sayur Asem Jakarta', category: 'Sayur', 
    image: 'https://images.pexels.com/photos/1640773/pexels-photo-1640773.jpeg?auto=compress&cs=tinysrgb&w=500'
  },
  { 
    id: 4, name: 'Tumis Kangkung', category: 'Sayur', 
    image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=500' 
  },
  { 
    id: 5, name: 'Perkedel Kentang', category: 'Pendamping', 
    image: 'https://images.pexels.com/photos/1618912/pexels-photo-1618912.jpeg?auto=compress&cs=tinysrgb&w=500' 
  },
  { 
    id: 6, name: 'Bakwan Jagung', category: 'Pendamping', 
    image: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=500' 
  },
])

const filteredMenus = computed(() => {
  if (activeCategory.value === 'Semua') return allMenus.value
  return allMenus.value.filter(m => m.category === activeCategory.value)
})
</script>