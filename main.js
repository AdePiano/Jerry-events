// =============================================
// JERRY EVENT ORGANIZERS — Main App Logic
// =============================================

const locations = [
  { name: "ሆሳዕና",       nameEn: "Hossana",       region: "ሐዲያ ዞን",       regionEn: "Hadiya Zone",       icon: "🏛️" },
  { name: "ወልቂጤ",      nameEn: "Wolkite",       region: "ጉራጌ ዞን",       regionEn: "Gurage Zone",       icon: "🏘️" },
  { name: "ሻሸመኔ",      nameEn: "Shashemene",    region: "ምዕ/አርሲ ዞን",    regionEn: "West Arsi Zone",    icon: "🌆" },
  { name: "ዲላ",         nameEn: "Dilla",          region: "ጌዲዮ ዞን",       regionEn: "Gedeo Zone",        icon: "🌿" },
  { name: "ሃዋሳ",        nameEn: "Hawassa",        region: "ሲዳማ ክልል",      regionEn: "Sidama Region",     icon: "🏙️" },
  { name: "ቡቱጂራ",      nameEn: "Butajira",       region: "ሲልጤ ዞን",       regionEn: "Silte Zone",        icon: "🌾" },
  { name: "ዱራሜ",        nameEn: "Durame",         region: "ካምባታ ዞን",      regionEn: "Kembata Zone",      icon: "🏔️" },
  { name: "ወልቃይ",      nameEn: "Woldiya",        region: "ሐዲያ ዞን",       regionEn: "Hadiya Zone",       icon: "🌄" },
  { name: "ሶዶ",         nameEn: "Sodo",           region: "ዉላይታ ዞን",      regionEn: "Wolayita Zone",     icon: "🌳" },
  { name: "አላባ",        nameEn: "Alaba",          region: "አላባ ዞን",        regionEn: "Alaba Zone",        icon: "🕌" },
  { name: "ጅምማ",        nameEn: "Jimma",          region: "ጅምማ ዞን",       regionEn: "Jimma Zone",        icon: "☕" },
  { name: "አምቦ",        nameEn: "Ambo",           region: "ምዕ/ሸዋ ዞን",     regionEn: "West Shewa Zone",   icon: "🌊" },
];

const galleryItems = [
  { url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800", label: "ሰርግ | Wedding", label2: "ሆሳዕና 2024" },
  { url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=500", label: "ኮርፖሬት ዝግጅት | Corporate", label2: "ሃዋሳ 2024" },
  { url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=500", label: "የልደት ድግስ | Birthday", label2: "ወልቂጤ 2023" },
  { url: "https://images.unsplash.com/photo-1478147427282-58a87a433048?w=500", label: "ባህላዊ ስርዓት | Cultural", label2: "ሆሳዕና 2023" },
  { url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=500", label: "ሰርግ | Wedding", label2: "ሶዶ 2024" },
];

// Render locations
function renderLocations() {
  const grid = document.getElementById('locations-grid');
  if (!grid) return;
  grid.innerHTML = locations.map(loc => `
    <div class="location-chip">
      <div class="loc-icon">${loc.icon}</div>
      <div class="loc-name">${currentLang === 'am' ? loc.name : loc.nameEn}</div>
      <div class="loc-region">${currentLang === 'am' ? loc.region : loc.regionEn}</div>
    </div>
  `).join('');
}

// Render gallery
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  grid.innerHTML = galleryItems.map(item => `
    <div class="gallery-item">
      <img src="${item.url}" alt="${item.label}" loading="lazy" />
      <div class="gallery-overlay">
        <div>
          <span style="display:block">${item.label}</span>
          <span style="font-size:.75rem; opacity:.8">${item.label2}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// Toast helper
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// Booking form submit
function submitBooking() {
  const name  = document.getElementById('b-name')?.value.trim();
  const phone = document.getElementById('b-phone')?.value.trim();
  const event = document.getElementById('b-event')?.value;
  const date  = document.getElementById('b-date')?.value;
  if (!name || !phone || !event || !date) { showToast(t('toast_error')); return; }
  showToast(t('toast_book'));
  document.querySelectorAll('.form-card input, .form-card select, .form-card textarea').forEach(el => el.value = '');
}

// Contact form submit
function submitContact() {
  const name = document.getElementById('c-name')?.value.trim();
  const msg  = document.getElementById('c-msg')?.value.trim();
  if (!name || !msg) { showToast(t('toast_error')); return; }
  showToast(t('toast_contact'));
  document.querySelectorAll('.contact-form-card input, .contact-form-card textarea').forEach(el => el.value = '');
}

// Re-render location names when lang switches
const _origSetLang = setLang;
function setLang(lang) {
  _origSetLang(lang);
  renderLocations();
}

// Init on load
window.addEventListener('DOMContentLoaded', () => {
  setLang('am');
  renderLocations();
  renderGallery();
});
