// Search and filter the live catalogue (including vehicles added by an administrator).
(() => {
  const searchInput = document.getElementById('search');
  if (!searchInput) return;
  const category = document.getElementById('category');
  const type = document.getElementById('type');
  const price = document.getElementById('price');
  const status = document.getElementById('availability-filter');
  const searchButton = [...document.querySelectorAll('.filters button')].find(b => /search vehicles/i.test(b.textContent));
  if (searchButton) searchButton.disabled = false;
  const filterCards = () => {
    const query = searchInput.value.trim().toLowerCase(); let visible = 0;
    document.querySelectorAll('.vehicle-card').forEach(card => {
      const text = (card.innerText || card.textContent || '').toLowerCase();
      const categoryText = (card.dataset.category || '').toLowerCase();
      const cardCategory = /bike/i.test(categoryText) ? 'bikes' : (/suv/i.test(categoryText) ? 'suvs' : 'cars');
      const statusText = (card.dataset.status || 'Available').toLowerCase();
      const match = text.match(/₹\s*([\d,]+)\s*\/\s*day/i);
      const daily = Number(match?.[1]?.replace(/,/g, '') || 0);
      const categoryOk = !category || category.value === 'All categories' || cardCategory === category.value.toLowerCase();
      const typeOk = !type || type.value === 'All types' || text.includes(type.value.toLowerCase());
      const statusOk = !status || status.value === 'All statuses' || statusText === status.value.toLowerCase();
      let priceOk = true;
      if (price && price.value !== 'All prices') {
        if (price.selectedIndex === 1) priceOk = daily <= 1000;
        else if (price.selectedIndex === 2) priceOk = daily > 1000 && daily <= 2000;
        else if (price.selectedIndex === 3) priceOk = daily > 2000 && daily <= 3000;
        else if (price.selectedIndex === 4) priceOk = daily > 3000;
      }
      const ok = text.includes(query) && categoryOk && typeOk && statusOk && priceOk;
      card.hidden = !ok; if (ok) visible++;
    });
    let result = document.getElementById('js-search-results');
    if (!result) { result = document.createElement('p'); result.id = 'js-search-results'; result.setAttribute('role','status'); searchButton?.parentElement?.appendChild(result); }
    result.textContent = visible ? `${visible} vehicle${visible === 1 ? '' : 's'} found.` : 'No vehicles match your search. Try another name or filter.';
  };
  searchButton?.addEventListener('click', filterCards);
  searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); filterCards(); } });
  [category,type,price,status].filter(Boolean).forEach(el => el.addEventListener('change', () => searchButton?.setAttribute('aria-label','Search vehicles with selected filters')));
  document.addEventListener('vrms:vehicles-updated', () => { if (searchInput.value || category?.value !== 'All categories' || type?.value !== 'All types' || status?.value !== 'All statuses' || price?.value !== 'All prices') filterCards(); });
  try { if (sessionStorage.getItem('vrms_open_vehicle_search') === '1') { sessionStorage.removeItem('vrms_open_vehicle_search'); searchInput.focus({preventScroll:true}); } } catch (_) {}
})();
