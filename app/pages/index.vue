<script setup lang="ts">
import {
  HERO_CONTENT,
  FEATURES_CONTENT,
  FAQ_CONTENT,
} from "~~/constants/beranda";
import { PRODUCTS } from "~~/constants/products";
import { CATEGORIES } from "~~/constants/categories";


useHead({
  title: "Arima Store - Pusat Gadget Bekas Berkualitas di Kendari",
  meta: [
    {
      name: "description",
      content:
        "Jual beli iPhone, MacBook, iPad bekas berkualitas di Kendari. Garansi terjamin, COD gratis, dan layanan tukar tambah terbaik.",
    },
  ],
});

// Filter produk unggulan (misal: yang stoknya > 0 dan rating tinggi)
const featuredProducts = PRODUCTS.filter(
  (p) => p.stock > 0 && p.rating >= 4.5,
).slice(0, 7);

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const formatCurrency = (value: number | undefined) => {
  if (value === undefined) return "Rp 0";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
};
</script>

<template>
  <div class="flex flex-col gap-16 pb-20">
    <!-- Hero Section -->
    <AuroraBackground>
      <div
        id="hero"
        class="relative z-10 container mx-auto max-w-5xl text-center space-y-8 px-6"
      >
          <Badge
            v-motion
            variant="outline"
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 800 } }"
            class="uppercase tracking-widest text-xs px-4 py-1 rounded-full border-primary/50 text-primary bg-background/50 backdrop-blur-sm"
          >
            Kendari's Premium Reseller
          </Badge>

          <h1
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{
              opacity: 1,
              y: 0,
              transition: { duration: 800, delay: 100 },
            }"
            class="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground"
          >
            <span class="block">Pusat Jual Beli</span>
            <div class="flex justify-center items-center gap-2">
              <FlipWords
                :words="CATEGORIES.map((c) => c.name)"
                :duration="3000"
                class="text-primary dark:text-primary font-bold"
              />
            </div>
            <span class="block mt-2">Bekas Berkualitas.</span>
          </h1>

          <div
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{
              opacity: 1,
              y: 0,
              transition: { duration: 800, delay: 200 },
            }"
            class="max-w-2xl mx-auto"
          >
            <TextGenerateEffect
              :words="HERO_CONTENT.subtitle"
              class="text-md md:text-xl text-muted-foreground leading-relaxed"
            />
          </div>

          <div
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{
              opacity: 1,
              y: 0,
              transition: { duration: 800, delay: 300 },
            }"
            class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 md:pt-4"
          >
            <ShimmerButton
              class="shadow-2xl w-full sm:w-auto"
              shimmer-color="#ffffff"
              :shimmer-size="'2px'"
              @click="scrollToSection('features')"
            >
              <div
                class="flex items-center gap-2 text-primary-foreground font-semibold px-4 py-0.5 md:px-6 md:py-1 text-sm md:text-base"
              >
                <span>Lebih Lanjut</span>
              </div>
            </ShimmerButton>
          </div>

          <!-- Stats -->
          <div
            v-motion
            class="grid grid-cols-3 gap-2 md:gap-4 max-w-md mx-auto pt-8 md:pt-12 border-t border-border/40 mt-8 md:mt-12"
            :initial="{ opacity: 0, y: 20 }"
            :enter="{
              opacity: 1,
              y: 0,
              transition: { duration: 800, delay: 500 },
            }"
          >
            <div
              v-for="stat in HERO_CONTENT.stats"
              :key="stat.label"
              class="text-center"
            >
              <div class="text-xl md:text-3xl font-bold text-foreground">
                <NumberTicker :value="stat.value" :decimal-places="0" :delay="500" />{{ stat.suffix }}
              </div>
              <div
                class="text-[10px] md:text-sm text-muted-foreground uppercase tracking-wider mt-0.5 md:mt-1"
              >
                {{ stat.label }}
              </div>
            </div>
          </div>
      </div>
    </AuroraBackground>

    <!-- Features Section with Marquee -->
    <section id="features" class="relative min-h-dvh flex items-center justify-center">
      <div class="container mx-auto px-6 space-y-12">
        <div class="text-center space-y-2">
          <h2 class="text-3xl md:text-4xl font-bold tracking-tight">Kenapa Arima Store?</h2>
          <p class="text-muted-foreground text-lg">
            Lebih dari sekadar jual beli, kami tawarkan pengalaman.
          </p>
        </div>

        <div class="relative flex flex-col gap-4">
          <!-- First Row - Normal Direction -->
          <Marquee pause-on-hover class="[--duration:5s]">
            <Card
              v-for="(feature, idx) in FEATURES_CONTENT.slice(0, 2)"
              :key="idx"
              class="relative overflow-hidden w-64 md:w-100 p-3 md:p-6 border bg-card/50 backdrop-blur-sm"
            >
              <div class="space-y-3 md:space-y-4">
                <div
                  class="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 flex items-center justify-center"
                  :class="feature.background"
                >
                  <Icon
                    :name="`lucide:${feature.icon}`"
                    :size="24"
                    class="text-primary md:text-[28px]"
                  />
                </div>
                <div class="space-y-1.5 md:space-y-2">
                  <h3 class="font-semibold text-lg md:text-xl">
                    {{ feature.title }}
                  </h3>
                  <p class="text-muted-foreground text-xs md:text-sm leading-relaxed">
                    {{ feature.description }}
                  </p>
                </div>
              </div>
            </Card>
          </Marquee>

          <!-- Second Row - Reverse Direction -->
          <Marquee reverse pause-on-hover class="[--duration:5s]">
            <Card
              v-for="(feature, idx) in FEATURES_CONTENT.slice(2, 4)"
              :key="idx"
              class="relative overflow-hidden w-64 md:w-100 p-3 md:p-6 border bg-card/50 backdrop-blur-sm"
            >
              <div class="space-y-3 md:space-y-4">
                <div
                  class="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 flex items-center justify-center"
                  :class="feature.background"
                >
                  <Icon
                    :name="`lucide:${feature.icon}`"
                    :size="24"
                    class="text-primary md:text-[28px]"
                  />
                </div>
                <div class="space-y-1.5 md:space-y-2">
                  <h3 class="font-semibold text-lg md:text-xl">
                    {{ feature.title }}
                  </h3>
                  <p class="text-muted-foreground text-xs md:text-sm leading-relaxed">
                    {{ feature.description }}
                  </p>
                </div>
              </div>
            </Card>
          </Marquee>

          <!-- Left Gradient -->
          <div class="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-white dark:from-background" />

          <!-- Right Gradient -->
          <div class="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-linear-to-l from-white dark:from-background" />
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section id="products" class="relative min-h-dvh flex items-center justify-center">
      <div class="container mx-auto px-6 w-full space-y-8">
        <div
          class="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div class="space-y-1 text-center md:text-left">
            <h2 class="text-2xl md:text-4xl font-bold tracking-tight">Product Unggulan</h2>
            <p class="text-muted-foreground text-sm md:text-lg">
              Unit pilihan dengan kondisi istimewa siap pakai.
            </p>
          </div>
          <Button variant="ghost" size="sm" class="group md:h-10" as-child>
            <NuxtLink to="/shop" class="text-sm md:text-base">
              Lihat Semua
              <Icon name="lucide:arrow-right" size="16" class="ml-2 transition-transform group-hover:translate-x-1" />
            </NuxtLink>
          </Button>
        </div>

        <BentoGrid>
          <BentoGridItem
            v-for="(product, idx) in featuredProducts"
            :key="product.id"
            :class="[
              idx === 3 || idx === 6 ? 'md:col-span-2' : '',
            ]"
          >
            <template #header>
              <div class="relative w-full h-60 overflow-hidden rounded-lg group/img">
                <NuxtImg
                  v-if="product.images?.[0]?.url"
                  :src="product.images[0].url"
                  :alt="product.images[0].alt"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover/bento:scale-110"
                  loading="lazy"
                />
                <div class="absolute top-2 right-2">
                  <Badge
                    variant="secondary"
                    class="shadow-sm backdrop-blur-md bg-background/80"
                  >
                    {{ product.condition }}
                  </Badge>
                </div>
              </div>
            </template>

            <template #icon />

            <template #title>
              <strong class="line-clamp-1">{{ product.name }}</strong>
            </template>

            <template #description>
              <div class="space-y-2">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-lg text-foreground">
                    {{ formatCurrency(product.price) }}
                  </span>
                  <span class="text-xs text-muted-foreground line-through decoration-red-500/50">
                    {{ formatCurrency(product.originalPrice) }}
                  </span>
                </div>
                <Button
                  class="w-full h-8 text-sm font-medium bg-primary/90 hover:bg-primary shadow-sm"
                  as-child
                >
                  <a
                    :href="`https://wa.me/6281234567890?text=Halo%20Arima%20Store,%20saya%20tertarik%20dengan%20${product.name}`"
                    target="_blank"
                  >
                    Beli via WhatsApp
                  </a>
                </Button>
              </div>
            </template>
          </BentoGridItem>
        </BentoGrid>
      </div>
    </section>

    <!-- FAQ Section -->
    <section id="faq" class="relative min-h-dvh flex items-center justify-center">
      <div class="container mx-auto px-6 max-w-3xl w-full">
      <div class="text-center mb-10 space-y-2">
        <h2 class="text-3xl font-bold tracking-tight">Pertanyaan Umum</h2>
        <p class="text-muted-foreground">
          Hal-hal yang sering ditanyakan pelanggan kami.
        </p>
      </div>

      <div class="bg-card border rounded-2xl p-2 md:p-6 shadow-sm">
        <Accordion type="single" collapsible class="w-full">
          <AccordionItem
            v-for="item in FAQ_CONTENT"
            :key="item.value"
            :value="item.value"
            class="border-b last:border-0 px-2"
          >
            <AccordionTrigger
              class="text-left font-medium hover:text-primary hover:no-underline py-4"
            >
              {{ item.question }}
            </AccordionTrigger>
            <AccordionContent
              class="text-muted-foreground leading-relaxed pb-4"
            >
              {{ item.answer }}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="container mx-auto px-6 py-10">
      <div
        class="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground md:px-12 lg:py-24 shadow-2xl"
      >
        <!-- Abstract Background -->
        <div class="absolute inset-0 opacity-10">
          <svg
            class="h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
          </svg>
        </div>

        <div class="relative z-10 space-y-6 max-w-2xl mx-auto">
          <h2 class="text-3xl md:text-5xl font-bold tracking-tight">
            Siap Upgrade Gadget?
          </h2>
          <p class="text-primary-foreground/90 text-lg md:text-xl">
            Dapatkan penawaran terbaik dan konsultasi gratis hari ini. Jangan
            ragu untuk bertanya!
          </p>
          <div class="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Button
              variant="secondary"
              size="lg"
              class="h-14 px-8 text-lg rounded-full font-bold shadow-lg"
              as-child
            >
              <a :href="HERO_CONTENT.ctaLink" target="_blank">
                <Icon name="lucide:message-circle" size="24" class="mr-2" />
                Chat WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
