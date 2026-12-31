<script setup>
import { Analytics } from '@vercel/analytics/vue'
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
import BackToTopButton from '@/components/BackToTopButton.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-brand-navy dark:text-slate-100">
    <Navbar />
    <main class="flex-1">
      <router-view />
    </main>
    <Footer />
    <BackToTopButton />
    <Analytics />
  </div>
</template>
