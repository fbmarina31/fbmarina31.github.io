<template>
  <q-page class="about">
    <!-- Einstieg mit Foto -->
    <section class="intro">
      <img src="/logo/aboutus.png" alt="Fabienne und Franzi von LuMia kreativ" class="photo" />
      <div class="intro-text">
        <h1 class="page-title">Über uns</h1>
        <p class="lead">
          Hinter LuMia stecken Fabienne und Franzi. Wir lieben es, neue Dinge auszuprobieren und
          handwerklich und kreativ tätig zu sein.
        </p>
      </div>
    </section>

    <!-- Geschichte -->
    <section class="story">
      <h2 class="section-title">Unsere Geschichte</h2>
      <p>
        Wir haben uns vor einigen Jahren bei der Arbeit kennengelernt und schnell gemerkt, dass wir sehr
        viele Interessen und Hobbys teilen.
      </p>
      <p>
        Wir sind gerne kreativ und probieren neue Dinge aus. Dazu gehört vor allem das Betonieren
        von Dekoartikeln, aber auch vieles mehr.
      </p>
      <p>
        Oft haben wir bei der Arbeit darüber gescherzt, dass wir auch ein eigenes „Business“
        brauchen, wie wir es immer genannt haben. Im Juni 2022 haben wir dann endgültig beschlossen:
        Es wird Zeit, unser Hobby mit euch zu teilen.
      </p>
    </section>

    <!-- Was wir machen -->
    <section class="crafts">
      <h2 class="section-title">Was wir machen</h2>
      <div class="craft-grid">
        <component
          :is="c.cats.length ? RouterLink : 'div'"
          v-for="c in crafts"
          :key="c.title"
          v-bind="
            c.cats.length ? { to: { path: '/products', query: { kat: c.cats.join('|') } } } : {}
          "
          class="craft"
          :class="{ linked: c.cats.length }"
        >
          <img :src="c.image" alt="" loading="lazy" />
          <b>{{ c.title }}</b>
          <span>{{ c.text }}</span>
        </component>
      </div>
    </section>

    <!-- Name -->
    <section class="name">
      <h2 class="section-title">Wie kam es zum Namen LuMia?</h2>
      <p>
        Im April 2020 sind unsere beiden Kinder <b>Lu</b>isa und <b>Mia</b> zur Welt gekommen.
        Diesen beiden Mädels möchten wir den Namen LuMia widmen.
      </p>
    </section>

    <!-- Weiter -->
    <section class="next">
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
        label="Kontakt"
        icon="chat_bubble_outline"
        class="rounded"
        to="/contact"
      />
    </section>
  </q-page>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';

// cats: Kategorien für den Link zur Produktseite (leer = Kachel ohne Link)
const crafts: { title: string; text: string; image: string; cats: string[] }[] = [
  {
    title: 'Betondeko',
    text: 'Vasen, Kerzenhalter, Schalen, Häuser und vieles mehr, von Hand gegossen.',
    image: '/images/image_VA7.jpg',
    cats: ['Vasen', 'Kerzenhalter', 'Teller, Schalen und Töpfe', 'Häuser'],
  },
  {
    title: 'Türkränze',
    text: 'Aus Trockenblumen gebunden, gern mit Namen oder eigenem Schriftzug.',
    image: '/images/image_T1.jpg',
    cats: ['Türkränze'],
  },
  {
    title: 'Lasercut & Lasergravur',
    text: 'Holz ausgeschnitten oder graviert, personalisiert für jeden Anlass.',
    image: '/images/image_W50.jpg',
    cats: [],
  },
];
</script>

<style scoped lang="scss">
.about {
  max-width: 880px;
  margin: 0 auto;
  padding: 16px 16px 48px;
}
.rounded {
  border-radius: 8px;
}

/* Einstieg */
.intro {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 16px;
  align-items: center;
  @media (min-width: 700px) {
    grid-template-columns: 260px 1fr;
    gap: 40px;
  }
}
.photo {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: top;
  border-radius: 12px;
}
.intro-text {
  min-width: 0;
}
.lead {
  margin: 0;
  font-size: 17px;
  line-height: 1.55;
  color: var(--lumia-grey);
  @media (min-width: 700px) {
    font-size: 19px;
  }
}

/* Abschnitte */
.section-title {
  margin: 0 0 10px;
  font-size: 22px;
  font-weight: 500;
  line-height: 1.25;
  text-wrap: balance;
  color: var(--lumia-text);
}
.story,
.crafts,
.name,
.next {
  margin-top: 32px;
}
.story p,
.name p {
  margin: 0 0 12px;
  max-width: 62ch;
  font-size: 16px;
  line-height: 1.65;
  color: var(--lumia-grey);
}

/* Was wir machen */
.craft-grid {
  display: grid;
  gap: 16px;
  @media (min-width: 700px) {
    grid-template-columns: repeat(3, 1fr);
  }
}
.craft {
  display: grid;
  grid-template-columns: 96px 1fr;
  grid-template-rows: auto 1fr;
  column-gap: 14px;
  row-gap: 4px;
  align-items: start;
  color: var(--lumia-text);
  text-decoration: none;
  @media (min-width: 700px) {
    grid-template-columns: 1fr;
  }
  img {
    grid-row: span 2;
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    border-radius: 10px;
    background: var(--lumia-beige);
    @media (min-width: 700px) {
      grid-row: auto;
      margin-bottom: 6px;
    }
  }
  b {
    font-size: 16px;
    font-weight: 600;
  }
  span {
    font-size: 15px;
    line-height: 1.5;
    color: var(--lumia-grey);
  }
  &.linked:hover b {
    text-decoration: underline;
  }
}

/* Name */
.name {
  background: var(--lumia-beige);
  border-radius: 12px;
  padding: 20px;
  p {
    margin: 0;
  }
  b {
    color: var(--lumia-text);
    font-weight: 600;
  }
}

/* Weiter */
.next {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  .q-btn {
    flex: 1 1 180px;
    @media (min-width: 700px) {
      flex: 0 0 auto;
    }
  }
}
</style>
