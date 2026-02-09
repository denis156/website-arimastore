<script setup lang="ts">
import { PRODUCTS } from "~~/constants/products";
import { CATEGORIES } from "~~/constants/categories";

const route = useRoute();
const categoryParam = route.params.category as string;
const productSlug = route.params.product as string;

// Find category
const category = CATEGORIES.find((c) => c.slug === categoryParam || c.id === categoryParam);

// Find Product by Slug
const product = computed(() => {
  return PRODUCTS.find((p) => p.slug === productSlug);
});

// Validate category and product match
if (product.value && category) {
  // Check if product belongs to this category
  const productCategory = CATEGORIES.find((c) => c.id === product.value?.categoryId);
  if (productCategory?.slug !== category.slug) {
    // Redirect to correct category
    navigateTo(`/shop/${productCategory?.slug}/${productSlug}`);
  }
}

// Redirect or show 404 if not found
if (!product.value || !category) {
  throw createError({ statusCode: 404, statusMessage: "Product Not Found" });
}

useHead({
  title: product.value
    ? `${product.value.name} - Arima Store`
    : "Product Not Found",
  meta: [
    {
      name: "description",
      content: product.value?.description,
    },
  ],
});

const activeImageIndex = ref(0);

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
};

// WhatsApp Link Generator
const whatsappLink = computed(() => {
  if (!product.value) return "#";
  const phone = "6281234567890"; // Ganti dengan nomor asli admin
  const text = `Halo Arima Store, saya tertarik dengan ${product.value.name} (${product.value.condition}). Apakah masih tersedia?`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
});
</script>

<template>
  <div v-if="product && category" class="container mx-auto px-6 py-8 min-h-dvh">
    <!-- Breadcrumb -->
    <nav class="flex items-center text-sm text-muted-foreground mb-8">
      <NuxtLink to="/shop" class="hover:text-primary transition-colors"
        >Shop</NuxtLink
      >
      <Icon name="lucide:chevron-right" class="mx-2 h-4 w-4" />
      <NuxtLink :to="`/shop/${category.slug}`" class="hover:text-primary transition-colors"
        >{{ category.name }}</NuxtLink
      >
      <Icon name="lucide:chevron-right" class="mx-2 h-4 w-4" />
      <span class="text-foreground font-medium truncate">{{
        product.name
      }}</span>
    </nav>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <!-- Left Column: Gallery -->
      <div class="space-y-4">
        <div
          class="relative overflow-hidden rounded-2xl border bg-muted/30 aspect-square group"
        >
          <NuxtImg
            v-if="product?.images?.[activeImageIndex]"
            :src="product.images[activeImageIndex]?.url"
            :alt="product.name"
            class="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
          <div class="absolute top-4 left-4">
            <Badge
              variant="secondary"
              class="backdrop-blur-md bg-background/80"
            >
              {{ product.condition }}
            </Badge>
          </div>
        </div>

        <!-- Thumbnails -->
        <div class="flex gap-4 overflow-x-auto pb-2">
          <button
            v-for="(img, idx) in product.images"
            :key="img.id"
            class="relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all shrink-0"
            :class="
              activeImageIndex === idx
                ? 'border-primary ring-2 ring-primary/20'
                : 'border-transparent hover:border-border'
            "
            @click="activeImageIndex = idx"
          >
            <NuxtImg :src="img.url" class="object-cover w-full h-full" />
          </button>
        </div>
      </div>

      <!-- Right Column: Product Info -->
      <div class="space-y-8">
        <div class="space-y-2">
          <h1
            class="text-3xl md:text-4xl font-bold tracking-tight text-foreground"
          >
            {{ product.name }}
          </h1>
          <div class="flex items-center gap-4">
            <div class="text-2xl md:text-3xl font-bold text-primary">
              {{ formatCurrency(product.price) }}
            </div>
            <div
              v-if="product.originalPrice && product.originalPrice > product.price"
              class="text-lg text-muted-foreground line-through decoration-red-500/50"
            >
              {{ formatCurrency(product.originalPrice) }}
            </div>
          </div>
        </div>

        <Separator />

        <!-- Specifications Grid -->
        <div class="grid grid-cols-2 gap-4">
          <div
            v-for="(spec, idx) in product.specs"
            :key="idx"
            class="bg-card/50 p-3 rounded-lg border"
          >
            <span class="text-xs text-muted-foreground block mb-1">{{
              spec.label
            }}</span>
            <span class="text-sm font-medium text-foreground">{{
              spec.value
            }}</span>
          </div>
        </div>

        <div class="space-y-4">
          <h2 class="font-semibold text-lg">Deskripsi</h2>
          <p class="text-muted-foreground leading-relaxed">
            {{ product.description }}
          </p>
          <ul class="space-y-2">
            <li
              v-for="feature in product.features"
              :key="feature"
              class="flex items-start gap-2 text-sm text-foreground/90"
            >
              <Icon
                name="lucide:check-circle-2"
                class="h-5 w-5 text-primary shrink-0 mt-0.5"
              />
              {{ feature }}
            </li>
          </ul>
        </div>

        <div class="space-y-4 pt-4">
          <div class="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="lucide:shield-check" class="h-4 w-4 text-green-500" />
            <span>{{ product.warranty }}</span>
          </div>

          <div class="flex flex-col sm:flex-row gap-4">
            <Button size="lg" class="flex-1 text-lg h-12 gap-2" as-child>
              <a :href="whatsappLink" target="_blank">
                <Icon name="lucide:message-circle" class="h-5 w-5" />
                Beli Sekarang (WhatsApp)
              </a>
            </Button>
            <Button size="lg" variant="outline" class="h-12 w-12 px-0">
              <Icon name="lucide:share-2" class="h-5 w-5" />
            </Button>
          </div>
          <p class="text-xs text-center text-muted-foreground">
            Transaksi aman dan terpercaya melalui WhatsApp Business kami.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
