export function isUnavailableBackendMediaUrl(url) {
  if (typeof url !== 'string') return false;
  return (
    url.startsWith('/uploads/') ||
    url.startsWith('uploads/') ||
    (typeof window !== 'undefined' &&
      url.startsWith(`${window.location.origin}/uploads/`))
  );
}

export function withAvailableSiteSettingsMedia(settings, fallbackSettings) {
  const safeSettings = { ...settings };

  if (isUnavailableBackendMediaUrl(safeSettings.ceoVideoUrl)) {
    safeSettings.ceoVideoUrl = fallbackSettings.ceoVideoUrl;
  }
  if (isUnavailableBackendMediaUrl(safeSettings.ceoPosterUrl)) {
    safeSettings.ceoPosterUrl = fallbackSettings.ceoPosterUrl;
  }
  if (
    Array.isArray(safeSettings.heroSlides) &&
    safeSettings.heroSlides.some((slide) =>
      [slide?.image, slide?.model3dUrl].some(isUnavailableBackendMediaUrl)
    )
  ) {
    safeSettings.heroSlides = fallbackSettings.heroSlides;
  }

  return safeSettings;
}
