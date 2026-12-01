/* VRMS data layer: REST API first, with a complete 17-vehicle catalogue as offline fallback. */
(() => {
  const API = 'http://localhost:3000';
  const keys = { vehicles: 'vrms_api_vehicles', bookings: 'vrms_api_bookings', users: 'vrms_api_users' };
  const seedVehicles = [{"id": 1, "name": "Maruti Suzuki Swift", "category": "Car", "rate": 1800, "hourlyRate": 150, "status": "Available", "image": "images/swift.jpg", "description": "Hatchback · Manual · Petrol · 5 seats"}, {"id": 2, "name": "Honda City", "category": "Car", "rate": 2400, "hourlyRate": 200, "status": "Booked", "image": "images/city.jpg", "description": "Sedan · Manual · Petrol · 5 seats"}, {"id": 3, "name": "Maruti Suzuki Ertiga", "category": "Car", "rate": 2800, "hourlyRate": 230, "status": "Available", "image": "images/ertiga.jpg", "description": "MPV · Manual · Petrol · 7 seats"}, {"id": 4, "name": "Maruti Suzuki Omni", "category": "Car", "rate": 1200, "hourlyRate": 100, "status": "Available", "image": "images/omni.jpg", "description": "Van · Manual · Petrol · 5 seats"}, {"id": 5, "name": "Royal Enfield Classic 350", "category": "Bike", "rate": 900, "hourlyRate": 80, "status": "Available", "image": "images/classic.png", "description": "Cruiser · Manual · Petrol · 2 seats"}, {"id": 6, "name": "Yamaha R15", "category": "Bike", "rate": 1100, "hourlyRate": 100, "status": "Booked", "image": "images/r15.jpg", "description": "Sports bike · Manual · Petrol · 2 seats"}, {"id": 7, "name": "Honda Activa", "category": "Bike", "rate": 500, "hourlyRate": 50, "status": "Available", "image": "images/activa.jpg", "description": "Scooter · Automatic · Petrol · 2 seats"}, {"id": 8, "name": "Royal Enfield Hunter 350", "category": "Bike", "rate": 900, "hourlyRate": 80, "status": "Available", "image": "images/hunter.avif", "description": "Roadster · Manual · Petrol · 2 seats"}, {"id": 9, "name": "Hero Splendor", "category": "Bike", "rate": 400, "hourlyRate": 40, "status": "Available", "image": "images/splendor.jpg", "description": "Commuter · Manual · Petrol · 2 seats"}, {"id": 10, "name": "TVS Raider 125", "category": "Bike", "rate": 650, "hourlyRate": 60, "status": "Available", "image": "images/raider.jpg", "description": "Commuter · Manual · Petrol · 2 seats"}, {"id": 11, "name": "Hyundai Creta", "category": "SUV", "rate": 3000, "hourlyRate": 250, "status": "Available", "image": "images/creta.png", "description": "Compact SUV · Automatic · Petrol · 5 seats"}, {"id": 12, "name": "Tata Nexon", "category": "SUV", "rate": 2600, "hourlyRate": 220, "status": "Under Maintenance", "image": "images/nexon.jpg", "description": "Compact SUV · Manual · Petrol · 5 seats"}, {"id": 13, "name": "Toyota Fortuner Legender", "category": "SUV", "rate": 6000, "hourlyRate": 500, "status": "Available", "image": "images/fortuner.jpg", "description": "SUV · Automatic · Diesel · 7 seats"}, {"id": 14, "name": "Mahindra Thar", "category": "SUV", "rate": 4800, "hourlyRate": 400, "status": "Available", "image": "images/thar.jpg", "description": "SUV · Manual · Diesel · 5 seats"}, {"id": 15, "name": "Mahindra Scorpio N", "category": "SUV", "rate": 4200, "hourlyRate": 350, "status": "Available", "image": "images/scorpio.jpg", "description": "SUV · Manual · Diesel · 7 seats"}, {"id": 16, "name": "Tata Safari Storme", "category": "SUV", "rate": 3600, "hourlyRate": 300, "status": "Available", "image": "images/safari.webp", "description": "SUV · Manual · Diesel · 7 seats"}, {"id": 17, "name": "Mahindra XUV700", "category": "SUV", "rate": 4500, "hourlyRate": 380, "status": "Available", "image": "images/xuv700.jpg", "description": "SUV · Automatic · Diesel · 7 seats"}];
  const localRead = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) { localStorage.setItem(key, JSON.stringify(fallback)); return fallback; }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch { return fallback; }
  };
  const localWrite = (key, data) => { localStorage.setItem(key, JSON.stringify(data)); return data; };
  function migrateLocalVehicles() {
    try {
      const raw = localStorage.getItem(keys.vehicles);
      if (raw === null) { localStorage.setItem(keys.vehicles, JSON.stringify(seedVehicles)); return seedVehicles; }
      const saved = JSON.parse(raw);
      if (!Array.isArray(saved)) { localStorage.setItem(keys.vehicles, JSON.stringify(seedVehicles)); return seedVehicles; }
      // Add any missing legacy vehicles without overwriting admin edits already saved by name or ID.
      const merged = seedVehicles.map(base => saved.find(x => String(x.id) === String(base.id) || String(x.name).toLowerCase() === base.name.toLowerCase()) || base);
      const extras = saved.filter(x => !seedVehicles.some(base => String(base.id) === String(x.id) || String(base.name).toLowerCase() === String(x.name).toLowerCase()));
      const result = [...merged, ...extras];
      localStorage.setItem(keys.vehicles, JSON.stringify(result));
      return result;
    } catch { return seedVehicles; }
  }
  async function request(resource, options = {}) {
    const response = await fetch(`${API}/${resource}`, { ...options, headers: {'Content-Type':'application/json', ...(options.headers || {})} });
    if (!response.ok) throw new Error(`API ${response.status}: ${response.statusText}`);
    return response.status === 204 ? null : response.json();
  }
  async function list(resource) {
    try { return await request(resource); }
    catch (error) {
      if (!['vehicles','bookings','users'].includes(resource)) throw error;
      return resource === 'vehicles' ? migrateLocalVehicles() : localRead(keys[resource], []);
    }
  }
  async function create(resource, item) {
    try { return await request(resource, {method:'POST', body:JSON.stringify(item)}); }
    catch { const rows = await list(resource); const saved = {...item,id:Date.now()}; rows.push(saved); localWrite(keys[resource], rows); return saved; }
  }
  async function update(resource, id, changes) {
    try { return await request(`${resource}/${id}`, {method:'PATCH', body:JSON.stringify(changes)}); }
    catch { const rows = await list(resource); const index = rows.findIndex(x => String(x.id) === String(id)); if (index < 0) throw new Error('Record not found'); rows[index] = {...rows[index], ...changes}; localWrite(keys[resource], rows); return rows[index]; }
  }
  async function remove(resource, id) {
    try { await request(`${resource}/${id}`, {method:'DELETE'}); return true; }
    catch { const rows = await list(resource); const next = rows.filter(x => String(x.id) !== String(id)); if (next.length === rows.length) throw new Error('Record not found'); localWrite(keys[resource], next); return true; }
  }
  window.VRMSApi = {API, request, list, create, update, remove, seedVehicles};
})();