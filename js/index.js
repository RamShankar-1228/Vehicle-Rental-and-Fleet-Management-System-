// Homepage interactions for the Vehicle Rental demo.
(() => {
  // Keep the primary browse action easy to use on the homepage.
  const browseLinks = [...document.querySelectorAll('a[href="vehicles.html"]')];
  browseLinks.forEach(link => {
    link.addEventListener('click', () => {
      try { sessionStorage.setItem('vrms_open_vehicle_search', '1'); } catch (_) { /* storage is optional */ }
    });
  });
})();
