/* One live vehicle catalogue shared by every customer-facing page. */
(() => {
  if (!window.VRMSApi) return;
  const slug = value => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const money = value => Number(value || 0).toLocaleString('en-IN');
  const categoryLabel = v => /bike|motorcycle/i.test(v.category) ? 'Bikes' : (/suv/i.test(v.category) ? 'SUVs' : 'Cars');
  const statusClass = status => String(status).toLowerCase() === 'available' ? 'available' : (String(status).toLowerCase() === 'booked' ? 'booked' : 'maintenance');
  const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const card = v => {
    const key = slug(v.name), daily = Number(v.rate || 0), hourly = Math.max(1, Math.round(daily / 12));
    const image = safe(v.image || 'images/rental-logo.svg'), status = safe(v.status || 'Available');
    return `<article class="vehicle-card" data-live-vehicle="${safe(v.id)}" data-category="${safe(v.category)}" data-status="${status}">
      <img alt="${safe(v.name)}" loading="lazy" src="${image}" onerror="this.src='images/rental-logo.svg'">
      <div class="card-body"><div class="eyebrow">${safe(categoryLabel(v))}</div><h3>${safe(v.name)}</h3>
      <span class="badge ${statusClass(status)}">${status}</span><p class="spec-line">${safe(v.description || 'Vehicle available for rental')}</p>
      <div class="rates"><span><strong>₹${money(hourly)}</strong> / hour</span><span><strong>₹${money(daily)}</strong> / day</span></div>
      <div class="actions"><a class="button secondary" href="vehicle-details.html#${key}">View Details</a>
      ${String(status).toLowerCase()==='available' ? `<a class="button" href="booking.html?vehicle=${encodeURIComponent(key)}#booking-form">Book Now</a>` : '<button class="button" disabled>Unavailable</button>'}</div></div></article>`;
  };
  function renderCards(vehicles) {
    const sections = { cars: document.querySelector('#cars .card-grid'), bikes: document.querySelector('#bikes .card-grid'), suvs: document.querySelector('#suvs .card-grid') };
    if (!Object.values(sections).some(Boolean)) return;
    Object.values(sections).forEach(grid => { if (grid) grid.innerHTML = ''; });
    const groups = { cars: [], bikes: [], suvs: [] };
    vehicles.forEach(v => { const c = String(v.category || '').toLowerCase(); const key = /bike|motorcycle/.test(c) ? 'bikes' : (/suv/.test(c) ? 'suvs' : 'cars'); groups[key].push(v); });
    Object.entries(groups).forEach(([key, rows]) => { const grid = sections[key]; if (grid) grid.innerHTML = rows.map(card).join('') || '<p>No vehicles currently listed.</p>'; });
    [['cars','Cars'],['bikes','Bikes'],['suvs','SUVs']].forEach(([key,label]) => { const count = document.querySelector(`#${key} .section-heading span`); if (count) count.textContent = `${groups[key].length.toString().padStart(2,'0')} vehicles`; });
  }
  function renderSelect(id, vehicles, selected) {
    const select = document.getElementById(id); if (!select) return;
    const value = selected || select.value;
    select.innerHTML = '<option value="">Select a vehicle</option>' + vehicles.map(v => {
      const key = slug(v.name), disabled = String(v.status).toLowerCase() !== 'available';
      return `<option value="${key}" ${disabled ? 'disabled' : ''}>${safe(v.name)} — ₹${money(Math.round(Number(v.rate)/12))}/hour · ₹${money(v.rate)}/day${disabled ? ` (${safe(v.status)})` : ''}</option>`;
    }).join('');
    if ([...select.options].some(o => o.value === value)) select.value = value;
  }
  function renderDetails(vehicles) {
    const container = document.querySelector('main .container.section');
    if (!container) return;

    const panels = [...container.querySelectorAll('.vehicle-panel')];
    const hash = decodeURIComponent((location.hash || '').slice(1)).toLowerCase();
    const aliases = {
      swift: 'maruti-suzuki-swift',
      city: 'honda-city',
      ertiga: 'maruti-suzuki-ertiga',
      omni: 'maruti-suzuki-omni',
      classic: 'royal-enfield-classic-350',
      r15: 'yamaha-r15',
      activa: 'honda-activa',
      hunter: 'royal-enfield-hunter-350',
      splendor: 'hero-splendor',
      safari: 'tata-safari-storme',
      raider: 'tvs-raider-125',
      creta: 'hyundai-creta',
      nexon: 'tata-nexon',
      fortuner: 'toyota-fortuner-legender',
      thar: 'mahindra-thar',
      scorpio: 'mahindra-scorpio-n',
      xuv700: 'mahindra-xuv700'
    };
    const requestedKey = aliases[hash] || hash;

    vehicles.forEach(v => {
      const key = slug(v.name);
      let panel = panels.find(p =>
        p.id === key ||
        slug(p.querySelector('h1,h2,h3')?.textContent) === key
      );

      if (!panel) {
        panel = document.createElement('article');
        panel.className = 'vehicle-panel';
        panel.innerHTML = `<div class="detail-grid"><div class="detail-image"><img loading="lazy" alt="${safe(v.name)}" src="${safe(v.image || 'images/rental-logo.svg')}" onerror="this.src='images/rental-logo.svg'"></div><div><p class="eyebrow">${safe(v.category)}</p><h1>${safe(v.name)}</h1><span class="badge"></span><p>${safe(v.description || '')}</p><div class="rates"><span><strong></strong> / hour</span><span><strong></strong> / day</span></div><div class="actions"><a class="button" href="booking.html?vehicle=${encodeURIComponent(key)}#booking-form">Book Now</a></div></div></div>`;
        container.appendChild(panel);
        panels.push(panel);
      }

      panel.id = key;
      const heading = panel.querySelector('h1,h2,h3');
      if (heading) heading.textContent = v.name;
      const image = panel.querySelector('img');
      if (image) { image.src = v.image || 'images/rental-logo.svg'; image.alt = v.name; }
      const badge = panel.querySelector('.badge');
      if (badge) {
        badge.textContent = v.status || 'Available';
        badge.className = `badge ${statusClass(v.status)}`;
      }
      const rates = panel.querySelectorAll('.rates strong');
      if (rates.length >= 2) {
        rates[0].textContent = `₹${money(v.hourlyRate || Math.round(Number(v.rate) / 12))}`;
        rates[1].textContent = `₹${money(v.rate)}`;
      }
      const book = panel.querySelector('a[href*="booking.html"]');
      if (book) {
        book.href = `booking.html?vehicle=${encodeURIComponent(key)}#booking-form`;
        if (String(v.status).toLowerCase() !== 'available') {
          book.textContent = 'Currently unavailable';
          book.classList.add('disabled');
          book.setAttribute('aria-disabled', 'true');
        } else {
          book.textContent = 'Book Now →';
          book.classList.remove('disabled');
          book.removeAttribute('aria-disabled');
        }
      }
      panel.dataset.vehicleKey = key;
    });

    // Explicitly show exactly the requested vehicle; do not rely on CSS :target ordering.
    let active = panels.find(p => p.dataset.vehicleKey === requestedKey || p.id === requestedKey);
    if (!active && !hash) active = panels.find(p => p.dataset.vehicleKey === 'maruti-suzuki-swift');
    if (!active && hash) active = panels.find(p => p.dataset.vehicleKey === slug(hash));
    panels.forEach(panel => {
      const isActive = panel === active;
      panel.hidden = !isActive;
      panel.classList.toggle('is-active', isActive);
    });
  }

  async function refresh() {
    try {
      const vehicles = await VRMSApi.list('vehicles');
      renderCards(vehicles);
      renderSelect('vehicle', vehicles, new URLSearchParams(location.search).get('vehicle'));
      renderSelect('pre-vehicle', vehicles);
      renderDetails(vehicles);
      document.dispatchEvent(new CustomEvent('vrms:vehicles-updated', {detail: vehicles}));
    } catch (e) { console.error('Vehicle catalogue could not be loaded:', e); }
  }
  document.addEventListener('DOMContentLoaded', refresh);
  window.addEventListener('storage', e => { if (e.key === 'vrms_api_vehicles') refresh(); });
  window.VRMSCatalog = {refresh, slug};
})();
