<template>
  <q-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)">
    <q-card class="chooser q-pa-md">
      <div class="text-h6 text-grey-9 q-mb-xs">Wem möchtest du schreiben?</div>
      <div class="text-body2 text-grey-7 q-mb-md">
        Wir öffnen WhatsApp mit einer vorbereiteten Nachricht. Du kannst sie vor dem Senden noch
        ergänzen, z. B. mit Namen oder Wünschen zur Personalisierung.
      </div>

      <div class="column q-gutter-sm">
        <q-btn
          v-for="c in contacts"
          :key="c.name"
          unelevated
          no-caps
          size="lg"
          color="green-8"
          icon="chat"
          :label="c.name"
          @click="openWhatsapp(c.whatsapp)"
        />
        <q-btn flat no-caps color="grey-8" icon="mail" label="Lieber per E-Mail" @click="openMail" />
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
  message: string;
  subject?: string;
}>();

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

function openMail() {
  const subject = encodeURIComponent(props.subject ?? 'Anfrage über lumiakreativ.de');
  const body = encodeURIComponent(props.message);
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  emit('update:modelValue', false);
}

function openWhatsapp(number: string) {
  // Solange keine gültige Nummer eingetragen ist, auf E-Mail ausweichen.
  if (!/^\d{8,15}$/.test(number)) {
    openMail();
    return;
  }
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(props.message)}`, '_blank', 'noopener');
  emit('update:modelValue', false);
}
</script>

<style scoped>
.chooser {
  width: 90vw;
  max-width: 380px;
}
</style>
