// Vehicle details interactions: carry the selected vehicle into the booking form.
(() => {
  const panels = [...document.querySelectorAll('.vehicle-panel[id]')];
  panels.forEach(panel => {
    const vehicleId = panel.id;
    panel.querySelectorAll('a[href^="booking.html"]').forEach(link => {
      const url = new URL(link.getAttribute('href'), window.location.href);
      url.searchParams.set('vehicle', vehicleId);
      link.href = `${url.pathname.split('/').pop()}${url.search}#booking-form`;
    });
  });

  // Keep the selected vehicle in view for direct links and browser back/forward navigation.
  function focusSelectedVehicle() {
    if (!window.location.hash) return;
    const key = decodeURIComponent(window.location.hash.slice(1)).toLowerCase();
    const aliases = {
      swift: 'maruti-suzuki-swift', city: 'honda-city', ertiga: 'maruti-suzuki-ertiga',
      omni: 'maruti-suzuki-omni', classic: 'royal-enfield-classic-350', r15: 'yamaha-r15',
      activa: 'honda-activa', hunter: 'royal-enfield-hunter-350', splendor: 'hero-splendor',
      safari: 'tata-safari-storme', raider: 'tvs-raider-125', creta: 'hyundai-creta',
      nexon: 'tata-nexon', fortuner: 'toyota-fortuner-legender', thar: 'mahindra-thar',
      scorpio: 'mahindra-scorpio-n', xuv700: 'mahindra-xuv700'
    };
    const selected = document.getElementById(key) ||
      document.getElementById(aliases[key] || key);
    if (selected?.classList.contains('vehicle-panel')) selected.scrollIntoView({ block: 'start' });
  }
  window.addEventListener('hashchange', focusSelectedVehicle);
  window.addEventListener('vrms:vehicles-updated', focusSelectedVehicle);
  focusSelectedVehicle();
})();
