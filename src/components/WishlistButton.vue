<template>
  <q-page-sticky v-if="count > 0" position="bottom-right" :offset="[16, 16]">
    <q-btn round size="lg" color="primary" icon="favorite" @click="open = true">
      <q-badge color="secondary" text-color="primary" floating rounded>{{ count }}</q-badge>
      <q-tooltip>Merkliste</q-tooltip>
    </q-btn>
  </q-page-sticky>

  <q-dialog v-model="open" position="bottom">
    <q-card class="wishlist">
      <q-card-section class="row items-center q-pb-none">
        <div class="text-h6 text-primary">Deine Merkliste</div>
        <q-space />
        <q-btn flat round dense icon="close" v-close-popup />
      </q-card-section>

      <q-card-section v-if="count === 0" class="text-muted">
        Noch nichts gemerkt. Tippe bei einem Produkt auf das Herz.
      </q-card-section>

      <q-list v-else separator class="scroll" style="max-height: 50vh">
        <q-item v-for="item in items" :key="item.key">
          <q-item-section avatar>
            <img :src="item.image" :alt="item.title" class="thumb" />
          </q-item-section>
          <q-item-section>
            <q-item-label class="text-weight-medium">{{ item.title }}</q-item-label>
            <q-item-label caption>Nr. {{ item.id }} · {{ formatPrice(item.price) }}</q-item-label>
          </q-item-section>
          <q-item-section side>
            <q-btn flat round dense icon="delete_outline" color="grey-7" @click="remove(item.key)">
              <q-tooltip>Entfernen</q-tooltip>
            </q-btn>
          </q-item-section>
        </q-item>
      </q-list>

      <q-card-section v-if="count > 0" class="column q-gutter-sm">
        <q-btn
          unelevated
          no-caps
          size="lg"
          color="primary"
          icon="send"
          style="border-radius: 8px"
          label="Merkliste anfragen"
          @click="chooserOpen = true"
        />
        <q-btn flat no-caps dense color="grey-7" label="Merkliste leeren" @click="clear" />
      </q-card-section>
    </q-card>
  </q-dialog>

  <ContactChooserDialog
    v-model="chooserOpen"
    :message="message"
    subject="Anfrage Merkliste – lumiakreativ.de"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import ContactChooserDialog from 'components/ContactChooserDialog.vue';
import { formatPrice, productLine, useWishlist } from 'src/composables/useWishlist';

const { items, count, remove, clear } = useWishlist();
const open = ref(false);
const chooserOpen = ref(false);

const message = computed(
  () =>
    'ich interessiere mich für folgende Produkte:\n\n' +
    items.value.map((i) => `• ${productLine(i)}`).join('\n') +
    '\n\nWünsche / Personalisierung:\n',
);
</script>

<style scoped>
.wishlist {
  width: 100%;
  max-width: 600px;
}
.thumb {
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 6px;
}
</style>
