<template>
  <div>
    <!-- Hero Section -->
    <section id="beranda" class="relative bg-orange-50 py-20 lg:py-32 overflow-hidden text-center">
      <div class="max-w-4xl mx-auto px-4 relative z-10">
        <h1 class="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">Sajian Rumahan, <span class="text-orange-600">Kualitas Spesial</span></h1>
        <p class="text-xl text-gray-600 mb-10">Katering harian yang praktis, higienis, dan pas di lidah keluarga.</p>
        <a href="#paket" class="bg-orange-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-orange-700 transition transform hover:-translate-y-1">Lihat Pilihan Paket</a>
      </div>
    </section>

    <!-- Keunggulan Section -->
    <section id="keunggulan" class="py-16 bg-white text-center">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="text-3xl font-bold text-gray-900 mb-12">Kenapa Memilih Kami?</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="p-6 border rounded-2xl shadow-sm hover:shadow-md transition">
            <div class="text-4xl mb-4">🥬</div>
            <h3 class="text-xl font-semibold mb-2">Bahan Segar</h3>
            <p class="text-gray-600">Bahan baku dibeli dan diproses setiap pagi untuk menjaga kualitas.</p>
          </div>
          <div class="p-6 border rounded-2xl shadow-sm hover:shadow-md transition">
            <div class="text-4xl mb-4">🍲</div>
            <h3 class="text-xl font-semibold mb-2">Menu Variatif</h3>
            <p class="text-gray-600">Pilihan lauk dan sayur berganti setiap hari agar Anda tidak pernah bosan.</p>
          </div>
          <div class="p-6 border rounded-2xl shadow-sm hover:shadow-md transition">
            <div class="text-4xl mb-4">🛵</div>
            <h3 class="text-xl font-semibold mb-2">Pengiriman Tepat</h3>
            <p class="text-gray-600">Diantar tepat waktu untuk menemani jam makan Anda.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Paket Section -->
    <section id="paket" class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="text-3xl font-bold text-gray-900 text-center mb-12">Pilihan Paket Catering</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div v-for="pkg in packages" :key="pkg.id" class="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group">
            <!-- Gambar Dummy -->
            <div class="h-48 overflow-hidden relative">
              <img :src="pkg.image" :alt="pkg.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            
            <div class="p-6 flex flex-col flex-grow">
              <h3 class="text-2xl font-bold text-gray-900">{{ pkg.name }}</h3>
              
              <div class="mt-2 mb-6 flex-grow">
                <span v-if="pkg.price > 0" class="text-gray-600">Mulai Rp <span class="text-orange-600 font-bold text-xl">{{ formatPrice(pkg.price) }}</span>/pax</span>
                <span v-else class="text-orange-600 font-bold text-xl">Harga Menyesuaikan</span>
              </div>
              
              <button @click="openModal(pkg)" class="w-full py-3 bg-gray-100 text-gray-800 rounded-lg hover:bg-orange-50 hover:text-orange-600 font-medium transition mt-auto">
                Lihat Detail & Pesan
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Testimoni Section -->
    <section id="testimoni" class="py-16 bg-white text-center">
      <div class="max-w-7xl mx-auto px-4">
        <h2 class="text-3xl font-bold text-gray-900 mb-12">Kata Mereka</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="i in 3" :key="i" class="p-6 bg-orange-50 rounded-2xl text-left italic text-gray-600 shadow-sm relative">
            "Makanannya enak banget, porsinya pas untuk sekeluarga dan harganya terjangkau. Pokoknya recommended!"
            <div class="mt-4 font-bold text-gray-900 not-italic">- Pelanggan {{ i }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Modal Form Pemilihan Menu -->
    <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center px-4 bg-gray-900 bg-opacity-50 backdrop-blur-sm" @click.self="closeModal">
      <div class="bg-white rounded-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto relative">
        
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-2xl font-bold text-gray-900">{{ selectedPackage?.name }}</h3>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600 text-2xl font-semibold leading-none">&times;</button>
        </div>

        <!-- Detail Paket & Packaging -->
        <div class="bg-orange-50 p-4 rounded-xl mb-6 border border-orange-100">
          <p class="text-sm font-semibold text-gray-800 mb-3">Rincian yang Anda dapatkan:</p>
          <ul class="space-y-2 mb-4">
            <li v-for="(item, index) in selectedPackage?.detailsList" :key="index" class="flex items-start text-sm text-gray-700">
              <svg class="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>{{ item }}</span>
            </li>
          </ul>
          <div class="flex justify-between items-center pt-3 border-t border-orange-200">
            <span class="text-gray-600 text-sm font-medium">Estimasi Harga</span>
            <span v-if="selectedPackage?.price > 0" class="text-orange-600 font-bold text-lg">Rp {{ formatPrice(selectedPackage?.price) }}</span>
            <span v-else class="text-orange-600 font-bold text-lg">Sesuai Pilihan</span>
          </div>
        </div>
        
        <!-- Form Pilihan Pelanggan -->
        <h4 class="font-semibold text-gray-800 mb-3 border-b pb-2">Lengkapi Data Pesanan Anda:</h4>
        <div class="space-y-4 mb-8">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
            <input type="text" v-model="form.nama" placeholder="Masukkan nama Anda" class="w-full border-gray-300 rounded-lg shadow-sm p-2.5 border focus:border-orange-500 focus:ring-orange-500 bg-white" />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Pilih Nasi</label>
            <select v-model="form.nasi" class="w-full border-gray-300 rounded-lg shadow-sm p-2.5 border focus:border-orange-500 focus:ring-orange-500 bg-white">
              <option value="" disabled>-- Pilih Jenis Nasi --</option>
              <option v-for="item in selectedPackage?.options.nasi" :key="item" :value="item">{{ item }}</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Pilih Protein</label>
            <select v-model="form.protein" class="w-full border-gray-300 rounded-lg shadow-sm p-2.5 border focus:border-orange-500 focus:ring-orange-500 bg-white">
              <option value="" disabled>-- Pilih Protein --</option>
              <option v-for="item in selectedPackage?.options.protein" :key="item" :value="item">{{ item }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Pilih Sayur</label>
            <select v-model="form.sayur" class="w-full border-gray-300 rounded-lg shadow-sm p-2.5 border focus:border-orange-500 focus:ring-orange-500 bg-white">
              <option value="" disabled>-- Pilih Sayur --</option>
              <option v-for="item in selectedPackage?.options.sayur" :key="item" :value="item">{{ item }}</option>
            </select>
          </div>
          <div v-if="selectedPackage?.options.pendamping.length > 0">
            <label class="block text-sm font-medium text-gray-700 mb-1">Pilih Pendamping</label>
            <select v-model="form.pendamping" class="w-full border-gray-300 rounded-lg shadow-sm p-2.5 border focus:border-orange-500 focus:ring-orange-500 bg-white">
              <option value="" disabled>-- Pilih Pendamping --</option>
              <option v-for="item in selectedPackage?.options.pendamping" :key="item" :value="item">{{ item }}</option>
            </select>
          </div>
        </div>

        <div class="flex flex-col-reverse sm:flex-row gap-3 mt-4">
          <button @click="closeModal" class="flex-1 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition">
            Kembali
          </button>
          <button @click="orderViaWA" :disabled="!isFormValid" class="flex-1 py-3 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition flex justify-center items-center">
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            Kirim Pesanan
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

const ADMIN_WA_NUMBER = "6281223244279"

const packages = ref([
  {
    id: 1, 
    name: 'Paket Hemat', 
    price: 15000,
    image: 'https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&w=600&q=80',
    detailsList: [
      'Nasi Pilihan',
      '1 Pilihan Protein',
      '1 Pilihan Sayur',
      'Kemasan Paperlunch Box',
      'Free Alat Makan & Tisu'
    ],
    options: {
      nasi: ['Nasi Putih', 'Nasi Uduk'],
      protein: ['Ayam Bakar Madu', 'Ikan Lele Goreng', 'Telur Balado'],
      sayur: ['Sayur Asem Jakarta', 'Tumis Kangkung', 'Sop Bening Sayuran'],
      pendamping: [] 
    }
  },
  {
    id: 2, 
    name: 'Paket Spesial', 
    price: 22000,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
    detailsList: [
      'Nasi Pilihan',
      '1 Pilihan Protein Premium',
      '1 Pilihan Sayur',
      '1 Pilihan Menu Pendamping',
      'Kemasan Dus Box Eksklusif',
      'Buah Segar, Alat Makan & Tisu'
    ],
    options: {
      nasi: ['Nasi Putih', 'Nasi Uduk', 'Nasi Kuning'],
      protein: ['Ayam Kremes', 'Rendang Daging', 'Ikan Nila Pesmol'],
      sayur: ['Capcay Spesial', 'Sayur Lodeh', 'Tumis Buncis Daging'],
      pendamping: ['Tahu Tempe Goreng', 'Bakwan Jagung', 'Perkedel Kentang']
    }
  },
  {
    id: 3, 
    name: 'Paket Suka-Suka', 
    price: 0,
    image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=600&q=80',
    detailsList: [
      'Pilihan Menu Bebas (Custom)',
      'Bisa Request Lauk Khusus',
      'Cocok Untuk Acara Spesial',
      'Kemasan Menyesuaikan Request',
      'Porsi Sesuai Kebutuhan'
    ],
    options: {
      nasi: ['Custom (Tulis di Chat WA)'],
      protein: ['Custom (Tulis di Chat WA)'],
      sayur: ['Custom (Tulis di Chat WA)'],
      pendamping: ['Custom (Tulis di Chat WA)']
    }
  }
])

const isModalOpen = ref(false)
const selectedPackage = ref(null)

const form = reactive({ 
  nama: '',
  nasi: '',
  protein: '', 
  sayur: '', 
  pendamping: '' 
})

const isFormValid = computed(() => {
  if (!selectedPackage.value) return false;
  
  if (!form.nama || !form.nasi || !form.protein || !form.sayur) return false;

  const needsPendamping = selectedPackage.value.options.pendamping.length > 0;
  if (needsPendamping && !form.pendamping) return false;

  return true;
})

const formatPrice = (price) => {
  if (!price) return '0'
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

const openModal = (pkg) => {
  selectedPackage.value = pkg;
  form.nasi = '';
  form.protein = ''; 
  form.sayur = ''; 
  form.pendamping = '';
  isModalOpen.value = true;
  document.body.style.overflow = 'hidden';
}

const closeModal = () => { 
  isModalOpen.value = false; 
  document.body.style.overflow = 'auto';
}

const orderViaWA = () => {
  if (!selectedPackage.value) return

  let message = `Halo Kedaina Simamah, saya ingin memesan katering dengan rincian berikut:\n\n`
  message += `Nama : ${form.nama}\n`
  message += `Pilihan Paket : ${selectedPackage.value.name}\n`
  message += `Pilihan Nasi : ${form.nasi}\n`
  message += `Pilihan Protein : ${form.protein}\n`
  message += `Pilihan Sayur : ${form.sayur}\n`
  
  if (selectedPackage.value.options.pendamping.length > 0 && form.pendamping) {
    message += `Pilihan Pendamping : ${form.pendamping}\n`
  }
  
  message += `\nBoleh tahu total estimasi harganya dan ke mana saya harus melakukan pembayaran? Terima kasih.`

  const waUrl = `https://wa.me/${ADMIN_WA_NUMBER}?text=${encodeURIComponent(message)}`
  window.open(waUrl, '_blank')
}
</script>