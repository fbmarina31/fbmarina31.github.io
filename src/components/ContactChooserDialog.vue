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
        <q-btn flat no-caps color="grey-8" icon="mail_outline" label="Lieber per E-Mail" @click="openMail" />
      </div>

      <div class="text-right q-mt-sm">
        <q-btn flat dense no-caps color="grey-7" label="Abbrechen" v-close-popup />
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { contacts, email } from 'src/config/contact';

const props = defineProps<{
  modelValue: boolean;
  /** Nachrichtentext ohne Begrüßung – die wird je nach Empfänger ergänzt. */
  message: string;
  subject?: string;
}>();

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

function openMail() {
  const subject = encodeURIComponent(props.subject ?? 'Anfrage über lumiakreativ.de');
  const names = contacts.map((c) => c.name).join(' und ');
  const body = encodeURIComponent(`Hallo ${names},\n${props.message}`);
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  emit('update:modelValue', false);
}

function openWhatsapp(contact: { name: string; whatsapp: string }) {
  // Solange keine gültige Nummer eingetragen ist, auf E-Mail ausweichen.
  if (!/^\d{8,15}$/.test(contact.whatsapp)) {
    openMail();
    return;
  }
  const text = encodeURIComponent(`Hey ${contact.name},\n${props.message}`);
  window.open(`https://wa.me/${contact.whatsapp}?text=${text}`, '_blank', 'noopener');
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
