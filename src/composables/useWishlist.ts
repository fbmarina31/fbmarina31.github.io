import { computed, ref, watch } from 'vue';

export interface WishlistItem {
  key: string;
  id: string;
  title: string;
  price: number | string;
  image: string;
}

const STORAGE_KEY = 'lumia-merkliste';

function load(): WishlistItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as WishlistItem[]) : [];
  } catch {
    return [];
  }
}

// Modulweiter Zustand: alle Komponenten teilen sich dieselbe Merkliste.
const items = ref<WishlistItem[]>(load());

watch(
  items,
  (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
      // Speichern nicht möglich (z. B. privater Modus) – Merkliste gilt dann nur für diesen Besuch.
    }
  },
  { deep: true },
);

export function productKey(p: { id: string | number; image: string }) {
  // Produktnummern sind nicht überall eindeutig, daher Nummer + Bild als Schlüssel.
  return `${p.id}|${p.image}`;
}

export function formatPrice(price: number | string) {
  return `${String(price).trim()} €`;
}

export function productLine(p: { id: string | number; title: string; price: number | string }) {
  return `Nr. ${p.id} – ${String(p.title).trim()} (${formatPrice(p.price)})`;
}

export function useWishlist() {
  const count = computed(() => items.value.length);

  function has(key: string) {
    return items.value.some((i) => i.key === key);
  }

  function toggle(p: { id: string | number; title: string; price: number | string; image: string }) {
    const key = productKey(p);
    if (has(key)) {
      items.value = items.value.filter((i) => i.key !== key);
    } else {
      items.value = [
        ...items.value,
        { key, id: String(p.id), title: String(p.title).trim(), price: p.price, image: p.image },
      ];
    }
  }

  function remove(key: string) {
    items.value = items.value.filter((i) => i.key !== key);
  }

  function clear() {
    items.value = [];
  }

  return { items, count, has, toggle, remove, clear };
}
