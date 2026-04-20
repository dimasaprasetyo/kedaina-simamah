<template>
  <div class="min-h-screen bg-gray-50 font-sans text-gray-800 flex flex-col">
    <AppNavbar />
    <main class="flex-grow pt-16">
      <NuxtPage />
    </main>
    <AppFooter />
  </div>
</template>

<style>
html { scroll-behavior: smooth; }
</style>