<template>
  <q-page class="products-page">
    <div class="page-inner">
      <div class="q-px-md q-pt-md text-body2 text-muted">
        Etwas gefunden? Tippe auf <b>Anfragen</b> oder sammle mehrere Produkte mit dem
        <q-icon name="favorite_border" /> auf deiner Merkliste.
      </div>

      <!-- Suche -->
      <div class="q-px-md q-pt-md">
        <q-input
          v-model="search"
          outlined
          dense
          clearable
          debounce="200"
          placeholder="Suchen, z. B. Taufe, Kerze oder W55"
          class="search"
        >
          <template #prepend><q-icon name="search" /></template>
        </q-input>
      </div>

      <!-- Kategorien: Leiste = nur eine, Button „Kategorien“ = mehrere -->
      <div v-show="!searchActive" class="chip-bar q-py-sm">
        <button type="button" class="chip chip-all" @click="catSheetOpen = true">
          <q-icon name="tune" size="18px" />
          Kategorien
          <span v-if="selectedCategories.length" class="chip-count">
            {{ selectedCategories.length }}
          </span>
        </button>
        <div ref="chipsEl" class="chips">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="chip"
            :class="{ active: isSelected(cat) }"
            :aria-pressed="isSelected(cat)"
            @click="selectSingleCategory(cat)"
          >
            <q-icon v-if="isSelected(cat)" name="check" size="16px" />
            {{ cat }}
          </button>
        </div>
      </div>

      <div class="q-px-md q-pb-sm text-caption text-muted">
        <template v-if="searchActive">
          {{ filteredProducts.length }} Treffer für „{{ search }}“
        </template>
        <template v-else-if="selectedCategories.length === 0">
          Alle {{ filteredProducts.length }} Produkte
        </template>
        <template v-else>{{ filteredProducts.length }} Produkte</template>
        · Alle Preise sind Endpreise. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.
      </div>

      <!-- Produktraster -->
      <div class="grid q-px-md q-pb-xl">
        <div v-for="product in filteredProducts" :key="productKey(product)" class="card">
          <div class="img-wrap" @click="openDetail(product)">
            <img :src="product.image" :alt="product.title" loading="lazy" />
            <span v-if="imagesOf(product).length > 1" class="multi">
              <q-icon name="photo_library" size="14px" /> {{ imagesOf(product).length }}
            </span>
            <q-btn
              round
              dense
              unelevated
              class="heart"
              :icon="wishlist.has(productKey(product)) ? 'favorite' : 'favorite_border'"
              :text-color="wishlist.has(productKey(product)) ? 'pink-6' : 'grey-8'"
              :aria-label="wishlist.has(productKey(product)) ? 'Von Merkliste entfernen' : 'Merken'"
              @click.stop="wishlist.toggle(product)"
            />
          </div>
          <div class="info" @click="openDetail(product)">
            <div class="title">{{ product.title.trim() }}</div>
            <div class="row items-baseline justify-between q-mt-xs">
              <span class="nr">Nr. {{ product.id }}</span>
              <span class="price">{{ formatPrice(product.price) }}</span>
            </div>
          </div>
          <q-btn
            outline
            dense
            no-caps
            color="primary"
            label="Anfragen"
            class="inquire"
            @click="inquire(product)"
          />
        </div>
      </div>

      <div v-if="loaded && filteredProducts.length === 0" class="text-center text-muted q-pa-xl">
        Leider nichts gefunden. Schreib uns trotzdem gern – vieles fertigen wir auch auf Wunsch an.
      </div>
    </div>

    <!-- Detailansicht -->
    <q-dialog
      :model-value="!!detail"
      :maximized="$q.screen.lt.sm"
      no-route-dismiss
      transition-show="slide-up"
      transition-hide="slide-down"
      @hide="closeDetail"
    >
      <q-card v-if="detail" class="detail">
        <div class="detail-media">
          <q-carousel
            v-if="imagesOf(detail).length > 1"
            v-model="detailSlide"
            swipeable
            animated
            infinite
            arrows
            navigation
            control-color="primary"
            class="detail-carousel"
          >
            <q-carousel-slide
              v-for="img in imagesOf(detail)"
              :key="img"
              :name="img"
              :img-src="img"
            />
          </q-carousel>
          <img v-else :src="detail.image" :alt="detail.title" class="detail-img" />
          <q-btn
            round
            dense
            unelevated
            icon="close"
            class="detail-close"
            aria-label="Schließen"
            @click="detail = null"
          />
        </div>

        <q-card-section>
          <div class="text-h6 text-primary">{{ detail.title.trim() }}</div>
          <div class="row items-baseline justify-between q-mt-xs">
            <span class="text-muted">Nr. {{ detail.id }}</span>
            <span class="text-h6 text-primary">{{ formatPrice(detail.price) }}</span>
          </div>

          <q-list dense class="q-mt-md">
            <q-item v-if="detail.size" class="q-px-none">
              <q-item-section class="text-muted label">Maße</q-item-section>
              <q-item-section>{{ detail.size }} cm</q-item-section>
            </q-item>
            <q-item v-if="detail.description" class="q-px-none">
              <q-item-section class="text-muted label">Beschreibung</q-item-section>
              <q-item-section>{{ detail.description }}</q-item-section>
            </q-item>
          </q-list>
        </q-card-section>

        <q-card-actions class="q-px-md q-pb-md column items-stretch q-gutter-sm">
          <q-btn
            unelevated
            no-caps
            size="lg"
            color="primary"
            label="Anfragen"
            icon="chat_bubble_outline"
            class="rounded"
            @click="inquire(detail)"
          />
          <div class="row q-gutter-sm no-wrap q-ml-none">
            <q-btn
              outline
              no-caps
              color="primary"
              class="col rounded"
              :icon="wishlist.has(productKey(detail)) ? 'favorite' : 'favorite_border'"
              :label="wishlist.has(productKey(detail)) ? 'Gemerkt' : 'Merken'"
              @click="wishlist.toggle(detail)"
            />
            <q-btn
              outline
              no-caps
              color="primary"
              class="col rounded"
              icon="share"
              label="Teilen"
              @click="share(detail)"
            />
          </div>
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- Alle Kategorien (Mehrfachauswahl) -->
    <q-dialog v-model="catSheetOpen" position="bottom" no-route-dismiss>
      <q-card class="cat-sheet">
        <q-card-section class="row items-center q-pb-sm">
          <div class="text-h6 text-primary">Kategorien</div>
          <q-space />
          <q-btn flat no-caps color="primary" label="Fertig" v-close-popup />
        </q-card-section>
        <div class="q-px-md q-pb-xs text-caption text-muted">
          Du kannst mehrere Kategorien auswählen.
        </div>

        <q-list class="cat-list scroll">
          <q-item v-for="cat in categories" :key="cat" v-ripple tag="label" dense>
            <q-item-section side>
              <q-checkbox
                :model-value="isSelected(cat)"
                color="primary"
                @update:model-value="toggleCategory(cat)"
              />
            </q-item-section>
            <q-item-section>{{ cat }}</q-item-section>
            <q-item-section side class="text-muted">{{ categoryCounts[cat] ?? 0 }}</q-item-section>
          </q-item>
        </q-list>

        <q-card-actions class="q-pa-md row no-wrap q-gutter-sm">
          <q-btn
            outline
            no-caps
            color="primary"
            class="col rounded"
            label="Zurücksetzen"
            :disable="selectedCategories.length === 0"
            @click="setCategories([])"
          />
          <q-btn
            unelevated
            no-caps
            color="primary"
            class="col rounded"
            :label="`${filteredProducts.length} Produkte anzeigen`"
            v-close-popup
          />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <ContactChooserDialog
      v-model="chooserOpen"
      :message="inquiryMessage"
      :subject="inquirySubject"
    />
  </q-page>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { copyToClipboard, useQuasar } from 'quasar';
import ContactChooserDialog from 'components/ContactChooserDialog.vue';
import { formatPrice, productKey, productLine, useWishlist } from 'src/composables/useWishlist';

interface Product {
  id: string;
  title: string;
  price: number | string;
  size?: string | number;
  description?: string;
  image: string; // Hauptbild
  images?: string[]; // optionale weitere Bilder
  categories: string; // eine oder mehrere Kategorien, kommagetrennt
}

const $q = useQuasar();
const route = useRoute();
const router = useRouter();
const wishlist = useWishlist();

const products = ref<Product[]>([]);
const categories = ref<string[]>([]);
const selectedCategories = ref<string[]>([]);
const catSheetOpen = ref(false);
const search = ref<string | null>('');
const loaded = ref(false);
const chipsEl = ref<HTMLElement | null>(null);

const searchActive = computed(() => (search.value ?? '').trim().length > 0);

function normalize(s: string | number | null | undefined) {
  return String(s ?? '').toLowerCase();
}

const filteredProducts = computed(() => {
  if (searchActive.value) {
    const terms = normalize(search.value).trim().split(/\s+/);
    return products.value.filter((p) => {
      const haystack = normalize(`${p.id} ${p.title} ${p.description} ${p.categories}`);
      return terms.every((t) => haystack.includes(t));
    });
  }
  if (selectedCategories.value.length === 0) return products.value;
  // Produkt erscheint, wenn es in mindestens einer der gewählten Kategorien ist
  return products.value.filter((p) =>
    selectedCategories.value.some((cat) => p.categories.includes(cat)),
  );
});

const categoryCounts = computed(() => {
  const counts: Record<string, number> = {};
  for (const cat of categories.value) {
    counts[cat] = products.value.filter((p) => p.categories.includes(cat)).length;
  }
  return counts;
});

function imagesOf(p: Product) {
  return p.images && p.images.length > 1 ? p.images : [p.image];
}

// ---------- Kategorien ----------
// Trennzeichen in der Adresse: "|" (Kategorienamen enthalten selbst Kommas)
const KAT_SEPARATOR = '|';

function isSelected(cat: string) {
  return selectedCategories.value.includes(cat);
}

function setCategories(cats: string[]) {
  // Reihenfolge wie in der Kategorienliste
  selectedCategories.value = categories.value.filter((c) => cats.includes(c));
  // Leere Auswahl als "?kat=" speichern, damit "Alle" auch nach Neuladen erhalten bleibt
  void router.replace({
    query: { ...route.query, kat: selectedCategories.value.join(KAT_SEPARATOR) },
  });
}

// Wischbare Leiste: immer nur eine Kategorie; nochmal antippen zeigt wieder alle Produkte
function selectSingleCategory(cat: string) {
  const isOnlySelection = isSelected(cat) && selectedCategories.value.length === 1;
  setCategories(isOnlySelection ? [] : [cat]);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Kategorien-Fenster: Mehrfachauswahl
function toggleCategory(cat: string) {
  setCategories(
    isSelected(cat)
      ? selectedCategories.value.filter((c) => c !== cat)
      : [...selectedCategories.value, cat],
  );
}

// ---------- Detailansicht ----------
const detail = ref<Product | null>(null);
const detailSlide = ref('');
// true, wenn die Detailansicht einen eigenen Verlaufseintrag hat (Zurück-Taste schließt sie dann)
let pushedDetail = false;

function openDetail(p: Product) {
  detail.value = p;
  detailSlide.value = imagesOf(p)[0] ?? '';
  if (route.query.nr !== p.id) {
    pushedDetail = true;
    void router.push({ query: { ...route.query, nr: p.id } });
  }
}

function closeDetail() {
  detail.value = null;
  if (!route.query.nr) return;
  if (pushedDetail) {
    pushedDetail = false;
    router.back();
  } else {
    // Seite wurde direkt über einen Produktlink geöffnet
    const query = { ...route.query };
    delete query.nr;
    void router.replace({ query });
  }
}

function productUrl(p: Product) {
  return `${window.location.origin}/#/products?nr=${encodeURIComponent(p.id)}`;
}

async function share(p: Product) {
  const url = productUrl(p);
  const title = `${p.title.trim()} – LuMia kreativ`;
  if (navigator.share) {
    try {
      await navigator.share({ title, url });
    } catch {
      // Teilen abgebrochen
    }
    return;
  }
  try {
    await copyToClipboard(url);
    $q.notify({ message: 'Link kopiert', color: 'primary', timeout: 1500 });
  } catch {
    $q.notify({ message: url, color: 'primary', timeout: 5000 });
  }
}

// Link mit ?nr=... direkt öffnen (auch bei Vor/Zurück im Browser)
watch(
  () => route.query.nr,
  (nr) => {
    if (!nr) {
      pushedDetail = false;
      detail.value = null; // z. B. Zurück-Taste
      return;
    }
    if (!loaded.value) return;
    if (detail.value?.id === nr) return;
    const p = products.value.find((x) => x.id === nr);
    if (p) openDetail(p);
  },
);

// ---------- Anfragen ----------
const chooserOpen = ref(false);
const inquiryMessage = ref('');
const inquirySubject = ref('');
function inquire(product: Product) {
  inquiryMessage.value =
    `ich interessiere mich für:\n${productLine(product)}\n\n` + 'Wünsche / Personalisierung:\n';
  inquirySubject.value = `Anfrage Nr. ${product.id} – lumiakreativ.de`;
  chooserOpen.value = true;
}

// ---------- Daten laden ----------
onMounted(async () => {
  const data = await fetch('./products.json').then((r) => r.json());
  products.value = (data.products as Product[]).map((p) => ({ ...p, id: String(p.id) }));
  categories.value = data.categories;

  if (typeof route.query.kat === 'string') {
    const fromUrl = route.query.kat.split(KAT_SEPARATOR);
    selectedCategories.value = categories.value.filter((c) => fromUrl.includes(c));
  } else {
    selectedCategories.value = [data.defaultCategory];
  }
  loaded.value = true;

  // Aktive Kategorie in der wischbaren Leiste sichtbar machen
  await nextTick();
  await document.fonts?.ready; // erst messen, wenn Jost geladen ist (ändert die Chip-Breiten)
  const active = chipsEl.value?.querySelector<HTMLElement>('.chip.active');
  if (chipsEl.value && active) {
    const offset =
      active.getBoundingClientRect().left - chipsEl.value.getBoundingClientRect().left - 24;
    chipsEl.value.scrollLeft += offset;
  }

  const nr = route.query.nr;
  if (typeof nr === 'string') {
    const p = products.value.find((x) => x.id === nr);
    if (p) openDetail(p);
  }
});
</script>

<style scoped lang="scss">
.page-inner {
  max-width: 1200px;
  margin: 0 auto;
}

.search {
  max-width: 480px;
}

/* Kategorien: fester Button links, daneben wischbare Leiste */
.chip-bar {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding-left: 16px;
  @media (min-width: 1024px) {
    padding-right: 16px;
  }
}
.chips {
  flex: 1;
  min-width: 0;
  display: flex;
  gap: 8px;
  padding-right: 16px;
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  &::-webkit-scrollbar {
    display: none;
  }
  @media (min-width: 1024px) {
    flex-wrap: wrap;
    overflow-x: visible;
  }
}
.chip {
  flex: 0 0 auto;
  border: 1px solid var(--lumia-line);
  background: var(--lumia-white);
  color: var(--lumia-text);
  border-radius: 999px;
  padding: 6px 14px;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  &.active {
    background: var(--lumia-text);
    border-color: var(--lumia-text);
    color: #fff;
  }
}
.chip-all {
  background: var(--lumia-beige);
  border-color: var(--lumia-beige);
  font-weight: 500;
}
.chip-count {
  background: var(--lumia-text);
  color: #fff;
  border-radius: 999px;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  font-size: 12px;
  display: inline-grid;
  place-items: center;
  margin-left: 2px;
}

/* Kategorien-Fenster */
.cat-sheet {
  width: 100%;
  max-width: 560px;
}
.cat-list {
  max-height: 55vh;
}

/* Produktraster: 2 Spalten auf dem Handy, mehr auf größeren Bildschirmen */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 16px 12px;
  @media (min-width: 600px) {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  }
}

.card {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.img-wrap {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: 10px;
  overflow: hidden;
  background: var(--lumia-beige);
  cursor: pointer;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.3s;
  }
  &:hover img {
    transform: scale(1.03);
  }
}

.heart {
  position: absolute;
  top: 6px;
  right: 6px;
  background: rgba(255, 255, 255, 0.9);
}

.multi {
  position: absolute;
  left: 6px;
  bottom: 6px;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  font-size: 12px;
  border-radius: 999px;
  padding: 2px 8px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.info {
  padding: 8px 2px 6px;
  cursor: pointer;
  flex: 1;
}
.title {
  font-weight: 500;
  color: var(--lumia-text);
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.nr {
  font-size: 12px;
  color: var(--lumia-muted);
}
.price {
  font-weight: 700;
  color: var(--lumia-text);
  white-space: nowrap;
  margin-left: 8px;
}
.inquire,
.rounded {
  border-radius: 8px;
}

/* Detailansicht */
.detail {
  width: 100%;
  max-width: 560px;
  @media (min-width: 600px) {
    border-radius: 12px;
  }
}
.detail-media {
  position: relative;
  aspect-ratio: 1 / 1;
  background: var(--lumia-beige);
}
.detail-carousel,
.detail-img {
  width: 100%;
  height: 100%;
}
.detail-carousel {
  background: var(--lumia-beige);
}
.detail-img {
  object-fit: cover;
  display: block;
}
.detail-close {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(255, 255, 255, 0.9);
  z-index: 2;
}
.label {
  max-width: 110px;
}
</style>
