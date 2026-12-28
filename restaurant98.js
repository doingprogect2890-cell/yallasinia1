// =========================================================
// مطعم 98 (الـ 98) - بيانات المنيو الكاملة والربط بالسلة الموحدة
// =========================================================
const R98_STORE_ID = 'store_98';
const R98_STORE_NAME = 'مطعم الـ 98';
const R98_DB_KEY = 'abuzneima_v8_fairouz_db';
const R98_CART_KEY = 'yalla_sina_unified_cart';

const R98_PRODUCTS = [
  // ================= كريب فراخ (CREPE CHICKEN) =================
  { id: "r98_cf_1", name: "زنجر", price: 110, stock: 999999, section: "كريب فراخ", emoji: "🌯", desc: "استربس حار - موتزاريلا - شيدر - فلفل - زيتون - كاتشب - مايونيز" },
  { id: "r98_cf_2", name: "كرانشي", price: 100, stock: 999999, section: "كريب فراخ", emoji: "🌯", desc: "قطع كرانشي - موتزاريلا - رومي - فلفل - زيتون - كاتشب - مايونيز" },
  { id: "r98_cf_3", name: "بانيه", price: 90, stock: 999999, section: "كريب فراخ", emoji: "🌯", desc: "بانيه - موتزاريلا - رومي - فلفل - زيتون - كابوتشي - كاتشب - مايونيز" },
  { id: "r98_cf_4", name: "شاورما فراخ", price: 120, stock: 999999, section: "كريب فراخ", emoji: "🌯", desc: "شاورما فراخ - موتزاريلا - رومي - زيتون - كاتشب - مايونيز" },
  { id: "r98_cf_5", name: "استربس", price: 110, stock: 999999, section: "كريب فراخ", emoji: "🌯", desc: "قطع استربس - موتزاريلا - رومي - فلفل - زيتون - كاتشب - مايونيز" },
  { id: "r98_cf_6", name: "شيش طاووق", price: 120, stock: 999999, section: "كريب فراخ", emoji: "🌯", desc: "شيش - موتزاريلا - رومي - زيتون - باربكيو - كاتشب - مايونيز" },
  { id: "r98_cf_7", name: "كوردن بلو", price: 110, stock: 999999, section: "كريب فراخ", emoji: "🌯", desc: "كوردن بلو - موتزاريلا - رومي - فلفل - زيتون - كاتشب - مايونيز" },
  { id: "r98_cf_8", name: "مسحب", price: 100, stock: 999999, section: "كريب فراخ", emoji: "🌯", desc: "قطع مسحب - موتزاريلا - تركي مدخن - رومي - فلفل - زيتون - كاتشب - مايونيز" },
  { id: "r98_cf_9", name: "تشيكن رانش", price: 120, stock: 999999, section: "كريب فراخ", emoji: "🌯", desc: "قطع استربس - موتزاريلا - صوص رانش - رومي - فلفل - زيتون - كاتشب - مايونيز" },
  { id: "r98_cf_10", name: "تشيكن باربكيو", price: 120, stock: 999999, section: "كريب فراخ", emoji: "🌯", desc: "قطع استربس - موتزاريلا - صوص الباربيكيو - رومي - فلفل - زيتون - كاتشب - مايونيز" },
  { id: "r98_cf_11", name: "تشيكن مشروم", price: 120, stock: 999999, section: "كريب فراخ", emoji: "🌯", desc: "فراخ - موتزاريلا - مشروم - باربكيو - تكساس - رومي - زيتون - كاتشب - مايونيز" },

  // ================= كريب لحوم (CREPE MEAT) =================
  { id: "r98_cm_1", name: "كفتة", price: 110, stock: 999999, section: "كريب لحوم", emoji: "🥩", desc: "كفتة - موتزاريلا - رومي - فلفل - زيتون - كاتشب - مايونيز" },
  { id: "r98_cm_2", name: "سجق", price: 100, stock: 999999, section: "كريب لحوم", emoji: "🥩", desc: "سجق - موتزاريلا - رومي - فلفل - زيتون - كاتشب - مايونيز" },
  { id: "r98_cm_3", name: "برجر", price: 100, stock: 999999, section: "كريب لحوم", emoji: "🥩", desc: "برجر - موتزاريلا - تكساس - رومي - زيتون - كاتشب - مايونيز" },
  { id: "r98_cm_4", name: "سوسيس", price: 85, stock: 999999, section: "كريب لحوم", emoji: "🥩", desc: "سوسيس - موتزاريلا - باربكيو - رومي - زيتون - كاتشب - مايونيز" },
  { id: "r98_cm_5", name: "بسطرمة", price: 100, stock: 999999, section: "كريب لحوم", emoji: "🥩", desc: "بسطرمة - موتزاريلا - شيدر - تكساس - رومي - زيتون - كاتشب - مايونيز" },

  // ================= ميكس جبن & كريب ميكس (CREPE MIX) =================
  { id: "r98_mx_1", name: "ميكس جبن", price: 80, stock: 999999, section: "كريب ميكس", emoji: "🧀", desc: "رومي - شيدر - كيري - زيتون - فلفل - كاتشب - مايونيز" },
  { id: "r98_mx_2", name: "تشيز كينج", price: 100, stock: 999999, section: "كريب ميكس", emoji: "🧀", desc: "بسطرمة - تركي مدخن - شيدر - كيري" },
  { id: "r98_mx_3", name: "فينوم", price: 130, stock: 35, section: "كريب ميكس", emoji: "🔥", desc: "استربس - بسطرمة - كوردن بلو - سوسيس - شيدر" },
  { id: "r98_mx_4", name: "ميكس فراخ", price: 130, stock: 35, section: "كريب ميكس", emoji: "🔥", desc: "استربس - بانيه - شاورما فراخ - شيش" },
  { id: "r98_mx_5", name: "جوسي", price: 120, stock: 35, section: "كريب ميكس", emoji: "🔥", desc: "كفتة - سوسيس - سلامي - برجر - تكساس" },
  { id: "r98_mx_6", name: "زيزوس", price: 140, stock: 35, section: "كريب ميكس", emoji: "🔥", desc: "دوريتوس - كوردن - بانيه - سوسيس - صوص 98 - استربس - موتزاريلا ستيك" },
  { id: "r98_mx_7", name: "ميكس لحوم", price: 130, stock: 35, section: "كريب ميكس", emoji: "🔥", desc: "كفتة - سوسيس - برجر - سجق - بسطرمة - باربكيو" },
  { id: "r98_mx_8", name: "هوت فاير", price: 130, stock: 35, section: "كريب ميكس", emoji: "🌶️", desc: "استربس حار - زنجر حار - شيش - هالبينو - باربكيو" },
  { id: "r98_mx_9", name: "98 (سبيشيال)", price: 160, stock: 30, section: "كريب ميكس", emoji: "👑", desc: "شيش - استربس - كوردن - بسطرمة - موتزاريلا ستيك - صوص 98 - شيدر" },
  { id: "r98_mx_10", name: "سوبريم فراخ", price: 130, stock: 35, section: "كريب ميكس", emoji: "🔥", desc: "استربس - شيش - كرانشي - تركي مدخن - شيدر" },
  { id: "r98_mx_11", name: "4x4", price: 160, stock: 30, section: "كريب ميكس", emoji: "👑", desc: "ميكس فراخ - ميكس لحوم - تركي مدخن - بسطرمة - سلامي - شيدر - باربكيو" },

  // ================= برجر لحم (BEEF BURGER) =================
  { id: "r98_bb_1s", name: "تشيز برجر (سنجل)", price: 120, stock: 999999, section: "برجر لحم", emoji: "🍔", desc: "قطعة لحم محشية جبنة - خس - طماطم - كاتشب - مايونيز - خيار مخلل - صوص تكساس" },
  { id: "r98_bb_1d", name: "تشيز برجر (دبل)", price: 170, stock: 999999, section: "برجر لحم", emoji: "🍔", desc: "قطعتين لحم محشية جبنة - خس - طماطم - كاتشب - مايونيز - خيار مخلل - صوص تكساس" },
  { id: "r98_bb_2s", name: "ورلد وار (سنجل)", price: 130, stock: 999999, section: "برجر لحم", emoji: "🍔", desc: "لحم محشي جبنة - تركي مدخن - موتزاريلا ستيك - صوص ألف جزيرة - خس - طماطم - تكساس" },
  { id: "r98_bb_2d", name: "ورلد وار (دبل)", price: 180, stock: 999999, section: "برجر لحم", emoji: "🍔", desc: "قطعتين لحم محشي جبنة - تركي مدخن - موتزاريلا ستيك - صوص ألف جزيرة" },
  { id: "r98_bb_3s", name: "تسونامي (سنجل)", price: 130, stock: 999999, section: "برجر لحم", emoji: "🍔", desc: "لحم محشي جبنة - هالبينو - صوص سويت شيلي - خس - طماطم - تكساس" },
  { id: "r98_bb_3d", name: "تسونامي (دبل)", price: 180, stock: 999999, section: "برجر لحم", emoji: "🍔", desc: "قطعتين لحم محشي جبنة - هالبينو - صوص سويت شيلي" },

  // ================= برجر فراخ (CHICKEN BURGER) =================
  { id: "r98_cb_1s", name: "فرايد تشيكن (سنجل)", price: 120, stock: 999999, section: "برجر فراخ", emoji: "🍗", desc: "قطعة فرايد تشيكن - خس - طماطم - كاتشب - مايونيز - خيار - صوص بيج تستي" },
  { id: "r98_cb_1d", name: "فرايد تشيكن (دبل)", price: 170, stock: 999999, section: "برجر فراخ", emoji: "🍗", desc: "قطعتين فرايد تشيكن - خس - طماطم - كاتشب - مايونيز - خيار - صوص بيج تستي" },
  { id: "r98_cb_2s", name: "تشيكن رانش (سنجل)", price: 120, stock: 999999, section: "برجر فراخ", emoji: "🍗", desc: "قطعة فرايد تشيكن - صوص رانش - بيج تستي - خس - طماطم - خيار" },
  { id: "r98_cb_2d", name: "تشيكن رانش (دبل)", price: 170, stock: 999999, section: "برجر فراخ", emoji: "🍗", desc: "قطعتين فرايد تشيكن - صوص رانش - بيج تستي - خس - طماطم - خيار" },
  { id: "r98_cb_3s", name: "أولد سكول (سنجل)", price: 130, stock: 999999, section: "برجر فراخ", emoji: "🍗", desc: "فرايد تشيكن - تركي مدخن - موتزاريلا ستيك - صوص ألف جزيرة - بيج تستي" },
  { id: "r98_cb_3d", name: "أولد سكول (دبل)", price: 180, stock: 999999, section: "برجر فراخ", emoji: "🍗", desc: "قطعتين فرايد تشيكن - تركي مدخن - موتزاريلا ستيك - صوص ألف جزيرة" },

  // ================= كريب بطاطس =================
  { id: "r98_cp_1", name: "بطاطس", price: 80, stock: 999999, section: "كريب بطاطس", emoji: "🥔", desc: "بطاطس - توابل - موتزاريلا - زيتون - كاتشب - مايونيز" },
  { id: "r98_cp_2", name: "بطاطس بانيه", price: 100, stock: 999999, section: "كريب بطاطس", emoji: "🥔", desc: "بانيه - بطاطس - رومي - موتزاريلا - كابوتشي - زيتون - كاتشب - مايونيز" },
  { id: "r98_cp_3", name: "بطاطس رومي شيدر", price: 90, stock: 999999, section: "كريب بطاطس", emoji: "🥔", desc: "بطاطس - موتزاريلا - رومي - شيدر - كابوتشي - زيتون - كاتشب - مايونيز" },

  // ================= بطاطس (FRIES) =================
  { id: "r98_fr_1", name: "باكيت بطاطس", price: 25, stock: 60, section: "بطاطس فرايز", emoji: "🍟", desc: "باكيت بطاطس مقلية طازجة" },
  { id: "r98_fr_2", name: "تشيز فرايز", price: 60, stock: 999999, section: "بطاطس فرايز", emoji: "🍟", desc: "بطاطس مع صوص جبنة شيدر" },
  { id: "r98_fr_3", name: "تشيكن فرايز", price: 75, stock: 45, section: "بطاطس فرايز", emoji: "🍟", desc: "بطاطس مع قطع دجاج وصوصات" },
  { id: "r98_fr_4", name: "فرايز 98", price: 80, stock: 45, section: "بطاطس فرايز", emoji: "🍟", desc: "بطاطس بخلطة وصوص 98 المميز" },
  { id: "r98_fr_5", name: "فرايز بوم", price: 100, stock: 999999, section: "بطاطس فرايز", emoji: "🍟", desc: "بطاطس - ميكس جبن - تركي مدخن - سلامي - زيتون - كاتشب - مايونيز" },

  // ================= سوري =================
  { id: "r98_sr_1", name: "سوري بطاطس", price: 50, stock: 999999, section: "سوري", emoji: "🥙", desc: "عيش سوري بطاطس" },
  { id: "r98_sr_2", name: "سوري بانيه", price: 70, stock: 999999, section: "سوري", emoji: "🥙", desc: "عيش سوري بانيه" },
  { id: "r98_sr_3", name: "سوري استربس", price: 80, stock: 999999, section: "سوري", emoji: "🥙", desc: "عيش سوري استربس" },
  { id: "r98_sr_4", name: "سوري شاورما فراخ", price: 85, stock: 999999, section: "سوري", emoji: "🥙", desc: "عيش سوري شاورما فراخ" },
  { id: "r98_sr_5", name: "سوري كفتة", price: 90, stock: 999999, section: "سوري", emoji: "🥙", desc: "عيش سوري كفتة" },

  // ================= كريب حلو (SWEET CREPE) =================
  { id: "r98_sw_1", name: "نوتيلا", price: 70, stock: 999999, section: "كريب حلو", emoji: "🍫", desc: "كريب نوتيلا" },
  { id: "r98_sw_2", name: "نوتيلا أوريو", price: 75, stock: 999999, section: "كريب حلو", emoji: "🍫", desc: "كريب نوتيلا مع أوريو" },
  { id: "r98_sw_3", name: "نوتيلا فواكه", price: 80, stock: 999999, section: "كريب حلو", emoji: "🍓", desc: "كريب نوتيلا مع فواكه طازجة" },
  { id: "r98_sw_4", name: "لوتس", price: 80, stock: 999999, section: "كريب حلو", emoji: "🍪", desc: "كريب زبدة وبسكويت اللوتس" },
  { id: "r98_sw_5", name: "دبي (بستاشيو)", price: 100, stock: 35, section: "كريب حلو", emoji: "💚", desc: "كريب بستاشيو دبي الفاخر" },

  // ================= إضافات =================
  { id: "r98_ad_1", name: "إضافة صوصات", price: 20, stock: 100, section: "إضافات", emoji: "🧂", desc: "صوص إضافي حسب الاختيار" },
  { id: "r98_ad_2", name: "إضافة ثومية", price: 15, stock: 100, section: "إضافات", emoji: "🥣", desc: "علبة ثومية" },
  { id: "r98_ad_3", name: "إضافة بطاطس", price: 10, stock: 100, section: "إضافات", emoji: "🍟", desc: "إضافة بطاطس داخل السندوتش/الكريب" },
  { id: "r98_ad_4", name: "إضافة جبن", price: 15, stock: 100, section: "إضافات", emoji: "🧀", desc: "إضافة جبنة" },
  { id: "r98_ad_5", name: "إضافة تركي أو سلامي", price: 20, stock: 100, section: "إضافات", emoji: "🥓", desc: "شرائح تركي مدخن أو سلامي" },
  { id: "r98_ad_6", name: "إضافة جبنة رومي", price: 20, stock: 100, section: "إضافات", emoji: "🧀", desc: "إضافة جبنة رومي" }
];

let activeR98Section = 'الكل';

function svgPhotoDataUri(sectionName, itemName) {
  const sec = String(sectionName || '');
  let bg1 = '#991b1b', bg2 = '#dc2626', accent = '#fde047';
  if (sec.includes('لحوم')) { bg1 = '#7f1d1d'; bg2 = '#450a0a'; accent = '#fca5a5'; }
  else if (sec.includes('جبن')) { bg1 = '#b45309'; bg2 = '#d97706'; accent = '#fef08a'; }
  else if (sec.includes('برجر')) { bg1 = '#881337'; bg2 = '#be123c'; accent = '#fecdd3'; }
  else if (sec.includes('فرايز')) { bg1 = '#ca8a04'; bg2 = '#991b1b'; accent = '#fef9c3'; }
  else if (sec.includes('سوري')) { bg1 = '#166534'; bg2 = '#991b1b'; accent = '#bbf7d0'; }
  else if (sec.includes('حلو')) { bg1 = '#9d174d'; bg2 = '#991b1b'; accent = '#fbcfe8'; }

  const safeSec = sec.replace(/[<>&"]/g, '');
  const safeName = String(itemName || '').slice(0, 22).replace(/[<>&"]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="480" height="300" rx="20" fill="url(#g)"/>
    <circle cx="400" cy="65" r="95" fill="${accent}" opacity="0.18"/>
    <circle cx="75" cy="245" r="110" fill="#ffffff" opacity="0.14"/>
    <rect x="30" y="30" width="420" height="240" rx="18" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="3" stroke-dasharray="10 8"/>
    <text x="240" y="118" text-anchor="middle" fill="#fef08a" font-family="Cairo, Tahoma, Arial, sans-serif" font-size="24" font-weight="800">${safeSec}</text>
    <text x="240" y="172" text-anchor="middle" fill="#ffffff" font-family="Cairo, Tahoma, Arial, sans-serif" font-size="36" font-weight="900">${safeName}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function getUnifiedCart() {
  try {
    const raw = localStorage.getItem(R98_CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveUnifiedCart(cart) {
  try {
    localStorage.setItem(R98_CART_KEY, JSON.stringify(cart)); try { window.dispatchEvent(new Event('storage')); } catch(e) {}
  } catch (e) {}
  updateR98CartBadge();
}

function updateR98CartBadge() {
  const cart = getUnifiedCart();
  const totalQty = cart.reduce((s, item) => s + (Number(item.qty) || 0), 0);
  const badge = document.getElementById('r98-cart-count');
  if (badge) badge.textContent = String(totalQty);
}

function showR98Toast(msg) {
  const el = document.getElementById('r98-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__r98ToastTimer);
  window.__r98ToastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
}

function addR98ToCart(productId) {
  const prod = R98_PRODUCTS.find(p => p.id === productId);
  if (!prod) return;
  const cart = getUnifiedCart();
  const existing = cart.find(c => c.storeId === R98_STORE_ID && c.product && c.product.id === prod.id);
  if (existing) {
    existing.qty = (Number(existing.qty) || 1) + 1;
  } else {
    cart.push({
      storeId: R98_STORE_ID,
      storeName: R98_STORE_NAME,
      product: Object.assign({}, prod, { imageUrl: svgPhotoDataUri(prod.section, prod.name) }),
      qty: 1
    });
  }
  saveUnifiedCart(cart);
  showR98Toast(`تمت إضافة "${prod.name}" إلى السلة الموحدة`);
}

function selectR98Section(secName) {
  activeR98Section = secName;
  renderR98CategoriesBar();
  renderR98Menu((document.getElementById('r98-search')?.value || ''));
}

function renderR98CategoriesBar() {
  const bar = document.getElementById('r98-categories-bar');
  if (!bar) return;
  const sections = ['الكل', ...new Set(R98_PRODUCTS.map(p => p.section || 'عام'))];
  bar.innerHTML = sections.map(sec => {
    const isActive = sec === activeR98Section;
    const escaped = String(sec).replace(/'/g, "\'");
    return `<button type="button" onclick="selectR98Section('${escaped}')" class="r98-cat-pill ${isActive ? 'is-active' : ''}">${sec}</button>`;
  }).join('');
}

function renderR98Menu(query = '') {
  const container = document.getElementById('r98-menu-container');
  if (!container) return;
  const q = String(query || '').trim().toLowerCase();

  const filtered = R98_PRODUCTS.filter(p => {
    const matchSec = activeR98Section === 'الكل' || (p.section || 'عام') === activeR98Section;
    const matchQ = !q ||
      String(p.name || '').toLowerCase().includes(q) ||
      String(p.desc || '').toLowerCase().includes(q) ||
      String(p.section || '').toLowerCase().includes(q);
    return matchSec && matchQ;
  });

  if (!filtered.length) {
    container.innerHTML = '<div class="r98-card-sea rounded-2xl p-8 text-center font-bold text-red-900">لا توجد منتجات مطابقة في هذا القسم.</div>';
    return;
  }

  const grouped = {};
  filtered.forEach(p => {
    const sec = p.section || 'عام';
    if (!grouped[sec]) grouped[sec] = [];
    grouped[sec].push(p);
  });

  container.innerHTML = Object.entries(grouped).map(([sec, items]) => `
    <div class="space-y-3">
      <div class="flex items-center justify-between bg-white/95 border-r-4 border-red-800 px-4 py-2.5 rounded-xl shadow-sm">
        <h3 class="text-base sm:text-lg font-black text-red-900">${sec}</h3>
        <span class="text-xs font-extrabold bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full">${items.length} منتج</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
        ${items.map(p => {
          const imgSrc = svgPhotoDataUri(p.section, p.name);
          return `
            <div class="r98-card-sea rounded-2xl p-3.5 flex flex-col justify-between gap-3">
              <div class="space-y-2.5">
                <div class="r98-product-thumb">
                  <img src="${imgSrc}" alt="${p.name}" loading="lazy" />
                  <span class="r98-slanted-badge">
                    <i class="fa-solid fa-fire-flame-curved"></i>
                    <span>98</span>
                  </span>
                </div>
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <h4 class="font-black text-sm sm:text-base text-slate-900">${p.name}</h4>
                    ${p.desc ? `<p class="text-xs text-slate-600 font-semibold mt-0.5 leading-relaxed">${p.desc}</p>` : ''}
                  </div>
                  <span class="text-sm sm:text-base font-black text-red-900 shrink-0">${p.price} ج.م</span>
                </div>
              </div>
              <button type="button" onclick="addR98ToCart('${p.id}')" class="r98-btn-red font-extrabold text-xs py-2.5 rounded-xl shadow flex items-center justify-center gap-1.5 transition-all">
                <i class="fa-solid fa-cart-plus"></i>
                <span>أضف للسلة الموحدة</span>
              </button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');
}

window.addEventListener('DOMContentLoaded', () => {
  renderR98CategoriesBar();
  renderR98Menu();
  updateR98CartBadge();
  const searchInput = document.getElementById('r98-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => renderR98Menu(e.target.value));
  }
});

function renderR98SidebarCart() {
  const box = document.getElementById('r98-cart-items');
  const totalEl = document.getElementById('r98-cart-total');
  if (!box || !totalEl) return;
  const cart = getUnifiedCart();
  const total = cart.reduce((s, item) => s + (Number(item.product?.price) || 0) * (Number(item.qty) || 1), 0);
  totalEl.textContent = `${total} ج.م`;
  if (!cart.length) {
    box.innerHTML = '<p class="text-slate-400 text-center py-6">السلة فارغة</p>';
    return;
  }
  box.innerHTML = cart.map(item => `
    <div class="flex items-center justify-between bg-red-50/70 border border-red-100 rounded-xl p-2 gap-1.5">
      <div class="min-w-0">
        <div class="font-extrabold text-slate-900 truncate">${item.product?.name || ''}</div>
        <div class="text-[10px] text-red-800 font-bold">${item.storeName || R98_STORE_NAME} • ${item.product?.price || 0} ج.م</div>
      </div>
      <span class="bg-red-900 text-white text-[10px] font-black px-2 py-0.5 rounded-full shrink-0">${item.qty || 1}</span>
    </div>
  `).join('');
}

const __origSaveUnifiedCart = typeof saveUnifiedCart === 'function' ? saveUnifiedCart : null;
if (__origSaveUnifiedCart) {
  window.saveUnifiedCart = function(cart) {
    __origSaveUnifiedCart(cart);
    renderR98SidebarCart();
  };
}
document.addEventListener('DOMContentLoaded', () => setTimeout(renderR98SidebarCart, 50));

// =========================================================
// تخصيص صورة أي منتج في مطعم الـ 98 (رابط أو رفع من الجهاز) + إعادة التوجيه
// =========================================================
(function r98ImageSupport() {
  const IMG_MAP_KEY = 'yalla_sina_r98_custom_images';
  function getCustomImages() {
    try { return JSON.parse(localStorage.getItem(IMG_MAP_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveCustomImage(productId, dataUrl) {
    const map = getCustomImages();
    map[productId] = dataUrl;
    try { localStorage.setItem(IMG_MAP_KEY, JSON.stringify(map)); } catch (e) {}
  }

  window.setR98ProductImage = function(productId, inputOrUrl) {
    if (typeof inputOrUrl === 'string') {
      saveCustomImage(productId, inputOrUrl.trim());
      if (typeof renderR98Menu === 'function') renderR98Menu(document.getElementById('r98-search')?.value || '');
      return;
    }
    const file = inputOrUrl && inputOrUrl.files && inputOrUrl.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      saveCustomImage(productId, String(ev.target.result || ''));
      if (typeof renderR98Menu === 'function') renderR98Menu(document.getElementById('r98-search')?.value || '');
      if (typeof showR98Toast === 'function') showR98Toast('تم تحديث صورة المنتج');
    };
    reader.readAsDataURL(file);
  };

  window.routeToYallaSinaStore = function(storeId) {
    const map = { store_98: 'restaurant98.html', store_hadeer: 'hadeer.html' };
    window.location.href = map[storeId] || 'index.html';
  };

  const origRender = typeof renderR98Menu === 'function' ? renderR98Menu : null;
  if (origRender) {
    window.renderR98Menu = function(q) {
      origRender.apply(this, arguments);
      const customMap = getCustomImages();
      const container = document.getElementById('r98-menu-container');
      if (!container) return;
      container.querySelectorAll('img[alt]').forEach(img => {
        const card = img.closest('.r98-card-sea');
        const btn = card && card.querySelector('button[onclick^="addR98ToCart"]');
        const match = btn && btn.getAttribute('onclick').match(/addR98ToCart\('([^']+)'\)/);
        if (match && customMap[match[1]]) {
          img.src = customMap[match[1]];
        }
      });
    };
  }
})();

// =========================================================
// نظام أكواد الخصم (يلا سينا) - الأدمن + التحقق في السلة الموحدة + عد تنازلي + سجل العملاء
// =========================================================
(function yallaSinaPromoSystem() {
  const PROMO_KEY = 'yalla_sina_promo_codes_v1';
  const PROMO_REDEMPTIONS_KEY = 'yalla_sina_promo_redemptions_v1';
  const APPLIED_PROMO_KEY = 'yalla_sina_applied_promo_v1';

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function getPromos() {
    const list = loadJson(PROMO_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function savePromos(list) {
    saveJson(PROMO_KEY, list);
  }

  function getRedemptions() {
    const list = loadJson(PROMO_REDEMPTIONS_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function saveRedemptions(list) {
    saveJson(PROMO_REDEMPTIONS_KEY, list);
  }

  function getAppliedPromo() {
    return loadJson(APPLIED_PROMO_KEY, null);
  }

  function setAppliedPromo(val) {
    if (val) saveJson(APPLIED_PROMO_KEY, val);
    else {
      try { localStorage.removeItem(APPLIED_PROMO_KEY); } catch (e) {}
    }
  }

  function normalizeCode(code) {
    return String(code || '').trim().toUpperCase();
  }

  function getRemainingMs(promo) {
    if (!promo || !promo.expiresAt) return null;
    const diff = Number(promo.expiresAt) - Date.now();
    return Math.max(0, diff);
  }

  function formatCountdown(ms) {
    if (ms === null || ms === undefined) return 'بدون مؤقت';
    if (ms <= 0) return 'منتهي';
    const totalSec = Math.floor(ms / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    if (days > 0) return `${days}ي ${pad(hours)}:${pad(mins)}:${pad(secs)}`;
    return `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
  }

  function isPromoUsable(promo) {
    if (!promo || promo.active === false) return { ok: false, reason: 'الكود غير مفعل' };
    const maxUses = Math.max(1, Number(promo.maxUses) || 1);
    const usedCount = Number(promo.usedCount) || 0;
    if (usedCount >= maxUses) return { ok: false, reason: 'انتهى الحد الأقصى لاستخدام الكود' };
    const rem = getRemainingMs(promo);
    if (rem !== null && rem <= 0) return { ok: false, reason: 'انتهى وقت الكود' };
    return { ok: true, reason: '' };
  }

  function calcCartSubtotal() {
    try {
      const raw = localStorage.getItem('yalla_sina_unified_cart');
      const cart = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(cart)) return 0;
      return cart.reduce((sum, item) => {
        const price = Number(item?.product?.price) || 0;
        const qty = Number(item?.qty) || 1;
        return sum + price * qty;
      }, 0);
    } catch (e) {
      return 0;
    }
  }

  function computeDiscountAmount(promo, subtotal) {
    if (!promo || subtotal <= 0) return 0;
    const pct = Math.max(0, Math.min(100, Number(promo.discountPercent) || 0));
    const maxCap = Number(promo.maxDiscountCap) || 0;
    let amount = (subtotal * pct) / 100;
    if (maxCap > 0) amount = Math.min(amount, maxCap);
    amount = Math.min(amount, subtotal);
    return Math.round(amount * 100) / 100;
  }

  // واجهة الأدمن: إنشاء / تفعيل / حذف / عرض العداد / سجل العملاء
  window.ysCreatePromoCode = function(opts) {
    const code = normalizeCode(opts?.code);
    if (!code) return { ok: false, error: 'اكتب الكود أولاً' };
    const discountPercent = Math.max(1, Math.min(100, Number(opts?.discountPercent) || 10));
    const maxUses = Math.max(1, parseInt(opts?.maxUses, 10) || 1);
    const maxDiscountCap = Math.max(0, Number(opts?.maxDiscountCap) || 0);
    const durationMinutes = Math.max(0, Number(opts?.durationMinutes) || 0);
    const expiresAt = durationMinutes > 0 ? Date.now() + durationMinutes * 60000 : null;

    const list = getPromos().filter(p => normalizeCode(p.code) !== code);
    list.unshift({
      id: 'promo_' + Date.now(),
      code,
      discountPercent,
      maxUses,
      usedCount: 0,
      maxDiscountCap,
      active: true,
      createdAt: Date.now(),
      expiresAt,
      claimedBy: null
    });
    savePromos(list);
    renderPromoUI();
    return { ok: true };
  };

  window.ysTogglePromoCode = function(code) {
    const target = normalizeCode(code);
    const list = getPromos().map(p => {
      if (normalizeCode(p.code) === target) {
        return Object.assign({}, p, { active: p.active === false ? true : false });
      }
      return p;
    });
    savePromos(list);
    const applied = getAppliedPromo();
    if (applied && normalizeCode(applied.code) === target) {
      const updated = list.find(p => normalizeCode(p.code) === target);
      if (!updated || updated.active === false) setAppliedPromo(null);
    }
    renderPromoUI();
  };

  window.ysDeletePromoCode = function(code) {
    const target = normalizeCode(code);
    const list = getPromos().filter(p => normalizeCode(p.code) !== target);
    savePromos(list);
    const applied = getAppliedPromo();
    if (applied && normalizeCode(applied.code) === target) setAppliedPromo(null);
    renderPromoUI();
  };

  // التحقق في السلة الموحدة (عملية شراء واحدة)
  window.ysVerifyCartPromoCode = function(inputCode) {
    const code = normalizeCode(inputCode);
    const feedback = document.getElementById('ys-promo-feedback');
    const list = getPromos();
    const promo = list.find(p => normalizeCode(p.code) === code);
    const check = isPromoUsable(promo);

    if (!check.ok) {
      if (feedback) {
        feedback.textContent = 'خك يبابا كخ';
        feedback.className = 'text-xs font-black text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2 mt-2';
      }
      return { ok: false };
    }

    const subtotal = calcCartSubtotal();
    const discountAmount = computeDiscountAmount(promo, subtotal);
    setAppliedPromo({
      code: promo.code,
      discountPercent: promo.discountPercent,
      maxDiscountCap: promo.maxDiscountCap || 0,
      discountAmount,
      verifiedAt: Date.now()
    });
    renderPromoUI();
    return { ok: true, discountAmount };
  };

  // استهلاك الكود عند إتمام الطلب وتسجيل اسم/هاتف العميل للأدمن
  window.ysConsumePromoOnOrder = function(customerInfo) {
    const applied = getAppliedPromo();
    if (!applied) return null;
    const code = normalizeCode(applied.code);
    const list = getPromos();
    const idx = list.findIndex(p => normalizeCode(p.code) === code);
    if (idx === -1) {
      setAppliedPromo(null);
      return null;
    }

    const promo = list[idx];
    const check = isPromoUsable(promo);
    if (!check.ok) {
      setAppliedPromo(null);
      renderPromoUI();
      return null;
    }

    const subtotal = calcCartSubtotal();
    const discountAmount = computeDiscountAmount(promo, subtotal);
    const customerName = String(customerInfo?.name || customerInfo?.customerName || 'عميل').trim();
    const customerPhone = String(customerInfo?.phone || customerInfo?.customerPhone || '').trim();
    const customerZone = String(customerInfo?.zone || customerInfo?.address || '').trim();

    promo.usedCount = (Number(promo.usedCount) || 0) + 1;
    promo.claimedBy = { name: customerName, phone: customerPhone, zone: customerZone, at: Date.now() };
    if (promo.usedCount >= (Number(promo.maxUses) || 1)) {
      promo.active = false;
    }
    list[idx] = promo;
    savePromos(list);

    const redemptions = getRedemptions();
    redemptions.unshift({
      id: 'red_' + Date.now(),
      code: promo.code,
      discountPercent: promo.discountPercent,
      discountAmount,
      customerName,
      customerPhone,
      customerZone,
      usedAt: Date.now()
    });
    saveRedemptions(redemptions);

    setAppliedPromo(null);
    renderPromoUI();
    return { code: promo.code, discountPercent: promo.discountPercent, discountAmount, customerName, customerPhone };
  };

  function findCartContainer() {
    return (
      document.getElementById('unified-cart-section') ||
      document.getElementById('r98-cart-items')?.closest('aside') ||
      document.getElementById('hd-cart-items')?.closest('aside') ||
      document.querySelector('[id*="cart"]')
    );
  }

  function findAdminContainer() {
    return (
      document.getElementById('admin-view') ||
      document.getElementById('admin-panel') ||
      document.querySelector('[data-view="admin"]') ||
      null
    );
  }

  function ensurePromoCartWidget() {
    const host = findCartContainer();
    if (!host || document.getElementById('ys-promo-cart-box')) return;
    const box = document.createElement('div');
    box.id = 'ys-promo-cart-box';
    box.className = 'mt-3 p-3 rounded-2xl bg-amber-50/90 border border-amber-300 space-y-2';
    box.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="text-xs font-black text-amber-950">كود الخصم (عملية شراء واحدة)</span>
        <span id="ys-promo-applied-badge" class="hidden text-[11px] font-black bg-emerald-600 text-white px-2.5 py-0.5 rounded-full">تم التحقق</span>
      </div>
      <div id="ys-promo-input-row" class="flex items-center gap-2">
        <input id="ys-promo-input" type="text" placeholder="أدخل كود الخصم" class="flex-1 bg-white border border-amber-300 rounded-xl px-3 py-2 text-xs font-extrabold uppercase outline-none" />
        <button id="ys-promo-verify-btn" type="button" onclick="ysVerifyCartPromoCode(document.getElementById('ys-promo-input')?.value)" class="bg-slate-900 hover:bg-slate-800 text-white text-xs font-black px-3.5 py-2 rounded-xl shrink-0">تحقق</button>
      </div>
      <div id="ys-promo-summary" class="hidden text-xs font-extrabold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 flex items-center justify-between">
        <span id="ys-promo-summary-text"></span>
        <span id="ys-promo-timer" class="font-mono text-[11px] text-amber-900"></span>
      </div>
      <div id="ys-promo-feedback" class="hidden"></div>
    `;
    host.appendChild(box);
  }

  function ensurePromoAdminWidget() {
    const adminHost = findAdminContainer();
    if (!adminHost || document.getElementById('ys-promo-admin-box')) return;
    const box = document.createElement('section');
    box.id = 'ys-promo-admin-box';
    box.className = 'mt-6 p-4 rounded-2xl bg-white border-2 border-slate-200 shadow-sm space-y-4';
    box.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 border-b pb-2.5">
        <h3 class="text-sm sm:text-base font-black text-slate-900">إدارة أكواد الخصم والعد التنازلي وسجل العملاء</h3>
        <span class="text-[11px] font-bold text-slate-500">يُستهلك الكود في عملية شراء واحدة ويظهر العميل هنا</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        <input id="ys-adm-promo-code" type="text" placeholder="الكود (مثال: SINA20)" class="border rounded-xl px-3 py-2 text-xs font-extrabold uppercase" />
        <input id="ys-adm-promo-pct" type="number" min="1" max="100" value="15" placeholder="النسبة %" class="border rounded-xl px-3 py-2 text-xs font-bold" />
        <input id="ys-adm-promo-max" type="number" min="1" value="1" placeholder="الحد الأقصى للاستخدام" class="border rounded-xl px-3 py-2 text-xs font-bold" />
        <input id="ys-adm-promo-mins" type="number" min="0" value="60" placeholder="المدة بالدقائق (0 = بلا وقت)" class="border rounded-xl px-3 py-2 text-xs font-bold" />
        <button type="button" onclick="ysCreatePromoCode({
          code: document.getElementById('ys-adm-promo-code')?.value,
          discountPercent: document.getElementById('ys-adm-promo-pct')?.value,
          maxUses: document.getElementById('ys-adm-promo-max')?.value,
          durationMinutes: document.getElementById('ys-adm-promo-mins')?.value
        })" class="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black px-3 py-2 rounded-xl">إضافة كود</button>
      </div>
      <div id="ys-adm-promo-list" class="space-y-2"></div>
      <div class="pt-3 border-t space-y-2">
        <h4 class="text-xs sm:text-sm font-black text-slate-900">العملاء الذين طلبوا بأكواد خصم</h4>
        <div id="ys-adm-promo-customers" class="space-y-1.5 text-xs"></div>
      </div>
    `;
    adminHost.appendChild(box);
  }

  function renderPromoUI() {
    ensurePromoCartWidget();
    ensurePromoAdminWidget();

    const applied = getAppliedPromo();
    const list = getPromos();
    const inputRow = document.getElementById('ys-promo-input-row');
    const badge = document.getElementById('ys-promo-applied-badge');
    const summary = document.getElementById('ys-promo-summary');
    const summaryText = document.getElementById('ys-promo-summary-text');
    const timerEl = document.getElementById('ys-promo-timer');
    const feedback = document.getElementById('ys-promo-feedback');

    if (applied) {
      const promo = list.find(p => normalizeCode(p.code) === normalizeCode(applied.code));
      const check = isPromoUsable(promo);
      if (!check.ok) {
        setAppliedPromo(null);
      } else {
        const subtotal = calcCartSubtotal();
        const discount = computeDiscountAmount(promo, subtotal);
        if (inputRow) inputRow.classList.add('hidden');
        if (badge) badge.classList.remove('hidden');
        if (summary) summary.classList.remove('hidden');
        if (summaryText) summaryText.textContent = `تم التحقق (${promo.code}) — خصم ${promo.discountPercent}% (${discount} ج.م)`;
        if (timerEl) timerEl.textContent = formatCountdown(getRemainingMs(promo));
        if (feedback) feedback.classList.add('hidden');
      }
    } else {
      if (inputRow) inputRow.classList.remove('hidden');
      if (badge) badge.classList.add('hidden');
      if (summary) summary.classList.add('hidden');
    }

    const listEl = document.getElementById('ys-adm-promo-list');
    if (listEl) {
      if (!list.length) {
        listEl.innerHTML = '<p class="text-xs text-slate-400">لا توجد أكواد خصم مضافة بعد.</p>';
      } else {
        listEl.innerHTML = list.map(p => {
          const rem = getRemainingMs(p);
          const statusLabel = p.active === false ? 'موقوف/منتهي' : 'مفعّل';
          const statusClass = p.active === false ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800';
          const claimed = p.claimedBy ? `آخر عميل: ${p.claimedBy.name} (${p.claimedBy.phone || 'بدون رقم'})` : 'لم يُطلب بعد';
          return `
            <div class="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border text-xs">
              <div class="space-y-0.5">
                <div class="font-black text-slate-900">${p.code} <span class="text-amber-700">(${p.discountPercent}%)</span> <span class="px-2 py-0.5 rounded-full text-[10px] ${statusClass}">${statusLabel}</span></div>
                <div class="text-[11px] text-slate-600">الاستخدام: ${p.usedCount || 0} / ${p.maxUses || 1} • العد التنازلي: <span class="font-mono font-bold text-red-700">${formatCountdown(rem)}</span> • ${claimed}</div>
              </div>
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="ysTogglePromoCode('${p.code}')" class="px-2.5 py-1 rounded-lg bg-amber-500 text-white font-bold">${p.active === false ? 'تفعيل' : 'إيقاف'}</button>
                <button type="button" onclick="ysDeletePromoCode('${p.code}')" class="px-2.5 py-1 rounded-lg bg-red-600 text-white font-bold">حذف</button>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    const custEl = document.getElementById('ys-adm-promo-customers');
    if (custEl) {
      const redemptions = getRedemptions();
      if (!redemptions.length) {
        custEl.innerHTML = '<p class="text-slate-400">لا يوجد عملاء استخدموا أكواد خصم حتى الآن.</p>';
      } else {
        custEl.innerHTML = redemptions.map(r => `
          <div class="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-emerald-50/70 border border-emerald-200">
            <span class="font-extrabold text-slate-900">${r.customerName} ${r.customerPhone ? '(' + r.customerPhone + ')' : ''}</span>
            <span class="font-bold text-emerald-900">كود ${r.code} • خصم ${r.discountAmount} ج.م</span>
          </div>
        `).join('');
      }
    }
  }

  // Hook into order submission forms/functions to record customer + consume promo once
  function hookOrderSubmission() {
    document.addEventListener('submit', function(ev) {
      const form = ev.target;
      if (!form || !form.id) return;
      if (/order|checkout|submit/i.test(form.id)) {
        const name = form.querySelector('[name*="name"], [id*="name"]')?.value || '';
        const phone = form.querySelector('[name*="phone"], [id*="phone"]')?.value || '';
        const zone = form.querySelector('[name*="zone"], [id*="zone"], [name*="address"], [id*="address"]')?.value || '';
        window.ysConsumePromoOnOrder({ name, phone, zone });
      }
    }, true);
  }

  setInterval(() => {
    const list = getPromos();
    let changed = false;
    list.forEach(p => {
      if (p.active !== false && p.expiresAt && Date.now() >= Number(p.expiresAt)) {
        p.active = false;
        changed = true;
      }
    });
    if (changed) savePromos(list);
    renderPromoUI();
  }, 1000);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      hookOrderSubmission();
      setTimeout(renderPromoUI, 250);
    });
  } else {
    hookOrderSubmission();
    setTimeout(renderPromoUI, 250);
  }
})();

// =========================================================
// لوحة صاحب محل مطعم الـ 98 (تعديل الأسعار + إخفاء/إظهار المنتجات + بدون قيود كمية)
// =========================================================
(function r98OwnerPortal() {
  const OVR_KEY = 'yalla_sina_owner_overrides_v1';
  const STORE_ID = 'store_98';
  const AUTH_KEY = 'ys_owner_auth_store_98';

  function getOvr() {
    try {
      const all = JSON.parse(localStorage.getItem(OVR_KEY) || '{}');
      return all[STORE_ID] || { prices: {}, hidden: {} };
    } catch (e) {
      return { prices: {}, hidden: {} };
    }
  }

  function saveOvr(productId, patch) {
    let all = {};
    try { all = JSON.parse(localStorage.getItem(OVR_KEY) || '{}'); } catch (e) { all = {}; }
    if (!all[STORE_ID]) all[STORE_ID] = { prices: {}, hidden: {} };
    if (typeof patch.price === 'number' && !Number.isNaN(patch.price)) {
      all[STORE_ID].prices[productId] = patch.price;
    }
    if (typeof patch.hidden === 'boolean') {
      all[STORE_ID].hidden[productId] = patch.hidden;
    }
    try { localStorage.setItem(OVR_KEY, JSON.stringify(all)); } catch (e) {}
  }

  function syncProductPricesInMemory() {
    if (typeof R98_PRODUCTS === 'undefined' || !Array.isArray(R98_PRODUCTS)) return;
    const ovr = getOvr();
    R98_PRODUCTS.forEach(p => {
      if (ovr.prices && ovr.prices[p.id] !== undefined) {
        p.price = Number(ovr.prices[p.id]);
      }
      p.stock = 999999;
      p.hidden = Boolean(ovr.hidden && ovr.hidden[p.id]);
    });
  }

  window.openR98OwnerModal = function() {
    syncProductPricesInMemory();
    const modal = document.getElementById('r98-owner-modal');
    if (modal) modal.classList.remove('hidden');
    const isAuthed = sessionStorage.getItem(AUTH_KEY) === '1';
    document.getElementById('r98-owner-login-box')?.classList.toggle('hidden', isAuthed);
    document.getElementById('r98-owner-panel-box')?.classList.toggle('hidden', !isAuthed);
    if (isAuthed) window.renderR98OwnerList('');
  };

  window.closeR98OwnerModal = function() {
    document.getElementById('r98-owner-modal')?.classList.add('hidden');
  };

  window.submitR98OwnerLogin = function() {
    const u = (document.getElementById('r98-owner-user')?.value || '').trim();
    const p = (document.getElementById('r98-owner-pass')?.value || '').trim();
    const err = document.getElementById('r98-owner-login-err');
    if (u === 'store98' && p === '98') {
      sessionStorage.setItem(AUTH_KEY, '1');
      if (err) err.classList.add('hidden');
      document.getElementById('r98-owner-login-box')?.classList.add('hidden');
      document.getElementById('r98-owner-panel-box')?.classList.remove('hidden');
      window.renderR98OwnerList('');
    } else if (err) {
      err.classList.remove('hidden');
    }
  };

  window.logoutR98Owner = function() {
    sessionStorage.removeItem(AUTH_KEY);
    document.getElementById('r98-owner-login-box')?.classList.remove('hidden');
    document.getElementById('r98-owner-panel-box')?.classList.add('hidden');
  };

  window.saveR98OwnerPrice = function(productId) {
    const input = document.getElementById('r98-ovr-price-' + productId);
    const val = Number(input?.value);
    if (Number.isNaN(val) || val < 0) return;
    saveOvr(productId, { price: val });
    syncProductPricesInMemory();
    if (typeof renderR98Menu === 'function') renderR98Menu(document.getElementById('r98-search')?.value || '');
    if (typeof showR98Toast === 'function') showR98Toast('تم تحديث السعر بنجاح');
  };

  window.toggleR98OwnerHide = function(productId, hideNow) {
    saveOvr(productId, { hidden: Boolean(hideNow) });
    syncProductPricesInMemory();
    window.renderR98OwnerList(document.getElementById('r98-owner-search')?.value || '');
    if (typeof renderR98Menu === 'function') renderR98Menu(document.getElementById('r98-search')?.value || '');
    if (typeof showR98Toast === 'function') showR98Toast(hideNow ? 'تم إخفاء المنتج' : 'تم إظهار المنتج');
  };

  window.renderR98OwnerList = function(q = '') {
    syncProductPricesInMemory();
    const box = document.getElementById('r98-owner-products-list');
    if (!box || typeof R98_PRODUCTS === 'undefined') return;
    const term = String(q || '').trim().toLowerCase();
    const items = R98_PRODUCTS.filter(p => !term || p.name.toLowerCase().includes(term) || (p.section || '').toLowerCase().includes(term));
    box.innerHTML = items.map(p => `
      <div class="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl border ${p.hidden ? 'bg-slate-100 border-slate-300 opacity-75' : 'bg-red-50/40 border-red-100'} text-xs">
        <div class="min-w-[140px]">
          <div class="font-black text-slate-900">${p.name} ${p.hidden ? '<span class="text-[10px] bg-slate-700 text-white px-1.5 py-0.5 rounded">مخفي</span>' : ''}</div>
          <div class="text-[10px] text-slate-500 font-bold">${p.section || 'عام'}</div>
        </div>
        <div class="flex items-center gap-1.5">
          <input id="r98-ovr-price-${p.id}" type="number" min="0" value="${p.price}" class="w-20 border rounded-lg px-2 py-1 text-xs font-black text-center bg-white" />
          <button type="button" onclick="saveR98OwnerPrice('${p.id}')" class="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-2.5 py-1 rounded-lg">حفظ</button>
          <button type="button" onclick="toggleR98OwnerHide('${p.id}', ${!p.hidden})" class="${p.hidden ? 'bg-amber-600' : 'bg-red-700'} text-white font-bold px-2.5 py-1 rounded-lg">${p.hidden ? 'إظهار' : 'إخفاء'}</button>
        </div>
      </div>
    `).join('');
  };

  // Override renderR98Menu to always apply owner price & hide overrides
  const __origRenderR98 = typeof renderR98Menu === 'function' ? renderR98Menu : null;
  if (__origRenderR98) {
    window.renderR98Menu = function(query) {
      syncProductPricesInMemory();
      const backup = Array.isArray(R98_PRODUCTS) ? R98_PRODUCTS.slice() : [];
      const visible = backup.filter(p => !p.hidden);
      // Temporarily filter R98_PRODUCTS in place during render
      R98_PRODUCTS.length = 0;
      visible.forEach(p => R98_PRODUCTS.push(p));
      try {
        __origRenderR98.apply(this, arguments);
      } finally {
        R98_PRODUCTS.length = 0;
        backup.forEach(p => R98_PRODUCTS.push(p));
      }
    };
  }

  window.addEventListener('DOMContentLoaded', () => {
    syncProductPricesInMemory();
    if (typeof renderR98Menu === 'function') renderR98Menu(document.getElementById('r98-search')?.value || '');
  });
})();

// =========================================================
// جسر المزامنة الشامل v15 (يلا سينا + مطعم الـ 98 + مخبز الهدير)
// 1) وصول أوردرات 98 والهدير للسلة الموحدة في index.html
// 2) قراءة السلة والأوردرات في index.html بدون فقدان
// 3) فصل كل محل على حدة وحساب نسب 2% و 3% بدقة لصاحب المحل
// =========================================================
(function yallaSinaSyncBridgeV15() {
  const DB_KEY = 'abuzneima_v8_fairouz_db';
  const CART_KEY = 'yalla_sina_unified_cart';

  function normalizeStoreId(storeId, storeName) {
    const id = String(storeId || '').trim();
    const name = String(storeName || '').trim();
    if (id === 'store_98' || name.includes('98')) return 'store_98';
    if (id === 'store_hadeer' || name.includes('الهدير')) return 'store_hadeer';
    return id || name;
  }

  function readCartSafe() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) return [];
      return arr.map(it => {
        const sid = normalizeStoreId(it.storeId, it.storeName);
        return Object.assign({}, it, {
          storeId: sid,
          storeName: sid === 'store_98' ? 'مطعم الـ 98' : (sid === 'store_hadeer' ? 'مخبز وحلواني الهدير' : (it.storeName || '')),
          qty: Math.max(1, Number(it.qty) || 1),
          product: Object.assign({}, it.product || {}, {
            price: Number(it.product?.price) || 0,
            stock: 999999
          })
        });
      });
    } catch (e) {
      return [];
    }
  }

  function readDbSafe() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== 'object') return { stores: [], orders: [] };
      if (!Array.isArray(parsed.stores)) parsed.stores = [];
      if (!Array.isArray(parsed.orders)) parsed.orders = [];
      return parsed;
    } catch (e) {
      return { stores: [], orders: [] };
    }
  }

  window.ysGetStoreOrdersAndCommissions = function(storeId, storeName) {
    const targetId = normalizeStoreId(storeId, storeName);
    const dbObj = readDbSafe();
    const orders = (dbObj.orders || []).filter(ord => {
      const items = Array.isArray(ord.items) ? ord.items : [];
      const ordStoreId = normalizeStoreId(ord.storeId, ord.storeName);
      return ordStoreId === targetId || items.some(it => normalizeStoreId(it.storeId, it.storeName) === targetId);
    });

    const totals = orders.reduce((acc, ord) => {
      const items = Array.isArray(ord.items) ? ord.items : [];
      const mine = items.filter(it => normalizeStoreId(it.storeId, it.storeName) === targetId);
      const storeSubtotal = mine.length
        ? mine.reduce((s, it) => s + (Number(it.product?.price ?? it.price) || 0) * (Number(it.qty) || 1), 0)
        : (Number(ord.subtotal ?? ord.total) || 0);
      acc.ordersCount += 1;
      acc.grossSales += storeSubtotal;
      acc.fee2Percent += +(storeSubtotal * 0.02).toFixed(2);
      acc.fee3Percent += +(storeSubtotal * 0.03).toFixed(2);
      return acc;
    }, { ordersCount: 0, grossSales: 0, fee2Percent: 0, fee3Percent: 0 });

    return { orders, totals };
  };

  function syncViewsOnReturn() {
    const cart = readCartSafe();
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
    const dbObj = readDbSafe();
    if (typeof db !== 'undefined' && db) {
      db.stores = dbObj.stores;
      db.orders = dbObj.orders;
    }
    if (typeof unifiedCart !== 'undefined' && Array.isArray(unifiedCart)) {
      unifiedCart.length = 0;
      cart.forEach(item => unifiedCart.push(item));
    }
    if (typeof renderUnifiedCart === 'function') renderUnifiedCart();
    if (typeof renderAllViews === 'function') renderAllViews();
    if (typeof updateR98CartBadge === 'function') updateR98CartBadge();
    if (typeof renderR98SidebarCart === 'function') renderR98SidebarCart();
    if (typeof updateHdCartUI === 'function') updateHdCartUI();
  }

  window.addEventListener('storage', (e) => {
    if (e.key === CART_KEY || e.key === DB_KEY) syncViewsOnReturn();
  });
  window.addEventListener('pageshow', syncViewsOnReturn);
  document.addEventListener('DOMContentLoaded', () => setTimeout(syncViewsOnReturn, 150));
})();

window.renderR98OwnerOrders = function() {
  if (typeof window.ysGetStoreOrdersAndCommissions !== 'function') return;
  const { orders, totals } = window.ysGetStoreOrdersAndCommissions('store_98', 'مطعم الـ 98');
  const statsEl = document.getElementById('r98-owner-orders-box-stats');
  const listEl = document.getElementById('r98-owner-orders-box-list');
  if (statsEl) {
    statsEl.innerHTML = `
      <div class="bg-white p-2 rounded-xl border">الطلبات<br><span class="text-red-900 font-black">${totals.ordersCount}</span></div>
      <div class="bg-white p-2 rounded-xl border">المبيعات<br><span class="text-emerald-800 font-black">${totals.grossSales} ج</span></div>
      <div class="bg-white p-2 rounded-xl border">نسبة 2%<br><span class="text-amber-800 font-black">${totals.fee2Percent} ج</span></div>
      <div class="bg-white p-2 rounded-xl border">نسبة 3%<br><span class="text-red-800 font-black">${totals.fee3Percent} ج</span></div>
    `;
  }
  if (listEl) {
    listEl.innerHTML = orders.length
      ? orders.map(o => `<div class="bg-white p-2 rounded-xl border flex justify-between"><span>#${o.id || ''} — ${o.customerName || 'عميل'}<br><b>${ysMerchantDeliveryStatus(o, 'store_98')}</b>${o.status === 'in_delivery' && !(o.storeBreakdowns || []).find(b=>b.storeId==='store_98')?.handoffConfirmedAt ? `<button type="button" onclick="ysConfirmOwnerHandoff('store_98','${o.id}')" class="bg-blue-700 text-white rounded px-2 py-1 text-[10px] mt-1">تأكيد تسليم الطلب للطيار</button>` : ''}</span><span class="font-black">${o.total || o.subtotal || o.totalAmount || 0} ج</span></div>`).join('')
      : '<p class="text-slate-400 text-center py-2">لا توجد أوردرات مسجلة لمطعم الـ 98 بعد.</p>';
  }
};


// Additional owner products in local testing storage. Server synchronization required before launch.
(function ownerExtraProducts() {
  const KEY = 'ys_extra_products_98';
  const AUTH = 'ys_owner_auth_store_98';
  const list = R98_PRODUCTS;
  function read() { try { const a=JSON.parse(localStorage.getItem(KEY)||'[]'); return Array.isArray(a)?a:[]; } catch(e){return [];} }
  const known = new Set(list.map(p=>p.id));
  for(const item of read()) {if(item && !known.has(item.id) && Number.isFinite(Number(item.price)) && Number(item.price)>0) list.push(item);}
  window.ysAddOwnerProduct_r98 = function() {
    if(sessionStorage.getItem(AUTH)!=='1') {alert('يجب تسجيل الدخول لصاحب المحل');return;}
    const stem = 'r98-new-';
    const name=document.getElementById(stem+'name')?.value.trim();
    const section=document.getElementById(stem+'section')?.value.trim()||'وجبات';
    const price=Number(document.getElementById(stem+'price')?.value);
    if(!name||name.length>90||!Number.isFinite(price)||price<=0||price>100000) {alert('اكتب اسم منتج وسعر صحيح أكبر من الصفر');return;}
    const product={id:'r98_custom_'+Date.now(),name,section,price:Math.round(price*100)/100,stock:999999,desc:'منتج جديد'};
    list.push(product);localStorage.setItem(KEY,JSON.stringify(read().concat([product])));
    if(typeof window.renderR98OwnerList==='function')window.renderR98OwnerList('');
    if(typeof window.renderR98Menu==='function')window.renderR98Menu('');
    alert('تمت إضافة المنتج محليًا. لم يتم نشره تلقائيًا لكل العملاء.');
  };
})();


// Merchant handoff state mirrors the shared order lifecycle without treating pilot acceptance as delivery.
function ysMerchantDeliveryStatus(order, storeId) {
  const br=(order.storeBreakdowns||[]).find(b=>b.storeId===storeId);
  if(br && ['cancelled','rejected'].includes(br.shopStatus)) return 'تم إلغاء أو رفض طلب هذا المحل';
  if(order.status==='delivered') return 'تم التوصيل للعميل';
  if(order.status==='in_delivery') return 'الطيار '+String(order.driverName||'')+' قبل الطلب'+(br?.handoffConfirmedAt?'، وتم تأكيد تسليمه من المحل':'، في انتظار تأكيد تسليمه من المحل');
  return ({pending:'بانتظار قبول المحل',preparing:'قيد التجهيز',ready:'جاهز، في انتظار الطيار'})[br?.shopStatus || order.status] || 'الحالة قيد المتابعة';
}
window.ysConfirmOwnerHandoff = function(storeId, orderId) {
  const authKey = 'ys_owner_auth_'+storeId;
  if(sessionStorage.getItem(authKey)!=='1') { alert('يجب دخول صاحب المحل أولًا'); return; }
  const key='abuzneima_v8_fairouz_db';let raw;
  try {raw=JSON.parse(localStorage.getItem(key)||'{}');}catch(e){alert('تعذر قراءة الطلب');return;}
  const order=raw.orders?.find(o=>o.id===orderId);
  const br=order?.storeBreakdowns?.find(b=>b.storeId===storeId);
  if(!br || !order.driverId || order.status!=='in_delivery' || br.shopStatus!=='ready') {alert('الطلب غير جاهز لتأكيد الاستلام');return;}
  if(!br.handoffConfirmedAt) {
    br.handoffConfirmedAt=new Date().toISOString();br.handoffDriverId=order.driverId;
    if(!Array.isArray(order.statusHistory))order.statusHistory=[];
    order.statusHistory.push({status:'in_delivery',actor:storeId,note:'صاحب المحل أكد تسليم الطلب للطيار',at:new Date().toLocaleString('ar-EG')});
    try{localStorage.setItem(key,JSON.stringify(raw));}catch(e){alert('تعذر حفظ التأكيد');return;}
  }
  alert('تم تسجيل التسليم للطيار');
  if(typeof window.renderR98OwnerOrders==='function' && storeId==='store_98') window.renderR98OwnerOrders();
  if(typeof window.renderHdOwnerOrders==='function' && storeId==='store_hadeer') window.renderHdOwnerOrders();
};
window.addEventListener('storage',ev=>{
  if(ev.key !== 'abuzneima_v8_fairouz_db') return;
  if('store_98'==='store_98' && typeof window.renderR98OwnerOrders==='function') window.renderR98OwnerOrders();
  if('store_98'==='store_hadeer' && typeof window.renderHdOwnerOrders==='function') window.renderHdOwnerOrders();
});
