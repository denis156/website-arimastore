<script setup lang="ts">
import { PRODUCTS } from "~~/constants/products";
import { CATEGORIES } from "~~/constants/categories";

const route = useRoute();
const router = useRouter();

// State
const searchQuery = ref("");
const selectedCategory = ref<string>("all");

// Watch for route changes to update local state
watch(
  () => route.query.category,
  (newCategory) => {
    selectedCategory.value = (newCategory as string) || "all";
  },
  { immediate: true },
);

watch(
  () => route.query.q,
  (newQuery) => {
    searchQuery.value = (newQuery as string) || "";
  },
  { immediate: true },
);

// Helper to get category slug from product
const getCategorySlug = (product: typeof PRODUCTS[0]) => {
  const category = CATEGORIES.find((c) => c.id === product.categoryId);
  return category?.slug || 'unknown';
};

// Computed Filtered Products
const filteredProducts = computed(() => {
  return PRODUCTS.filter((product) => {
    // Gunakan selectedCategory.value yang sudah disync dengan route.query
    // atau gunakan route.query.category langsung jika ingin strict
    const currentCategory = selectedCategory.value;

    const matchCategory =
      currentCategory === "all" || product.categoryId === currentCategory;

    const matchSearch = product.name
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

useHead({
  title: "Shop - Arima Store",
  meta: [
    {
      name: "description",
      content: "Temukan gadget impianmu dengan harga terbaik di Arima Store.",
    },
  ],
});
</script>

<template>
  <div class="container mx-auto px-6 py-8 min-h-dvh">
    <!-- Header Page -->
    <div class="mb-8 space-y-4">
      <h1 class="text-3xl md:text-4xl font-bold tracking-tight">
        Katalog Produk
      </h1>
      <p class="text-muted-foreground max-w-2xl">
        Jelajahi koleksi gadget berkualitas kami. Semua unit telah melalui
        proses pengecekan ketat (QC) untuk memastikan kualitas terbaik.
      </p>
    </div>

    <div class="flex flex-col md:flex-row gap-8">
      <!-- Sidebar Filters (Desktop) -->
      <aside class="hidden md:block w-64 shrink-0 space-y-8">
        <div class="space-y-4">
          <h2 class="font-semibold text-lg">Kategori</h2>
          <div class="space-y-2">
            <Button
              variant="ghost"
              class="w-full justify-start"
              :class="
                selectedCategory === 'all'
                  ? 'bg-accent text-accent-foreground'
                  : ''
              "
              as-child
            >
              <NuxtLink to="/shop">
                <Icon
                  name="lucide:layout-dashboard"
                  class="mr-2 h-4 w-4"
                />
                Semua Produk
              </NuxtLink>
            </Button>
            <Button
              v-for="cat in CATEGORIES"
              :key="cat.id"
              variant="ghost"
              class="w-full justify-start"
              :class="
                selectedCategory === cat.id
                  ? 'bg-accent text-accent-foreground'
                  : ''
              "
              as-child
            >
              <NuxtLink :to="{ path: '/shop', query: { category: cat.id } }">
                <Icon
                  :name="`lucide:${cat.icon?.toLowerCase() ?? 'package'}`"
                  class="mr-2 h-4 w-4"
                />
                {{ cat.name }}
              </NuxtLink>
            </Button>
          </div>
        </div>
      </aside>

      <!-- Mobile Filters -->
      <div class="md:hidden flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        <Button
          variant="outline"
          size="sm"
          :class="
            selectedCategory === 'all'
              ? 'border-primary bg-primary/10 text-primary'
              : ''
          "
          as-child
        >
          <NuxtLink to="/shop" class="flex items-center gap-1.5">
            <Icon name="lucide:layout-dashboard" class="h-3.5 w-3.5" />
            Semua
          </NuxtLink>
        </Button>
        <Button
          v-for="cat in CATEGORIES"
          :key="cat.id"
          variant="outline"
          size="sm"
          :class="
            selectedCategory === cat.id
              ? 'border-primary bg-primary/10 text-primary'
              : ''
          "
          as-child
        >
          <NuxtLink :to="{ path: '/shop', query: { category: cat.id } }" class="flex items-center gap-1.5">
            <Icon
              :name="`lucide:${cat.icon?.toLowerCase() ?? 'package'}`"
              class="h-3.5 w-3.5"
            />
            {{ cat.name }}
          </NuxtLink>
        </Button>
      </div>

      <!-- Main Content -->
      <div class="flex-1 space-y-6">
        <!-- Search Bar -->
        <div class="relative">
          <Icon
            name="lucide:search"
            class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4"
          />
          <Input
            :model-value="searchQuery"
            placeholder="Cari iPhone, MacBook, atau iPad..."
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
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <Card
            v-for="product in filteredProducts"
            :key="product.id"
            class="group overflow-hidden flex flex-col h-full hover:shadow-lg transition-all duration-300 border-border/50"
          >
            <!-- Image Frame -->
            <div class="relative aspect-square overflow-hidden bg-muted/50">
              <NuxtLink :to="`/shop/${getCategorySlug(product)}/${product.slug}`">
                <NuxtImg
                  v-if="product.images?.[0]"
                  :src="product.images[0].url"
                  :alt="product.name"
                  class="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </NuxtLink>
              <div class="absolute top-2 right-2">
                <Badge
                  variant="secondary"
                  class="backdrop-blur-md bg-background/80 text-xs font-medium"
                >
                  {{ product.condition }}
                </Badge>
              </div>
              <div
                v-if="product.stock <= 0"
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
                    :to="`/shop/${getCategorySlug(product)}/${product.slug}`"
                    class="hover:underline"
                  >
                    <CardTitle class="text-base font-bold line-clamp-1">{{
                      product.name
                    }}</CardTitle>
                  </NuxtLink>
                  <CardDescription class="text-xs line-clamp-1">
                    {{
                      product.specs.find((s) => s.label === "Storage")?.value
                    }}
                    •
                    {{ product.specs.find((s) => s.label === "Color")?.value }}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent
              class="p-4 pt-0 flex-1 flex flex-col justify-end gap-3"
            >
              <div class="space-y-1 mt-2">
                <span
                  v-if="product.originalPrice && product.originalPrice > product.price"
                  class="text-xs text-muted-foreground line-through decoration-red-500/50"
                >
                  {{ formatCurrency(product.originalPrice) }}
                </span>
                <div class="text-lg font-bold text-primary">
                  {{ formatCurrency(product.price) }}
                </div>
              </div>
            </CardContent>

            <CardFooter class="p-4 pt-0">
              <Button class="w-full gap-2" variant="secondary" as-child>
                <NuxtLink :to="`/shop/${getCategorySlug(product)}/${product.slug}`">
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
              Coba ubah kata kunci pencarian atau filter kategori Anda.
            </p>
          </div>
          <Button
            variant="outline"
            @click="
              () => {
                searchQuery = '';
                selectedCategory = 'all';
              }
            "
          >
            Reset Filter
          </Button>
        </div>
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
