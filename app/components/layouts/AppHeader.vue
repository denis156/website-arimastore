<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { CATEGORIES } from "~~/constants/categories";
import { SERVICES } from "~~/constants/services";
import { BERANDA_NAV } from "~~/constants/beranda";

const route = useRoute();
const router = useRouter();
const isOpen = ref(false);

const isActive = (path: string) => {
  if (path === "/") return route.path === "/";
  if (path === "/shop") return route.path === "/shop" || route.path.startsWith("/shop/");
  if (path === "/about") return route.path === "/about";
  if (path.startsWith("/shop/")) return route.path === path;
  return false;
};

const linkClass = navigationMenuTriggerStyle();
const activeLinkClass = "bg-accent/50 text-accent-foreground font-medium";

const navigateToSection = (href: string) => {
  isOpen.value = false;
  if (href === "/") {
    router.push("/");
    return;
  }
  const id = href.replace("/#", "");
  if (route.path === "/") {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    router.push(href);
  }
};
</script>

<template>
  <header
    class="sticky top-0 z-50 flex items-center justify-between w-full border-b border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 px-6 py-4"
  >
    <NuxtLink to="/" class="text-lg font-bold text-foreground">
      Arima Store
    </NuxtLink>

    <!-- Desktop Navigation -->
    <div class="hidden md:block">
      <NavigationMenu aria-label="Menu utama">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Beranda</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div class="grid w-150 gap-4 p-6 md:grid-cols-[240px_1fr]">
                <!-- Left Column: Branding Card with Background Image -->
                <NuxtLink :to="BERANDA_NAV.href">
                  <Card
                    class="relative overflow-hidden h-full group cursor-pointer transition-all hover:shadow-md"
                  >
                    <div
                      class="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity"
                      style="
                        background-image: url(&quot;https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=1381&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&quot;);
                      "
                    />
                    <CardContent
                      class="relative flex flex-col gap-2 p-4 h-full justify-end"
                    >
                      <h3 class="text-lg font-semibold text-foreground">
                        {{ BERANDA_NAV.title }}
                      </h3>
                      <p
                        class="text-sm leading-relaxed text-muted-foreground line-clamp-3"
                      >
                        {{ BERANDA_NAV.description }}
                      </p>
                    </CardContent>
                  </Card>
                </NuxtLink>

                <!-- Right Column: Menu Items -->
                <ul class="grid gap-2">
                  <li
                    v-for="section in BERANDA_NAV.sections"
                    :key="section.href"
                  >
                    <button
                      class="block rounded-md p-3 text-sm transition-colors hover:bg-accent hover:text-accent-foreground w-full text-left"
                      @click="navigateToSection(section.href)"
                    >
                      <div class="font-medium mb-1">{{ section.label }}</div>
                      <p
                        class="text-xs leading-relaxed text-muted-foreground line-clamp-2"
                      >
                        {{ section.description }}
                      </p>
                    </button>
                  </li>
                </ul>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Shop</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul class="grid w-100 gap-1 p-2 md:grid-cols-2">
                <!-- Semua Produk Link -->
                <li>
                  <NavigationMenuLink as-child>
                    <NuxtLink
                      to="/shop"
                      class="block rounded-md p-3 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      <div class="flex items-center gap-2 font-medium mb-1">
                        <Icon
                          icon="lucide:layout-dashboard"
                          class="h-4 w-4 text-primary"
                        />
                        Semua Produk
                      </div>
                      <p class="text-xs text-muted-foreground line-clamp-2">
                        Lihat seluruh katalog produk kami
                      </p>
                    </NuxtLink>
                  </NavigationMenuLink>
                </li>

                <!-- Category Links -->
                <li v-for="cat in CATEGORIES.slice(0, 6)" :key="cat.id">
                  <NavigationMenuLink as-child>
                    <NuxtLink
                      :to="`/shop/${cat.slug}`"
                      class="block rounded-md p-3 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      <div class="flex items-center gap-2 font-medium mb-1">
                        <Icon
                          :icon="`lucide:${cat.icon?.toLowerCase() ?? 'package'}`"
                          class="h-4 w-4 text-primary"
                        />
                        {{ cat.name }}
                      </div>
                      <p class="text-xs text-muted-foreground line-clamp-2">
                        {{ cat.description }}
                      </p>
                    </NuxtLink>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Layanan</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul class="grid w-100 gap-1 p-2 md:grid-cols-2">
                <li v-for="service in SERVICES.slice(0, 6)" :key="service.id">
                  <NavigationMenuLink as-child>
                    <NuxtLink
                      :to="`/services/${service.slug}`"
                      class="block rounded-md p-3 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      <div class="flex items-center gap-2 font-medium mb-1">
                        <Icon
                          :icon="`lucide:${service.icon}`"
                          class="h-4 w-4 text-primary"
                        />
                        {{ service.name }}
                      </div>
                      <p class="text-xs text-muted-foreground line-clamp-2">
                        {{ service.description }}
                      </p>
                    </NuxtLink>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink as-child>
              <NuxtLink
                to="/about"
                :class="[linkClass, isActive('/about') ? activeLinkClass : '']"
              >
                Tentang
              </NuxtLink>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>

    <div class="flex items-center gap-2">
      <LayoutsModeToggle />

      <!-- Mobile Navigation -->
      <Sheet v-model:open="isOpen">
        <SheetTrigger as-child>
          <Button variant="outline" size="icon" class="md:hidden">
            <Icon icon="lucide:menu" class="h-5 w-5" />
            <span class="sr-only">Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle class="text-primary">Arima Store</SheetTitle>
            <SheetDescription class="text-muted-foreground text-sm">
              Navigasi pilihan produk elektronik berkualitas.
            </SheetDescription>
          </SheetHeader>
          <nav aria-label="Menu mobile" class="flex flex-col gap-1 px-4">
            <Accordion type="multiple" class="w-full">
              <AccordionItem value="beranda" class="border-b-0">
                <AccordionTrigger
                  class="px-3 py-2.5 text-sm font-medium hover:no-underline hover:bg-accent rounded-md"
                >
                  <div class="flex items-center gap-3">
                    <Icon icon="lucide:home" class="h-4 w-4" />
                    Beranda
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div class="flex flex-col gap-1 pl-7">
                    <!-- Branding Section -->
                    <NuxtLink
                      :to="BERANDA_NAV.href"
                      class="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
                      @click="isOpen = false"
                    >
                      <div class="font-medium text-foreground mb-0.5">
                        {{ BERANDA_NAV.title }}
                      </div>
                      <p class="text-xs text-muted-foreground line-clamp-2">
                        {{ BERANDA_NAV.description }}
                      </p>
                    </NuxtLink>

                    <!-- Section Links -->
                    <button
                      v-for="section in BERANDA_NAV.sections"
                      :key="section.href"
                      class="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent text-left"
                      @click="navigateToSection(section.href)"
                    >
                      <div class="font-medium text-foreground mb-0.5">
                        {{ section.label }}
                      </div>
                      <p class="text-xs text-muted-foreground line-clamp-2">
                        {{ section.description }}
                      </p>
                    </button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Accordion type="multiple" class="w-full">
              <AccordionItem value="shop" class="border-b-0">
                <AccordionTrigger
                  class="px-3 py-2.5 text-sm font-medium hover:no-underline hover:bg-accent rounded-md"
                >
                  <div class="flex items-center gap-3">
                    <Icon icon="lucide:store" class="h-4 w-4" />
                    Shop
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div class="flex flex-col gap-1 pl-7">
                    <!-- Semua Produk Link -->
                    <NuxtLink
                      to="/shop"
                      class="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
                      :class="
                        route.path === '/shop' && !route.query.category ? 'bg-accent/50' : ''
                      "
                      @click="isOpen = false"
                    >
                      <div class="font-medium text-foreground mb-0.5 flex items-center gap-2">
                        <Icon icon="lucide:layout-dashboard" class="h-4 w-4" />
                        Semua Produk
                      </div>
                      <p class="text-xs text-muted-foreground line-clamp-2">
                        Lihat seluruh katalog produk kami
                      </p>
                    </NuxtLink>

                    <!-- Category Links -->
                    <NuxtLink
                      v-for="cat in CATEGORIES"
                      :key="cat.id"
                      :to="`/shop/${cat.slug}`"
                      class="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
                      :class="
                        route.path.startsWith(`/shop/${cat.slug}`) ? 'bg-accent/50' : ''
                      "
                      @click="isOpen = false"
                    >
                      <div class="font-medium text-foreground mb-0.5">
                        {{ cat.name }}
                      </div>
                      <p class="text-xs text-muted-foreground line-clamp-2">
                        {{ cat.description }}
                      </p>
                    </NuxtLink>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="layanan" class="border-b-0">
                <AccordionTrigger
                  class="px-3 py-2.5 text-sm font-medium hover:no-underline hover:bg-accent rounded-md"
                >
                  <div class="flex items-center gap-3">
                    <Icon icon="lucide:wrench" class="h-4 w-4" />
                    Layanan
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div class="flex flex-col gap-1 pl-7">
                    <NuxtLink
                      v-for="service in SERVICES"
                      :key="service.id"
                      :to="`/services/${service.slug}`"
                      class="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
                      :class="
                        isActive(`/services/${service.slug}`)
                          ? 'bg-accent/50'
                          : ''
                      "
                      @click="isOpen = false"
                    >
                      <div class="font-medium text-foreground mb-0.5">
                        {{ service.name }}
                      </div>
                      <p class="text-xs text-muted-foreground line-clamp-2">
                        {{ service.description }}
                      </p>
                    </NuxtLink>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <NuxtLink
              to="/about"
              class="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
              :class="
                isActive('/about') ? 'bg-accent/50 text-accent-foreground' : ''
              "
              @click="isOpen = false"
            >
              <Icon icon="lucide:info" class="h-4 w-4" />
              Tentang
            </NuxtLink>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  </header>
</template>
