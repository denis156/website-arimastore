<script setup lang="ts">
import { SERVICES } from "~~/constants/services";

useHead({
  title: "Layanan & Servis - Arima Store",
  meta: [
    {
      name: "description",
      content:
        "Layanan perbaikan, tukar tambah, dan perawatan gadget profesional di Arima Store.",
    },
  ],
});
</script>

<template>
  <div class="container mx-auto px-6 py-8 min-h-dvh">
    <div class="mb-12 text-center max-w-2xl mx-auto space-y-4">
      <h1 class="text-3xl md:text-5xl font-bold tracking-tight">
        Layanan Kami
      </h1>
      <p class="text-muted-foreground text-lg">
        Solusi lengkap untuk segala kebutuhan gadget Anda. Dari perbaikan hingga
        tukar tambah, kami siap membantu.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <NuxtLink
        v-for="service in SERVICES"
        :key="service.id"
        :to="`/services/${service.slug}`"
        class="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/50"
      >
        <div class="space-y-4">
          <div
            class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
          >
            <Icon
              :name="`lucide:${service.icon}`"
              class="h-6 w-6 text-primary"
            />
          </div>

          <div class="space-y-2">
            <h3
              class="font-bold text-xl group-hover:text-primary transition-colors"
            >
              {{ service.name }}
            </h3>
            <p
              class="text-muted-foreground text-sm line-clamp-3 leading-relaxed"
            >
              {{ service.description }}
            </p>
          </div>

          <div class="pt-4 flex items-center justify-between text-sm">
            <div class="flex items-center gap-1.5 text-muted-foreground">
              <Icon name="lucide:clock" class="h-4 w-4" />
              <span>{{ service.duration }}</span>
            </div>
            <div
              class="flex items-center gap-1 text-primary font-medium opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
            >
              Detail
              <Icon name="lucide:arrow-right" class="h-4 w-4" />
            </div>
          </div>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
