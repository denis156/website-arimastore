<script setup lang="ts">
import { SERVICES } from "~~/constants/services";

const route = useRoute();
const slug = route.params.slug as string;

// Find Service by Slug
const service = computed(() => {
  return SERVICES.find((s) => s.slug === slug);
});

// Redirect or show 404 if not found
if (!service.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Layanan Tidak Ditemukan",
  });
}

useHead({
  title: service.value
    ? `${service.value.name} - Layanan Arima Store`
    : "Layanan Tidak Ditemukan",
  meta: [
    {
      name: "description",
      content: service.value?.description,
    },
  ],
});

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
};

// WhatsApp Link Generator
const whatsappLink = computed(() => {
  if (!service.value) return "#";
  const phone = "6281234567890"; // Ganti dengan nomor asli admin
  const text = `Halo Arima Store, saya ingin booking layanan ${service.value.name}. Bisa dibantu infonya?`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
});
</script>

<template>
  <div v-if="service" class="container mx-auto px-6 py-8 min-h-dvh">
    <!-- Breadcrumb -->
    <nav class="flex items-center text-sm text-muted-foreground mb-8">
      <NuxtLink to="/services" class="hover:text-primary transition-colors"
        >Layanan</NuxtLink
      >
      <Icon name="lucide:chevron-right" class="mx-2 h-4 w-4" />
      <span class="text-foreground font-medium truncate">{{
        service.name
      }}</span>
    </nav>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <!-- Main Content (Left, 2 cols) -->
      <div class="lg:col-span-2 space-y-8">
        <div class="space-y-4">
          <div
            class="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 text-primary mb-4"
          >
            <Icon :name="`lucide:${service.icon}`" class="h-8 w-8" />
          </div>
          <h1
            class="text-3xl md:text-5xl font-bold tracking-tight text-foreground"
          >
            {{ service.name }}
          </h1>
          <p class="text-lg text-muted-foreground leading-relaxed">
            {{ service.description }}
          </p>
        </div>

        <Separator />

        <div class="space-y-6">
          <h2 class="text-2xl font-bold">Apa yang Anda Dapat?</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              v-for="(feature, idx) in service.features"
              :key="idx"
              class="flex items-start gap-3 p-4 rounded-xl border bg-card/50"
            >
              <div class="mt-1 bg-green-500/10 p-1 rounded-full shrink-0">
                <Icon name="lucide:check" class="h-4 w-4 text-green-600" />
              </div>
              <span class="font-medium">{{ feature }}</span>
            </div>
          </div>
        </div>

        <!-- Additional Info / FAQ could go here -->
        <div
          class="rounded-xl bg-muted/30 p-6 border border-dashed border-primary/20"
        >
          <div class="flex gap-4">
            <Icon
              name="lucide:info"
              class="h-6 w-6 text-primary shrink-0 mt-1"
            />
            <div class="space-y-2">
              <h3 class="font-semibold text-lg">Catatan Penting</h3>
              <p class="text-sm text-muted-foreground leading-relaxed">
                Estimasi biaya dan waktu pengerjaan dapat berubah tergantung
                kondisi perangkat setelah dicek fisik oleh teknisi kami. Kami
                akan mengkonfirmasi biaya final sebelum pengerjaan dimulai.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Sidebar (Right, Sticky) -->
      <div class="lg:col-span-1">
        <div class="sticky top-24 space-y-6">
          <Card class="border-2 border-primary/10 shadow-lg">
            <CardHeader class="pb-4">
              <CardTitle>Ringkasan Layanan</CardTitle>
              <CardDescription>Estimasi biaya & waktu</CardDescription>
            </CardHeader>
            <CardContent class="space-y-6">
              <!-- Price -->
              <div class="flex items-start gap-4">
                <div class="p-2 bg-primary/10 rounded-lg shrink-0">
                  <Icon name="lucide:banknote" class="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p class="text-sm text-muted-foreground font-medium mb-1">
                    Estimasi Biaya
                  </p>
                  <div class="text-xl font-bold text-foreground">
                    <span
                      v-if="
                        service.priceRange.min === 0 &&
                        service.priceRange.max === 0
                      "
                    >
                      Gratis / Sesuai Kondisi
                    </span>
                    <span v-else>
                      {{ formatCurrency(service.priceRange.min) }} -
                      {{ formatCurrency(service.priceRange.max) }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Duration -->
              <div class="flex items-start gap-4">
                <div class="p-2 bg-primary/10 rounded-lg shrink-0">
                  <Icon name="lucide:clock" class="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p class="text-sm text-muted-foreground font-medium mb-1">
                    Estimasi Waktu
                  </p>
                  <div class="text-lg font-bold text-foreground">
                    {{ service.duration }}
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter class="flex-col gap-3 pt-2">
              <Button size="lg" class="w-full gap-2 font-bold" as-child>
                <a :href="whatsappLink" target="_blank">
                  <Icon name="lucide:calendar-check-2" class="h-5 w-5" />
                  Booking Sekarang
                </a>
              </Button>
              <p class="text-xs text-center text-muted-foreground">
                Konsultasi gratis via WhatsApp
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  </div>
</template>
