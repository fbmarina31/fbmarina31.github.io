<template>
  <q-page class="contact">
    <header class="intro">
      <h1 class="page-title">Kontakt</h1>
      <p>
        Du hast eine Frage, einen Wunsch oder möchtest etwas bestellen? Schreib uns einfach, am
        schnellsten geht es per WhatsApp.
      </p>
    </header>

    <!-- WhatsApp -->
    <section class="group">
      <h2 class="group-title">WhatsApp</h2>
      <div class="cards">
        <button
          v-for="c in contacts"
          :key="c.name"
          type="button"
          class="card"
          @click="openWhatsapp(c)"
        >
          <span class="card-icon"><q-icon name="chat_bubble_outline" size="22px" /></span>
          <span class="card-text">
            <b>{{ c.name }}</b>
            <small>Chat in WhatsApp öffnen</small>
          </span>
          <q-icon name="chevron_right" size="22px" class="card-arrow" />
        </button>
      </div>
    </section>

    <!-- E-Mail & Telefon -->
    <section class="group">
      <h2 class="group-title">E-Mail &amp; Telefon</h2>
      <div class="cards">
        <a :href="`mailto:${email}`" class="card">
          <span class="card-icon"><q-icon name="mail_outline" size="22px" /></span>
          <span class="card-text">
            <b>E-Mail</b>
            <small>{{ email }}</small>
          </span>
          <q-icon name="chevron_right" size="22px" class="card-arrow" />
        </a>
        <a :href="`tel:${phoneLink}`" class="card">
          <span class="card-icon"><q-icon name="call" size="22px" /></span>
          <span class="card-text">
            <b>Telefon</b>
            <small>{{ phone }}</small>
          </span>
          <q-icon name="chevron_right" size="22px" class="card-arrow" />
        </a>
      </div>
    </section>

    <!-- Weitere Kanäle -->
    <section class="group">
      <h2 class="group-title">Folge uns</h2>
      <div class="cards">
        <a v-if="instagramUrl" :href="instagramUrl" target="_blank" rel="noopener" class="card">
          <span class="card-icon"><img src="/logo/Instagram.png" alt="" class="brand" /></span>
          <span class="card-text">
            <b>Instagram</b>
            <small>@lumia_kreativ</small>
          </span>
          <q-icon name="open_in_new" size="20px" class="card-arrow" />
        </a>
        <a v-if="etsyUrl" :href="etsyUrl" target="_blank" rel="noopener" class="card">
          <span class="card-icon"><q-icon name="storefront" size="22px" /></span>
          <span class="card-text">
            <b>Etsy-Shop</b>
            <small>LuMiaKreativ</small>
          </span>
          <q-icon name="open_in_new" size="20px" class="card-arrow" />
        </a>
      </div>
    </section>

    <!-- Anschrift -->
    <section class="group address">
      <h2 class="group-title">Anschrift</h2>
      <p>
        Raaf und Hochstatter GbR<br />
        Fabienne Hochstatter &amp; Franziska Raaf<br />
        Pfarrgasse 6<br />
        73460 Hüttlingen
      </p>
      <p class="legal">
        <router-link to="/impressum">Impressum</router-link>
        ·
        <router-link to="/datenschutz">Datenschutz</router-link>
      </p>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import { contacts, email, etsyUrl, instagramUrl } from 'src/config/contact';
import { openWhatsapp } from 'src/composables/contactLinks';

const phone = '07975 9699993';
const phoneLink = '+4979759699993';
</script>

<style scoped lang="scss">
.contact {
  max-width: 640px;
  margin: 0 auto;
  padding: 16px 16px 48px;
}
.intro p {
  margin: 0;
  color: var(--lumia-grey);
  font-size: 16px;
  line-height: 1.55;
}
.group {
  margin-top: 28px;
}
.group-title {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--lumia-muted);
}
.cards {
  display: grid;
  gap: 10px;
  @media (min-width: 600px) {
    grid-template-columns: 1fr 1fr;
  }
}
.card {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 14px;
  border: 1px solid var(--lumia-line);
  border-radius: 12px;
  background: var(--lumia-white);
  color: var(--lumia-text);
  font: inherit;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: border-color 0.2s;
  &:hover {
    border-color: var(--lumia-text);
  }
  &:focus-visible {
    outline: 2px solid var(--lumia-text);
    outline-offset: 2px;
  }
}
.card-icon {
  flex: 0 0 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--lumia-beige);
  display: grid;
  place-items: center;
  color: var(--lumia-text);
}
.brand {
  width: 20px;
}
.card-text {
  flex: 1;
  min-width: 0;
  display: grid;
  gap: 2px;
  b {
    font-weight: 600;
    font-size: 16px;
  }
  small {
    font-size: 14px;
    color: var(--lumia-muted);
    overflow-wrap: anywhere;
  }
}
.card-arrow {
  color: var(--lumia-muted);
}
.address p {
  margin: 0;
  line-height: 1.6;
  color: var(--lumia-grey);
}
.legal {
  margin-top: 12px !important;
  font-size: 14px;
}
</style>
