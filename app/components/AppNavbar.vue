<template>
  <nav class="bg-white shadow-sm fixed w-full z-40 top-0">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      
      <div class="hidden md:flex flex-1 justify-end space-x-8 pr-8">
        <NuxtLink to="/" class="text-gray-600 hover:text-orange-600 font-medium transition">Beranda</NuxtLink>
        <NuxtLink to="/#keunggulan" class="text-gray-600 hover:text-orange-600 font-medium transition">Keunggulan</NuxtLink>
        <NuxtLink to="/#paket" class="text-gray-600 hover:text-orange-600 font-medium transition">Paket</NuxtLink>
      </div>

      <NuxtLink to="/" class="flex-shrink-0 flex items-center justify-center">
        <img src="/logo.png" alt="Kedaina Simamah" class="h-12 w-auto object-contain" />
      </NuxtLink>

      <div class="hidden md:flex flex-1 justify-start space-x-8 pl-8">
        <NuxtLink to="/menu" class="text-gray-600 hover:text-orange-600 font-medium transition">Daftar Menu</NuxtLink>
        <NuxtLink to="/gallery" class="text-gray-600 hover:text-orange-600 font-medium transition">Galeri</NuxtLink>
        <NuxtLink to="/#testimoni" class="text-gray-600 hover:text-orange-600 font-medium transition">Testimoni</NuxtLink>
      </div>

      <div class="md:hidden flex items-center">
        <button class="text-gray-600 focus:outline-none">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
      </div>
    </div>
  </nav>
</template>