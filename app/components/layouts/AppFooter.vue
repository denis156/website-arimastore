<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { STORE_INFO } from "~~/constants/store";
import { SERVICES } from "~~/constants/services";

const mainBranch = STORE_INFO.branches.find((b) => b.isMain);
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="border-t bg-background/50 backdrop-blur-sm">
    <div class="container mx-auto px-6 py-12 md:py-16">
      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
      >
        <!-- Brand Section -->
        <div class="space-y-4">
          <NuxtLink to="/" class="inline-block">
            <h2 class="text-xl font-bold tracking-tight text-foreground hover:text-primary transition-colors">
              {{ STORE_INFO.name }}
            </h2>
          </NuxtLink>
          <p class="text-sm text-muted-foreground leading-relaxed">
            Destinasi terpercaya untuk gadget premium berkualitas di Kendari dengan layanan antar jemput gratis dan garansi resmi.
          </p>
          <div class="flex items-center gap-2 pt-2">
            <Button
              v-for="social in STORE_INFO.socials"
              :key="social.platform"
              variant="outline"
              size="icon"
              class="h-9 w-9 rounded-full bg-background hover:bg-primary hover:text-primary-foreground transition-all"
              as-child
            >
              <a :href="social.url" target="_blank" :aria-label="social.platform">
                <Icon :icon="`lucide:${social.platform === 'Instagram' ? 'instagram' : social.platform === 'TikTok' ? 'music-2' : social.platform === 'Facebook' ? 'facebook' : social.platform === 'WhatsApp' ? 'message-circle' : 'twitter'}`" class="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="space-y-4">
          <h3
            class="text-sm font-semibold tracking-wide uppercase text-foreground"
          >
            Menu Cepat
          </h3>
          <ul class="space-y-2.5">
            <li>
              <Button variant="link" class="h-auto p-0 text-sm" as-child>
                <NuxtLink to="/">
                  Beranda
                </NuxtLink>
              </Button>
            </li>
            <li>
              <Button variant="link" class="h-auto p-0 text-sm" as-child>
                <NuxtLink to="/shop">
                  Shop
                </NuxtLink>
              </Button>
            </li>
            <li>
              <Button variant="link" class="h-auto p-0 text-sm" as-child>
                <NuxtLink to="/about">
                  Tentang Kami
                </NuxtLink>
              </Button>
            </li>
            <li>
              <Button variant="link" class="h-auto p-0 text-sm" as-child>
                <NuxtLink to="/#faq">
                  FAQ
                </NuxtLink>
              </Button>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div class="space-y-4">
          <h3
            class="text-sm font-semibold tracking-wide uppercase text-foreground"
          >
            Layanan Kami
          </h3>
          <ul class="space-y-2.5">
            <li v-for="service in SERVICES.slice(0, 4)" :key="service.id">
              <Button variant="link" class="h-auto p-0 text-sm" as-child>
                <NuxtLink :to="`/services/${service.slug}`">
                  {{ service.name }}
                </NuxtLink>
              </Button>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="space-y-4">
          <h3
            class="text-sm font-semibold tracking-wide uppercase text-foreground"
          >
            Hubungi Kami
          </h3>
          <div class="space-y-4">
            <div v-if="mainBranch" class="flex items-start gap-3 text-muted-foreground group">
              <div
                class="mt-0.5 bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-colors shrink-0"
              >
                <Icon icon="lucide:map-pin" class="h-4 w-4 text-primary" />
              </div>
              <div class="text-sm leading-relaxed">
                <span class="block font-medium text-foreground mb-1"
                  >{{ mainBranch.name }}</span
                >
                <span class="text-xs">{{ mainBranch.address }}</span>
              </div>
            </div>

            <div v-if="mainBranch" class="flex items-start gap-3 text-muted-foreground group">
              <div
                class="mt-0.5 bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-colors shrink-0"
              >
                <Icon icon="lucide:phone" class="h-4 w-4 text-primary" />
              </div>
              <div class="text-sm leading-relaxed">
                <span class="block font-medium text-foreground mb-1"
                  >Telepon / WhatsApp</span
                >
                <a :href="`tel:${mainBranch.phone}`" class="text-xs hover:text-primary transition-colors">
                  {{ mainBranch.phone }}
                </a>
              </div>
            </div>

            <div class="flex items-start gap-3 text-muted-foreground group">
              <div
                class="mt-0.5 bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-colors shrink-0"
              >
                <Icon icon="lucide:mail" class="h-4 w-4 text-primary" />
              </div>
              <div class="text-sm leading-relaxed">
                <span class="block font-medium text-foreground mb-1"
                  >Email</span
                >
                <a :href="`mailto:${STORE_INFO.email}`" class="text-xs hover:text-primary transition-colors">
                  {{ STORE_INFO.email }}
                </a>
              </div>
            </div>

            <div v-if="mainBranch" class="flex items-start gap-3 text-muted-foreground group">
              <div
                class="mt-0.5 bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-colors shrink-0"
              >
                <Icon icon="lucide:clock" class="h-4 w-4 text-primary" />
              </div>
              <div class="text-sm leading-relaxed">
                <span class="block font-medium text-foreground mb-1"
                  >Jam Operasional</span
                >
                <span class="text-xs">Senin - Jumat: 09:00 - 21:00</span>
                <br>
                <span class="text-xs">Sabtu: 09:00 - 22:00</span>
                <br>
                <span class="text-xs">Minggu: 10:00 - 20:00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Separator />

    <div
      class="container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left"
    >
      <p class="text-xs text-muted-foreground">
        © {{ currentYear }} {{ STORE_INFO.name }}. All rights reserved.
      </p>
      <div class="flex gap-4 text-xs text-muted-foreground">
        <NuxtLink to="/privacy" class="hover:text-primary transition-colors"
          >Privacy Policy</NuxtLink
        >
        <NuxtLink to="/terms" class="hover:text-primary transition-colors"
          >Terms of Service</NuxtLink
        >
      </div>
    </div>
  </footer>
</template>
