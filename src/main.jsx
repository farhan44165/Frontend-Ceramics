import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from './app/store';
import { hydrateMeetings } from './features/meetings/meetingsSlice';
import { finishProductsHydration, hydrateProducts } from './features/products/productsSlice';
import { hydrateSiteSettings } from './features/ui/uiSlice';
import { FRONTEND_PRODUCTS } from './data/frontendCatalog';
import { FRONTEND_SITE_SETTINGS } from './data/frontendSiteSettings';
import { idbGet, idbSet } from './utils/idbStore';
import { STORAGE_KEYS } from './utils/localStorage';
import { getProductMediaList } from './utils/productMedia';
import { registerServiceWorker } from './utils/registerSW';
import './index.css';
import App from './App.jsx';

registerServiceWorker();

const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function fetchBackendJson(endpoint) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, { signal: controller.signal });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function putBackendJson(endpoint, body) {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? null;
  } catch {
    return null;
  }
}

function hasUploadedSettingsMedia(s) {
  if (!s || typeof s !== 'object') return false;
  return Boolean(
    s.ceoVideoUrl ||
      s.ceoPosterUrl ||
      (Array.isArray(s.heroSlides) && s.heroSlides.length > 0)
  );
}

function hasUnavailableBackendMedia(products) {
  return products.some((product) =>
    getProductMediaList(product).some((media) => media.url.startsWith('/uploads/'))
  );
}

function hasUnavailableBackendSettings(settings) {
  const mediaUrls = [
    settings?.ceoVideoUrl,
    settings?.ceoPosterUrl,
    ...(Array.isArray(settings?.heroSlides)
      ? settings.heroSlides.flatMap((slide) => [slide?.image, slide?.model3dUrl])
      : []),
  ];
  return mediaUrls.some((url) => typeof url === 'string' && url.startsWith('/uploads/'));
}

async function hydrateInitialStores() {
  const [remoteProducts, remoteSettings, remoteMeetings, savedProducts, savedSettings] =
    await Promise.all([
      fetchBackendJson('/products'),
      fetchBackendJson('/settings'),
      fetchBackendJson('/meetings'),
      idbGet(STORAGE_KEYS.PRODUCTS),
      idbGet(STORAGE_KEYS.SITE_SETTINGS),
    ]);

  let finalProducts = Array.isArray(remoteProducts) ? remoteProducts : null;
  let finalSettings = remoteSettings && typeof remoteSettings === 'object' ? remoteSettings : null;
  const usableSavedProducts =
    Array.isArray(savedProducts) &&
    savedProducts.length > 0 &&
    !hasUnavailableBackendMedia(savedProducts)
      ? savedProducts
      : FRONTEND_PRODUCTS;

  // One-time migration: if backend store.json has no products/media yet but browser IndexedDB does, sync them to backend folders
  if (finalProducts && finalProducts.length === 0 && Array.isArray(savedProducts) && savedProducts.length > 0) {
    const migrated = await putBackendJson('/products/bulk', { products: savedProducts });
    if (Array.isArray(migrated)) {
      finalProducts = migrated;
    }
  }

  if (Array.isArray(finalProducts) && finalProducts.length === 0) {
    finalProducts = null;
  }

  if (finalSettings && !hasUploadedSettingsMedia(finalSettings) && hasUploadedSettingsMedia(savedSettings)) {
    const migratedSettings = await putBackendJson('/settings', savedSettings);
    if (migratedSettings && typeof migratedSettings === 'object') {
      finalSettings = migratedSettings;
    }
  }

  if (Array.isArray(finalProducts)) {
    store.dispatch(hydrateProducts(finalProducts));
    void idbSet(STORAGE_KEYS.PRODUCTS, finalProducts);
  } else if (Array.isArray(usableSavedProducts)) {
    store.dispatch(hydrateProducts(usableSavedProducts));
  } else {
    store.dispatch(finishProductsHydration());
  }

  if (finalSettings) {
    store.dispatch(hydrateSiteSettings(finalSettings));
    void idbSet(STORAGE_KEYS.SITE_SETTINGS, finalSettings);
  } else if (
    savedSettings &&
    typeof savedSettings === 'object' &&
    !hasUnavailableBackendSettings(savedSettings)
  ) {
    store.dispatch(hydrateSiteSettings(savedSettings));
  } else {
    store.dispatch(hydrateSiteSettings(FRONTEND_SITE_SETTINGS));
  }

  if (Array.isArray(remoteMeetings)) {
    store.dispatch(hydrateMeetings(remoteMeetings));
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>
);

void hydrateInitialStores();
