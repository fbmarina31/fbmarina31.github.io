<template>
  <q-page class="home">
    <!-- Einstieg -->
    <section class="hero">
      <div class="hero-text">
        <p class="eyebrow">Handgemacht in Hüttlingen</p>
        <h1 class="hero-title">Geschenke mit Herz, gern personalisiert</h1>
        <p class="hero-sub">
          Betondeko, Türkränze aus Trockenblumen, Kerzen und gelaserte Holzschilder. Mit Namen,
          Datum oder deinem Wunschtext machen wir daraus etwas ganz Persönliches.
        </p>
        <div class="hero-actions">
          <q-btn
            unelevated
            no-caps
            size="lg"
            color="primary"
            label="Produkte ansehen"
            class="rounded"
            to="/products"
          />
          <q-btn
            outline
            no-caps
            size="lg"
            color="primary"
            label="Schreib uns"
            icon="chat_bubble_outline"
            class="rounded"
            @click="chooserOpen = true"
          />
        </div>
      </div>
      <div class="hero-img">
        <img
          src="/images/hero_willkommen.jpg"
          alt="Türkranz aus Trockenblumen mit Holzschriftzug „Herzlich Willkommen“"
        />
      </div>
    </section>

    <!-- Neuheiten -->
    <section v-if="news.length" class="home-block">
      <div class="block-head">
        <h2 class="block-title">Neu bei uns</h2>
        <router-link :to="{ path: '/products', query: { kat: 'Neuheiten' } }" class="more">
          Alle ansehen <q-icon name="arrow_forward" size="16px" />
        </router-link>
      </div>
      <div class="strip">
        <router-link
          v-for="p in news"
          :key="p.id + p.image"
          :to="{ path: '/products', query: { kat: 'Neuheiten', nr: p.id } }"
          class="strip-item"
        >
          <img :src="p.image" :alt="p.title" loading="lazy" />
          <span class="strip-title">{{ p.title.trim() }}</span>
          <span class="strip-price">{{ formatPrice(p.price) }}</span>
        </router-link>
      </div>
    </section>

    <!-- Anlässe -->
    <section class="home-block">
      <div class="block-head">
        <h2 class="block-title">Wofür suchst du etwas?</h2>
      </div>
      <div class="tiles">
        <router-link
          v-for="t in tilesWithImages"
          :key="t.title"
          :to="{ path: '/products', query: { kat: t.cats.join('|') } }"
          class="tile"
        >
          <img v-if="t.image" :src="t.image" :alt="''" loading="lazy" />
          <span class="tile-label">{{ t.title }}</span>
        </router-link>
      </div>
    </section>

    <!-- So funktioniert's -->
    <section class="home-block steps-block">
      <h2 class="block-title">So einfach geht's</h2>
      <ol class="steps">
        <li>
          <span class="step-nr">1</span>
          <div>
            <b>Aussuchen</b>
            <p>Stöbere durch unsere Produkte und merke dir deine Favoriten mit dem Herz.</p>
          </div>
        </li>
        <li>
          <span class="step-nr">2</span>
          <div>
            <b>Anfragen</b>
            <p>
              Schick uns per WhatsApp oder E-Mail deine Auswahl und Wünsche, z. B. Name, Datum oder
              Farbe.
            </p>
          </div>
        </li>
        <li>
          <span class="step-nr">3</span>
          <div>
            <b>Wir fertigen für dich</b>
            <p>Wir stellen dein Stück von Hand her und melden uns, sobald es fertig ist.</p>
          </div>
        </li>
      </ol>
    </section>

    <!-- Über uns -->
    <section class="home-block about">
      <img src="/logo/aboutus.png" alt="Fabienne und Franzi von LuMia kreativ" class="about-img" />
      <div class="about-text">
        <h2 class="block-title">Hallo, wir sind Fabienne und Franzi</h2>
        <p>
          Seit 2022 teilen wir unser Hobby mit euch: Wir betonieren, binden Kränze und lasern Holz.
          Den Namen LuMia haben wir unseren Töchtern Luisa und Mia gewidmet.
        </p>
        <router-link to="/about" class="more">
          Mehr über uns <q-icon name="arrow_forward" size="16px" />
        </router-link>
      </div>
    </section>

    <!-- Weitere Kanäle -->
    <section class="home-block social">
      <h2 class="block-title">Folge uns oder stöbere weiter</h2>
      <div class="social-actions">
        <q-btn
          v-if="instagramUrl"
          outline
          no-caps
          color="primary"
          class="rounded"
          type="a"
          :href="instagramUrl"
          target="_blank"
          rel="noopener"
        >
          <img src="/logo/Instagram.png" alt="" class="social-icon" />
          Instagram
        </q-btn>
        <q-btn
          v-if="etsyUrl"
          outline
          no-caps
          color="primary"
          class="rounded"
          icon="storefront"
          label="Etsy-Shop"
          type="a"
          :href="etsyUrl"
          target="_blank"
          rel="noopener"
        />
      </div>
    </section>

    <ContactChooserDialog
      v-model="chooserOpen"
      :message="'ich habe eine Frage / einen Wunsch:\n'"
      subject="Anfrage über lumiakreativ.de"
    />
  </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import ContactChooserDialog from 'components/ContactChooserDialog.vue';
import { formatPrice } from 'src/composables/useWishlist';
import { etsyUrl, instagramUrl } from 'src/config/contact';

interface Product {
  id: string;
  title: string;
  price: number | string;
  image: string;
  categories: string;
}

// Kacheln für Anlässe – verlinken auf die Produktseite mit den passenden Kategorien.
// "image" ist optional; ohne Angabe wird das erste Produkt der Kategorie genommen.
const tiles: { title: string; cats: string[]; image?: string }[] = [
  { title: 'Geburt & Taufe', cats: ['Geburt, Baby & Kinder'] },
  { title: 'Geburtstag', cats: ['Geburtstag'], image: '/images/image_81.jpg' },
  { title: 'Hochzeit', cats: ['Hochzeit'] },
  { title: 'Türkränze', cats: ['Türkränze'], image: '/images/image_T1.jpg' },
  {
    title: 'Für Zuhause',
    cats: ['Kerzenhalter', 'Vasen', 'Teller, Schalen und Töpfe', 'Häuser'],
  },
  { title: 'Trauer', cats: ['Trauer'] },
];

const products = ref<Product[]>([]);
const chooserOpen = ref(false);

const news = computed(() =>
  products.value.filter((p) => p.categories.includes('Neuheiten')).slice(0, 12),
);

const tilesWithImages = computed(() =>
  tiles.map((t) => ({
    ...t,
    image:
      t.image ??
      products.value.find((p) => t.cats.some((c) => p.categories.includes(c)))?.image ??
      '',
  })),
);

onMounted(async () => {
  try {
    const data = await fetch('./products.json').then((r) => r.json());
    products.value = (data.products as Product[]).map((p) => ({ ...p, id: String(p.id) }));
  } catch {
    // Ohne Produktdaten zeigt die Startseite einfach keine Neuheiten/Kachelbilder.
  }
});
</script>

<style scoped lang="scss">
.home {
  max-width: 1200px;
  margin: 0 auto;
  padding-bottom: 48px;
}

.rounded {
  border-radius: 8px;
}

/* ---------- Einstieg ---------- */
.hero {
  display: grid;
  gap: 20px;
  padding: 16px;
  @media (min-width: 800px) {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 48px;
    padding: 40px 16px;
  }
}
.hero-img {
  order: -1;
  @media (min-width: 800px) {
    order: 0;
  }
  img {
    display: block;
    width: 100%;
    max-width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 12px;
    background: var(--lumia-beige);
    @media (min-width: 800px) {
      aspect-ratio: 1 / 1;
    }
  }
}
.hero-text {
  display: grid;
  gap: 12px;
}
.eyebrow {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--lumia-muted);
}
.hero-title {
  margin: 0;
  font-size: 32px;
  font-weight: 500;
  line-height: 1.15;
  text-wrap: balance;
  color: var(--lumia-text);
  @media (min-width: 800px) {
    font-size: 44px;
  }
}
.hero-sub {
  margin: 0;
  font-size: 17px;
  line-height: 1.55;
  color: var(--lumia-grey);
  max-width: 34em;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 6px;
  .q-btn {
    flex: 1 1 180px;
    @media (min-width: 800px) {
      flex: 0 0 auto;
    }
  }
}

/* ---------- Abschnitte ---------- */
.home-block {
  padding: 28px 16px 0;
}
.block-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}
.block-title {
  margin: 0;
  font-size: 22px;
  font-weight: 500;
  line-height: 1.25;
  text-wrap: balance;
  color: var(--lumia-text);
}
.more {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 15px;
  font-weight: 500;
  color: var(--lumia-text);
  text-decoration: none;
  white-space: nowrap;
  &:hover {
    text-decoration: underline;
  }
}

/* Neuheiten: wischbare Reihe */
.strip {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  margin: 0 -16px;
  padding: 0 16px 4px;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
}
.strip-item {
  flex: 0 0 140px;
  display: grid;
  gap: 4px;
  color: var(--lumia-text);
  text-decoration: none;
  @media (min-width: 800px) {
    flex-basis: 180px;
  }
  img {
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    border-radius: 10px;
    background: var(--lumia-beige);
  }
}
.strip-title {
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.strip-price {
  font-size: 14px;
  font-weight: 600;
}

/* Anlässe: Kacheln */
.tiles {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  @media (min-width: 800px) {
    grid-template-columns: repeat(3, 1fr);
  }
}
.tile {
  position: relative;
  aspect-ratio: 4 / 3;
  max-width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: var(--lumia-beige);
  text-decoration: none;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.3s;
  }
  &:hover img {
    transform: scale(1.04);
  }
}
.tile-label {
  position: absolute;
  left: 8px;
  bottom: 8px;
  background: rgba(255, 255, 255, 0.94);
  color: var(--lumia-text);
  font-weight: 500;
  font-size: 15px;
  padding: 4px 12px;
  border-radius: 999px;
}

/* So funktioniert's */
.steps-block {
  margin-top: 28px;
  padding-top: 28px;
  padding-bottom: 28px;
  background: var(--lumia-beige);
  @media (min-width: 1200px) {
    border-radius: 12px;
  }
}
.steps {
  list-style: none;
  margin: 14px 0 0;
  padding: 0;
  display: grid;
  gap: 16px;
  @media (min-width: 800px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
  li {
    display: flex;
    gap: 14px;
    align-items: flex-start;
  }
  b {
    font-weight: 600;
    font-size: 16px;
  }
  p {
    margin: 2px 0 0;
    color: var(--lumia-grey);
    line-height: 1.5;
  }
}
.step-nr {
  flex: 0 0 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--lumia-text);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 600;
}

/* Über uns */
.about {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 16px;
  align-items: center;
  @media (min-width: 800px) {
    grid-template-columns: 220px 1fr;
    gap: 32px;
  }
}
.about-img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: top;
  border-radius: 12px;
}
.about-text {
  display: grid;
  gap: 8px;
  min-width: 0;
  p {
    margin: 0;
    color: var(--lumia-grey);
    line-height: 1.5;
  }
}

/* Social */
.social-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 14px;
}
.social-icon {
  width: 18px;
  margin-right: 8px;
}
</style>
