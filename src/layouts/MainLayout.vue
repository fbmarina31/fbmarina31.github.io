<template>
  <q-layout view="hHh Lpr lff">
    <q-header class="site-header">
      <div class="head-row">
        <router-link to="/home" aria-label="Startseite">
          <img src="/logo/logo_mit_Beschreibung.png" alt="LuMia kreativ" class="logo" />
        </router-link>
        <div class="head-icons">
          <q-btn flat round type="a" href="mailto:lumiakreativ@gmail.com" aria-label="E-Mail">
            <img src="/logo/Mail.png" alt="" style="width: 30px" />
            <q-tooltip>lumiakreativ@gmail.com</q-tooltip>
          </q-btn>
          <q-btn
            flat
            round
            type="a"
            href="https://www.instagram.com/lumia_kreativ/"
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
          >
            <img src="/logo/Instagram.png" alt="" style="width: 24px" />
            <q-tooltip>Instagram</q-tooltip>
          </q-btn>
        </div>
      </div>
      <q-tabs
        align="left"
        class="site-nav"
        active-color="primary"
        indicator-color="primary"
        dense
        inline-label
      >
        <q-route-tab to="/home" label="Home" />
        <q-route-tab to="/products" label="Produkte" />
        <q-route-tab to="/about" label="Über uns" />
        <q-route-tab to="/contact" label="Kontakt" />
      </q-tabs>
    </q-header>

    <q-page-container>
      <router-view />
      <WishlistButton />
    </q-page-container>

    <q-footer class="site-footer">
      <div class="q-pa-md text-center">
        <div>Raaf und Hochstatter GbR · Pfarrgasse 6 · 73460 Hüttlingen</div>
        <div class="q-mt-xs">
          <a :href="instagramUrl" target="_blank" rel="noopener">Instagram</a>
          ·
          <a :href="etsyUrl" target="_blank" rel="noopener">Etsy</a>
          ·
          <router-link to="/impressum">Impressum</router-link>
          ·
          <router-link to="/datenschutz">Datenschutz</router-link>
        </div>
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup lang="ts">
import WishlistButton from 'components/WishlistButton.vue';
import { etsyUrl, instagramUrl } from 'src/config/contact';
</script>

<style scoped lang="scss">
.site-header {
  background: var(--lumia-white);
  color: var(--lumia-text);
}
.head-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px 6px;
  max-width: 1200px;
  margin: 0 auto;
}
.logo {
  display: block;
  width: 130px;
  height: auto;
  @media (min-width: 600px) {
    width: 160px;
  }
}
.head-icons {
  display: flex;
  gap: 4px;
}
.site-nav {
  background: var(--lumia-beige);
  color: var(--lumia-nav-text);
  :deep(.q-tab) {
    padding: 0 10px;
    @media (min-width: 600px) {
      padding: 0 18px;
    }
  }
  :deep(.q-tab__label) {
    font-size: 12.5px;
    font-weight: 500;
    letter-spacing: 0.06em;
    @media (min-width: 600px) {
      font-size: 13px;
      letter-spacing: 0.08em;
    }
  }
  :deep(.q-tabs__content) {
    max-width: 1200px;
    margin: 0 auto;
  }
}
.site-footer {
  background: var(--lumia-beige);
  color: var(--lumia-nav-text);
  font-size: 13px;
  a {
    color: var(--lumia-nav-text);
  }
}
</style>
