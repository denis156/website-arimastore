<script setup lang="ts">
import { PRODUCTS } from "~~/constants/products";
import { CATEGORIES } from "~~/constants/categories";

const route = useRoute();
const router = useRouter();
const slug = route.params.slug as string;

// Check if slug is a category
const category = CATEGORIES.find((c) => c.slug === slug || c.id === slug);

// If not a category, it's an error (products should be under /shop/[category]/[product])
if (!category) {
  throw createError({
    statusCode: 404,
    statusMessage: "Category Not Found. Products should be accessed via /shop/{category}/{product}"
  });
}

const searchQuery = ref("");
const selectedCategory = ref<string>(category.id);

// Watch for search query from URL
watch(
  () => route.query.q,
  (newQuery) => {
    searchQuery.value = (newQuery as string) || "";
  },
  { immediate: true },
);

// Computed Filtered Products (for category view)
const filteredProducts = computed(() => {
  return PRODUCTS.filter((prod) => {
    const matchCategory = prod.categoryId === selectedCategory.value;
    const matchSearch = prod.name
      .toLowerCase()
      .includes(searchQuery.value.toLowerCase());

    return matchCategory && matchSearch;
  });
});

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
};

// SEO
useHead({
  title: `${category.name} - Arima Store`,
  meta: [
    {
      name: "description",
      content: category.description,
    },
  ],
});
</script>

<template>
  <!-- Category View -->
  <div v-if="category" class="container mx-auto px-6 py-8 min-h-dvh">
    <!-- Header Page -->
    <div class="mb-8 space-y-4">
      <div class="flex items-center gap-3">
        <NuxtLink
          to="/shop"
          class="text-muted-foreground hover:text-foreground transition-colors"
        >
          <Icon name="lucide:arrow-left" class="h-5 w-5" />
        </NuxtLink>
        <h1 class="text-3xl md:text-4xl font-bold tracking-tight">
          {{ category.name }}
        </h1>
      </div>
      <p class="text-muted-foreground max-w-2xl">
        {{ category.description }}
      </p>
    </div>

    <div class="space-y-6">
      <!-- Search Bar -->
      <div class="relative max-w-md">
        <Icon
          name="lucide:search"
          class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4"
        />
        <Input
          :model-value="searchQuery"
          placeholder="Cari produk..."
          class="pl-10 h-12"
          @update:model-value="
            (val: string | number) =>
              router.push({
                query: { ...route.query, q: String(val) || undefined },
              })
          "
        />
      </div>

      <!-- Product Grid -->
      <TransitionGroup
        name="list"
        tag="div"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <Card
          v-for="prod in filteredProducts"
          :key="prod.id"
          class="group overflow-hidden flex flex-col h-full hover:shadow-lg transition-all duration-300 border-border/50"
        >
          <!-- Image Frame -->
          <div class="relative aspect-square overflow-hidden bg-muted/50">
            <NuxtLink :to="`/shop/${category.slug}/${prod.slug}`">
              <NuxtImg
                v-if="prod.images?.[0]"
                :src="prod.images[0].url"
                :alt="prod.name"
                class="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
            </NuxtLink>
            <div class="absolute top-2 right-2">
              <Badge
                variant="secondary"
                class="backdrop-blur-md bg-background/80 text-xs font-medium"
              >
                {{ prod.condition }}
              </Badge>
            </div>
            <div
              v-if="prod.stock <= 0"
              class="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center"
            >
              <Badge variant="destructive" class="text-sm px-4 py-1"
                >Sold Out</Badge
              >
            </div>
          </div>

          <CardHeader class="p-4 pb-2">
            <div class="flex justify-between items-start gap-2">
              <div class="space-y-1">
                <NuxtLink
                  :to="`/shop/${category.slug}/${prod.slug}`"
                  class="hover:underline"
                >
                  <CardTitle class="text-base font-bold line-clamp-1">{{
                    prod.name
                  }}</CardTitle>
                </NuxtLink>
                <CardDescription class="text-xs line-clamp-1">
                  {{
                    prod.specs.find((s) => s.label === "Storage")?.value
                  }}
                  •
                  {{ prod.specs.find((s) => s.label === "Color")?.value }}
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent
            class="p-4 pt-0 flex-1 flex flex-col justify-end gap-3"
          >
            <div class="space-y-1 mt-2">
              <span
                v-if="prod.originalPrice && prod.originalPrice > prod.price"
                class="text-xs text-muted-foreground line-through decoration-red-500/50"
              >
                {{ formatCurrency(prod.originalPrice) }}
              </span>
              <div class="text-lg font-bold text-primary">
                {{ formatCurrency(prod.price) }}
              </div>
            </div>
          </CardContent>

          <CardFooter class="p-4 pt-0">
            <Button class="w-full gap-2" variant="secondary" as-child>
              <NuxtLink :to="`/shop/${category.slug}/${prod.slug}`">
                Lihat Detail
              </NuxtLink>
            </Button>
          </CardFooter>
        </Card>
      </TransitionGroup>

      <!-- Empty State -->
      <div
        v-if="filteredProducts.length === 0"
        class="flex flex-col items-center justify-center py-12 text-center space-y-4"
      >
        <div class="p-6 rounded-full bg-muted/50">
          <Icon
            name="lucide:package-search"
            class="h-12 w-12 text-muted-foreground"
          />
        </div>
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Produk tidak ditemukan</h2>
          <p class="text-muted-foreground">
            Coba ubah kata kunci pencarian Anda.
          </p>
        </div>
        <Button
          variant="outline"
          @click="
            () => {
              searchQuery = '';
              router.push({ query: {} });
            }
          "
        >
          Reset Pencarian
        </Button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.list-move,
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(30px);
}

.list-leave-active {
  position: absolute;
}
</style>
