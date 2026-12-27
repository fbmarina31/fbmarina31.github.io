<template>
  <q-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)">
    <q-card class="chooser q-pa-md">
      <div class="text-h6 text-primary q-mb-xs">Wem möchtest du schreiben?</div>
      <div class="text-body2 text-muted q-mb-md">
        Wir öffnen WhatsApp mit einer vorbereiteten Nachricht. Du kannst sie vor dem Senden noch
        ergänzen, z. B. mit Namen oder Wünschen zur Personalisierung.
      </div>

      <div class="column q-gutter-sm">
        <q-btn
          v-for="c in contacts"
          :key="c.name"
          outline
          no-caps
          size="lg"
          color="primary"
          icon="chat_bubble_outline"
          :label="c.name"
          class="chooser-btn"
          @click="openWhatsapp(c)"
        />
        <q-btn
          flat
          no-caps
          color="grey-8"
          icon="mail_outline"
          label="Lieber per E-Mail"
          @click="openMail"
        />
      </div>

      <div class="text-right q-mt-sm">
        <q-btn flat dense no-caps color="grey-7" label="Abbrechen" v-close-popup />
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { contacts } from 'src/config/contact';
import {
  openMail as mail,
  openWhatsapp as whatsapp,
  type Contact,
} from 'src/composables/contactLinks';

const props = defineProps<{
  modelValue: boolean;
  /** Nachrichtentext ohne Begrüßung – die wird je nach Empfänger ergänzt. */
  message: string;
  subject?: string;
}>();

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

function openMail() {
  mail(props.message, props.subject);
  emit('update:modelValue', false);
}

function openWhatsapp(contact: Contact) {
  whatsapp(contact, props.message, props.subject);
  emit('update:modelValue', false);
}
</script>

<style scoped>
.chooser {
  width: 90vw;
  max-width: 380px;
  border-radius: 12px;
}
.chooser-btn {
  border-radius: 8px;
}
</style>
