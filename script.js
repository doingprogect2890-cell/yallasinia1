// =========================================================
// AUDIO & VOICE ENGINE
// =========================================================
let soundEnabled = true;
let audioCtx = null;
let hasSpokenWelcome = false;

function getAudioContext() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function toggleSoundSystem() {
  soundEnabled = !soundEnabled;
  const html = soundEnabled
    ? '<i class="fa-solid fa-volume-high"></i>'
    : '<i class="fa-solid fa-volume-xmark text-slate-400"></i>';
  if (document.getElementById('gateway-sound-btn')) document.getElementById('gateway-sound-btn').innerHTML = html;
  if (document.getElementById('header-sound-btn')) document.getElementById('header-sound-btn').innerHTML = html;
  if (soundEnabled) playWaterDropSound();
  showToast(soundEnabled ? 'تم تفعيل المؤثرات الصوتية' : 'تم كتم المؤثرات الصوتية');
}

function speakWelcomeAbuZneima(force = false) {
  if (!soundEnabled || (hasSpokenWelcome && !force)) return;
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance('مرحباً بك في يلا سينا أبوزنيمة');
      u.lang = 'ar-EG';
      u.onstart = () => { hasSpokenWelcome = true; };
      window.speechSynthesis.speak(u);
      if (window.speechSynthesis.speaking) hasSpokenWelcome = true;
    } catch (e) {}
  }
}

function setupWelcomeAutoplay() {
  speakWelcomeAbuZneima(false);
  const triggerOnce = () => {
    if (!hasSpokenWelcome) speakWelcomeAbuZneima(false);
    ['pointerdown', 'touchstart', 'click', 'keydown', 'scroll'].forEach(ev => {
      document.removeEventListener(ev, triggerOnce, true);
    });
  };
  ['pointerdown', 'touchstart', 'click', 'keydown', 'scroll'].forEach(ev => {
    document.addEventListener(ev, triggerOnce, { capture: true, passive: true });
  });
}

function playStarSparkleSound() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  [1046.5, 1318.5, 1568.0, 2093.0].forEach((freq, i) => {
    const t = ctx.currentTime + i * 0.065;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(0.1, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.35);
  });
  const icons = ['✨', '⭐', '🌟'];
  for (let i = 0; i < 10; i++) {
    const el = document.createElement('span');
    el.className = 'sparkle-particle text-xl';
    el.textContent = icons[i % icons.length];
    el.style.left = `${20 + Math.random() * 60}vw`;
    el.style.top = `${25 + Math.random() * 40}vh`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }
}

function playWaterDropSound() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(1180, now + 0.13);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.15, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.17);
}

function playOrderSuccessCheckSound() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  [[659.25, 0, 0.15], [880.0, 0.12, 0.4]].forEach(([f, d, dur]) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, now + d);
    gain.gain.setValueAtTime(0.001, now + d);
    gain.gain.exponentialRampToValueAtTime(0.14, now + d + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + d + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + d);
    osc.stop(now + d + dur + 0.02);
  });
}

function playErrorBuzzSound() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(160, now);
  gain.gain.setValueAtTime(0.07, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.24);
}

// =========================================================
// CONSTANTS, HELPERS & SEED DATA
// =========================================================
const ZONE_FEES = { hai1: 40, hai2: 30, industrial: 35, company_housing: 40, kilo9: 90, abu_rodeis: 100, tahel: 100 };
const ZONE_NAMES = { hai1: 'الحي الأول', hai2: 'الحي الثاني', industrial: 'المنطقة الصناعية', company_housing: 'مساكن الشركة', kilo9: 'كيلو 9', abu_rodeis: 'أبو رديس', tahel: 'تال' };
const CASH_ALLOWED_ZONES = ['hai1', 'hai2', 'company_housing'];
const HAI_SPLIT_LAT = 29.0480;
const COVERAGE_BOUNDS = { minLat: 28.95, maxLat: 29.15, minLng: 33.10, maxLng: 33.35 };
const ZONE_POLYGONS = {
  hai1: [
    [33.123880, 29.044112],
    [33.123814, 29.046604],
    [33.121087, 29.055599],
    [33.116207, 29.056444],
    [33.114459, 29.054051],
    [33.119520, 29.051835]
  ],
  industrial: [
    [33.114321, 29.054176],
    [33.109269, 29.056127],
    [33.110333, 29.057035],
    [33.113688, 29.057624]
  ],
  company_housing: [
    [33.096661, 29.048020],
    [33.118622, 29.039431],
    [33.122600, 29.044795],
    [33.120586, 29.049278],
    [33.099526, 29.051186]
  ],
  abu_rodeis: [
    [33.165649, 28.973960],
    [33.162558, 28.884420],
    [33.204947, 28.875729],
    [33.211728, 28.970614]
  ],
  kilo9: [
    [33.183195, 28.993745],
    [33.179530, 28.980412],
    [33.211941, 28.983098],
    [33.198557, 29.000179]
  ],
  tahel: [
    [33.061369, 29.166435],
    [33.091804, 29.152805],
    [33.103446, 29.156785],
    [33.075933, 29.181309]
  ]
};

function isPointInPolygon(lat, lng, polygonLngLat) {
  if (!Array.isArray(polygonLngLat) || polygonLngLat.length < 3) return false;
  let inside = false;
  for (let i = 0, j = polygonLngLat.length - 1; i < polygonLngLat.length; j = i++) {
    const xi = polygonLngLat[i][0], yi = polygonLngLat[i][1];
    const xj = polygonLngLat[j][0], yj = polygonLngLat[j][1];
    const intersect = ((yi > lat) !== (yj > lat)) &&
      (lng < ((xj - xi) * (lat - yi)) / ((yj - yi) || 1e-12) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function haversineDistanceMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestZone(lat, lng) {
  let bestZone = 'hai1';
  let minDist = Infinity;
  Object.entries(ZONE_POLYGONS).forEach(([zoneKey, poly]) => {
    const avgLat = poly.reduce((s, p) => s + p[1], 0) / poly.length;
    const avgLng = poly.reduce((s, p) => s + p[0], 0) / poly.length;
    const d = haversineDistanceMeters(lat, lng, avgLat, avgLng);
    if (d < minDist) {
      minDist = d;
      bestZone = zoneKey;
    }
  });
  return { zone: bestZone, distanceMeters: Math.round(minDist) };
}

const ORDER_LIFECYCLE_STEPS = ['pending', 'preparing', 'ready', 'in_delivery', 'delivered'];
const ORDER_STATUS_LABELS = {
  pending: 'جديد / بانتظار تأكيد التاجر',
  preparing: 'قيد التجهيز',
  ready: 'جاهز للاستلام / بانتظار مندوب',
  in_delivery: 'جاري التوصيل',
  delivered: 'تم التوصيل',
  cancelled: 'ملغي',
  rejected: 'مرفوض'
};
const ALLOWED_ORDER_TRANSITIONS = {
  pending: ['preparing', 'rejected', 'cancelled'],
  preparing: ['ready', 'rejected', 'cancelled'],
  ready: ['in_delivery', 'cancelled'],
  in_delivery: ['delivered', 'cancelled'],
  delivered: [],
  rejected: [],
  cancelled: []
};
const RECEIPT_STATUS_META = {
  not_required: { label: 'دفع عند الاستلام (لا يتطلب إيصال)', cls: 'bg-slate-100 text-slate-700' },
  pending_review: { label: 'إيصال قيد المراجعة', cls: 'bg-amber-100 text-amber-900 border border-amber-300' },
  approved: { label: 'إيصال مقبول ومطابق', cls: 'bg-emerald-100 text-emerald-800 border border-emerald-300' },
  rejected: { label: 'إيصال مرفوض', cls: 'bg-red-100 text-red-800 border border-red-300' }
};

function canTransitionOrder(fromStatus, toStatus) {
  return (ALLOWED_ORDER_TRANSITIONS[fromStatus] || []).includes(toStatus);
}

function appendOrderHistory(order, status, actor, note = '') {
  if (!order) return;
  if (!Array.isArray(order.statusHistory)) order.statusHistory = [];
  order.statusHistory.push({
    status,
    label: ORDER_STATUS_LABELS[status] || status,
    actor,
    note,
    at: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
  });
}

function checkCoverageZone(lat, lng) {
  if (lat === null || lng === null || Number.isNaN(lat) || Number.isNaN(lng)) {
    return { inCoverage: true, zone: selectedZone || 'hai2' };
  }
  for (const [zoneKey, poly] of Object.entries(ZONE_POLYGONS)) {
    if (isPointInPolygon(lat, lng, poly)) {
      return { inCoverage: true, zone: zoneKey };
    }
  }
  const inside = lat >= COVERAGE_BOUNDS.minLat && lat <= COVERAGE_BOUNDS.maxLat &&
                 lng >= COVERAGE_BOUNDS.minLng && lng <= COVERAGE_BOUNDS.maxLng;
  if (!inside) {
    return { inCoverage: false, zone: null };
  }
  const nearest = findNearestZone(lat, lng);
  return { inCoverage: true, zone: nearest.zone };
}

function computeReceiptFingerprint(dataUrl) {
  if (!dataUrl || typeof dataUrl !== 'string') return '';
  let hash = 5381;
  const step = Math.max(1, Math.floor(dataUrl.length / 400));
  for (let i = 0; i < dataUrl.length; i += step) {
    hash = ((hash << 5) + hash) + dataUrl.charCodeAt(i);
    hash |= 0;
  }
  return `rcpt_${dataUrl.length}_${Math.abs(hash)}`;
}

function parseArabicTimeToMinutes(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return null;
  const match = timeStr.trim().match(/^(\d{1,2})(?::(\d{1,2}))?\s*(ص|م|am|pm)?$/i);
  if (!match) return null;
  let hour = parseInt(match[1], 10);
  const minute = match[2] ? parseInt(match[2], 10) : 0;
  const period = (match[3] || '').toLowerCase();
  if (minute < 0 || minute > 59) return null;
  if (period === 'م' || period === 'pm') {
    if (hour < 12) hour += 12;
  } else if (period === 'ص' || period === 'am') {
    if (hour === 12) hour = 0;
  } else if (hour === 24) {
    hour = 0;
  }
  if (hour < 0 || hour > 23) return null;
  return hour * 60 + minute;
}

function getStoreScheduleStatus(store, nowDate = new Date()) {
  if (!store) return { isOpen: false, reason: 'المحل غير متاح' };
  if (store.manualOpenState === 'closed') return { isOpen: false, reason: 'مغلق يدوياً من صاحب المتجر حالياً' };
  if (store.manualOpenState === 'open') return { isOpen: true, reason: 'مفتوح يدوياً من صاحب المتجر الآن' };

  const openMins = parseArabicTimeToMinutes(store.openTime || '08:00 ص');
  const closeMins = parseArabicTimeToMinutes(store.closeTime || '12:00 ص');
  if (openMins === null || closeMins === null) return { isOpen: true, reason: 'ضمن مواعيد العمل' };

  const curMins = nowDate.getHours() * 60 + nowDate.getMinutes();
  if (openMins === closeMins) return { isOpen: true, reason: 'مفتوح 24 ساعة' };

  const within = openMins < closeMins
    ? (curMins >= openMins && curMins <= closeMins)
    : (curMins >= openMins || curMins <= closeMins);

  return {
    isOpen: within,
    reason: within
      ? `مفتوح (${store.openTime} - ${store.closeTime})`
      : `مغلق حالياً — خارج مواعيد العمل (${store.openTime} - ${store.closeTime})`
  };
}

function isStoreOrderableNow(store) {
  if (!store) return { ok: false, message: 'المحل غير موجود' };
  const sched = getStoreScheduleStatus(store);
  if (!sched.isOpen) {
    return {
      ok: false,
      message: `⛔ عذراً، (${store.name}) مغلق حالياً أو خارج مواعيد العمل (${store.openTime || '08:00 ص'} - ${store.closeTime || '12:00 ص'}) ولا يمكن استقبال طلبات الآن.`
    };
  }
  return { ok: true, message: '' };
}

function getStoreAverageRating(storeId) {
  const list = (db.reviews || []).filter(r => r.targetType === 'store' && r.targetId === storeId);
  if (!list.length) return { avg: 0, count: 0 };
  const sum = list.reduce((acc, r) => acc + (Number(r.rating) || 0), 0);
  return { avg: Number((sum / list.length).toFixed(1)), count: list.length };
}

function getDriverAverageRating(driverId) {
  const list = (db.reviews || []).filter(r => r.targetType === 'driver' && r.targetId === driverId);
  if (!list.length) return { avg: 0, count: 0 };
  const sum = list.reduce((acc, r) => acc + (Number(r.rating) || 0), 0);
  return { avg: Number((sum / list.length).toFixed(1)), count: list.length };
}

function renderStarsText(rating) {
  const r = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
  return '★'.repeat(r) + '☆'.repeat(5 - r);
}

const computeStore2PctCommission = (subtotal) => Number((Math.max(0, subtotal || 0) * 0.02).toFixed(2));
const computeCustomer3PctServiceFee = (subtotal) => {
  const amount = Math.max(0, Number(subtotal) || 0);
  return amount > 0 ? Number(Math.max(5, amount * 0.03).toFixed(2)) : 0;
};
const isValidEgyptianPhone = (phone) => /^\d{11}$/.test((phone || '').trim());

function escapeHTML(str = '') {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function validateAndReadMedia(file, allowedTypes, maxBytes, onSuccess) {
  if (!file) return;
  const isAllowed = allowedTypes.some(t =>
    file.type === t || (t.endsWith('/*') && file.type.startsWith(t.slice(0, -1)))
  );
  if (!isAllowed) {
    playErrorBuzzSound();
    showToast('نوع الملف غير مدعوم!', 'error');
    return;
  }
  if (file.size > maxBytes) {
    playErrorBuzzSound();
    showToast(`حجم الملف كبير جداً (الحد الأقصى ${Math.round(maxBytes / 1024)} KB)`, 'error');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => onSuccess(reader.result);
  reader.readAsDataURL(file);
}

const INITIAL_STORES = [
  {
    id: "store_hadeer",
    name: "مخبز وحلواني الهدير",
    description: "مخبوزات طازجة وحلويات شرقية وغربية بالكيلو + تورت حسب العدد والقيمة",
    category: "المخابز",
    zone: "hai1",
    icon: "🥐",
    imageUrl: "images/logo/ah.png",
    username: "hadeer",
    password: "123",
    online: false,
    openTime: "8:00 ص",
    closeTime: "7:59 ص",
    vodafoneCash: "",
    instapay: "",
    whatsapp: "",
    address: "أبو زنيمة",
    externalPage: "hadeer.html",
    products: []
  },
  {
    id: "store_98",
    name: "مطعم الـ 98",
    description: "كريب فراخ، كريب لحوم، ميكس جبن، برجر لحم وفراخ، فرايز، سوري وكريب حلو",
    category: "مطاعم",
    zone: "hai2",
    icon: "🍔",
    imageUrl: "images/logo/98.png",
    username: "store98",
    password: "98",
    online: false,
    openTime: "5:00 م",
    closeTime: "02:00 ص",
    vodafoneCash: "01012757757",
    instapay: "01012757757",
    whatsapp: "01012757757",
    address: "أبو زنيمة - الحي الثاني شارع تحيا مصر بجوار مكتب الصحة",
    externalPage: "restaurant98.html",
    products: []
  },
  {
    id: "store_zizo",
    name: "مطعم زيزو",
    description: "كريب، بيتزا، عيش سوري، سندوتشات، حواوشي، وجبات، ريزو وفرايز  ",
    category: "مطاعم",
    zone: "hai1",
    icon: "🌯",
    imageUrl: "images/logo/zz.png",
    username: "zizo_restaurant",
    password: "store2",
    online: false,
    openTime: "5:00 م",
    closeTime: "02:00 ص",
    vodafoneCash: "01055378947",
    instapay: "01055378947",
    whatsapp: "01553534434",
    address: "أبو زنيمة - خدمة توصيل سريعة 01143014832",
    products: [
      { id: "z1", name: "ريزو بانيه", price: 60, stock: 40, section: "ريزو", emoji: "🍚", desc: "أرز ريزو مع قطع بانيه" },
      { id: "z2", name: "ريزو كبدة", price: 60, stock: 40, section: "ريزو", emoji: "🍚", desc: "أرز ريزو مع كبدة" },
      { id: "z3", name: "ريزو سجق", price: 60, stock: 40, section: "ريزو", emoji: "🍚", desc: "أرز ريزو مع سجق" },
      { id: "z4", name: "ريزو كفتة", price: 80, stock: 40, section: "ريزو", emoji: "🍚", desc: "أرز ريزو مع كفتة" },
      { id: "z5", name: "ريزو شيش / شاورما", price: 80, stock: 40, section: "ريزو", emoji: "🍚", desc: "أرز ريزو مع شيش طاووق أو شاورما" },
      { id: "z6", name: "فرايز سادة (صغير)", price: 20, stock: 50, section: "فرايز", emoji: "🍟", desc: "بطاطس مقلية سادة - حجم صغير" },
      { id: "z7", name: "فرايز سادة (وسط)", price: 30, stock: 50, section: "فرايز", emoji: "🍟", desc: "بطاطس مقلية سادة - حجم وسط" },
      { id: "z8", name: "فرايز سادة (كبير)", price: 50, stock: 50, section: "فرايز", emoji: "🍟", desc: "بطاطس مقلية سادة - حجم كبير" },
      { id: "z9", name: "فرايز صوصات (صغير)", price: 30, stock: 50, section: "فرايز", emoji: "🍟", desc: "بطاطس مقلية مع صوصات - حجم صغير" },
      { id: "z10", name: "فرايز صوصات (كبير)", price: 50, stock: 50, section: "فرايز", emoji: "🍟", desc: "بطاطس مقلية مع صوصات - حجم كبير" },
      { id: "z11", name: "تشيكن فرايز (صغير)", price: 50, stock: 40, section: "فرايز", emoji: "🍟", desc: "بطاطس مقلية مع قطع دجاج - حجم صغير" },
      { id: "z12", name: "تشيكن فرايز (وسط)", price: 65, stock: 40, section: "فرايز", emoji: "🍟", desc: "بطاطس مقلية مع قطع دجاج - حجم وسط" },
      { id: "z13", name: "تشيكن فرايز (كبير)", price: 90, stock: 40, section: "فرايز", emoji: "🍟", desc: "بطاطس مقلية مع قطع دجاج - حجم كبير" },
      { id: "z14", name: "كريب بانيه", price: 80, stock: 35, section: "كريب فراخ", emoji: "🌯", desc: "قطع بانيه + موزاريلا + فلفل + زيتون + كاتشب" },
      { id: "z15", name: "كريب ستربس", price: 100, stock: 35, section: "كريب فراخ", emoji: "🌯", desc: "ستربس كريسبي + موزاريلا + فلفل + زيتون + كاتشب" },
      { id: "z16", name: "كريب شاورما فراخ", price: 110, stock: 35, section: "كريب فراخ", emoji: "🌯", desc: "شاورما فراخ + موزاريلا + فلفل + زيتون + كاتشب" },
      { id: "z17", name: "كريب شيش طاووق", price: 110, stock: 35, section: "كريب فراخ", emoji: "🌯", desc: "قطع شيش متبلة + موزاريلا + فلفل + زيتون + كاتشب" },
      { id: "z18", name: "كريب مكس فراخ", price: 120, stock: 35, section: "كريب فراخ", emoji: "🌯", desc: "قطع بانيه + شاورما + ستربس + موزاريلا + فلفل + زيتون" },
      { id: "z19", name: "كريب سجق", price: 85, stock: 35, section: "كريب لحوم", emoji: "🥩", desc: "سجق بلدي + موزاريلا + فلفل + زيتون + كاتشب" },
      { id: "z20", name: "كريب برجر", price: 90, stock: 35, section: "كريب لحوم", emoji: "🥩", desc: "برجر مشوي + موزاريلا + فلفل + زيتون + كاتشب" },
      { id: "z21", name: "كريب سوسيس", price: 85, stock: 35, section: "كريب لحوم", emoji: "🥩", desc: "قطع سوسيس + موزاريلا + فلفل + زيتون + كاتشب" },
      { id: "z22", name: "كريب كفته", price: 90, stock: 35, section: "كريب لحوم", emoji: "🥩", desc: "كفتة فحم + موزاريلا + فلفل + زيتون + كاتشب" },
      { id: "z23", name: "كريب كبده", price: 90, stock: 35, section: "كريب لحوم", emoji: "🥩", desc: "كبدة إسكندراني + موزاريلا + فلفل + زيتون + كاتشب" },
      { id: "z24", name: "كريب مكس لحوم", price: 120, stock: 35, section: "كريب لحوم", emoji: "🥩", desc: "سجق + سوسيس + كفتة + موزاريلا + فلفل + زيتون" },
      { id: "z25", name: "كريب بطاطس", price: 70, stock: 40, section: "كريب بطاطس", emoji: "🥔", desc: "بطاطس + زيتون + فلفل + موزاريلا + كاتشب" },
      { id: "z26", name: "كريب بطاطس رومي", price: 80, stock: 40, section: "كريب بطاطس", emoji: "🥔", desc: "بطاطس + زيتون + فلفل + رومي + صوص تكساس" },
      { id: "z27", name: "كريب بطاطس شيدر", price: 80, stock: 40, section: "كريب بطاطس", emoji: "🥔", desc: "بطاطس + زيتون + فلفل + شيدر + صوص خريف" },
      { id: "z28", name: "كريب كرانشيتو", price: 100, stock: 30, section: "كريب مكسات", emoji: "🔥", desc: "بانيه + استربس + بطاطس + فلفل + زيتون + موزاريلا + رومي" },
      { id: "z29", name: "كريب الصاروخ", price: 110, stock: 30, section: "كريب مكسات", emoji: "🔥", desc: "بانيه + سوسيس + كفتة + بطاطس + فلفل + زيتون + موزاريلا + تكساس" },
      { id: "z30", name: "كريب ليفل الوحش", price: 120, stock: 30, section: "كريب مكسات", emoji: "🔥", desc: "شاورما + بانيه + استربس + بطاطس + فلفل + زيتون + موزاريلا + شيدر" },
      { id: "z31", name: "كريب قنبله", price: 120, stock: 30, section: "كريب مكسات", emoji: "🔥", desc: "كفتة + بانيه + استربس + بطاطس + فلفل + زيتون + موزاريلا + رانش" },
      { id: "z32", name: "كريب الماجيك", price: 120, stock: 30, section: "كريب مكسات", emoji: "🔥", desc: "شيش + استربس + بطاطس + شيدر + فلفل + زيتون + موزاريلا + رومي" },
      { id: "z33", name: "كريب ماجنم", price: 120, stock: 30, section: "كريب مكسات", emoji: "🔥", desc: "كفتة + برجر + بطاطس + تركي مدخن + فلفل + زيتون + موزاريلا + رومي" },
      { id: "z34", name: "كريب مكس ميامي", price: 110, stock: 30, section: "كريب مكسات", emoji: "🔥", desc: "سوسيس + برجر + بطاطس + سجق + فلفل + زيتون + موزاريلا + رومي" },
      { id: "z35", name: "كريب مكساتك", price: 130, stock: 30, section: "كريب مكسات", emoji: "🔥", desc: "اعمل المكس اللي نفسك فيه + كل الإضافات اللي تعجبك" },
      { id: "z36", name: "بيتزا بانيه (وسط)", price: 120, stock: 25, section: "بيتزا", emoji: "🍕", desc: "بيتزا حجم وسط" },
      { id: "z37", name: "بيتزا ستربس (وسط)", price: 130, stock: 25, section: "بيتزا", emoji: "🍕", desc: "بيتزا حجم وسط" },
      { id: "z38", name: "بيتزا شاورما فراخ (وسط)", price: 130, stock: 25, section: "بيتزا", emoji: "🍕", desc: "بيتزا حجم وسط" },
      { id: "z39", name: "بيتزا مكس جبن (وسط)", price: 120, stock: 25, section: "بيتزا", emoji: "🍕", desc: "بيتزا حجم وسط" },
      { id: "z40", name: "بيتزا سجق (وسط)", price: 120, stock: 25, section: "بيتزا", emoji: "🍕", desc: "بيتزا حجم وسط" },
      { id: "z41", name: "بيتزا مفروم (وسط)", price: 130, stock: 25, section: "بيتزا", emoji: "🍕", desc: "بيتزا حجم وسط" },
      { id: "z42", name: "بيتزا سوسيس (وسط)", price: 120, stock: 25, section: "بيتزا", emoji: "🍕", desc: "بيتزا حجم وسط" },
      { id: "z43", name: "بيتزا بسطرمه (وسط)", price: 130, stock: 25, section: "بيتزا", emoji: "🍕", desc: "بيتزا حجم وسط" },
      { id: "z44", name: "بيتزا مكس فراخ (وسط)", price: 130, stock: 25, section: "بيتزا", emoji: "🍕", desc: "بيتزا حجم وسط" },
      { id: "z45", name: "بيتزا مكس لحوم (وسط)", price: 130, stock: 25, section: "بيتزا", emoji: "🍕", desc: "بيتزا حجم وسط" },
      { id: "z46", name: "عيش سوري بطاطس", price: 50, stock: 40, section: "عيش سوري", emoji: "🥙", desc: "عيش سوري + تومية + بطاطس + كاتشب + تكساس" },
      { id: "z47", name: "عيش سوري بطاطس جبن", price: 60, stock: 40, section: "عيش سوري", emoji: "🥙", desc: "عيش سوري + تومية + بطاطس + كاتشب + تكساس" },
      { id: "z48", name: "عيش سوري سجق", price: 60, stock: 40, section: "عيش سوري", emoji: "🥙", desc: "عيش سوري + تومية + بطاطس + كاتشب + تكساس" },
      { id: "z49", name: "عيش سوري سوسيس", price: 60, stock: 40, section: "عيش سوري", emoji: "🥙", desc: "عيش سوري + تومية + بطاطس + كاتشب + تكساس" },
      { id: "z50", name: "عيش سوري كبده", price: 70, stock: 40, section: "عيش سوري", emoji: "🥙", desc: "عيش سوري + تومية + بطاطس + كاتشب + تكساس" },
      { id: "z51", name: "عيش سوري كفته", price: 70, stock: 40, section: "عيش سوري", emoji: "🥙", desc: "عيش سوري + تومية + بطاطس + كاتشب + تكساس" },
      { id: "z52", name: "عيش سوري بانيه", price: 70, stock: 40, section: "عيش سوري", emoji: "🥙", desc: "عيش سوري + تومية + بطاطس + كاتشب + تكساس" },
      { id: "z53", name: "عيش سوري ستربس", price: 90, stock: 40, section: "عيش سوري", emoji: "🥙", desc: "عيش سوري + تومية + بطاطس + كاتشب + تكساس" },
      { id: "z54", name: "عيش سوري شاورما فراخ", price: 90, stock: 40, section: "عيش سوري", emoji: "🥙", desc: "عيش سوري + تومية + بطاطس + كاتشب + تكساس" },
      { id: "z55", name: "سندوتش كبده", price: 30, stock: 50, section: "سندوتشات", emoji: "🥖", desc: "سندوتش طازج" },
      { id: "z56", name: "سندوتش سجق", price: 30, stock: 50, section: "سندوتشات", emoji: "🥖", desc: "سندوتش طازج" },
      { id: "z57", name: "سندوتش كفته", price: 40, stock: 50, section: "سندوتشات", emoji: "🥖", desc: "سندوتش طازج" },
      { id: "z58", name: "سندوتش سوسيس", price: 35, stock: 50, section: "سندوتشات", emoji: "🥖", desc: "سندوتش طازج" },
      { id: "z59", name: "سندوتش بانيه", price: 40, stock: 50, section: "سندوتشات", emoji: "🥖", desc: "سندوتش طازج" },
      { id: "z60", name: "سندوتش استربس", price: 50, stock: 50, section: "سندوتشات", emoji: "🥖", desc: "سندوتش طازج" },
      { id: "z61", name: "سندوتش شاورما فراخ", price: 50, stock: 50, section: "سندوتشات", emoji: "🥖", desc: "سندوتش طازج" },
      { id: "z62", name: "سندوتش بطاطس", price: 25, stock: 50, section: "سندوتشات", emoji: "🥖", desc: "سندوتش طازج" },
      { id: "z63", name: "سندوتش بطاطس مكس جبن", price: 30, stock: 50, section: "سندوتشات", emoji: "🥖", desc: "سندوتش طازج" },
      { id: "z64", name: "حواوشي", price: 30, stock: 40, section: "حواوشي", emoji: "🫓", desc: "حواوشي سادة" },
      { id: "z65", name: "حواوشي جبن", price: 40, stock: 40, section: "حواوشي", emoji: "🫓", desc: "حواوشي بالجبن" },
      { id: "z66", name: "حواوشي سجق", price: 40, stock: 40, section: "حواوشي", emoji: "🫓", desc: "حواوشي بالسجق" },
      { id: "z67", name: "وجبه كفته", price: 150, stock: 25, section: "وجبات", emoji: "🍱", desc: "4 قطع كفتة + أرز بسمتي + تومية + بطاطس + مخلل + عيش" },
      { id: "z68", name: "وجبه فراخ مشوي", price: 130, stock: 25, section: "وجبات", emoji: "🍱", desc: "ربع فراخ مشوي + أرز بسمتي + تومية + بطاطس + مخلل + عيش" },
      { id: "z69", name: "وجبه سجق", price: 120, stock: 25, section: "وجبات", emoji: "🍱", desc: "ربع سجق جريل + أرز بسمتي + تومية + بطاطس + مخلل + عيش" },
      { id: "z70", name: "وجبه كبده", price: 130, stock: 25, section: "وجبات", emoji: "🍱", desc: "كبدة إسكندراني + أرز بسمتي + تومية + بطاطس + مخلل + عيش" },
      { id: "z71", name: "وجبه ستربس", price: 130, stock: 25, section: "وجبات", emoji: "🍱", desc: "3 قطع ستربس + أرز بسمتي + تومية + بطاطس + مخلل + عيش" },
      { id: "z72", name: "وجبه بانيه", price: 110, stock: 25, section: "وجبات", emoji: "🍱", desc: "3 قطع بانيه + أرز بسمتي + تومية + بطاطس + مخلل + عيش" },
      { id: "z73", name: "وجبه فراخ بروست", price: 140, stock: 25, section: "وجبات", emoji: "🍱", desc: "قطعتين بروست + أرز بسمتي + تومية + بطاطس + مخلل + عيش" },
      { id: "z74", name: "وجبه مشكل فراخ", price: 150, stock: 25, section: "وجبات", emoji: "🍱", desc: "1 بروست + 1 ستربس + شيش + أرز بسمتي + تومية + بطاطس + مخلل + عيش" },
      { id: "z75", name: "وجبه مشكل لحوم", price: 160, stock: 25, section: "وجبات", emoji: "🍱", desc: "2 كفتة + 2 سجق + 1 برجر + أرز بسمتي + تومية + بطاطس + مخلل + عيش" }
    ]
  },
  {
    id: "store_fairouz",
    name: "معصرة الفيروز",
    description: "قصب ومنعشات، عصائر فريش وبلبن، سبيشيال وسلطة فواكه طازجة في أبو زنيمة",
    category: "كافيهات",
    zone: "hai1",
    icon: "🥤",
    imageUrl: "images/logo/mf.png",
    username: "fairouz_juice",
    password: "store4",
    online: false,
    openTime: "10:00 ص",
    closeTime: "01:00 ص",
    vodafoneCash: "01044445555",
    instapay: "01044445555",
    whatsapp: "01044445555",
    address: "أبو زنيمة",
    products: [
      // ================= قسم 1: قصب ومنعشات =================
      { id: "fz_qasab_s", name: "قصب (صغير)", price: 10, section: "قصب ومنعشات" },
      { id: "fz_qasab_m", name: "قصب (وسط)", price: 20, section: "قصب ومنعشات" },
      { id: "fz_qasab_l", name: "قصب (كبير)", price: 30, section: "قصب ومنعشات" },

      { id: "fz_tamar_s", name: "تمر هندي (صغير)", price: 10, stock: 50, section: "قصب ومنعشات" },
      { id: "fz_tamar_m", name: "تمر هندي (وسط)", price: 20, stock: 50, section: "قصب ومنعشات" },
      { id: "fz_tamar_l", name: "تمر هندي (كبير)", price: 30, stock: 50, section: "قصب ومنعشات" },

      { id: "fz_sobia_s", name: "سوبيا (صغير)", price: 10, stock: 50, section: "قصب ومنعشات" },
      { id: "fz_sobia_m", name: "سوبيا (وسط)", price: 20, stock: 50, section: "قصب ومنعشات" },
      { id: "fz_sobia_l", name: "سوبيا (كبير)", price: 30, stock: 50, section: "قصب ومنعشات" },

      { id: "fz_enab_s", name: "عناب (صغير)", price: 10, stock: 50, section: "قصب ومنعشات" },
      { id: "fz_enab_m", name: "عناب (وسط)", price: 20, stock: 50, section: "قصب ومنعشات" },
      { id: "fz_enab_l", name: "عناب (كبير)", price: 30, stock: 50, section: "قصب ومنعشات" },

      { id: "fz_lemon_s", name: "ليمون نعناع (صغير)", price: 15, stock: 50, section: "قصب ومنعشات" },
      { id: "fz_lemon_m", name: "ليمون نعناع (وسط)", price: 20, stock: 50, section: "قصب ومنعشات" },
      { id: "fz_lemon_l", name: "ليمون نعناع (كبير)", price: 30, stock: 50, section: "قصب ومنعشات" },

      { id: "fz_orange_s", name: "برتقال (صغير)", price: 15, stock: 50, section: "قصب ومنعشات" },
      { id: "fz_orange_m", name: "برتقال (وسط)", price: 20, stock: 50, section: "قصب ومنعشات" },
      { id: "fz_orange_l", name: "برتقال (كبير)", price: 30, stock: 50, section: "قصب ومنعشات" },

      // ================= قسم 2: عصائر فريش وبلبن =================
      { id: "fz_mango_s", name: "مانجو (صغير)", price: 35, stock: 50, section: "عصائر فريش وبلبن" },
      { id: "fz_mango_m", name: "مانجو (وسط)", price: 40, stock: 50, section: "عصائر فريش وبلبن" },
      { id: "fz_mango_l", name: "مانجو (كبير)", price: 50, stock: 50, section: "عصائر فريش وبلبن" },

      { id: "fz_banana_s", name: "موز بلبن (صغير)", price: 35, stock: 50, section: "عصائر فريش وبلبن" },
      { id: "fz_banana_m", name: "موز بلبن (وسط)", price: 40, stock: 50, section: "عصائر فريش وبلبن" },
      { id: "fz_banana_l", name: "موز بلبن (كبير)", price: 50, stock: 50, section: "عصائر فريش وبلبن" },

      { id: "fz_guava_s", name: "جوافة بلبن (صغير)", price: 35, stock: 50, section: "عصائر فريش وبلبن" },
      { id: "fz_guava_m", name: "جوافة بلبن (وسط)", price: 40, stock: 50, section: "عصائر فريش وبلبن" },
      { id: "fz_guava_l", name: "جوافة بلبن (كبير)", price: 50, stock: 50, section: "عصائر فريش وبلبن" },

      { id: "fz_straw_s", name: "فراولة بلبن (صغير)", price: 35, stock: 50, section: "عصائر فريش وبلبن" },
      { id: "fz_straw_m", name: "فراولة بلبن (وسط)", price: 40, stock: 50, section: "عصائر فريش وبلبن" },
      { id: "fz_straw_l", name: "فراولة بلبن (كبير)", price: 50, stock: 50, section: "عصائر فريش وبلبن" },

      { id: "fz_prickly_s", name: "تين شوكي (صغير)", price: 35, stock: 50, section: "عصائر فريش وبلبن" },
      { id: "fz_prickly_m", name: "تين شوكي (وسط)", price: 40, stock: 50, section: "عصائر فريش وبلبن" },
      { id: "fz_prickly_l", name: "تين شوكي (كبير)", price: 50, stock: 50, section: "عصائر فريش وبلبن" },

      // ================= قسم 3: سبيشيال وسلطة فواكه =================
      { id: "fz_oreo_m", name: "أوريو (وسط)", price: 40, stock: 50, section: "سبيشيال وسلطة فواكه" },
      { id: "fz_oreo_l", name: "أوريو (كبير)", price: 50, stock: 50, section: "سبيشيال وسلطة فواكه" },

      { id: "fz_avocado_s", name: "أفوكادو (صغير)", price: 65, stock: 50, section: "سبيشيال وسلطة فواكه" },
      { id: "fz_avocado_m", name: "أفوكادو (وسط)", price: 75, stock: 50, section: "سبيشيال وسلطة فواكه" },
      { id: "fz_avocado_l", name: "أفوكادو (كبير)", price: 100, stock: 50, section: "سبيشيال وسلطة فواكه" },

      { id: "fz_dates_s", name: "بلح باللبن (صغير)", price: 35, stock: 50, section: "سبيشيال وسلطة فواكه" },
      { id: "fz_dates_m", name: "بلح باللبن (وسط)", price: 45, stock: 50, section: "سبيشيال وسلطة فواكه" },
      { id: "fz_dates_l", name: "بلح باللبن (كبير)", price: 50, stock: 50, section: "سبيشيال وسلطة فواكه" },

      { id: "fz_kiwi_s", name: "كيوي (صغير)", price: 35, stock: 50, section: "سبيشيال وسلطة فواكه" },
      { id: "fz_kiwi_m", name: "كيوي (وسط)", price: 45, stock: 50, section: "سبيشيال وسلطة فواكه" },
      { id: "fz_kiwi_l", name: "كيوي (كبير)", price: 50, stock: 50, section: "سبيشيال وسلطة فواكه" },

      { id: "fz_cocktail_s", name: "كوكتيل (صغير)", price: 30, stock: 50, section: "سبيشيال وسلطة فواكه" },
      { id: "fz_cocktail_m", name: "كوكتيل (وسط)", price: 40, stock: 50, section: "سبيشيال وسلطة فواكه" },
      { id: "fz_cocktail_l", name: "كوكتيل (كبير)", price: 50, stock: 50, section: "سبيشيال وسلطة فواكه" },

      { id: "fz_pomegranate_s", name: "رمان (صغير)", price: 25, stock: 50, section: "سبيشيال وسلطة فواكه" },
      { id: "fz_pomegranate_m", name: "رمان (وسط)", price: 35, stock: 50, section: "سبيشيال وسلطة فواكه" },
      { id: "fz_pomegranate_l", name: "رمان (كبير)", price: 45, stock: 50, section: "سبيشيال وسلطة فواكه" },

      { id: "fz_fruit_salad_m", name: "سلطة فواكه (وسط)", price: 55, stock: 50, section: "سبيشيال وسلطة فواكه" },
      { id: "fz_fruit_salad_l", name: "سلطة فواكه (كبير)", price: 70, stock: 50, section: "سبيشيال وسلطة فواكه" }
    ]
  }
];
const INITIAL_DRIVERS = [
  { id: "driver_1", name: "أحمد علي (طيار 1)", phone: "01012345678", vehicle: "موتوسيكل", password: "driver1", online: false, earnings: 0 },
  { id: "driver_2", name: "محمود السناوي (طيار 2)", phone: "01198765432", vehicle: "فيسبا", password: "driver2", online: false, earnings: 0 }
];
const DEFAULT_AD_SETTINGS = {
  publisherId: "ca-pub-XXXXXXXXXXXXXXXX",
  storeAdsCount: 2,
  googleAdsCount: 3,
  storeAds: [
    {
      id: "ad_1",
      storeId: "store_1",
      title: "أقوى مشويات وطواجن في أبو زنيمة — اطلبها سخنة لحد بابك",
      badge: "إعلان محل مميز",
      ctaText: "اطلب من المحل الآن",
      mediaType: "image",
      mediaSrc: "",
      mediaUrl: "",
      storeImageUrl: "",
      published: true,
      slotCode: ""
    },
    {
      id: "ad_2",
      storeId: "store_zizo",
      title: "طعم مختلف وتجربة متكاملة من مطعم زيزو — كريب وبيتزا وريزو وفرايز",
      badge: "إعلان مطعم",
      ctaText: "اطلب من مطعم زيزو",
      mediaType: "image",
      mediaSrc: "",
      mediaUrl: "",
      storeImageUrl: "",
      published: true,
      slotCode: ""
    }
  ]
};

let db = {
  adminPassword: "admin2026",
  stores: [],
  drivers: [],
  orders: [],
  joinRequests: [],
  users: [],
  chatMessages: [],
  reviews: [],
  adSettings: JSON.parse(JSON.stringify(DEFAULT_AD_SETTINGS))
};

let authSession = { role: 'customer', entityId: null };
let activeRole = 'customer';
let currentSelectedStoreId = 'store_1';
let currentSelectedDriverId = 'driver_1';
let activeModalStore = null;
let activeSupermarketId = null;
let activeSupermarketSection = 'الكل';
let currentCategoryFilter = 'all';
let selectedChatStoreId = null;
let adminPeriodFilter = 'all';
let adminEntityFilter = 'all';

let unifiedCart = [];
let selectedZone = 'hai2';
let pendingReceiptDataUrl = "";
let pendingStoreImageDataUrl = "";
let pendingPhoneMismatchOrder = null;
let commissionChartInstance = null;
let lastDbRaw = null;
let syncChannel = null;

const DB_KEY = 'abuzneima_v8_fairouz_db';
const SESSION_KEY = 'abuzneima_v8_session';

function renderBrandLogos() {
  document.querySelectorAll('[data-yalla-logo]').forEach(el => {
    const sizeCls = el.getAttribute('data-yalla-logo') || 'w-9 h-9';
    el.outerHTML = `<svg viewBox="0 0 120 120" class="${sizeCls} rounded-full shrink-0" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="شعار يلا سينا">
      <circle cx="60" cy="60" r="56" fill="#0f172a" stroke="#f97316" stroke-width="4" />
      <circle cx="60" cy="60" r="48" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 2.5" />
      <text x="60" y="55" text-anchor="middle" fill="#fbbf24" font-family="Cairo, Tahoma, Arial, sans-serif" font-size="22" font-weight="900">يلا</text>
      <text x="60" y="82" text-anchor="middle" fill="#ffffff" font-family="Cairo, Tahoma, Arial, sans-serif" font-size="23" font-weight="900">سينا</text>
    </svg>`;
  });
}

function normalizeDbState() {
  if (!db || typeof db !== 'object') db = {};
  if (!db.adminPassword) db.adminPassword = "admin2026";
  if (!Array.isArray(db.stores)) db.stores = JSON.parse(JSON.stringify(INITIAL_STORES));
  // Migrate the existing supermarket name while preserving its ID, products and settings.
  db.stores.forEach(store => {
    if (store.id === 'store_3' && (store.name === 'سوبر ماركت السلام الشامل' || store.name === 'Al Salam Comprehensive Supermarket')) {
      store.name = 'Supermarket';
    }
  });
  if (!Array.isArray(db.drivers)) db.drivers = JSON.parse(JSON.stringify(INITIAL_DRIVERS));
  if (!Array.isArray(db.orders)) db.orders = [];
  if (!Array.isArray(db.joinRequests)) db.joinRequests = [];
  if (!Array.isArray(db.users)) db.users = [];
  if (!Array.isArray(db.chatMessages)) db.chatMessages = [];
  if (!Array.isArray(db.reviews)) db.reviews = [];
  if (!db.adSettings || typeof db.adSettings !== 'object') {
    db.adSettings = JSON.parse(JSON.stringify(DEFAULT_AD_SETTINGS));
  } else {
    if (!db.adSettings.publisherId) db.adSettings.publisherId = DEFAULT_AD_SETTINGS.publisherId;
    if (typeof db.adSettings.storeAdsCount !== 'number') db.adSettings.storeAdsCount = DEFAULT_AD_SETTINGS.storeAdsCount;
    if (typeof db.adSettings.googleAdsCount !== 'number') db.adSettings.googleAdsCount = DEFAULT_AD_SETTINGS.googleAdsCount;
    if (!Array.isArray(db.adSettings.storeAds)) db.adSettings.storeAds = JSON.parse(JSON.stringify(DEFAULT_AD_SETTINGS.storeAds));
  }
}

function persistSession() {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({
      authSession,
      activeRole,
      currentSelectedStoreId,
      currentSelectedDriverId,
      entered: true
    }));
  } catch (e) {}
}

function restoreSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return false;
    const saved = JSON.parse(raw);
    if (!saved || !saved.entered) return false;

    if (saved.currentSelectedStoreId && db.stores.some(s => s.id === saved.currentSelectedStoreId)) {
      currentSelectedStoreId = saved.currentSelectedStoreId;
    }
    if (saved.currentSelectedDriverId && db.drivers.some(d => d.id === saved.currentSelectedDriverId)) {
      currentSelectedDriverId = saved.currentSelectedDriverId;
    }

    const role = saved.authSession?.role || 'customer';
    if (role === 'admin') {
      authSession = { role: 'admin', entityId: null };
    } else if (role === 'merchant' && db.stores.some(s => s.id === saved.authSession?.entityId)) {
      authSession = { role: 'merchant', entityId: saved.authSession.entityId };
      currentSelectedStoreId = saved.authSession.entityId;
      const st = db.stores.find(s => s.id === currentSelectedStoreId);
      if (st) st.online = true;
    } else if (role === 'driver' && db.drivers.some(d => d.id === saved.authSession?.entityId)) {
      authSession = { role: 'driver', entityId: saved.authSession.entityId };
      currentSelectedDriverId = saved.authSession.entityId;
      const dr = db.drivers.find(d => d.id === currentSelectedDriverId);
      if (dr) dr.online = true;
    } else {
      authSession = { role: 'customer', entityId: null };
    }

    const targetRole = ['customer', 'merchant', 'driver', 'admin'].includes(saved.activeRole)
      ? saved.activeRole
      : authSession.role;
    document.getElementById('auth-gateway').classList.add('hidden');
    switchRole(targetRole, true);
    return true;
  } catch (e) {
    return false;
  }
}

function applyExternalDbUpdate(rawStr) {
  if (!rawStr || rawStr === lastDbRaw) return;
  try {
    const prevOrderIds = new Set((db.orders || []).map(o => o.id));
    const prevOrderStatuses = new Map((db.orders || []).map(o => [o.id, o.status]));
    db = JSON.parse(rawStr);
    lastDbRaw = rawStr;
    normalizeDbState();
    onLoginRoleChange();
    renderAllViews();

    const changedOrders = (db.orders || []).filter(o => prevOrderStatuses.has(o.id) && prevOrderStatuses.get(o.id) !== o.status);
    if (changedOrders.length > 0 && activeRole === 'customer') {
      const ch = changedOrders[0];
      playWaterDropSound();
      showToast(`🔔 تحديث حالة الطلب #${ch.id}: ${ORDER_STATUS_LABELS[ch.status] || ch.status}`);
    }

    const addedOrders = db.orders.filter(o => !prevOrderIds.has(o.id));
    if (addedOrders.length > 0) {
      const newest = addedOrders[0];
      const isRelevant =
        activeRole === 'admin' ||
        activeRole === 'driver' ||
        (activeRole === 'merchant' && (Array.isArray(newest.storeIds) ? newest.storeIds.includes(currentSelectedStoreId) : newest.storeId === currentSelectedStoreId));
      if (isRelevant) {
        playOrderSuccessCheckSound();
        showToast(`🔔 وصل أوردر جديد فوراً #${newest.id} (${newest.storeName})`);
      }
    }
  } catch (e) {}
}

function setupRealtimeSync() {
  lastDbRaw = localStorage.getItem(DB_KEY);
  window.addEventListener('storage', (ev) => {
    if (ev.key === DB_KEY && ev.newValue) applyExternalDbUpdate(ev.newValue);
  });

  if ('BroadcastChannel' in window) {
    try {
      syncChannel = new BroadcastChannel('abuzneima_v7_sync');
      syncChannel.onmessage = (ev) => {
        if (ev.data && ev.data.type === 'db_updated') {
          applyExternalDbUpdate(localStorage.getItem(DB_KEY));
        }
      };
    } catch (e) {}
  }

  setInterval(() => {
    const currentRaw = localStorage.getItem(DB_KEY);
    if (currentRaw && currentRaw !== lastDbRaw) applyExternalDbUpdate(currentRaw);
  }, 1000);
}

function updateYallaClock() {
  const clockEl = document.getElementById('clock');
  const dateEl = document.getElementById('date');
  if (!clockEl || !dateEl) return;
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  clockEl.innerText = `${String(hours).padStart(2, '0')}:${minutes}:${seconds} ${ampm}`;
  dateEl.innerText = `📅 ${now.toLocaleDateString('ar-EG', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}`;
}

window.onload = function() {
  renderBrandLogos();
  loadState();
  onLoginRoleChange();
  restoreSession();
  renderAllViews();
  setupRealtimeSync();
  setupWelcomeAutoplay();
  updateYallaClock();
  setInterval(updateYallaClock, 1000);
};

function loadState() {
  const saved = localStorage.getItem(DB_KEY);
  if (saved) {
    try {
      db = JSON.parse(saved);
    } catch (e) {
      seedDB();
    }
  } else {
    seedDB();
  }
  normalizeDbState();
  currentSelectedStoreId = db.stores[0]?.id || 'store_1';
  currentSelectedDriverId = db.drivers[0]?.id || 'driver_1';
}

function seedDB() {
  db = {
    adminPassword: "admin2026",
    stores: JSON.parse(JSON.stringify(INITIAL_STORES)),
    drivers: JSON.parse(JSON.stringify(INITIAL_DRIVERS)),
    orders: [],
    joinRequests: [],
    users: [],
    chatMessages: [],
    reviews: [],
    adSettings: JSON.parse(JSON.stringify(DEFAULT_AD_SETTINGS))
  };
  saveState();
}

function saveState() {
  const serialized = JSON.stringify(db);
  try {
    localStorage.setItem(DB_KEY, serialized);
    lastDbRaw = serialized;
  } catch (e) {
    playErrorBuzzSound();
    showToast('تعذر حفظ البيانات: مساحة التخزين في المتصفح ممتلئة (قلل حجم الصور أو الفيديوهات المرفوعة).', 'error');
    return false;
  }
  if (syncChannel) {
    try { syncChannel.postMessage({ type: 'db_updated', ts: Date.now() }); } catch (e) {}
  }
  renderAllViews();
  return true;
}

// =========================================================
// AUTH & ROLE SWITCHING
// =========================================================
function openAuthGateway(preselectRole = null, clearSavedSession = false) {
  if (clearSavedSession) {
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
  }
  document.getElementById('login-error-msg').classList.add('hidden');
  document.getElementById('login-password-input').value = '';
  if (preselectRole && ['merchant', 'driver', 'admin'].includes(preselectRole)) {
    document.getElementById('login-role-select').value = preselectRole;
  }
  onLoginRoleChange();
  document.getElementById('auth-gateway').classList.remove('hidden');
}

function onLoginRoleChange() {
  const role = document.getElementById('login-role-select').value;
  const wrapper = document.getElementById('login-entity-wrapper');
  const label = document.getElementById('login-entity-label');
  const select = document.getElementById('login-entity-select');
  if (role === 'admin') {
    wrapper.classList.add('hidden');
  } else if (role === 'merchant') {
    wrapper.classList.remove('hidden');
    label.innerText = 'اختر المحل';
    select.innerHTML = db.stores.map(s => `<option value="${s.id}">${s.icon || '🏪'} ${escapeHTML(s.name)} (${escapeHTML(s.username)})</option>`).join('');
  } else {
    wrapper.classList.remove('hidden');
    label.innerText = 'اختر الطيار';
    select.innerHTML = db.drivers.map(d => `<option value="${d.id}">🏍️ ${escapeHTML(d.name)}</option>`).join('');
  }
}

function enterAsGuest() {
  authSession = { role: 'customer', entityId: null };
  persistSession();
  document.getElementById('auth-gateway').classList.add('hidden');
  switchRole('customer');
  playStarSparkleSound();
  showToast('مرحباً بك في أبوزنيمة! أضف أصنافك من أي محل إلى السلة الموحدة');
}

function handleRoleLogin(e) {
  e.preventDefault();
  const role = document.getElementById('login-role-select').value;
  const entityId = document.getElementById('login-entity-select').value;
  const pass = document.getElementById('login-password-input').value.trim();
  const errEl = document.getElementById('login-error-msg');

  if (role === 'admin') {
    if (pass === db.adminPassword) {
      authSession = { role: 'admin', entityId: null };
      persistSession();
      document.getElementById('auth-gateway').classList.add('hidden');
      switchRole('admin');
      playStarSparkleSound();
      showToast('تم تسجيل الدخول كأدمن ✨');
    } else {
      playErrorBuzzSound();
      errEl.innerText = 'كلمة مرور الأدمن غير صحيحة!';
      errEl.classList.remove('hidden');
    }
    return;
  }

  if (role === 'merchant') {
    const store = db.stores.find(s => s.id === entityId);
    if (store && pass === store.password) {
      store.online = true;
      authSession = { role: 'merchant', entityId: store.id };
      currentSelectedStoreId = store.id;
      persistSession();
      saveState();
      document.getElementById('auth-gateway').classList.add('hidden');
      switchRole('merchant');
      playStarSparkleSound();
      showToast(`تم تسجيل دخول ${store.name} — الحالة: متصل 🟢`);
    } else {
      playErrorBuzzSound();
      errEl.innerText = 'كلمة المرور الخاصة بالمحل غير صحيحة!';
      errEl.classList.remove('hidden');
    }
    return;
  }

  if (role === 'driver') {
    const driver = db.drivers.find(d => d.id === entityId);
    if (driver && pass === driver.password) {
      driver.online = true;
      authSession = { role: 'driver', entityId: driver.id };
      currentSelectedDriverId = driver.id;
      persistSession();
      saveState();
      document.getElementById('auth-gateway').classList.add('hidden');
      switchRole('driver');
      playStarSparkleSound();
      showToast(`تم تسجيل دخول ${driver.name} — الحالة: متصل 🟢`);
    } else {
      playErrorBuzzSound();
      errEl.innerText = 'كلمة المرور الخاصة بالطيار غير صحيحة!';
      errEl.classList.remove('hidden');
    }
  }
}

function requestRoleSwitch(targetRole) {
  if (targetRole === 'customer' || authSession.role === targetRole) {
    switchRole(targetRole);
    return;
  }
  openAuthGateway(targetRole);
}

function switchRole(role, skipPersist = false) {
  activeRole = role;
  if (!skipPersist) persistSession();
  document.querySelectorAll('.role-view').forEach(el => el.classList.add('hidden'));
  document.getElementById(`view-${role}`).classList.remove('hidden');
  document.querySelectorAll('.role-btn').forEach(btn => {
    btn.className = "role-btn text-xs font-bold px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 transition-all flex items-center gap-1.5";
  });
  const activeBtn = document.getElementById(`btn-role-${role}`);
  if (activeBtn) {
    activeBtn.className = "role-btn text-xs font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 bg-brand-500 text-white shadow";
  }
  renderAllViews();
}

function updateOnlineDotsInHeader() {
  const mDot = document.getElementById('header-merchant-dot');
  const dDot = document.getElementById('header-driver-dot');
  const currentStore = db.stores.find(s => s.id === currentSelectedStoreId);
  const currentDriver = db.drivers.find(d => d.id === currentSelectedDriverId);
  if (mDot) mDot.className = `w-2 h-2 rounded-full inline-block ${currentStore?.online ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-slate-500'}`;
  if (dDot) dDot.className = `w-2 h-2 rounded-full inline-block ${currentDriver?.online ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-slate-500'}`;
}

// =========================================================
// CUSTOMER VIEW, GROUPED MENU BOXES, SUPERMARKETS & UNIFIED CART
// =========================================================
function filterStores(category, ev) {
  currentCategoryFilter = category;
  document.querySelectorAll('.cat-filter-btn, .category-reset').forEach(btn => {
    const active = btn.dataset.category === category;
    btn.classList.toggle('category-selected', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  renderCustomerStores();
  document.getElementById('customer-stores-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderStoreAvatar(store, cls = "w-14 h-14 text-3xl") {
  if (store?.imageUrl) {
    return `<img src="${store.imageUrl}" alt="${escapeHTML(store.name)}" class="${cls} object-cover rounded-2xl border border-slate-200 shrink-0" />`;
  }
  return `<span class="${cls} bg-amber-50 rounded-2xl flex items-center justify-center shrink-0">${store?.icon || '🏪'}</span>`;
}

function renderCustomerStores() {
  const container = document.getElementById('customer-stores-grid');
  const q = (document.getElementById('user-search')?.value || '').toLowerCase().trim();
  const filtered = db.stores.filter(s =>
    (currentCategoryFilter === 'all' || s.category === currentCategoryFilter) &&
    (s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q) || (s.description || '').toLowerCase().includes(q))
  );

  if (filtered.length === 0) {
    container.innerHTML = '<div class="col-span-full py-10 text-center text-slate-400 bg-white rounded-2xl border border-dashed">لا توجد محلات مطابقة</div>';
    return;
  }

  container.innerHTML = filtered.map(store => {
    const isSupermarket = store.category === 'سوبر ماركت';
    const sched = getStoreScheduleStatus(store);
    const rat = getStoreAverageRating(store.id);
    const onlinePill = store.online
      ? `<span class="inline-flex items-center gap-1 text-[11px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full"><span class="w-2 h-2 rounded-full bg-emerald-500"></span> متصل</span>`
      : `<span class="inline-flex items-center gap-1 text-[11px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full"><span class="w-2 h-2 rounded-full bg-slate-400"></span> غير متصل</span>`;
    const schedPill = sched.isOpen
      ? `<span class="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">مفتوح</span>`
      : `<span class="text-[10px] font-extrabold bg-red-100 text-red-700 px-2 py-0.5 rounded-full">مغلق / خارج المواعيد</span>`;
    const ratingText = rat.count > 0 ? `⭐ ${rat.avg} (${rat.count})` : '☆ لا توجد تقييمات';

    return `
      <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
        <div>
          <div class="flex items-center gap-3">
            ${renderStoreAvatar(store)}
            <div>
              <h4 class="font-bold text-base text-slate-800">${escapeHTML(store.name)}</h4>
              <div class="flex items-center gap-1.5 mt-1 flex-wrap">
                <span class="text-[11px] font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md">${escapeHTML(store.category)}</span>
                ${onlinePill}
              </div>
            </div>
          </div>
          <p class="text-xs text-slate-500 mt-2.5">${escapeHTML(store.description || '')}</p>
          <div class="mt-2.5 text-[11px] text-slate-600 bg-slate-50 p-2 rounded-xl space-y-1 font-semibold">
            <div class="flex items-center justify-between gap-1">
              <span>🕒 ${escapeHTML(store.openTime || '08:00 ص')} - ${escapeHTML(store.closeTime || '12:00 ص')}</span>
              ${schedPill}
            </div>
            <div class="flex items-center justify-between text-[10px] text-slate-500">
              <span>الأصناف: <strong>${store.products.length}</strong></span>
              <span class="font-extrabold text-amber-700">${ratingText}</span>
            </div>
          </div>
        </div>

        <div class="flex gap-2">
          <button onclick="openStoreMenuModal('${store.id}')" class="flex-1 bg-slate-900 hover:bg-brand-600 text-white font-bold text-xs py-2.5 rounded-xl transition-all shadow">
            <i class="fa-solid fa-basket-shopping ml-1"></i> استعراض الأصناف
          </button>
          ${isSupermarket ? `
            <button onclick="openSupermarketHubModal('${store.id}')" class="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3 py-2.5 rounded-xl shadow">
              صفحة السوبر ماركت
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// نظام عرض أقسام ومربعات الأحجام لجميع المحلات
function renderGroupedStoreMenu(storeId, storeProducts) {
  const sectionsMap = {};

  storeProducts.forEach(prod => {
    const sec = prod.section || 'عام';
    if (!sectionsMap[sec]) {
      sectionsMap[sec] = {
        emoji: prod.emoji || '🍽️',
        cards: {}
      };
    }

    const match = String(prod.name || '').match(/^(.*?)\s*\((.*?)\)$/);
    const baseName = match ? match[1].trim() : String(prod.name || '').trim();
    const sizeLabel = match ? match[2].trim() : 'عادي';

    if (!sectionsMap[sec].cards[baseName]) {
      sectionsMap[sec].cards[baseName] = {
        baseName,
        emoji: prod.emoji || sectionsMap[sec].emoji || '🛍️',
        desc: prod.desc || '',
        variants: []
      };
    }

    sectionsMap[sec].cards[baseName].variants.push({
      ...prod,
      sizeLabel
    });
  });

  return Object.entries(sectionsMap).map(([sec, secData], idx) => {
    const cardList = Object.values(secData.cards);
    const totalVariants = cardList.reduce((sum, c) => sum + c.variants.length, 0);

    return `
      <details ${idx === 0 ? 'open' : ''} class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <summary class="cursor-pointer select-none bg-slate-50 hover:bg-brand-50 px-4 py-3 flex items-center justify-between gap-2 transition-colors">
          <div class="flex items-center gap-2.5">
            <span class="w-9 h-9 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center text-lg shrink-0">${secData.emoji}</span>
            <div>
              <span class="font-extrabold text-sm text-slate-900 block">${escapeHTML(sec)}</span>
              <span class="text-[11px] text-slate-500 font-semibold">${cardList.length} صنف (${totalVariants} خيار)</span>
            </div>
          </div>
          <i class="fa-solid fa-chevron-down text-xs text-slate-400"></i>
        </summary>

        <div class="p-3 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-slate-100 bg-slate-50/40">
          ${cardList.map(card => {
            const hasMultipleSizes = card.variants.length > 1 || (card.variants[0] && card.variants[0].sizeLabel !== 'عادي');
            const colsClass = card.variants.length === 1
              ? 'grid-cols-1'
              : (card.variants.length === 2 ? 'grid-cols-2' : 'grid-cols-3');

            return `
              <div class="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between gap-2.5">
                <div class="flex items-start justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="text-xl shrink-0">${card.emoji}</span>
                    <div>
                      <h5 class="font-extrabold text-xs sm:text-sm text-slate-900">${escapeHTML(card.baseName)}</h5>
                      ${card.desc ? `<p class="text-[11px] text-slate-500 leading-snug mt-0.5">${escapeHTML(card.desc)}</p>` : ''}
                    </div>
                  </div>
                </div>

                <div class="grid ${colsClass} gap-1.5 pt-1">
                  ${card.variants.map(v => {
                    const stockNum = Number(v.stock ?? 20);
                    const isOut = v.active === false || stockNum <= 0;
                    return `
                      <button type="button"
                        ${isOut ? 'disabled' : `onclick="addToUnifiedCart('${storeId}', '${v.id}')"`}
                        class="${isOut
                          ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                          : 'bg-amber-50/70 hover:bg-brand-500 text-slate-900 hover:text-white border-amber-200 hover:border-brand-500'} border rounded-xl p-2 text-center transition-all flex flex-col items-center justify-center gap-0.5">
                        ${hasMultipleSizes ? `<span class="text-[10px] font-bold opacity-85">${escapeHTML(v.sizeLabel)}</span>` : `<span class="text-[10px] font-bold opacity-75">أضف للسلة</span>`}
                        <strong class="text-xs font-black">${v.price} ج.م</strong>
                        <span class="text-[9px] opacity-75">${isOut ? 'غير متاح' : `متاح: ${stockNum}`}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </details>
    `;
  }).join('');
}

function openStoreMenuModal(storeId) {
  activeModalStore = db.stores.find(s => s.id === storeId);
  if (!activeModalStore) return;
  if (activeModalStore.externalPage || activeModalStore.id === 'store_98') {
    window.location.href = activeModalStore.externalPage || 'restaurant98.html';
    return;
  }
  document.getElementById('menu-modal-avatar').innerHTML = renderStoreAvatar(activeModalStore, 'w-11 h-11 text-2xl');
  document.getElementById('menu-modal-title').innerText = activeModalStore.name;
  document.getElementById('menu-modal-desc').innerText = `${activeModalStore.category} • ${activeModalStore.description || ''}`;
  const pill = document.getElementById('menu-modal-online-pill');
  pill.innerText = activeModalStore.online ? '🟢 متصل الآن' : '⚪ غير متصل';
  pill.className = `text-[11px] px-2 py-0.5 rounded-full font-bold ${activeModalStore.online ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-700 text-slate-400'}`;

  const prods = activeModalStore.products || [];
  if (prods.length === 0) {
    document.getElementById('menu-modal-products').innerHTML = '<p class="text-xs text-slate-400 text-center py-6">لا توجد أصناف حالياً</p>';
  } else {
    document.getElementById('menu-modal-products').innerHTML = renderGroupedStoreMenu(activeModalStore.id, prods);
  }

  updateModalCartBadge();
  document.getElementById('modal-store-menu').classList.remove('hidden');
}

function openSupermarketHubModal(preselectId = null) {
  const markets = db.stores.filter(s => s.category === 'سوبر ماركت');
  if (markets.length === 0) {
    showToast('لا توجد محلات سوبر ماركت مسجلة حالياً', 'error');
    return;
  }
  activeSupermarketId = preselectId && markets.some(m => m.id === preselectId) ? preselectId : markets[0].id;
  activeSupermarketSection = 'الكل';
  renderSupermarketHub(markets);
  document.getElementById('modal-supermarket-hub').classList.remove('hidden');
}

function renderSupermarketHub(markets = null) {
  const list = markets || db.stores.filter(s => s.category === 'سوبر ماركت');
  document.getElementById('supermarket-tabs').innerHTML = list.map(m => `
    <button onclick="activeSupermarketId='${m.id}'; activeSupermarketSection='الكل'; renderSupermarketHub();" class="px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${m.id === activeSupermarketId ? 'bg-blue-700 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
      <span>${m.icon || '🛒'}</span>
      <span>${escapeHTML(m.name)}</span>
      <span class="w-2 h-2 rounded-full ${m.online ? 'bg-emerald-400' : 'bg-slate-400'}"></span>
    </button>
  `).join('');

  const market = list.find(m => m.id === activeSupermarketId) || list[0];
  const sections = ['الكل', ...new Set((market.products || []).map(p => p.section || 'عام'))];
  const items = (market.products || []).filter(p => activeSupermarketSection === 'الكل' || (p.section || 'عام') === activeSupermarketSection);

  document.getElementById('supermarket-active-page').innerHTML = `
    <div class="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h4 class="font-black text-base text-blue-950">${escapeHTML(market.name)} — صفحة المنتجات الكاملة</h4>
        <p class="text-xs text-blue-800">${escapeHTML(market.description || '')} • المواعيد: ${escapeHTML(market.openTime || '08:00 ص')} - ${escapeHTML(market.closeTime || '12:00 ص')}</p>
      </div>
      <div class="flex gap-1.5 flex-wrap">
        ${sections.map(sec => `
          <button onclick="activeSupermarketSection='${sec}'; renderSupermarketHub();" class="px-3 py-1.5 rounded-xl text-xs font-bold ${sec === activeSupermarketSection ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 border border-blue-200'}">${escapeHTML(sec)}</button>
        `).join('')}
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      ${items.map(prod => `
        <div class="bg-white border border-slate-200 rounded-2xl p-3.5 flex flex-col justify-between space-y-2.5 shadow-sm">
          <div class="flex items-start gap-2.5">
            <span class="text-2xl">${prod.emoji || '🛒'}</span>
            <div>
              <span class="text-[10px] font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md">${escapeHTML(prod.section || 'عام')}</span>
              <h5 class="font-bold text-xs text-slate-800 mt-1">${escapeHTML(prod.name)}</h5>
              <p class="text-[11px] text-slate-500">${escapeHTML(prod.desc || '')}</p>
            </div>
          </div>
          <div class="flex items-center justify-between pt-1 border-t border-slate-100">
            <span class="text-xs font-black text-brand-600">${prod.price} ج.م <span class="text-[10px] text-slate-400 font-semibold">(متاح ${prod.stock ?? 20})</span></span>
            <button onclick="addToUnifiedCart('${market.id}', '${prod.id}')" class="bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow">+ أضف للسلة</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function addToUnifiedCart(storeId, productId) {
  const store = db.stores.find(s => s.id === storeId);
  const prod = store?.products.find(p => p.id === productId);
  if (!store || !prod) return;

  if (prod.active === false) {
    playErrorBuzzSound();
    showToast(`عذراً، الصنف (${prod.name}) موقوف مؤقتاً من التاجر`, 'error');
    return;
  }

  const orderCheck = isStoreOrderableNow(store);
  if (!orderCheck.ok) {
    playErrorBuzzSound();
    showToast(orderCheck.message, 'error');
    return;
  }

  const availableStock = Number(prod.stock ?? 0);
  const existing = unifiedCart.find(c => c.storeId === storeId && c.product.id === productId);
  const nextQty = existing ? existing.qty + 1 : 1;
  if (false) {
    playErrorBuzzSound();
    showToast('الكمية المطلوبة غير متوفرة في المخزون', 'error');
    return;
  }
  if (existing) existing.qty = nextQty;
  else unifiedCart.push({ storeId: store.id, storeName: store.name, product: prod, qty: 1 });

  playWaterDropSound();
  ysSaveCart();
  renderUnifiedCart();
  updateModalCartBadge();
  showToast(`💧 تمت إضافة ${prod.name} من (${store.name}) إلى السلة الموحدة`);
}

function updateUnifiedCartQty(storeId, productId, delta) {
  const idx = unifiedCart.findIndex(c => c.storeId === storeId && c.product.id === productId);
  if (idx > -1) {
    if (delta > 0) {
      const store = db.stores.find(s => s.id === storeId);
      const prod = store?.products.find(p => p.id === productId);
      const availableStock = Number(prod?.stock ?? 0);
      if (false) {
        playErrorBuzzSound();
        showToast(`الكمية المتاحة في المخزون (${availableStock}) فقط`, 'error');
        return;
      }
    }
    unifiedCart[idx].qty += delta;
    if (unifiedCart[idx].qty <= 0) unifiedCart.splice(idx, 1);
    playWaterDropSound();
  }
  ysSaveCart();
  renderUnifiedCart();
  updateModalCartBadge();
}

function clearUnifiedCart() {
  unifiedCart = [];
  ysSaveCart();
  renderUnifiedCart();
  updateModalCartBadge();
}

function updateModalCartBadge() {
  const totalQty = unifiedCart.reduce((s, c) => s + c.qty, 0);
  const b1 = document.getElementById('header-cart-badge');
  const b2 = document.getElementById('modal-cart-count-btn');
  if (b1) b1.innerText = totalQty;
  if (b2) b2.innerText = totalQty;
}

function updateCashAvailabilityForZone() {
  const cashOpt = document.getElementById('cash-payment-option');
  const cashNote = document.getElementById('cash-restricted-note');
  const cashRadio = document.querySelector('input[name="payment-method"][value="كاش عند الاستلام"]');
  const vfRadio = document.querySelector('input[name="payment-method"][value="فودافون كاش"]');
  const isAllowed = CASH_ALLOWED_ZONES.includes(selectedZone);

  if (cashOpt) cashOpt.classList.toggle('hidden', !isAllowed);
  if (cashNote) cashNote.classList.toggle('hidden', isAllowed);

  if (!isAllowed && cashRadio && cashRadio.checked) {
    if (vfRadio) vfRadio.checked = true;
    onPaymentMethodChange();
  }
}

function onDeliveryZoneChange() {
  selectedZone = document.querySelector('input[name="delivery-zone"]:checked')?.value || 'hai2';
  updateCashAvailabilityForZone();
  renderUnifiedCart();
}

function detectCustomerZoneGPS() {
  const statusEl = document.getElementById('cust-gps-status');
  if (!navigator.geolocation) {
    showToast('المتصفح لا يدعم GPS', 'error');
    return;
  }
  if (statusEl) statusEl.innerText = '🛰️ جاري التقاط الإحداثيات والتحقق من نطاق التغطية...';
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = Number(pos.coords.latitude.toFixed(6));
      const lng = Number(pos.coords.longitude.toFixed(6));
      const latInput = document.getElementById('order-lat');
      const lngInput = document.getElementById('order-lng');
      const mapInput = document.getElementById('order-map-url');
      if (latInput) latInput.value = lat;
      if (lngInput) lngInput.value = lng;
      if (mapInput) mapInput.value = `https://maps.google.com/?q=${lat},${lng}`;

      const cov = checkCoverageZone(lat, lng);
      if (!cov.inCoverage) {
        if (statusEl) statusEl.innerText = `⛔ الإحداثيات (${lat}, ${lng}) خارج نطاق التغطية الحالي لمدينة أبو زنيمة.`;
        playErrorBuzzSound();
        showToast('الموقع المحدد خارج نطاق التغطية الحالي!', 'error');
        return;
      }
      selectedZone = cov.zone;
      const radio = document.querySelector(`input[name="delivery-zone"][value="${cov.zone}"]`);
      if (radio) radio.checked = true;
      if (statusEl) {
        statusEl.innerText = `✅ ضمن نطاق التغطية (${lat}, ${lng}) — ${ZONE_NAMES[cov.zone]} (رسوم التوصيل ${ZONE_FEES[cov.zone]} ج.م)`;
      }
      playWaterDropSound();
      renderUnifiedCart();
    },
    () => {
      if (statusEl) statusEl.innerText = '⚠️ تعذر التقاط GPS تلقائياً — اختر الشريحة الجغرافية أو أدخل الإحداثيات يدوياً.';
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}


// Cart store and amount checks for the prelaunch test build.
const YS_CART_KEY = 'yalla_sina_unified_cart';
const ysMoney = n => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
function ysKnownPrice(item) {
  if (!item || !item.product || !item.storeId) return null;
  const pid=String(item.product.id || '');
  const catalog = typeof YS_PRODUCT_CATALOG !== 'undefined' ? YS_PRODUCT_CATALOG[item.storeId] : null;
  if (!catalog) return null;
  let id=pid, multiplier=1;
  if (item.storeId==='store_hadeer') {
    if (pid.startsWith('hd_cake_') || pid.includes('_custom_')) return null;
    const m=pid.match(/^(hd_\d+)_(\d+(?:\.\d+)?)$/);
    if (!m) return null;
    id=m[1];multiplier=Number(m[2]);
  }
  const row=catalog.find(x=>x.id===id);
  if (!row || !Number.isFinite(multiplier) || multiplier<=0 || multiplier>100 ||
     (row.unit==='piece' && !Number.isInteger(multiplier))) return null;
  let amount=Number(row.price);
  try {
    const all=JSON.parse(localStorage.getItem('yalla_sina_owner_overrides_v1')||'{}');
    const v=all[item.storeId]?.prices?.[id];
    if(v!==undefined && Number.isFinite(Number(v)) && Number(v)>0) amount=Number(v);
  }catch(e){}
  return ysMoney(amount*multiplier);
}
function ysCheckCartPrices() {
  let changed=false;
  for (const item of unifiedCart) {
    if (!item || !item.product || !Number.isFinite(Number(item.qty)) ||
        Number(item.qty)<=0 || Number(item.qty)>999 ||
        !Number.isInteger(Number(item.qty)) || !Number.isFinite(Number(item.product.price)) ||
        Number(item.product.price)<=0 || Number(item.product.price)>1000000) return {ok:false,reason:'السلة بها سعر أو كمية غير صالحة'};
    const known=ysKnownPrice(item);
    if (known!==null && ysMoney(item.product.price)!==known) {
      item.product.price=known;changed=true;
    }
  }
  return {ok:true,changed};
}
function ysSaveCart() {
  try { localStorage.setItem(YS_CART_KEY,JSON.stringify(unifiedCart)); }catch(e){}
}

function renderUnifiedCart() {
  const priceCheck=ysCheckCartPrices();
  if(priceCheck.ok && priceCheck.changed) ysSaveCart();
  const container = document.getElementById('unified-cart-items');
  const deliveryFee = ZONE_FEES[selectedZone] || 30;
  document.getElementById('uni-zone-label').innerText = ZONE_NAMES[selectedZone] || 'الحي الأول';

  if (unifiedCart.length === 0) {
    container.innerHTML = '<p class="text-xs text-slate-400 text-center py-6 bg-slate-50 rounded-2xl border border-dashed">السلة الموحدة فارغة — أضف أصنافاً من أي محل أو سوبر ماركت.</p>';
    document.getElementById('uni-subtotal').innerText = '0 ج.م';
    if (document.getElementById('uni-service-fee')) document.getElementById('uni-service-fee').innerText = '0.00 ج.م';
    document.getElementById('uni-delivery').innerText = `${deliveryFee} ج.م`;
    document.getElementById('uni-total').innerText = `${deliveryFee} ج.م`;
    refreshPaymentStoreNumbers();
    return;
  }

  const subtotal = ysMoney(unifiedCart.reduce((s, item) => s + Number(item.product.price) * Number(item.qty), 0));
  const serviceFee3Pct = computeCustomer3PctServiceFee(subtotal);
  container.innerHTML = unifiedCart.map(item => `
    <div class="flex items-center justify-between bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs">
      <div>
        <span class="text-[10px] font-extrabold bg-brand-100 text-brand-700 px-2 py-0.5 rounded-md">${escapeHTML(item.storeName)}</span>
        <h5 class="font-bold text-slate-800 mt-1">${escapeHTML(item.product.name)}</h5>
        <span class="text-slate-500">${Number(item.product.price).toFixed(2)} ج.م × ${item.qty} = <strong>${ysMoney(item.product.price * item.qty).toFixed(2)} ج.م</strong></span>
      </div>
      <div class="flex items-center gap-1.5">
        <button onclick="updateUnifiedCartQty('${item.storeId}', '${item.product.id}', -1)" class="w-6 h-6 bg-white border rounded-lg font-bold">-</button>
        <span class="font-extrabold px-1">${item.qty}</span>
        <button onclick="updateUnifiedCartQty('${item.storeId}', '${item.product.id}', 1)" class="w-6 h-6 bg-white border rounded-lg font-bold">+</button>
      </div>
    </div>
  `).join('');

  document.getElementById('uni-subtotal').innerText = `${subtotal} ج.م`;
  if (document.getElementById('uni-service-fee')) document.getElementById('uni-service-fee').innerText = `${serviceFee3Pct.toFixed(2)} ج.م`;
  document.getElementById('uni-delivery').innerText = `${deliveryFee} ج.م`;
  document.getElementById('uni-total').innerText = `${(subtotal + serviceFee3Pct + deliveryFee).toFixed(2)} ج.م`;
  updateCashAvailabilityForZone();
  refreshPaymentStoreNumbers();
}

function refreshPaymentStoreNumbers() {
  const involvedStoreIds = [...new Set(unifiedCart.map(c => c.storeId))];
  const storesToShow = involvedStoreIds.length
    ? db.stores.filter(s => involvedStoreIds.includes(s.id))
    : db.stores.slice(0, 2);

  const vfList = document.getElementById('vodafone-per-store-list');
  if (vfList) {
    vfList.innerHTML = storesToShow.map(s => {
      const num = s.vodafoneCash || '01000000000';
      return `
      <div class="flex items-center justify-between bg-white px-2.5 py-1.5 rounded-lg border border-red-200 gap-2">
        <span>${escapeHTML(s.name)}</span>
        <div class="flex items-center gap-1.5">
          <span class="text-red-700 font-black" dir="ltr">${escapeHTML(num)}</span>
          <button type="button" onclick="copyTextQuick('${escapeHTML(num)}', 'رقم فودافون كاش')" class="bg-red-100 hover:bg-red-200 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded-md transition-all" title="نسخ الرقم">
            <i class="fa-regular fa-copy"></i> نسخ
          </button>
        </div>
      </div>
    `;
    }).join('');
  }

  const ipList = document.getElementById('instapay-per-store-list');
  if (ipList) {
    ipList.innerHTML = storesToShow.map(s => {
      const acc = s.instapay || s.vodafoneCash || '01000000000';
      const instaUrl = `https://ipn.eg/S/transfer?to=${encodeURIComponent(acc)}`;
      return `
        <div class="flex items-center justify-between bg-white px-2.5 py-1.5 rounded-lg border border-purple-200 gap-2">
          <div class="text-[11px]">
            <strong>${escapeHTML(s.name)}:</strong> <span class="text-purple-800 font-bold" dir="ltr">${escapeHTML(acc)}</span>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" onclick="copyTextQuick('${escapeHTML(acc)}', 'حساب إنستاباي')" class="bg-purple-100 hover:bg-purple-200 text-purple-800 text-[10px] font-bold px-2 py-1 rounded-lg transition-all" title="نسخ الحساب">
              <i class="fa-regular fa-copy"></i>
            </button>
            <a href="${instaUrl}" target="_blank" class="bg-purple-700 hover:bg-purple-800 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-lg">فتح إنستاباي</a>
          </div>
        </div>
      `;
    }).join('');
  }
}

function onPaymentMethodChange() {
  const method = document.querySelector('input[name="payment-method"]:checked')?.value || 'كاش عند الاستلام';
  const vfBox = document.getElementById('vodafone-per-store-box');
  const ipBox = document.getElementById('instapay-direct-box');
  const recBox = document.getElementById('transfer-receipt-box');

  vfBox.classList.add('hidden');
  ipBox.classList.add('hidden');
  recBox.classList.add('hidden');
  refreshPaymentStoreNumbers();

  if (method === 'فودافون كاش') {
    vfBox.classList.remove('hidden');
    recBox.classList.remove('hidden');
  } else if (method === 'إنستاباي (InstaPay)') {
    ipBox.classList.remove('hidden');
    recBox.classList.remove('hidden');
  }
}

function handleReceiptImageUpload(event) {
  const file = event.target.files?.[0];
  const preview = document.getElementById('transfer-receipt-preview');
  if (!file) {
    pendingReceiptDataUrl = "";
    preview.classList.add('hidden');
    return;
  }
  validateAndReadMedia(file, ['image/jpeg', 'image/png', 'image/webp'], 900 * 1024, (result) => {
    pendingReceiptDataUrl = result;
    preview.src = pendingReceiptDataUrl;
    preview.classList.remove('hidden');
    playWaterDropSound();
    showToast('تم إرفاق صورة إيصال التحويل');
  });
}

// =========================================================
// ORDERS, INVOICE, RECEIPTS & CANCELLATION
// =========================================================
let ysLastSubmitAt = 0;
function submitUnifiedOrder() {
  const priceCheck=ysCheckCartPrices();
  if (!priceCheck.ok) { showToast(priceCheck.reason,'error'); return; }
  if (priceCheck.changed) { ysSaveCart();renderUnifiedCart();showToast('تم تحديث الأسعار. راجع الإجمالي واضغط تأكيد مرة ثانية','error');return; }

  if(Date.now()-ysLastSubmitAt < 2500) { showToast('الطلب قيد المراجعة، لا تضغط مرتين', 'error'); return; }
  if (unifiedCart.length === 0) {
    playErrorBuzzSound();
    showToast('السلة الموحدة فارغة!', 'error');
    return;
  }

  const latRaw = (document.getElementById('order-lat')?.value || '').trim();
  const lngRaw = (document.getElementById('order-lng')?.value || '').trim();
  const lat = latRaw !== '' ? parseFloat(latRaw) : null;
  const lng = lngRaw !== '' ? parseFloat(lngRaw) : null;
  const cov = checkCoverageZone(lat, lng);
  if (!cov.inCoverage) {
    playErrorBuzzSound();
    showToast('لا يمكن إتمام الطلب: الإحداثيات المدخلة خارج نطاق التغطية!', 'error');
    return;
  }

  for (const sid of [...new Set(unifiedCart.map(c => c.storeId))]) {
    const st = db.stores.find(s => s.id === sid);
    const chk = isStoreOrderableNow(st);
    if (!chk.ok) {
      playErrorBuzzSound();
      showToast(chk.message, 'error');
      return;
    }
  }

  const customerName = (document.getElementById('order-customer-name').value || '').trim();
  const customerPhone = (document.getElementById('order-phone').value || '').trim();
  const extraAddress = (document.getElementById('order-address').value || '').trim();
  const paymentMethod = document.querySelector('input[name="payment-method"]:checked')?.value || 'كاش عند الاستلام';

  // Validate the cart before trusting any totals or issuing a draft order.
  if (!customerName || customerName.length > 120 || extraAddress.length < 5) {
    showToast('اكتب الاسم وعنوان التوصيل بالتفصيل', 'error'); return;
  }
  if (!Array.isArray(unifiedCart) || unifiedCart.some(c =>
    !c || !c.product || !Number.isFinite(Number(c.qty)) || Number(c.qty) <= 0 ||
    !Number.isFinite(Number(c.product.price)) || Number(c.product.price) < 0 ||
    !Number.isFinite(Number(c.qty) * Number(c.product.price))
  )) { showToast('السلة تحتوي على كمية أو سعر غير صالح، راجع السلة', 'error'); return; }
  if (!isValidEgyptianPhone(customerPhone)) {
    playErrorBuzzSound();
    showToast('رقم الهاتف يجب أن يتكون من 11 رقماً فقط!', 'error');
    return;
  }

  if ((paymentMethod === 'فودافون كاش' || paymentMethod === 'إنستاباي (InstaPay)') && !pendingReceiptDataUrl) {
    playErrorBuzzSound();
    showToast('يرجى إرفاق صورة إيصال التحويل أولاً!', 'error');
    return;
  }

  if (paymentMethod !== 'كاش عند الاستلام' && pendingReceiptDataUrl) {
    const fp = computeReceiptFingerprint(pendingReceiptDataUrl);
    const dup = (db.orders || []).find(o => o.receiptFingerprint && o.receiptFingerprint === fp);
    if (dup) {
      playErrorBuzzSound();
      showToast(`تم رفع نفس صورة الإيصال مسبقاً مع الطلب #${dup.id} — يرجى إرفاق إيصال التحويل الجديد!`, 'error');
      return;
    }
  }

  const activeStatuses = ['pending', 'preparing', 'ready', 'in_delivery'];
  const activeSamePhoneOrders = db.orders.filter(o => o.customerPhone === customerPhone && activeStatuses.includes(o.status));

  if (activeSamePhoneOrders.some(o => (o.customerName || '').trim().toLowerCase() === customerName.toLowerCase())) {
    playErrorBuzzSound();
    showToast('غير مسموح بقبول طلب جديد بنفس الاسم ورقم الهاتف قبل انتهاء الطلب القائم!', 'error');
    return;
  }

  const differentNameSamePhone = activeSamePhoneOrders.find(
    o => (o.customerName || '').trim().toLowerCase() !== customerName.toLowerCase()
  );

  const mapUrlInput = (document.getElementById('order-map-url')?.value || '').trim();
  const draftOrderPayload = {
    customerName,
    customerPhone,
    address: extraAddress ? `${ZONE_NAMES[selectedZone]} - ${extraAddress}` : ZONE_NAMES[selectedZone],
    zone: selectedZone,
    deliveryFee: ZONE_FEES[selectedZone] || 30,
    paymentMethod,
    receiptImage: paymentMethod === 'كاش عند الاستلام' ? '' : pendingReceiptDataUrl,
    coords: (lat !== null && lng !== null) ? { lat, lng } : null,
    mapUrl: mapUrlInput || (lat !== null && lng !== null ? `https://maps.google.com/?q=${lat},${lng}` : '')
  };

  if (differentNameSamePhone) {
    pendingPhoneMismatchOrder = draftOrderPayload;
    document.getElementById('phone-confirm-text').innerText =
      `رقم الهاتف (${customerPhone}) مرتبط بطلب قائم باسم (${differentNameSamePhone.customerName}). هل تؤكد إتمام الطلب باسم (${customerName})؟`;
    document.getElementById('modal-phone-confirm').classList.remove('hidden');
    return;
  }

  ysLastSubmitAt = Date.now();
  finalizeUnifiedOrder(draftOrderPayload);
}

function resolvePhoneMismatch(confirmed) {
  document.getElementById('modal-phone-confirm').classList.add('hidden');
  if (confirmed && pendingPhoneMismatchOrder) {
    const payload = pendingPhoneMismatchOrder;
    pendingPhoneMismatchOrder = null;
    ysLastSubmitAt = Date.now();
    finalizeUnifiedOrder(payload);
  } else {
    pendingPhoneMismatchOrder = null;
  }
}

function finalizeUnifiedOrder(payload) {
  const priceCheck=ysCheckCartPrices();
  if (!priceCheck.ok || priceCheck.changed) { ysSaveCart();renderUnifiedCart();showToast('راجع أسعار السلة قبل التأكيد','error');return; }

  for (const item of unifiedCart) {
    const stObj = db.stores.find(s => s.id === item.storeId);
    const prObj = stObj?.products.find(p => p.id === item.product.id);
    if (!stObj || (!prObj && !stObj.externalPage)) {
      playErrorBuzzSound();
      showToast(`الكمية المطلوبة من (${item.product.name}) لم تعد متوفرة في المخزون`, 'error');
      return;
    }
  }

  const storeIdsInvolved = [...new Set(unifiedCart.map(c => c.storeId))];
  const storeBreakdowns = storeIdsInvolved.map(sid => {
    const sObj = db.stores.find(s => s.id === sid);
    const sItems = unifiedCart.filter(c => c.storeId === sid);
    const storeSubtotal = sItems.reduce((sum, x) => sum + x.product.price * x.qty, 0);
    const storeFee2Pct = computeStore2PctCommission(storeSubtotal);
    const customerServiceFee3Pct = 0; // Allocated from the order-wide service fee below.
    const storeNetPayout = Number(Math.max(0, storeSubtotal - storeFee2Pct).toFixed(2));
    return {
      storeId: sid,
      storeName: sObj?.name || sid,
      subtotal: storeSubtotal,
      storeFee2Pct,
      customerServiceFee3Pct,
      commission5Pct: storeFee2Pct,
      storeNetPayout,
      shopStatus: 'pending',
      notifiedAt: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    };
  });

  const subtotalAmount = ysMoney(storeBreakdowns.reduce((s, b) => s + b.subtotal, 0));
  const totalStoreFee2Pct = Number(storeBreakdowns.reduce((s, b) => s + b.storeFee2Pct, 0).toFixed(2));
  const totalCustomerServiceFee3Pct = computeCustomer3PctServiceFee(subtotalAmount);
  // Distribute the single charge proportionally across stores, including rounding.
  let assignedCustomerFee = 0;
  storeBreakdowns.forEach((breakdown, index) => {
    const allocation = index === storeBreakdowns.length - 1
      ? Number((totalCustomerServiceFee3Pct - assignedCustomerFee).toFixed(2))
      : Number((totalCustomerServiceFee3Pct * breakdown.subtotal / subtotalAmount).toFixed(2));
    breakdown.customerServiceFee3Pct = allocation;
    assignedCustomerFee = Number((assignedCustomerFee + allocation).toFixed(2));
  });
  const totalAmount = ysMoney(subtotalAmount + totalCustomerServiceFee3Pct + Number(payload.deliveryFee || 0));
  const hasTransfer = payload.paymentMethod !== 'كاش عند الاستلام' && Boolean(payload.receiptImage);
  const orderId = "ORD-" + Math.floor(1000 + Math.random() * 9000);

  const newOrder = {
    id: orderId,
    customerName: payload.customerName,
    customerPhone: payload.customerPhone,
    address: payload.address,
    zone: payload.zone,
    customerCoords: payload.coords || null,
    mapUrl: payload.mapUrl || '',
    storeIds: storeIdsInvolved,
    storeName: storeBreakdowns.map(b => b.storeName).join(' + '),
    storeBreakdowns,
    items: unifiedCart.map(c => ({
      storeId: c.storeId,
      storeName: c.storeName,
      productId: c.product.id,
      name: c.product.name,
      qty: c.qty,
      price: c.product.price
    })),
    subtotalAmount,
    serviceFee3Pct: totalCustomerServiceFee3Pct,
    storeFee2Pct: totalStoreFee2Pct,
    deliveryFee: payload.deliveryFee,
    totalAmount,
    commission5Pct: Number((totalStoreFee2Pct + totalCustomerServiceFee3Pct).toFixed(2)),
    paymentMethod: payload.paymentMethod,
    receiptImage: payload.receiptImage,
    receiptStatus: hasTransfer ? 'pending_review' : 'not_required',
    receiptOrderRef: hasTransfer ? orderId : '',
    receiptFingerprint: hasTransfer ? computeReceiptFingerprint(payload.receiptImage) : '',
    cancelReason: '',
    status: "pending",
    driverId: null,
    driverName: null,
    statusHistory: [],
    createdAt: Date.now(),
    timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
    fullDate: new Date().toLocaleDateString('ar-EG')
  };

  appendOrderHistory(newOrder, 'pending', 'العميل', `تم إنشاء الطلب (${ZONE_NAMES[newOrder.zone] || 'الحي الأول'})`);

  unifiedCart.forEach(item => {
    const stObj = db.stores.find(s => s.id === item.storeId);
    const prObj = stObj?.products.find(p => p.id === item.product.id);
    if (prObj) prObj.stock = Math.max(0, Number(prObj.stock ?? 0) - item.qty);
  });

  db.orders.unshift(newOrder);
  if (!db.users.some(u => u.phone === payload.customerPhone)) {
    db.users.push({ name: payload.customerName, phone: payload.customerPhone, address: payload.address });
  }

  unifiedCart = [];
  try { localStorage.setItem('yalla_sina_unified_cart', '[]'); } catch (e) {}
  pendingReceiptDataUrl = "";
  const recFile = document.getElementById('transfer-receipt-file');
  if (recFile) recFile.value = "";
  document.getElementById('transfer-receipt-preview').classList.add('hidden');
  saveState();
  updateModalCartBadge();

  playOrderSuccessCheckSound();
  storeBreakdowns.forEach(b => showToast(`🔔 إشعار للمحل (${b.storeName}): وصل أوردر جديد #${orderId}`));
  openOrderInvoiceModal(orderId);
}

function openOrderInvoiceModal(orderId) {
  const o = db.orders.find(ord => ord.id === orderId);
  if (!o) return;
  document.getElementById('inv-order-id').innerText = `#${o.id}`;
  document.getElementById('inv-date').innerText = `${o.fullDate || ''} • ${o.timestamp}`;
  document.getElementById('inv-customer-name').innerText = o.customerName;
  document.getElementById('inv-customer-phone').innerText = o.customerPhone;
  document.getElementById('inv-customer-address').innerText = o.address;
  document.getElementById('inv-store-name').innerText = o.storeName;
  document.getElementById('inv-payment-method').innerText = o.paymentMethod;
  document.getElementById('inv-distance').innerText = ZONE_NAMES[o.zone] || 'الحي الأول';
  document.getElementById('inv-items-tbody').innerHTML = o.items.map(i => `
    <tr>
      <td class="p-2 font-bold text-black">${escapeHTML(i.name)} <span class="text-[10px] font-bold text-black">(${escapeHTML(i.storeName)})</span></td>
      <td class="p-2 text-center">${i.qty}</td>
      <td class="p-2 text-center">${i.price} ج.م</td>
      <td class="p-2 text-left font-bold">${i.price * i.qty} ج.م</td>
    </tr>
  `).join('');

  const invSvc = typeof o.serviceFee3Pct === 'number' ? o.serviceFee3Pct : computeCustomer3PctServiceFee(o.subtotalAmount || 0);
  document.getElementById('inv-subtotal').innerText = `${o.subtotalAmount} ج.م`;
  if (document.getElementById('inv-service-fee')) document.getElementById('inv-service-fee').innerText = `${invSvc.toFixed(2)} ج.م`;
  document.getElementById('inv-delivery').innerText = `${o.deliveryFee} ج.م`;
  document.getElementById('inv-total').innerText = `${o.totalAmount} ج.م`;

  const recWrap = document.getElementById('inv-receipt-wrapper');
  if (o.receiptImage) {
    document.getElementById('inv-receipt-img').src = o.receiptImage;
    recWrap.classList.remove('hidden');
  } else {
    recWrap.classList.add('hidden');
  }
  document.getElementById('modal-order-invoice').classList.remove('hidden');
}

function openReceiptViewer(orderId) {
  const o = db.orders.find(ord => ord.id === orderId);
  if (!o || !o.receiptImage) {
    showToast('لا توجد صورة إيصال مرفقة لهذا الطلب', 'error');
    return;
  }
  document.getElementById('receipt-viewer-img').src = o.receiptImage;
  document.getElementById('modal-receipt-viewer').classList.remove('hidden');
}

function renderReceiptBadgeHTML(order) {
  const st = order?.receiptStatus || (order?.receiptImage ? 'pending_review' : 'not_required');
  const meta = RECEIPT_STATUS_META[st] || RECEIPT_STATUS_META.not_required;
  const refText = order?.receiptOrderRef ? ` • مرتبط بـ #${order.receiptOrderRef}` : '';
  return `<span class="inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${meta.cls}">${meta.label}${refText}</span>`;
}

function updateOrderReceiptStatus(orderId, nextReceiptStatus) {
  const order = db.orders.find(o => o.id === orderId);
  if (!order) return;
  if (nextReceiptStatus === 'rejected') {
    const reason = prompt('اكتب سبب رفض الإيصال:', 'الصورة غير واضحة أو المبلغ غير مطابق');
    if (!reason || !reason.trim()) return;
    order.receiptRejectReason = reason.trim();
    appendOrderHistory(order, order.status, 'الإدارة / التاجر', `تم رفض الإيصال: ${order.receiptRejectReason}`);
  } else if (nextReceiptStatus === 'approved') {
    order.receiptRejectReason = '';
    appendOrderHistory(order, order.status, 'الإدارة / التاجر', `تم قبول ومطابقة الإيصال للطلب #${order.id}`);
  }
  order.receiptStatus = nextReceiptStatus;
  order.receiptOrderRef = order.id;
  saveState();
  playOrderSuccessCheckSound();
  showToast(nextReceiptStatus === 'approved' ? `تم قبول إيصال الطلب #${order.id}` : `تم رفض إيصال الطلب #${order.id}`);
}

function cancelOrderWithReason(orderId, actorLabel = 'العميل') {
  const order = db.orders.find(o => o.id === orderId);
  if (!order) return;
  if (!canTransitionOrder(order.status, 'cancelled')) {
    playErrorBuzzSound();
    showToast('لا يمكن إلغاء الطلب في حالته الحالية', 'error');
    return;
  }
  const reason = prompt('يرجى كتابة سبب إلغاء الطلب:', 'تغيير رغبة العميل');
  if (!reason || !reason.trim()) return;
  order.status = 'cancelled';
  order.cancelReason = reason.trim();
  (order.storeBreakdowns || []).forEach(b => {
    if (!b.stockRestored) {
      b.stockRestored = true;
      const st = db.stores.find(s => s.id === b.storeId);
      (order.items || []).filter(i => i.storeId === b.storeId).forEach(item => {
        const pr = st?.products.find(p => p.id === item.productId || p.name === item.name);
        if (pr) pr.stock = Number(pr.stock ?? 0) + Number(item.qty || 0);
      });
    }
    b.shopStatus = 'cancelled';
  });
  appendOrderHistory(order, 'cancelled', actorLabel, `سبب الإلغاء: ${order.cancelReason}`);
  saveState();
  showToast(`تم إلغاء الطلب #${order.id} وتسجيل السبب وإرجاع الكميات للمخزون`);
}

function renderCustomerOrders() {
  // تقييم مستقل بعد التسليم
  const done=(db.orders||[]).some(o=>o.status==='delivered');
  let reviewLink=document.getElementById('ys-review-link');
  if(done&&!reviewLink){reviewLink=document.createElement('a');reviewLink.id='ys-review-link';reviewLink.href='reviews.html';reviewLink.className='block text-center bg-amber-500 text-white font-black rounded-xl p-3';reviewLink.textContent='⭐ قيّم المطعم بعد استلام الطلب';document.getElementById('customer-orders-list')?.before(reviewLink)}
  const container = document.getElementById('customer-orders-list');
  if (db.orders.length === 0) {
    container.innerHTML = '<p class="text-xs text-slate-400 text-center py-4">لا توجد طلبات مسجلة بعد.</p>';
    return;
  }
  container.innerHTML = db.orders.map(o => {
    const curIdx = ORDER_LIFECYCLE_STEPS.indexOf(o.status);
    const stepper = ORDER_LIFECYCLE_STEPS.map((st, idx) => {
      const done = curIdx >= idx;
      return `<span class="text-[9px] font-bold px-2 py-0.5 rounded-full ${done ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'}">${ORDER_STATUS_LABELS[st].split('/')[0].trim()}</span>`;
    }).join('<span class="text-slate-300 text-[10px]">←</span>');
    const mapBtn = o.mapUrl ? `<a href="${escapeHTML(o.mapUrl)}" target="_blank" class="text-[11px] font-bold text-blue-700 underline">موقع GPS</a>` : '';
    const cancelBtn = canTransitionOrder(o.status, 'cancelled')
      ? `<button onclick="cancelOrderWithReason('${o.id}', 'العميل')" class="bg-red-100 hover:bg-red-200 text-red-700 text-[11px] font-bold px-2.5 py-1 rounded-xl">إلغاء الطلب</button>`
      : '';
    const driverBusyNote = o.driverId && o.status === 'in_delivery'
      ? `<span class="text-[11px] font-extrabold bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full">🚴 الطيار (${escapeHTML(o.driverName)}) مشغول بتوصيل أوردر حالياً</span>`
      : '';

    return `
      <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="font-extrabold text-sm text-slate-800">طلب #${o.id}</span>
            <span class="text-xs text-brand-700 font-bold">• ${escapeHTML(o.storeName)}</span>
            ${getStatusBadgeHTML(o.status)}
            ${renderReceiptBadgeHTML(o)}
            ${driverBusyNote}
          </div>
          <div class="flex items-center gap-2">
            ${cancelBtn}
            <button onclick="openOrderInvoiceModal('${o.id}')" class="bg-slate-900 hover:bg-brand-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl">فاتورة PDF</button>
            <span class="text-sm font-black text-slate-900">${o.totalAmount} ج.م</span>
          </div>
        </div>
        <div class="flex items-center gap-1 flex-wrap">${stepper}</div>
        ${o.receiptStatus === 'rejected' ? `
          <div class="bg-red-50 border border-red-200 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span class="font-bold text-red-800">⚠️ تم رفض إيصال التحويل${o.receiptRejectReason ? `: ${escapeHTML(o.receiptRejectReason)}` : ''}</span>
            <label class="cursor-pointer bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-1 rounded-lg shadow transition-all">
              <i class="fa-solid fa-upload ml-1"></i> إعادة رفع الإيصال
              <input type="file" accept="image/jpeg,image/png,image/webp" class="hidden" onchange="reuploadOrderReceipt('${o.id}', event)" />
            </label>
          </div>
        ` : ''}
        ${o.cancelReason ? `<p class="text-[11px] font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-lg">السبب المسجل: ${escapeHTML(o.cancelReason)}</p>` : ''}
        <p class="text-xs text-slate-600">العميل: ${escapeHTML(o.customerName)} (${escapeHTML(o.customerPhone)}) • ${escapeHTML(o.address)} ${mapBtn}</p>
        <p class="text-xs text-slate-500">الأصناف: ${o.items.map(i => `${escapeHTML(i.name)} ×${i.qty}`).join('، ')}</p>
      </div>
    `;
  }).join('');
}

// =========================================================
// MERCHANT VIEW
// =========================================================
function cycleMerchantManualOpenState() {
  const store = db.stores.find(s => s.id === currentSelectedStoreId);
  if (!store) return;
  const seq = ['auto', 'open', 'closed'];
  const curIdx = seq.indexOf(store.manualOpenState || 'auto');
  store.manualOpenState = seq[(curIdx + 1) % seq.length];
  saveState();
  playWaterDropSound();
  const mapText = { auto: 'تلقائي حسب المواعيد', open: 'مفتوح الآن (يدوي)', closed: 'مغلق مؤقتاً (يدوي)' };
  showToast(`تم تحديث حالة المتجر (${store.name}): ${mapText[store.manualOpenState]}`);
}

function toggleProductActive(prodId) {
  const store = db.stores.find(s => s.id === currentSelectedStoreId);
  const prod = store?.products.find(p => p.id === prodId);
  if (!prod) return;
  prod.active = prod.active === false ? true : false;
  if (!prod.active) {
    unifiedCart = unifiedCart.filter(c => !(c.storeId === store.id && c.product.id === prod.id));
    updateModalCartBadge();
  }
  saveState();
  playWaterDropSound();
  showToast(prod.active ? `تم تفعيل الصنف (${prod.name})` : `تم إيقاف الصنف (${prod.name}) مؤقتاً`);
}

function renderMerchantPanel() {
  const store = db.stores.find(s => s.id === currentSelectedStoreId);
  if (!store) return;

  document.getElementById('merchant-avatar').innerHTML = renderStoreAvatar(store, 'w-12 h-12 text-2xl');
  document.getElementById('merchant-store-name').innerText = store.name;

  const onlineBadge = document.getElementById('merchant-online-badge');
  onlineBadge.className = store.online
    ? "inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300"
    : "inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600";
  onlineBadge.innerHTML = store.online
    ? '<span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> متصل الآن'
    : '<span class="w-2.5 h-2.5 rounded-full bg-slate-400"></span> غير متصل';

  const manualBtn = document.getElementById('merchant-toggle-open-btn');
  if (manualBtn) {
    const mState = store.manualOpenState || 'auto';
    if (mState === 'open') {
      manualBtn.className = 'text-xs bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl font-bold shadow flex items-center gap-1.5';
      manualBtn.innerHTML = '<i class="fa-solid fa-door-open"></i> حالة المتجر: مفتوح يدوياً';
    } else if (mState === 'closed') {
      manualBtn.className = 'text-xs bg-red-600 hover:bg-red-700 text-white px-3.5 py-2 rounded-xl font-bold shadow flex items-center gap-1.5';
      manualBtn.innerHTML = '<i class="fa-solid fa-door-closed"></i> حالة المتجر: مغلق يدوياً';
    } else {
      manualBtn.className = 'text-xs bg-slate-700 hover:bg-slate-800 text-white px-3.5 py-2 rounded-xl font-bold shadow flex items-center gap-1.5';
      manualBtn.innerHTML = '<i class="fa-solid fa-clock"></i> حالة المتجر: تلقائي حسب المواعيد';
    }
  }

  document.getElementById('merchant-hours-summary').innerText = `🕒 المواعيد: ${store.openTime || '08:00 ص'} - ${store.closeTime || '12:00 ص'}`;
  document.getElementById('merchant-contacts-summary').innerText = `📱 فودافون كاش: ${store.vodafoneCash} | ⚡ إنستاباي: ${store.instapay}`;
  document.getElementById('merchant-whatsapp-shortcut-btn').href = `https://wa.me/2${(store.whatsapp || '01000000000').replace(/^0/, '')}`;

  const storeOrders = db.orders.filter(o => Array.isArray(o.storeIds) ? o.storeIds.includes(store.id) : o.storeId === store.id);
  const pendingCount = storeOrders.filter(o => {
    const br = (o.storeBreakdowns || []).find(b => b.storeId === store.id);
    const st = br ? br.shopStatus : o.status;
    return st === 'pending' || st === 'preparing';
  }).length;

  const periodSel = document.getElementById('merchant-period-select')?.value || 'all';
  const now = new Date();
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const sevenDays = Date.now() - 7 * 24 * 60 * 60 * 1000;

  let deliveredCount = 0;
  let periodNet = 0;
  storeOrders.filter(o => o.status === 'delivered').forEach(o => {
    const br = (o.storeBreakdowns || []).find(b => b.storeId === store.id);
    if (!br || br.shopStatus === 'rejected' || br.shopStatus === 'cancelled') return;
    deliveredCount += 1;
    const ts = typeof o.createdAt === 'number' ? o.createdAt : Date.now();
    const inPeriod =
      periodSel === 'all' ||
      (periodSel === 'today' && ts >= startToday) ||
      (periodSel === 'week' && ts >= sevenDays) ||
      (periodSel === 'month' && ts >= startMonth);
    if (inPeriod) {
      const f2 = typeof br.storeFee2Pct === 'number' ? br.storeFee2Pct : computeStore2PctCommission(br.subtotal || 0);
      periodNet += Math.max(0, Number(br.subtotal || 0) - f2);
    }
  });

  document.getElementById('stat-merchant-pending').innerText = pendingCount;
  document.getElementById('stat-merchant-delivered-count').innerText = deliveredCount;
  document.getElementById('stat-merchant-net-sales').innerText = `${periodNet.toFixed(2)} ج.م`;
  document.getElementById('merchant-orders-count').innerText = `${storeOrders.length} طلب`;

  document.getElementById('merchant-orders-list').innerHTML = storeOrders.map(o => {
    const br = (o.storeBreakdowns || []).find(b => b.storeId === store.id) || {
      subtotal: o.subtotalAmount,
      commission5Pct: o.commission5Pct,
      storeNetPayout: o.subtotalAmount - o.commission5Pct,
      shopStatus: o.status
    };
    const shopSt = br.shopStatus || o.status;
    const displayShopSt = shopSt === 'ready' && ['in_delivery', 'delivered'].includes(o.status) ? o.status : shopSt;
    const myItems = o.items.filter(i => i.storeId === store.id);
    const fee2 = typeof br.storeFee2Pct === 'number' ? br.storeFee2Pct : computeStore2PctCommission(br.subtotal);

    return `
      <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5">
        <div class="flex justify-between items-start">
          <div>
            <span class="font-extrabold text-sm text-slate-800">إشعار طلب للمحل — #${o.id}</span>
            <span class="text-xs text-slate-500 block">العميل: ${escapeHTML(o.customerName)} (${escapeHTML(o.customerPhone)}) • ${escapeHTML(o.address)}</span>
          </div>
          ${getStatusBadgeHTML(displayShopSt)}
        </div>
        <div class="bg-white p-2.5 rounded-xl border text-xs space-y-1">
          ${myItems.map(i => `<div class="flex justify-between"><span>• ${escapeHTML(i.name)} ×${i.qty}</span><span>${i.price * i.qty} ج.م</span></div>`).join('')}
        </div>
        <div class="bg-blue-50/70 border border-blue-200 rounded-xl p-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
          <span>إجمالي أصناف المحل: <strong>${br.subtotal} ج.م</strong></span>
          <span class="text-blue-800">عمولة المحل (2%): <strong>${fee2.toFixed(2)} ج.م</strong></span>
          <span class="text-emerald-700 font-black">الداخِل للمحل: ${Number(Math.max(0, br.subtotal - fee2)).toFixed(2)} ج.م</span>
        </div>
        ${o.receiptImage ? `<button onclick="openReceiptViewer('${o.id}')" class="text-xs bg-amber-500 text-white font-bold px-3 py-1 rounded-lg">عرض إيصال التحويل</button>` : ''}
        <div class="flex gap-2 pt-1">
          ${shopSt === 'pending' ? `
            <button onclick="merchantAdvanceOrder('${o.id}', 'preparing')" class="flex-1 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs py-2 rounded-xl shadow">
              <i class="fa-solid fa-check ml-1"></i> قبول وبدء التحضير
            </button>
            <button onclick="merchantAdvanceOrder('${o.id}', 'rejected')" class="px-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-2 rounded-xl shadow">
              <i class="fa-solid fa-xmark ml-1"></i> رفض الأوردر
            </button>
          ` : ''}
          ${shopSt === 'preparing' ? `
            <button onclick="merchantAdvanceOrder('${o.id}', 'ready')" class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2 rounded-xl shadow">
              إنهاء التحضير (في انتظار الطيار)
            </button>
            <button onclick="merchantAdvanceOrder('${o.id}', 'rejected')" class="px-4 bg-red-100 hover:bg-red-200 text-red-700 border border-red-300 font-bold text-xs py-2 rounded-xl">رفض</button>
          ` : ''}
          ${displayShopSt === 'ready' ? `<span class="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl w-full text-center">✅ طلب هذا المحل جاهز وفي انتظار الطيار</span>` : ''}
          ${displayShopSt === 'in_delivery' ? `<div class="w-full text-xs font-bold p-2 rounded-lg bg-blue-50 border border-blue-200 text-blue-900">الطيار ${escapeHTML(o.driverName || '')} قبل الطلب وبدأ التوصيل. ${br.handoffConfirmedAt ? 'تم تأكيد تسليم الطلب للطيار' : 'يرجى تأكيد التسليم للطيار بعد الاستلام الفعلي.'}</div>${!br.handoffConfirmedAt ? `<button type="button" onclick="merchantConfirmHandoff('${o.id}')" class="w-full bg-blue-700 text-white text-xs font-bold rounded-lg py-2">تأكيد تسليم الطلب للطيار</button>` : ''}` : ''}
          ${displayShopSt === 'delivered' ? `<div class="w-full text-xs font-bold p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">تم توصيل الطلب للعميل ${br.handoffConfirmedAt ? '، والتسليم للطيار مؤكد' : ''}</div>` : ''}
          ${displayShopSt === 'rejected' ? `<span class="text-xs font-extrabold text-red-700 bg-red-50 border border-red-200 px-3 py-1.5 rounded-xl w-full text-center">❌ تم رفض هذا الطلب من صاحب المكان</span>` : ''}
        </div>
      </div>
    `;
  }).join('') || '<p class="text-xs text-slate-400 text-center py-6">لا توجد طلبات واردة لهذا المحل</p>';

  document.getElementById('merchant-products-list').innerHTML = (store.products || []).map(p => {
    const isActive = p.active !== false;
    return `
      <div class="flex items-center justify-between ${isActive ? 'bg-slate-50' : 'bg-red-50/50 opacity-75'} p-3 rounded-xl border ${isActive ? 'border-slate-200' : 'border-red-200'}">
        <div class="flex items-center gap-2.5">
          <span class="text-xl">${p.emoji || '🛍️'}</span>
          <div>
            <h5 class="font-bold text-xs text-slate-800">${escapeHTML(p.name)}
              <span class="bg-slate-200 text-slate-800 px-1.5 py-0.5 rounded text-[10px]">كمية: ${p.stock ?? 20}</span>
              ${!isActive ? '<span class="bg-red-100 text-red-700 px-1.5 py-0.5 rounded text-[10px] font-extrabold">موقوف</span>' : ''}
            </h5>
            <span class="text-xs text-brand-600 font-extrabold">${p.price} ج.م</span>
          </div>
        </div>
        <div class="flex items-center gap-1">
          <button onclick="toggleProductActive('${p.id}')" class="text-[10px] font-bold px-2 py-1 rounded-lg ${isActive ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">
            ${isActive ? 'إيقاف' : 'تفعيل'}
          </button>
          <button onclick="openEditProductModal('${p.id}')" class="text-blue-600 hover:bg-blue-50 p-1.5 rounded-lg text-xs"><i class="fa-solid fa-pen"></i></button>
          <button onclick="deleteProduct('${p.id}')" class="text-red-500 hover:bg-red-50 p-1.5 rounded-lg text-xs"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
    `;
  }).join('');
}

function merchantConfirmHandoff(orderId) {
  const order = db.orders.find(o => o.id === orderId);
  const myStore=currentSelectedStoreId;
  const br=order?.storeBreakdowns?.find(b => b.storeId===myStore);
  if (!order || !br || !order.driverId || order.status!=='in_delivery' || br.shopStatus!=='ready') {
    showToast('لا يمكن التأكيد قبل قبول الطيار واستلامه للطلب', 'error');return;
  }
  if (!br.handoffConfirmedAt) {
    br.handoffConfirmedAt=new Date().toISOString();
    br.handoffDriverId=order.driverId;
    appendOrderHistory(order,'in_delivery',br.storeName||'صاحب المحل','أكد تسليم طلب هذا المحل للطيار');
    saveState();
  }
  showToast('تم تسجيل تأكيد التسليم للطيار');
}

function merchantAdvanceOrder(orderId, nextStatus) {
  const order = db.orders.find(o => o.id === orderId);
  const store = db.stores.find(s => s.id === currentSelectedStoreId);
  if (!order || !store) return;

  const breakdowns = Array.isArray(order.storeBreakdowns) ? order.storeBreakdowns : [];
  const myBr = breakdowns.find(b => b.storeId === store.id);
  const curShopStatus = myBr ? myBr.shopStatus : order.status;

  if (!canTransitionOrder(curShopStatus, nextStatus)) {
    playErrorBuzzSound();
    showToast(`انتقال غير مسموح من (${ORDER_STATUS_LABELS[curShopStatus] || curShopStatus}) إلى (${ORDER_STATUS_LABELS[nextStatus] || nextStatus})`, 'error');
    return;
  }

  if (nextStatus === 'rejected') {
    const reason = prompt('يرجى تسجيل سبب رفض الطلب:', 'الصنف غير متوفر حالياً');
    if (!reason || !reason.trim()) return;
    order.cancelReason = reason.trim();
    if (myBr) {
      myBr.shopStatus = 'rejected';
      myBr.rejectReason = reason.trim();
      if (!myBr.stockRestored) {
        myBr.stockRestored = true;
        (order.items || [])
          .filter(i => i.storeId === store.id)
          .forEach(item => {
            const prod = (store.products || []).find(p => (item.productId && p.id === item.productId) || p.name === item.name);
            if (prod) prod.stock = Number(prod.stock ?? 0) + Number(item.qty || 0);
          });
      }
    }
    appendOrderHistory(order, 'rejected', store.name, `سبب الرفض: ${reason.trim()}`);

    const activeBreakdowns = breakdowns.filter(b => b.shopStatus !== 'rejected');
    const activeSubtotal = activeBreakdowns.reduce((s, b) => s + Number(b.subtotal || 0), 0);
    const activeStoreFee2 = Number(activeBreakdowns.reduce((s, b) => s + Number(b.storeFee2Pct ?? computeStore2PctCommission(b.subtotal || 0)), 0).toFixed(2));
    const activeServiceFee3 = activeBreakdowns.length ? computeCustomer3PctServiceFee(activeSubtotal) : 0;

    order.subtotalAmount = activeSubtotal;
    order.storeFee2Pct = activeStoreFee2;
    order.serviceFee3Pct = activeServiceFee3;
    order.commission5Pct = Number((activeStoreFee2 + activeServiceFee3).toFixed(2));
    order.totalAmount = activeBreakdowns.length
      ? Number((activeSubtotal + activeServiceFee3 + Number(order.deliveryFee || 0)).toFixed(2))
      : 0;

    if (activeBreakdowns.length === 0) order.status = 'rejected';
    else if (activeBreakdowns.every(b => b.shopStatus === 'ready')) order.status = 'ready';

    saveState();
    playErrorBuzzSound();
    showToast(`❌ تم رفض طلب (${store.name}) في الأوردر #${order.id} وإرجاع الكميات للمخزون`, 'error');
    return;
  }

  if (myBr) myBr.shopStatus = nextStatus;
  appendOrderHistory(order, nextStatus, store.name, ORDER_STATUS_LABELS[nextStatus] || nextStatus);

  const activeBreakdowns = breakdowns.filter(b => b.shopStatus !== 'rejected');
  const allShopsReady = activeBreakdowns.length > 0
    ? activeBreakdowns.every(b => b.shopStatus === 'ready')
    : (nextStatus === 'ready');

  if (allShopsReady) order.status = 'ready';
  else if (order.status === 'pending') order.status = 'preparing';

  saveState();
  playOrderSuccessCheckSound();

  if (nextStatus === 'ready' && allShopsReady) {
    const places = activeBreakdowns.map(b => b.storeName).join(' + ') || store.name;
    const msg = `جميع المحلات أنهت أوردر العميل (${order.customerName}) #${order.id} وفي انتظار الطيار في: ${places}`;
    showToast(`🏍️ إشعار للطيار: ${msg}`);
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('أوردر مجمع جاهز في جميع المحلات', { body: msg });
    }
  } else if (nextStatus === 'ready') {
    showToast(`✅ تم تجهيز طلب (${store.name}) للأوردر #${order.id} — بانتظار انتهاء باقي المحلات`);
  } else if (nextStatus === 'preparing') {
    showToast(`✅ تم قبول الأوردر #${order.id} وبدأ التحضير في (${store.name})`);
  }
}

function openAddProductModal() {
  document.getElementById('prod-modal-title').innerText = 'إضافة صنف جديد للمحل';
  document.getElementById('edit-prod-id').value = '';
  document.getElementById('prod-name').value = '';
  document.getElementById('prod-price').value = '';
  document.getElementById('prod-stock').value = '20';
  document.getElementById('prod-section').value = 'عام';
  document.getElementById('prod-emoji').value = '🛍️';
  document.getElementById('prod-desc').value = '';
  document.getElementById('modal-add-product').classList.remove('hidden');
}

function openEditProductModal(prodId) {
  const store = db.stores.find(s => s.id === currentSelectedStoreId);
  const prod = store?.products.find(p => p.id === prodId);
  if (!prod) return;
  document.getElementById('prod-modal-title').innerText = 'تعديل الصنف والكمية';
  document.getElementById('edit-prod-id').value = prod.id;
  document.getElementById('prod-name').value = prod.name;
  document.getElementById('prod-price').value = prod.price;
  document.getElementById('prod-stock').value = prod.stock ?? 20;
  document.getElementById('prod-section').value = prod.section || 'عام';
  document.getElementById('prod-emoji').value = prod.emoji || '🛍️';
  document.getElementById('prod-desc').value = prod.desc || '';
  document.getElementById('modal-add-product').classList.remove('hidden');
}

function saveProductForm(e) {
  e.preventDefault();
  const store = db.stores.find(s => s.id === currentSelectedStoreId);
  if (!store) return;
  const editId = document.getElementById('edit-prod-id').value;
  const payload = {
    name: document.getElementById('prod-name').value.trim(),
    price: parseFloat(document.getElementById('prod-price').value),
    stock: parseInt(document.getElementById('prod-stock').value, 10) || 0,
    section: document.getElementById('prod-section').value.trim() || 'عام',
    emoji: document.getElementById('prod-emoji').value.trim() || '🛍️',
    desc: document.getElementById('prod-desc').value.trim()
  };
  if (editId) {
    const idx = store.products.findIndex(p => p.id === editId);
    if (idx > -1) store.products[idx] = { ...store.products[idx], ...payload };
  } else {
    store.products.push({ id: "prod_" + Date.now(), active: true, ...payload });
  }
  saveState();
  closeModal('modal-add-product');
  playOrderSuccessCheckSound();
  showToast('تم حفظ الصنف بنجاح');
}

function deleteProduct(prodId) {
  const store = db.stores.find(s => s.id === currentSelectedStoreId);
  if (!store) return;
  store.products = store.products.filter(p => p.id !== prodId);
  saveState();
  showToast('تم حذف الصنف');
}

function openMerchantSettingsModal() {
  const store = db.stores.find(s => s.id === currentSelectedStoreId);
  if (!store) return;
  document.getElementById('merch-open-time').value = store.openTime || '08:00 ص';
  document.getElementById('merch-close-time').value = store.closeTime || '12:00 ص';
  document.getElementById('merch-vodafone-num').value = store.vodafoneCash || '';
  document.getElementById('merch-instapay-acc').value = store.instapay || '';
  document.getElementById('merch-whatsapp-num').value = store.whatsapp || '';
  document.getElementById('modal-merchant-settings').classList.remove('hidden');
}

function saveMerchantSettings(e) {
  e.preventDefault();
  const store = db.stores.find(s => s.id === currentSelectedStoreId);
  if (!store) return;
  const vf = document.getElementById('merch-vodafone-num').value.trim();
  const wa = document.getElementById('merch-whatsapp-num').value.trim();
  if (!isValidEgyptianPhone(vf) || !isValidEgyptianPhone(wa)) {
    playErrorBuzzSound();
    showToast('أرقام فودافون كاش والواتساب يجب أن تتكون من 11 رقماً فقط!', 'error');
    return;
  }
  store.openTime = document.getElementById('merch-open-time').value.trim();
  store.closeTime = document.getElementById('merch-close-time').value.trim();
  store.vodafoneCash = vf;
  store.instapay = document.getElementById('merch-instapay-acc').value.trim();
  store.whatsapp = wa;
  saveState();
  closeModal('modal-merchant-settings');
  playOrderSuccessCheckSound();
  showToast('تم حفظ مواعيد الفتح وأرقام الدفع والواتساب');
}

// =========================================================
// DRIVER VIEW
// =========================================================
function renderDriverPanel() {
  const driver = db.drivers.find(d => d.id === currentSelectedDriverId);
  if (!driver) return;

  document.getElementById('driver-header-name').innerText = driver.name;
  document.getElementById('driver-vehicle-badge').innerText = `🏍️ ${driver.vehicle}`;

  const onlineBadge = document.getElementById('driver-online-badge');
  onlineBadge.className = driver.online
    ? "inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
    : "inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400";
  onlineBadge.innerHTML = driver.online
    ? '<span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> متصل الآن'
    : '<span class="w-2.5 h-2.5 rounded-full bg-slate-500"></span> غير متصل';

  const activeOrders = db.orders.filter(o => o.driverId === driver.id && o.status === 'in_delivery');
  const isDriverBusy = activeOrders.length > 0;
  document.getElementById('driver-busy-badge').classList.toggle('hidden', !isDriverBusy);

  const availableOrders = isDriverBusy ? [] : db.orders.filter(o => o.status === 'ready' && !o.driverId);
  document.getElementById('stat-driver-available').innerText = availableOrders.length;
  document.getElementById('stat-driver-active').innerText = activeOrders.length;
  document.getElementById('stat-driver-earnings').innerText = `${driver.earnings || 0} ج.م`;

  document.getElementById('driver-available-orders').innerHTML = availableOrders.map(o => {
    const activeStops = (o.storeBreakdowns || []).filter(b => b.shopStatus !== 'rejected');
    const stops = activeStops.map(b => {
      const stopItems = (o.items || []).filter(i => i.storeId === b.storeId).map(i => `${escapeHTML(i.name)} ×${i.qty}`).join('، ');
      return `<div class="bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-[11px] flex justify-between items-center gap-2">
        <span><strong>📍 ${escapeHTML(b.storeName)}</strong>: ${stopItems}</span>
        <span class="font-extrabold text-emerald-700 shrink-0">جاهز بانتظار الطيار</span>
      </div>`;
    }).join('');
    return `
      <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5">
        <div class="flex justify-between items-start">
          <div>
            <span class="font-extrabold text-sm text-slate-800">طلب مجمع جاهز #${o.id} — العميل: ${escapeHTML(o.customerName)}</span>
            <span class="text-xs font-bold text-emerald-700 block">جميع المحلات خلصت وفي انتظار الطيار (${activeStops.length} أماكن)</span>
          </div>
          <span class="text-xs font-black bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-lg">+${o.deliveryFee} ج.م</span>
        </div>
        <div class="space-y-1">${stops}</div>
        <p class="text-xs text-slate-600">التوصيل إلى: <strong>${ZONE_NAMES[o.zone] || escapeHTML(o.address)}</strong> • هاتف العميل: ${escapeHTML(o.customerPhone)}</p>
        <button onclick="acceptOrderDriver('${o.id}')" ${isDriverBusy ? 'disabled' : ''} class="w-full ${isDriverBusy ? 'bg-slate-300 text-slate-500 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 text-white'} font-bold text-xs py-2.5 rounded-xl shadow">
          ${isDriverBusy ? '🔒 لديك أوردر قيد التوصيل — أنهِهِ أولاً لقبول أوردر جديد' : 'قبول الأوردر واستلامه من جميع المحلات'}
        </button>
      </div>
    `;
  }).join('') || '<p class="text-xs text-slate-400 text-center py-6">لا توجد أوردرات مكتملة الجاهزية من جميع المحلات حالياً</p>';

  document.getElementById('driver-active-orders').innerHTML = activeOrders.map(o => `
    <div class="bg-emerald-50/60 p-4 rounded-2xl border border-emerald-200 space-y-2.5">
      <div class="flex justify-between items-start">
        <div>
          <span class="font-extrabold text-sm text-slate-800">طلب #${o.id}</span>
          <span class="text-xs font-bold text-emerald-700 block">مع الطيار: ${escapeHTML(driver.name)}</span>
        </div>
        <span class="text-xs font-black text-slate-900">${o.totalAmount} ج.م</span>
      </div>
      <p class="text-xs text-slate-700">العميل: ${escapeHTML(o.customerName)} (${escapeHTML(o.customerPhone)}) • ${escapeHTML(o.address)}</p>
      <button onclick="completeOrderDriver('${o.id}')" class="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-xl shadow">
        <i class="fa-solid fa-circle-check text-emerald-400 ml-1"></i> إنهاء وتأكيد توصيل الأوردر
      </button>
    </div>
  `).join('') || '<p class="text-xs text-slate-400 text-center py-6">لا يوجد أوردر قيد التوصيل حالياً</p>';
}

function acceptOrderDriver(orderId) {
  try {
    const latestRaw = localStorage.getItem(DB_KEY);
    if (latestRaw) {
      const latestDb = JSON.parse(latestRaw);
      if (latestDb && Array.isArray(latestDb.orders)) db.orders = latestDb.orders;
    }
  } catch (e) {}

  const driver = db.drivers.find(d => d.id === currentSelectedDriverId);
  const order = db.orders.find(o => o.id === orderId);
  if (!driver || !order) return;

  if (db.orders.some(o => o.driverId === driver.id && o.status === 'in_delivery')) {
    playErrorBuzzSound();
    showToast('لا يمكنك استلام طلب جديد قبل إنهاء توصيل طلبك الحالي!', 'error');
    return;
  }
  if (order.status !== 'ready' || order.driverId || order.claimLockTs) {
    playErrorBuzzSound();
    showToast('تم استلام هذا الطلب بالفعل من مندوب آخر!', 'error');
    renderDriverPanel();
    return;
  }

  order.claimLockTs = Date.now();
  order.driverId = driver.id;
  order.driverName = driver.name;
  order.driverAcceptedAt = new Date().toISOString();
  (order.storeBreakdowns || []).forEach(b => { if(b.shopStatus === 'ready') b.handoffConfirmedAt = null; });
  order.status = 'in_delivery';
  appendOrderHistory(order, 'in_delivery', driver.name, 'استلم المندوب الطلب وبدأ التوصيل');
  saveState();
  playOrderSuccessCheckSound();
  showToast(`تم إسناد الطلب #${order.id} حصرياً للمندوب (${driver.name})`);
}

function completeOrderDriver(orderId) {
  const driver = db.drivers.find(d => d.id === currentSelectedDriverId);
  const order = db.orders.find(o => o.id === orderId);
  if (!driver || !order) return;

  if (canTransitionOrder(order.status, 'delivered')) {
    appendOrderHistory(order, 'delivered', driver.name, 'تم تسليم الطلب للعميل بنجاح');
  }
  order.claimLockTs = null;
  order.status = 'delivered';
  driver.earnings = (driver.earnings || 0) + (order.deliveryFee || 0);
  saveState();
  playStarSparkleSound();
  showToast('تم إنهاء التوصيل بنجاح! يمكنك الآن قبول أوردر جديد');
}

// =========================================================
// ADMIN VIEW, CHART & ADS
// =========================================================
function setAdminPeriodFilter(period) {
  adminPeriodFilter = period;
  document.querySelectorAll('.adm-period-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-period') === period;
    btn.className = isActive
      ? 'adm-period-btn text-[11px] font-extrabold px-2.5 py-1 rounded-xl bg-adm-800 text-white shadow transition-all'
      : 'adm-period-btn text-[11px] font-bold px-2.5 py-1 rounded-xl bg-adm-50 text-adm-800 border border-adm-200 hover:bg-adm-100 transition-all';
  });
  playWaterDropSound();
  renderAdminPanel();
}

function setAdminEntityFilter(target) {
  adminEntityFilter = (adminEntityFilter === target && target !== 'all') ? 'all' : target;
  playWaterDropSound();
  renderAdminPanel();
}

function filterOrdersByAdminPeriod(ordersList) {
  if (adminPeriodFilter === 'all') return ordersList;
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
  return ordersList.filter(o => {
    const ts = typeof o.createdAt === 'number' ? o.createdAt : Date.now();
    if (adminPeriodFilter === 'today') return ts >= startOfToday;
    if (adminPeriodFilter === 'week') return ts >= sevenDaysAgo;
    if (adminPeriodFilter === 'month') return ts >= startOfMonth;
    if (adminPeriodFilter === 'custom_month' && window.__adminSelectedMonth) {
      const d = new Date(ts);
      return d.getFullYear() === window.__adminSelectedMonth.yr && (d.getMonth() + 1) === window.__adminSelectedMonth.mo;
    }
    return true;
  });
}

function getAdminMetricsSummary() {
  const validOrders = filterOrdersByAdminPeriod(db.orders).filter(o => o.status !== 'rejected');
  const storeStatsMap = {};
  db.stores.forEach(s => {
    storeStatsMap[s.id] = { storeId: s.id, storeName: s.name, icon: s.icon || '🏪', ordersCount: 0, fee2PctSum: 0, fee3PctSum: 0 };
  });

  let totalStoreFee2Pct = 0;
  let totalCustomerFee3Pct = 0;

  validOrders.forEach(o => {
    const svc3 = typeof o.serviceFee3Pct === 'number' ? o.serviceFee3Pct : computeCustomer3PctServiceFee(o.subtotalAmount || 0);
    totalCustomerFee3Pct += svc3;

    const breakdowns = Array.isArray(o.storeBreakdowns) && o.storeBreakdowns.length
      ? o.storeBreakdowns.filter(b => b.shopStatus !== 'rejected')
      : [];

    if (breakdowns.length > 0) {
      breakdowns.forEach(b => {
        const f2 = typeof b.storeFee2Pct === 'number' ? b.storeFee2Pct : computeStore2PctCommission(b.subtotal || 0);
        totalStoreFee2Pct += f2;
        if (!storeStatsMap[b.storeId]) {
          storeStatsMap[b.storeId] = { storeId: b.storeId, storeName: b.storeName || b.storeId, icon: '🏪', ordersCount: 0, fee2PctSum: 0 };
        }
        const stObj = db.stores.find(x => x.id === b.storeId);
        const settledAt = stObj?.settledAt || 0;
        const orderTs = typeof o.createdAt === 'number' ? o.createdAt : 0;
        if (orderTs >= settledAt) {
          const f3 = typeof b.customerServiceFee3Pct === 'number' ? b.customerServiceFee3Pct : computeCustomer3PctServiceFee(b.subtotal || 0);
          storeStatsMap[b.storeId].ordersCount += 1;
          storeStatsMap[b.storeId].fee2PctSum = Number((storeStatsMap[b.storeId].fee2PctSum + f2).toFixed(2));
          storeStatsMap[b.storeId].fee3PctSum = Number(((storeStatsMap[b.storeId].fee3PctSum || 0) + f3).toFixed(2));
        }
      });
    } else {
      totalStoreFee2Pct += computeStore2PctCommission(o.subtotalAmount || 0);
    }
  });

  const uniqueCustomerKeys = new Set();
  db.users.forEach(u => { const k = (u.phone || u.name || '').trim(); if (k) uniqueCustomerKeys.add(k); });
  db.orders.forEach(o => { const k = (o.customerPhone || o.customerName || '').trim(); if (k) uniqueCustomerKeys.add(k); });

  return {
    storeStats: Object.values(storeStatsMap),
    totalStoreFee2Pct: Number(totalStoreFee2Pct.toFixed(2)),
    totalCustomerFee3Pct: Number(totalCustomerFee3Pct.toFixed(2)),
    totalCombinedCommission: Number((totalStoreFee2Pct + totalCustomerFee3Pct).toFixed(2)),
    customersCount: uniqueCustomerKeys.size
  };
}

function renderAdminPanel() {
  const metrics = getAdminMetricsSummary();
  const totalStoreSales = db.orders
    .filter(o => o.status === 'delivered')
    .reduce((s, o) => {
      if (Array.isArray(o.storeBreakdowns) && o.storeBreakdowns.length) {
        return s + o.storeBreakdowns.filter(b => b.shopStatus !== 'rejected').reduce((bs, b) => bs + Number(b.subtotal || 0), 0);
      }
      return s + Number(o.subtotalAmount || 0);
    }, 0);

  document.getElementById('admin-total-combined-commission').innerText = `${metrics.totalCombinedCommission.toFixed(2)} ج.م`;
  if (document.getElementById('admin-sum-2pct-box')) document.getElementById('admin-sum-2pct-box').innerText = metrics.totalStoreFee2Pct.toFixed(2);
  if (document.getElementById('admin-sum-3pct-box')) document.getElementById('admin-sum-3pct-box').innerText = metrics.totalCustomerFee3Pct.toFixed(2);
  if (document.getElementById('admin-sum-all-box')) document.getElementById('admin-sum-all-box').innerText = `${metrics.totalCombinedCommission.toFixed(2)} ج.م`;
  document.getElementById('admin-customers-count').innerText = metrics.customersCount;
  document.getElementById('admin-customers-3pct-total').innerText = `${metrics.totalCustomerFee3Pct.toFixed(2)} ج.م`;
  document.getElementById('admin-stat-orders').innerText = db.orders.length;
  document.getElementById('admin-stat-sales').innerText = `${totalStoreSales} ج.م`;
  document.getElementById('admin-stores-count').innerText = `${db.stores.length} محل`;
  document.getElementById('admin-drivers-count').innerText = `${db.drivers.length} طيار`;
  document.getElementById('admin-join-requests-count').innerText = `${db.joinRequests.length} طلب`;

  const custBtn = document.getElementById('admin-customers-icon-btn');
  if (custBtn) {
    custBtn.className = adminEntityFilter === 'customers'
      ? 'w-full text-right bg-emerald-500/30 border-2 border-emerald-300 rounded-2xl p-3.5 flex items-center justify-between gap-3 transition-all cursor-pointer shadow-md'
      : 'w-full text-right bg-white/10 hover:bg-white/20 border border-sky-300/30 rounded-2xl p-3.5 flex items-center justify-between gap-3 transition-all cursor-pointer';
  }

  const filterBar = document.getElementById('admin-active-filter-bar');
  const filterLbl = document.getElementById('admin-active-filter-label');
  if (filterBar && filterLbl) {
    if (adminEntityFilter === 'all') {
      filterBar.classList.add('hidden');
    } else if (adminEntityFilter === 'customers') {
      filterBar.classList.remove('hidden');
      filterLbl.innerText = `تصفية نشطة: العملاء ومصاريف الخدمة 3% (${metrics.totalCustomerFee3Pct.toFixed(2)} ج.م)`;
    } else {
      const picked = metrics.storeStats.find(x => x.storeId === adminEntityFilter);
      filterBar.classList.remove('hidden');
      filterLbl.innerText = picked
        ? `تصفية نشطة: ${picked.storeName} — ${picked.ordersCount} أوردر | مجموع 2%: ${picked.fee2PctSum.toFixed(2)} ج.م`
        : 'تصفية نشطة حسب المحل';
    }
  }

  document.getElementById('admin-store-2pct-icons').innerHTML = metrics.storeStats.map(st => {
    const isSelected = adminEntityFilter === st.storeId;
    return `
      <button type="button" onclick="setAdminEntityFilter('${st.storeId}')" class="w-full text-right ${isSelected ? 'bg-amber-400/25 border-2 border-amber-300 shadow' : 'bg-white/10 hover:bg-white/20 border border-white/15'} rounded-xl p-2.5 flex items-center justify-between gap-2 transition-all cursor-pointer">
        <div class="flex items-center gap-2 min-w-0">
          <span class="w-8 h-8 rounded-lg bg-blue-500/30 flex items-center justify-center text-base shrink-0">${st.icon || '🏪'}</span>
          <div class="truncate">
            <p class="text-[11px] font-extrabold text-white truncate">${escapeHTML(st.storeName)}</p>
            <span class="text-[10px] text-sky-200 block">أوردرات: <strong>${st.ordersCount}</strong></span>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <div class="text-left">
            <span class="text-[9px] text-sky-200 block">2%: <strong class="text-amber-300">${st.fee2PctSum.toFixed(2)}</strong></span>
            <span class="text-[9px] text-emerald-200 block">3%: <strong class="text-emerald-300">${(st.fee3PctSum || 0).toFixed(2)}</strong></span>
          </div>
          <span onclick="event.stopPropagation(); resetStoreSettlement('${st.storeId}')" class="bg-red-600/80 hover:bg-red-600 text-white text-[9px] font-bold px-2 py-1 rounded-lg" title="تصفير تقفيل هذا المحل">تصفير</span>
        </div>
      </button>
    `;
  }).join('');

  document.getElementById('admin-join-requests-list').innerHTML = db.joinRequests.length ? db.joinRequests.map(r => `
    <div class="bg-adm-50 border border-adm-200 rounded-xl p-3 text-xs space-y-1.5">
      <div class="flex justify-between font-extrabold text-adm-950">
        <span>${escapeHTML(r.name)} (${escapeHTML(r.category)})</span>
        <span>${escapeHTML(r.phone)}</span>
      </div>
      <p class="text-[11px] text-slate-600">${escapeHTML(r.description)}</p>
      <div class="flex gap-2">
        <button onclick="approveJoinRequest('${r.id}')" class="flex-1 bg-adm-700 hover:bg-adm-800 text-white font-bold py-1 rounded-lg">موافقة وتأكيد</button>
        <button onclick="rejectJoinRequest('${r.id}')" class="px-2.5 bg-red-100 text-red-700 font-bold py-1 rounded-lg">رفض</button>
      </div>
    </div>
  `).join('') : '<p class="text-xs text-slate-400 text-center py-3">لا توجد طلبات انضمام جديدة</p>';

  document.getElementById('admin-stores-list').innerHTML = db.stores.map(s => `
    <div class="flex items-center justify-between bg-adm-50/50 p-3 rounded-xl border border-adm-200 gap-2">
      <div class="flex items-center gap-2.5">
        ${renderStoreAvatar(s, 'w-10 h-10 text-xl')}
        <div>
          <div class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full ${s.online ? 'bg-emerald-500' : 'bg-slate-400'}"></span>
            <h5 class="font-bold text-xs text-slate-900">${escapeHTML(s.name)}</h5>
          </div>
          <span class="text-[10px] text-adm-700 font-bold block">مستخدم: ${escapeHTML(s.username)}</span>
        </div>
      </div>
      <div class="flex items-center gap-1">
        <button onclick="openEditStoreModal('${s.id}')" class="text-adm-700 hover:bg-adm-100 p-1.5 rounded-lg text-xs" title="تعديل المحل"><i class="fa-solid fa-pen"></i></button>
        <button onclick="deleteStore('${s.id}')" class="text-red-500 hover:bg-red-50 p-1.5 rounded-lg text-xs" title="حذف المحل"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>
  `).join('');

  document.getElementById('admin-drivers-list').innerHTML = db.drivers.map(d => {
    const avatarHtml = d.avatarUrl
      ? `<img src="${d.avatarUrl}" alt="${escapeHTML(d.name)}" class="w-10 h-10 rounded-full object-cover border border-adm-300 shrink-0" />`
      : `<span class="w-10 h-10 rounded-full bg-adm-100 text-adm-800 flex items-center justify-center text-lg shrink-0">🏍️</span>`;
    return `
    <div class="flex items-center justify-between bg-adm-50/50 p-3 rounded-xl border border-adm-200 gap-2">
      <div class="flex items-center gap-2.5">
        ${avatarHtml}
        <div>
          <div class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full ${d.online ? 'bg-emerald-500' : 'bg-slate-400'}"></span>
            <h5 class="font-bold text-xs text-slate-900">${escapeHTML(d.name)}</h5>
          </div>
          <span class="text-[11px] text-slate-500">${escapeHTML(d.phone)} • ${escapeHTML(d.vehicle || 'موتوسيكل')}</span>
        </div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <span class="text-xs font-extrabold text-adm-700">${d.earnings || 0} ج.م</span>
        <button type="button" onclick="openEditDriverModal('${d.id}')" class="text-adm-700 hover:bg-adm-100 p-1.5 rounded-lg text-xs" title="تعديل اسم وصورة الطيار">
          <i class="fa-solid fa-pen"></i>
        </button>
      </div>
    </div>
  `;
  }).join('');

  document.getElementById('admin-users-list').innerHTML = db.users.length ? db.users.map((u, idx) => `
    <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs flex items-center justify-between gap-2">
      <div>
        <strong class="text-slate-800">${escapeHTML(u.name)}</strong> • <span class="text-slate-500">${escapeHTML(u.phone)}</span>
        <p class="text-[11px] text-slate-500">${escapeHTML(u.address || '')}</p>
      </div>
      <button onclick="editUserRecord(${idx})" class="text-adm-700 font-bold text-[11px] bg-adm-100 px-2.5 py-1 rounded-lg">تعديل</button>
    </div>
  `).join('') : '<p class="text-xs text-slate-400 text-center py-3">لا يوجد مستخدمون مسجلون بعد</p>';

  const filteredAdminOrders = filterOrdersByAdminPeriod(db.orders).filter(o => {
    if (adminEntityFilter === 'all') return true;
    if (adminEntityFilter === 'customers') return o.status !== 'rejected';
    return Array.isArray(o.storeIds) ? o.storeIds.includes(adminEntityFilter) : o.storeId === adminEntityFilter;
  });

  document.getElementById('admin-orders-list').innerHTML = filteredAdminOrders.length ? filteredAdminOrders.map(o => {
    const svc3 = typeof o.serviceFee3Pct === 'number' ? o.serviceFee3Pct : computeCustomer3PctServiceFee(o.subtotalAmount || 0);
    const f2Total = Number((o.storeBreakdowns || [])
      .filter(b => b.shopStatus !== 'rejected')
      .reduce((s, b) => s + (typeof b.storeFee2Pct === 'number' ? b.storeFee2Pct : computeStore2PctCommission(b.subtotal || 0)), 0)
      .toFixed(2));

    const receiptActions = o.receiptImage ? `
      <div class="flex items-center gap-1.5">
        <button onclick="openReceiptViewer('${o.id}')" class="bg-slate-800 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">معاينة الإيصال</button>
        <button onclick="updateOrderReceiptStatus('${o.id}', 'approved')" class="bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">قبول الإيصال</button>
        <button onclick="updateOrderReceiptStatus('${o.id}', 'rejected')" class="bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">رفض الإيصال</button>
      </div>
    ` : '';

    return `
      <div class="bg-adm-50/40 p-4 rounded-2xl border border-adm-200 space-y-2 text-xs">
        <div class="flex flex-wrap justify-between items-center gap-2">
          <div>
            <span class="font-black text-adm-950">#${o.id}</span>
            <span class="font-bold text-slate-700 mr-1">• العميل: ${escapeHTML(o.customerName)} (${escapeHTML(o.customerPhone)})</span>
            <span class="text-slate-400 mr-1">(${o.timestamp})</span>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <span class="bg-blue-700 text-white font-extrabold px-2.5 py-0.5 rounded-lg">2% محلات: ${f2Total.toFixed(2)} ج.م</span>
            <span class="bg-emerald-700 text-white font-extrabold px-2.5 py-0.5 rounded-lg">3% خدمة عميل: ${svc3.toFixed(2)} ج.م</span>
            ${getStatusBadgeHTML(o.status)}
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          ${(o.storeBreakdowns || []).map(b => {
            const bFee2 = typeof b.storeFee2Pct === 'number' ? b.storeFee2Pct : computeStore2PctCommission(b.subtotal || 0);
            const bNet = Number(Math.max(0, (b.subtotal || 0) - bFee2).toFixed(2));
            return `
              <div class="bg-white border border-adm-100 rounded-xl p-2.5 flex flex-col gap-0.5">
                <div class="flex items-center justify-between gap-1">
                  <span class="font-extrabold text-adm-900">${escapeHTML(b.storeName)}</span>
                  ${b.shopStatus === 'rejected' ? '<span class="text-[10px] bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded-full">مرفوض من المحل</span>' : ''}
                </div>
                <span class="text-slate-600">قيمة الأصناف: <strong>${b.subtotal} ج.م</strong></span>
                <span class="text-blue-700">عمولة المحل (2%): <strong>${bFee2.toFixed(2)} ج.م</strong></span>
                <span class="text-emerald-700 font-black">الداخِل للمحل: ${bNet.toFixed(2)} ج.م</span>
              </div>
            `;
          }).join('')}
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-adm-100">
          <div class="flex items-center gap-1.5 flex-wrap">
            ${renderReceiptBadgeHTML(o)}
            ${o.mapUrl ? `<a href="${escapeHTML(o.mapUrl)}" target="_blank" class="text-[11px] font-bold text-adm-700 underline">رابط GPS</a>` : ''}
            <button type="button" onclick="openOrderInvoiceModal('${o.id}')" class="bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">الفاتورة</button>
            ${o.status === 'pending' ? `
              <button type="button" onclick="adminAdvanceOrder('${o.id}', 'preparing')" class="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">قبول الأوردر</button>
              <button type="button" onclick="adminAdvanceOrder('${o.id}', 'rejected')" class="bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">رفض الأوردر</button>
            ` : ''}
          </div>
          ${receiptActions}
        </div>
      </div>
    `;
  }).join('') : '<p class="text-xs text-slate-400 text-center py-6">لا توجد أوردرات بعد</p>';

  renderCommissionChart(metrics);
}

function renderCommissionChart(existingMetrics = null) {
  const ctx = document.getElementById('commission5PctChart');
  if (!ctx || typeof Chart === 'undefined') return;

  const metrics = existingMetrics || getAdminMetricsSummary();
  const labels = [
    ...metrics.storeStats.map(st => `${st.storeName} (${st.ordersCount} أوردر - 2%)`),
    `العملاء (${metrics.customersCount} عميل - مصاريف خدمة 3%)`
  ];
  const values = [
    ...metrics.storeStats.map(st => Number(st.fee2PctSum || 0)),
    Number(metrics.totalCustomerFee3Pct || 0)
  ];
  const hasAnyValue = values.some(v => v > 0);
  const chartValues = hasAnyValue ? values : values.map((_, i) => (i === values.length - 1 ? 3 : 2));
  const palette = ['#2563eb', '#f97316', '#8b5cf6', '#0ea5e9', '#f59e0b', '#ec4899', '#10b981'];
  const sliceKeys = [...metrics.storeStats.map(st => st.storeId), 'customers'];
  const offsets = sliceKeys.map(k => (adminEntityFilter !== 'all' && adminEntityFilter === k) ? 16 : 0);

  if (commissionChartInstance) commissionChartInstance.destroy();
  commissionChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        label: 'القيمة (ج.م)',
        data: chartValues,
        offset: offsets,
        backgroundColor: labels.map((_, idx) => idx === labels.length - 1 ? '#10b981' : palette[idx % palette.length]),
        borderWidth: 2,
        borderColor: '#ffffff',
        hoverOffset: 12
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '55%',
      onClick: (_, elements) => {
        if (elements && elements.length > 0) {
          const idx = elements[0].index;
          if (sliceKeys[idx]) setAdminEntityFilter(sliceKeys[idx]);
        }
      },
      plugins: {
        legend: {
          display: true,
          position: 'right',
          labels: { font: { family: 'Cairo', weight: 'bold', size: 11 }, padding: 12 }
        },
        tooltip: {
          callbacks: {
            label: (context) => {
              const val = Number(context.raw || 0);
              const total = context.dataset.data.reduce((a, b) => a + Number(b || 0), 0) || 1;
              return `${context.label}: ${val.toFixed(2)} ج.م (${((val / total) * 100).toFixed(1)}%)`;
            }
          }
        }
      }
    }
  });
}

function submitStoreJoinRequest(e) {
  e.preventDefault();
  const phone = document.getElementById('req-store-phone').value.trim();
  if (!isValidEgyptianPhone(phone)) {
    playErrorBuzzSound();
    showToast('رقم الهاتف يجب أن يتكون من 11 رقماً فقط!', 'error');
    return;
  }
  db.joinRequests.unshift({
    id: "REQ-" + Math.floor(100 + Math.random() * 900),
    name: document.getElementById('req-store-name').value.trim(),
    category: document.getElementById('req-store-category').value,
    phone,
    description: document.getElementById('req-store-desc').value.trim()
  });
  saveState();
  e.target.reset();
  playOrderSuccessCheckSound();
  showToast('تم إرسال طلب انضمام المحل للأدمن للموافقة!');
}

function approveJoinRequest(reqId) {
  const req = db.joinRequests.find(r => r.id === reqId);
  if (!req) return;
  openAddStoreModal();
  document.getElementById('store-name').value = req.name;
  document.getElementById('store-category').value = req.category;
  document.getElementById('store-vodafone').value = req.phone;
  document.getElementById('store-description').value = req.description;
  document.getElementById('store-username').value = 'store_' + Math.floor(100 + Math.random() * 899);
  document.getElementById('store-password').value = 'pass' + Math.floor(1000 + Math.random() * 8999);
  db.joinRequests = db.joinRequests.filter(r => r.id !== reqId);
  saveState();
  showToast('تم تحميل بيانات الطلب — أكمل التأكيد والحفظ');
}

function rejectJoinRequest(reqId) {
  db.joinRequests = db.joinRequests.filter(r => r.id !== reqId);
  saveState();
  showToast('تم رفض الطلب');
}

function openAddStoreModal() {
  pendingStoreImageDataUrl = "";
  document.getElementById('store-modal-title').innerText = 'إضافة وتأكيد محل جديد';
  document.getElementById('edit-store-id').value = '';
  document.getElementById('store-name').value = '';
  document.getElementById('store-description').value = '';
  document.getElementById('store-vodafone').value = '';
  document.getElementById('store-instapay').value = '';
  document.getElementById('store-username').value = '';
  document.getElementById('store-password').value = '';
  document.getElementById('store-address').value = '';
  document.getElementById('store-image-preview').classList.add('hidden');
  document.getElementById('modal-add-store').classList.remove('hidden');
}

function openEditStoreModal(storeId) {
  const s = db.stores.find(st => st.id === storeId);
  if (!s) return;
  pendingStoreImageDataUrl = s.imageUrl || "";
  document.getElementById('store-modal-title').innerText = 'تعديل بيانات المحل';
  document.getElementById('edit-store-id').value = s.id;
  document.getElementById('store-name').value = s.name;
  document.getElementById('store-description').value = s.description || '';
  document.getElementById('store-category').value = s.category || 'مطاعم';
  document.getElementById('store-zone').value = s.zone || 'hai1';
  document.getElementById('store-vodafone').value = s.vodafoneCash || '';
  document.getElementById('store-instapay').value = s.instapay || '';
  document.getElementById('store-username').value = s.username || '';
  document.getElementById('store-password').value = s.password || '';
  document.getElementById('store-address').value = s.address || '';
  const prev = document.getElementById('store-image-preview');
  if (s.imageUrl) { prev.src = s.imageUrl; prev.classList.remove('hidden'); }
  else prev.classList.add('hidden');
  document.getElementById('modal-add-store').classList.remove('hidden');
}

function handleStoreImageUpload(event) {
  const file = event.target.files?.[0];
  const preview = document.getElementById('store-image-preview');
  if (!file) return;
  validateAndReadMedia(file, ['image/jpeg', 'image/png', 'image/webp'], 700 * 1024, (result) => {
    pendingStoreImageDataUrl = result;
    preview.src = pendingStoreImageDataUrl;
    preview.classList.remove('hidden');
  });
}

function saveStoreForm(e) {
  e.preventDefault();
  const vf = document.getElementById('store-vodafone').value.trim();
  if (!isValidEgyptianPhone(vf)) {
    playErrorBuzzSound();
    showToast('رقم فودافون كاش يجب أن يتكون من 11 رقماً فقط!', 'error');
    return;
  }
  const editId = document.getElementById('edit-store-id').value;
  const data = {
    name: document.getElementById('store-name').value.trim(),
    description: document.getElementById('store-description').value.trim(),
    category: document.getElementById('store-category').value,
    zone: document.getElementById('store-zone').value,
    vodafoneCash: vf,
    instapay: document.getElementById('store-instapay').value.trim(),
    whatsapp: vf,
    username: document.getElementById('store-username').value.trim(),
    password: document.getElementById('store-password').value.trim(),
    address: document.getElementById('store-address').value.trim(),
    imageUrl: pendingStoreImageDataUrl || ""
  };

  if (editId) {
    const idx = db.stores.findIndex(s => s.id === editId);
    if (idx > -1) db.stores[idx] = { ...db.stores[idx], ...data };
  } else {
    db.stores.push({
      id: "store_" + Date.now(),
      icon: "🏪",
      online: false,
      openTime: "08:00 ص",
      closeTime: "12:00 ص",
      products: [],
      ...data
    });
  }
  saveState();
  onLoginRoleChange();
  closeModal('modal-add-store');
  playOrderSuccessCheckSound();
  showToast('تم حفظ بيانات المحل بنجاح');
}

function deleteStore(storeId) {
  db.stores = db.stores.filter(s => s.id !== storeId);
  unifiedCart = unifiedCart.filter(item => item.storeId !== storeId);
  if (currentSelectedStoreId === storeId) currentSelectedStoreId = db.stores[0]?.id || '';
  if (selectedChatStoreId === storeId) selectedChatStoreId = db.stores[0]?.id || null;
  updateModalCartBadge();
  saveState();
  onLoginRoleChange();
  showToast('تم حذف المحل وتنظيف أصنافه من السلة');
}

function openAddDriverModal() {
  document.getElementById('modal-add-driver').classList.remove('hidden');
}

function saveNewDriver(e) {
  e.preventDefault();
  const phone = document.getElementById('driver-phone-input').value.trim();
  if (!isValidEgyptianPhone(phone)) {
    playErrorBuzzSound();
    showToast('رقم هاتف الطيار يجب أن يتكون من 11 رقماً فقط!', 'error');
    return;
  }
  db.drivers.push({
    id: "driver_" + Date.now(),
    name: document.getElementById('driver-name-input').value.trim(),
    phone,
    vehicle: document.getElementById('driver-vehicle-input').value.trim(),
    password: document.getElementById('driver-password-input').value.trim(),
    online: false,
    earnings: 0
  });
  saveState();
  onLoginRoleChange();
  closeModal('modal-add-driver');
  playOrderSuccessCheckSound();
  showToast('تمت إضافة الطيار بنجاح');
  e.target.reset();
}

function editUserRecord(idx) {
  const u = db.users[idx];
  if (!u) return;
  const newName = prompt('تعديل اسم المستخدم:', u.name);
  if (!newName) return;
  const newPhone = prompt('تعديل رقم الهاتف (11 رقم):', u.phone);
  if (!newPhone || !isValidEgyptianPhone(newPhone)) {
    showToast('رقم الهاتف يجب أن يكون 11 رقماً', 'error');
    return;
  }
  u.name = newName.trim();
  u.phone = newPhone.trim();
  saveState();
  showToast('تم تحديث بيانات المستخدم');
}

function openPasswordManagerModal() {
  document.getElementById('pwd-target-type').value = 'admin';
  document.getElementById('pwd-old-input').value = '';
  document.getElementById('pwd-new-input').value = '';
  document.getElementById('pwd-confirm-input').value = '';
  onPwdTargetChange();
  document.getElementById('modal-password-manager').classList.remove('hidden');
}

function onPwdTargetChange() {
  const t = document.getElementById('pwd-target-type').value;
  const wrap = document.getElementById('pwd-entity-wrapper');
  const sel = document.getElementById('pwd-entity-select');
  if (t === 'admin') {
    wrap.classList.add('hidden');
  } else if (t === 'store') {
    wrap.classList.remove('hidden');
    sel.innerHTML = db.stores.map(s => `<option value="${s.id}">${escapeHTML(s.name)}</option>`).join('');
  } else {
    wrap.classList.remove('hidden');
    sel.innerHTML = db.drivers.map(d => `<option value="${d.id}">${escapeHTML(d.name)}</option>`).join('');
  }
}

function submitPasswordChange(e) {
  e.preventDefault();
  const targetType = document.getElementById('pwd-target-type').value;
  const entityId = document.getElementById('pwd-entity-select').value;
  const oldPwd = document.getElementById('pwd-old-input').value.trim();
  const newPwd = document.getElementById('pwd-new-input').value.trim();
  const confPwd = document.getElementById('pwd-confirm-input').value.trim();

  if (newPwd !== confPwd) {
    playErrorBuzzSound();
    showToast('كلمة السر الجديدة وتأكيدها غير متطابقين!', 'error');
    return;
  }

  if (targetType === 'admin') {
    if (oldPwd !== db.adminPassword) {
      playErrorBuzzSound();
      showToast('كلمة السر السابقة للأدمن غير صحيحة!', 'error');
      return;
    }
    db.adminPassword = newPwd;
  } else if (targetType === 'store') {
    const st = db.stores.find(s => s.id === entityId);
    if (!st || oldPwd !== st.password) {
      playErrorBuzzSound();
      showToast('كلمة السر السابقة للمحل غير صحيحة!', 'error');
      return;
    }
    st.password = newPwd;
  } else {
    const dr = db.drivers.find(d => d.id === entityId);
    if (!dr || oldPwd !== dr.password) {
      playErrorBuzzSound();
      showToast('كلمة السر السابقة للطيار غير صحيحة!', 'error');
      return;
    }
    dr.password = newPwd;
  }

  saveState();
  closeModal('modal-password-manager');
  playOrderSuccessCheckSound();
  showToast('تم تغيير كلمة السر بنجاح!');
}

function applyAdSensePublisherId(pubId) {
  const cleanPub = (pubId || '').trim() || 'ca-pub-XXXXXXXXXXXXXXXX';
  const scriptTag = document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]');
  if (scriptTag) {
    const expectedSrc = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(cleanPub)}`;
    if (scriptTag.getAttribute('src') !== expectedSrc) scriptTag.setAttribute('src', expectedSrc);
  }
  document.querySelectorAll('ins.adsbygoogle').forEach(ins => ins.setAttribute('data-ad-client', cleanPub));
}

function getAdEffectiveMedia(ad, store) {
  const src = (ad.mediaSrc || '').trim();
  const isVideo = ad.mediaType === 'video' || /^data:video\//i.test(src);
  const fallbackImg = ad.storeImageUrl || (store && store.imageUrl) || '';
  return { src, isVideo, fallbackImg };
}

function renderCustomAdAvatar(ad, store) {
  const imgSrc = ad.storeImageUrl || (store && store.imageUrl) || '';
  if (imgSrc) {
    return `<img src="${imgSrc}" alt="${escapeHTML(store ? store.name : 'المحل')}" class="w-11 h-11 object-cover rounded-2xl border border-brand-500/30 shrink-0" />`;
  }
  return `<span class="w-11 h-11 rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center text-xl shrink-0">${store?.icon || '📣'}</span>`;
}

function renderAdsVisibilityAndStoreAds() {
  const cfg = db.adSettings || DEFAULT_AD_SETTINGS;
  applyAdSensePublisherId(cfg.publisherId);

  const gCount = Math.max(0, Math.min(3, parseInt(cfg.googleAdsCount ?? 3, 10) || 0));
  ['ad-slot-customer-banner', 'ad-slot-customer-spotlight', 'ad-slot-merchant'].forEach((slotId, idx) => {
    const el = document.getElementById(slotId);
    if (!el) return;
    if (idx < gCount) {
      el.classList.remove('hidden');
      const ins = el.querySelector('ins.adsbygoogle');
      if (ins && !ins.getAttribute('data-adsbygoogle-status')) {
        try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
      }
    } else {
      el.classList.add('hidden');
    }
  });

  const sCount = Math.max(0, Math.min(12, parseInt(cfg.storeAdsCount ?? 2, 10) || 0));
  const activeAds = (cfg.storeAds || []).filter(a => a.published !== false).slice(0, sCount);
  const wrap = document.getElementById('customer-store-ads-wrapper');
  const grid = document.getElementById('customer-store-ads-grid');
  const counter = document.getElementById('customer-store-ads-counter');
  if (!wrap || !grid) return;

  if (sCount === 0 || activeAds.length === 0) {
    wrap.classList.add('hidden');
    grid.innerHTML = '';
    return;
  }

  wrap.classList.remove('hidden');
  if (counter) counter.innerText = `يعرض ${activeAds.length} من أصل ${sCount} إعلان محلات`;

  grid.innerHTML = activeAds.map(ad => {
    const st = db.stores.find(s => s.id === ad.storeId) || db.stores[0];
    const media = getAdEffectiveMedia(ad, st);
    const adText = ad.title || (st ? `عروض ${st.name} المميزة الآن` : 'إعلان مميز');
    const mediaTag = media.src
      ? (media.isVideo
          ? `<video src="${media.src}" autoplay muted loop playsinline class="w-full h-full object-cover"></video>`
          : `<img src="${media.src}" alt="${escapeHTML(adText)}" class="w-full h-full object-cover" />`)
      : (media.fallbackImg ? `<img src="${media.fallbackImg}" alt="${escapeHTML(st ? st.name : 'المحل')}" class="w-full h-full object-cover" />` : '');
    const hasMedia = Boolean(mediaTag);

    return `
      <div class="bg-gradient-to-br from-amber-50/80 via-white to-blue-50/60 rounded-2xl p-3.5 border border-brand-500/30 shadow-sm flex flex-col justify-between space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5">
            ${renderCustomAdAvatar(ad, st)}
            <div>
              <h5 class="font-extrabold text-sm text-slate-900">${escapeHTML(st ? st.name : 'إعلان')}</h5>
              <p class="text-[11px] text-slate-500">${escapeHTML(st ? (st.address || st.category || '') : '')}</p>
            </div>
          </div>
          <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-lg ${media.isVideo ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'}">
            ${media.isVideo ? '🎬 فيديو' : '🖼️ صورة'}
          </span>
        </div>
        <div class="custom-ad-media-wrap ${hasMedia ? '' : 'flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-brand-900'}">
          ${mediaTag}
          <div class="custom-ad-overlay ${hasMedia ? '' : 'justify-center items-center text-center'}">
            <span class="text-[10px] font-black bg-brand-500 text-white px-2 py-0.5 rounded-full ${hasMedia ? 'w-fit mb-1' : 'mb-1.5'}">${escapeHTML(ad.badge || 'إعلان محل')}</span>
            <p class="text-white font-extrabold text-sm leading-snug drop-shadow">${escapeHTML(adText)}</p>
          </div>
        </div>
        ${st ? `<button type="button" onclick="openStoreMenuModal('${st.id}')" class="w-full bg-slate-900 hover:bg-brand-600 text-white font-bold text-xs py-2.5 rounded-xl transition-all shadow">${escapeHTML(ad.ctaText || 'اطلب من المحل الآن')}</button>` : ''}
      </div>
    `;
  }).join('');
}

function handleAdMediaFileUpload(adId, event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const detectedType = file.type.startsWith('video/') ? 'video' : 'image';
  validateAndReadMedia(file, ['image/*', 'video/mp4', 'video/webm'], 2.5 * 1024 * 1024, (result) => {
    const item = (db.adSettings?.storeAds || []).find(a => a.id === adId);
    if (item) {
      item.mediaType = detectedType;
      item.mediaSrc = result;
      item.mediaUrl = '';
      saveState();
      playOrderSuccessCheckSound();
      showToast(detectedType === 'video' ? 'تم إرفاق فيديو الإعلان بنجاح' : 'تم إرفاق صورة الإعلان بنجاح');
    }
  });
}

function handleAdStoreImageUpload(adId, event) {
  const file = event.target.files?.[0];
  if (!file) return;
  validateAndReadMedia(file, ['image/jpeg', 'image/png', 'image/webp'], 700 * 1024, (result) => {
    const item = (db.adSettings?.storeAds || []).find(a => a.id === adId);
    if (item) {
      item.storeImageUrl = result;
      saveState();
      playWaterDropSound();
      showToast('تم إرفاق صورة المحل للإعلان');
    }
  });
}

function clearAdMedia(adId) {
  const item = (db.adSettings?.storeAds || []).find(a => a.id === adId);
  if (item) {
    item.mediaSrc = '';
    item.mediaUrl = '';
    saveState();
    showToast('تم مسح صورة/فيديو الإعلان');
  }
}

function renderAdminAdControls() {
  const cfg = db.adSettings || DEFAULT_AD_SETTINGS;
  const pubInput = document.getElementById('adm-adsense-pub-id');
  const sCountInput = document.getElementById('adm-store-ads-count');
  const gCountInput = document.getElementById('adm-google-ads-count');
  const listEl = document.getElementById('admin-store-ads-list');
  if (!pubInput || !sCountInput || !gCountInput || !listEl) return;

  if (document.activeElement !== pubInput) pubInput.value = cfg.publisherId || 'ca-pub-XXXXXXXXXXXXXXXX';
  if (document.activeElement !== sCountInput) sCountInput.value = cfg.storeAdsCount ?? 2;
  if (document.activeElement !== gCountInput) gCountInput.value = cfg.googleAdsCount ?? 3;

  const ads = cfg.storeAds || [];
  listEl.innerHTML = ads.length ? ads.map((ad, idx) => {
    const st = db.stores.find(s => s.id === ad.storeId) || db.stores[0];
    const media = getAdEffectiveMedia(ad, st);
    const adText = ad.title || 'نص الإعلان سيظهر هنا فوق الصورة أو الفيديو';
    const previewInner = media.src
      ? (media.isVideo
          ? `<video src="${media.src}" muted loop playsinline controls class="w-full h-full object-cover"></video>`
          : `<img src="${media.src}" alt="معاينة" class="w-full h-full object-cover" />`)
      : `<div class="w-full h-full flex items-center justify-center text-slate-400 text-xs">ارفع صورة الإعلان بمقاس 1200 × 400 بكسل (3:1)</div>`;

    return `
      <div class="bg-slate-50 border border-adm-200 rounded-2xl p-4 space-y-2.5 text-xs">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div class="flex items-center gap-2">
            ${renderCustomAdAvatar(ad, st)}
            <div>
              <span class="font-extrabold text-adm-900 block">إعلان محل #${idx + 1}</span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${ad.published !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}">
                ${ad.published !== false ? '🟢 منشور للعملاء' : '⏸️ مسودة (غير منشور)'}
              </span>
            </div>
          </div>
          <div class="flex items-center gap-1.5 flex-wrap">
            <button type="button" onclick="toggleStoreAdPublish('${ad.id}')" class="${ad.published !== false ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'} text-white px-2.5 py-1 rounded-lg font-bold text-[11px] flex items-center gap-1">
              <i class="fa-solid ${ad.published !== false ? 'fa-eye' : 'fa-paper-plane'}"></i>
              ${ad.published !== false ? 'منشور' : 'نشر الإعلان'}
            </button>
            <button type="button" onclick="shareStoreAd('${ad.id}')" class="bg-slate-800 hover:bg-slate-900 text-white px-2.5 py-1 rounded-lg font-bold text-[11px] flex items-center gap-1">
              <i class="fa-solid fa-share-nodes"></i> مشاركة
            </button>
            ${media.src ? `<button type="button" onclick="clearAdMedia('${ad.id}')" class="text-amber-700 bg-amber-100 hover:bg-amber-200 px-2 py-1 rounded-lg font-bold text-[11px]">إزالة الميديا</button>` : ''}
            <button type="button" onclick="removeCustomStoreAd('${ad.id}')" class="text-red-600 hover:bg-red-50 px-2 py-1 rounded-lg font-bold text-[11px]">حذف</button>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <select onchange="updateStoreAdField('${ad.id}', 'storeId', this.value)" class="p-2 bg-white border border-slate-300 rounded-xl font-bold">
            ${db.stores.map(s => `<option value="${s.id}" ${s.id === ad.storeId ? 'selected' : ''}>${escapeHTML(s.name)}</option>`).join('')}
          </select>
          <select onchange="updateStoreAdField('${ad.id}', 'mediaType', this.value)" class="p-2 bg-white border border-slate-300 rounded-xl font-bold">
            <option value="image" ${ad.mediaType !== 'video' ? 'selected' : ''}>نوع الإعلان: صورة</option>
            <option value="video" ${ad.mediaType === 'video' ? 'selected' : ''}>نوع الإعلان: فيديو</option>
          </select>
          <input type="text" value="${escapeHTML(ad.badge || 'إعلان محل')}" onchange="updateStoreAdField('${ad.id}', 'badge', this.value)" placeholder="شارة الإعلان..." class="p-2 bg-white border border-slate-300 rounded-xl font-semibold" />
        </div>
        <input type="text" value="${escapeHTML(ad.title || '')}" onchange="updateStoreAdField('${ad.id}', 'title', this.value)" placeholder="اكتب النص الذي سيظهر فوق الصورة أو الفيديو..." class="w-full p-2.5 bg-white border border-slate-300 rounded-xl font-bold" />
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div class="bg-white p-2 rounded-xl border border-slate-200">
            <label class="block text-[11px] font-bold text-slate-700 mb-1">رفع صورة أو فيديو للإعلان:</label>
            <input type="file" accept="image/*,video/*" onchange="handleAdMediaFileUpload('${ad.id}', event)" class="w-full text-[11px]" />
          </div>
          <div class="bg-white p-2 rounded-xl border border-slate-200">
            <label class="block text-[11px] font-bold text-slate-700 mb-1">رفع صورة للمحل:</label>
            <input type="file" accept="image/*" onchange="handleAdStoreImageUpload('${ad.id}', event)" class="w-full text-[11px]" />
          </div>
        </div>
        <div class="custom-ad-media-wrap">
          ${previewInner}
          <div class="custom-ad-overlay">
            <span class="text-[10px] font-black bg-brand-500 text-white px-2 py-0.5 rounded-full w-fit mb-1">${escapeHTML(ad.badge || 'إعلان محل')}</span>
            <p class="text-white font-extrabold text-xs leading-snug">${escapeHTML(adText)}</p>
          </div>
        </div>
      </div>
    `;
  }).join('') : '<p class="text-xs text-slate-400 col-span-full text-center py-3">لا توجد إعلانات محلات مضافة حالياً</p>';
}

function updateStoreAdField(adId, field, val) {
  const item = (db.adSettings?.storeAds || []).find(a => a.id === adId);
  if (item) { item[field] = val; saveState(); }
}

function toggleStoreAdPublish(adId) {
  const cfg = db.adSettings || DEFAULT_AD_SETTINGS;
  const item = (cfg.storeAds || []).find(a => a.id === adId);
  if (!item) return;
  item.published = !(item.published !== false);
  if (item.published) {
    const idx = cfg.storeAds.findIndex(a => a.id === adId);
    const currentLimit = Math.max(0, Math.min(12, parseInt(cfg.storeAdsCount ?? 2, 10) || 0));
    if (idx >= currentLimit) cfg.storeAdsCount = Math.min(12, idx + 1);
  }
  saveState();
  playOrderSuccessCheckSound();
  showToast(item.published ? 'تم نشر الإعلان وظهوره للعملاء!' : 'تم إخفاء الإعلان وحفظه كمسودة');
}

function shareStoreAd(adId) {
  const ad = (db.adSettings?.storeAds || []).find(a => a.id === adId);
  if (!ad) return;
  const st = db.stores.find(s => s.id === ad.storeId);
  const shareText = `${ad.title || 'إعلان مميز'} — ${st ? st.name : 'يلا سينا أبوزنيمة'}`;
  const shareUrl = window.location.href;

  if (navigator.share) {
    navigator.share({ title: st ? st.name : 'يلا سينا', text: shareText, url: shareUrl })
      .then(() => { playOrderSuccessCheckSound(); showToast('تمت مشاركة الإعلان بنجاح'); })
      .catch(() => {});
    return;
  }
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(`${shareText}\n${shareUrl}`).then(() => {
      playOrderSuccessCheckSound();
      showToast('تم نسخ نص ورابط الإعلان للمشاركة!');
    }).catch(() => {});
  }
}

function addCustomStoreAd() {
  if (!db.adSettings) db.adSettings = JSON.parse(JSON.stringify(DEFAULT_AD_SETTINGS));
  const firstStore = db.stores[0];
  db.adSettings.storeAds.push({
    id: "ad_" + Date.now(),
    storeId: firstStore ? firstStore.id : "store_1",
    title: firstStore ? `عرض خاص من ${firstStore.name}` : "إعلان محل جديد",
    badge: "إعلان محل",
    ctaText: "اطلب الآن",
    published: true,
    slotCode: ""
  });
  db.adSettings.storeAdsCount = Math.min(12, db.adSettings.storeAds.length);
  saveState();
  playOrderSuccessCheckSound();
  showToast('تمت إضافة ونشر إعلان المحل الجديد');
}

function removeCustomStoreAd(adId) {
  if (!db.adSettings) return;
  db.adSettings.storeAds = (db.adSettings.storeAds || []).filter(a => a.id !== adId);
  saveState();
  showToast('تم حذف إعلان المحل');
}

function saveAdSettingsFromAdmin() {
  if (!db.adSettings) db.adSettings = JSON.parse(JSON.stringify(DEFAULT_AD_SETTINGS));
  const pubId = (document.getElementById('adm-adsense-pub-id')?.value || '').trim() || 'ca-pub-XXXXXXXXXXXXXXXX';
  const storeCount = Math.max(0, Math.min(12, parseInt(document.getElementById('adm-store-ads-count')?.value ?? '2', 10) || 0));
  const googleCount = Math.max(0, Math.min(3, parseInt(document.getElementById('adm-google-ads-count')?.value ?? '3', 10) || 0));

  db.adSettings.publisherId = pubId;
  db.adSettings.storeAdsCount = storeCount;
  db.adSettings.googleAdsCount = googleCount;
  saveState();
  playOrderSuccessCheckSound();
  showToast(`تم حفظ إعدادات الإعلانات (إعلانات المحلات: ${storeCount} | إعلانات جوجل: ${googleCount})`);
}

// =========================================================
// CHAT & REVIEWS
// =========================================================
function onChatStoreSelectChange() {
  const sel = document.getElementById('chat-store-select');
  if (sel) selectedChatStoreId = sel.value;
  renderCustomerChatSection();
}

function renderCustomerChatSection() {
  const sel = document.getElementById('chat-store-select');
  const banner = document.getElementById('chat-hours-banner');
  const box = document.getElementById('chat-messages-box');
  const input = document.getElementById('chat-message-input');
  const btn = document.getElementById('chat-send-btn');
  if (!sel || !banner || !box || !input || !btn) return;

  const stores = db.stores || [];
  if (!stores.length) {
    banner.className = 'text-xs font-bold rounded-2xl p-3 border bg-slate-100 text-slate-600 border-slate-200';
    banner.innerText = 'لا توجد محلات أو صيدليات متاحة للشات حالياً.';
    box.innerHTML = '';
    input.disabled = true;
    btn.disabled = true;
    return;
  }

  if (!selectedChatStoreId || !stores.some(s => s.id === selectedChatStoreId)) selectedChatStoreId = stores[0].id;
  sel.innerHTML = stores.map(s => {
    const openFlag = getStoreScheduleStatus(s).isOpen ? '🟢 مفتوح' : '🔴 مغلق';
    return `<option value="${s.id}" ${s.id === selectedChatStoreId ? 'selected' : ''}>${s.icon || '🏪'} ${escapeHTML(s.name)} (${escapeHTML(s.category)}) - ${openFlag}</option>`;
  }).join('');

  const activeStore = stores.find(s => s.id === selectedChatStoreId);
  const sched = getStoreScheduleStatus(activeStore);

  if (sched.isOpen) {
    banner.className = 'text-xs font-extrabold rounded-2xl p-3 border bg-emerald-50 text-emerald-900 border-emerald-200 flex items-center justify-between flex-wrap gap-2';
    banner.innerHTML = `<span>🟢 الشات مفتوح مع <strong>${escapeHTML(activeStore.name)}</strong> (${escapeHTML(activeStore.category)}) — ضمن مواعيد الفتح (${escapeHTML(activeStore.openTime || '08:00 ص')} - ${escapeHTML(activeStore.closeTime || '12:00 ص')})</span>`;
    input.disabled = false;
    btn.disabled = false;
    input.placeholder = `اكتب رسالتك إلى ${activeStore.name}...`;
    btn.classList.remove('opacity-50', 'cursor-not-allowed');
  } else {
    banner.className = 'text-xs font-extrabold rounded-2xl p-3 border bg-red-50 text-red-800 border-red-200 flex items-center justify-between flex-wrap gap-2';
    banner.innerHTML = `<span>🔒 الشات مغلق تلقائياً لأن <strong>${escapeHTML(activeStore.name)}</strong> خارج مواعيد الفتح (${escapeHTML(activeStore.openTime || '08:00 ص')} - ${escapeHTML(activeStore.closeTime || '12:00 ص')}).</span>`;
    input.disabled = true;
    btn.disabled = true;
    input.placeholder = 'الشات متاح فقط خلال مواعيد فتح المحل...';
    btn.classList.add('opacity-50', 'cursor-not-allowed');
  }

  const msgs = (db.chatMessages || []).filter(m => m.storeId === activeStore.id);
  box.innerHTML = msgs.length ? msgs.map(m => {
    const isCustomer = m.senderRole === 'customer';
    return `
      <div class="flex flex-col ${isCustomer ? 'items-start' : 'items-end'}">
        <div class="max-w-[82%] rounded-2xl px-3.5 py-2 text-xs shadow-sm ${isCustomer ? 'bg-white border border-slate-200 text-slate-800' : 'bg-emerald-600 text-white'}">
          <div class="flex items-center justify-between gap-3 mb-0.5 text-[10px] opacity-80 font-bold">
            <span>${escapeHTML(m.senderName)}</span>
            <span>${m.time}</span>
          </div>
          <p class="font-semibold leading-relaxed">${escapeHTML(m.text)}</p>
        </div>
      </div>
    `;
  }).join('') : '<p class="text-xs text-slate-400 text-center py-10">لا توجد رسائل بعد في هذه المحادثة — ابدأ بإرسال سؤالك أو استفسارك.</p>';
  box.scrollTop = box.scrollHeight;
}

function sendCustomerChatMessage(e) {
  e.preventDefault();
  const store = db.stores.find(s => s.id === selectedChatStoreId);
  if (!store) return;
  if (!getStoreScheduleStatus(store).isOpen) {
    playErrorBuzzSound();
    showToast('لا يمكن إرسال رسائل لأن المحل أو الصيدلية خارج مواعيد الفتح!', 'error');
    renderCustomerChatSection();
    return;
  }
  const input = document.getElementById('chat-message-input');
  const text = (input?.value || '').trim();
  if (!text) return;
  const custName = (document.getElementById('chat-customer-name')?.value || '').trim();
  const custPhone = (document.getElementById('chat-customer-phone')?.value || '').trim();
  if (!custName) {
    playErrorBuzzSound();
    showToast('يرجى إدخال اسمك أولاً قبل إرسال الرسالة!', 'error');
    return;
  }
  if (!isValidEgyptianPhone(custPhone)) {
    playErrorBuzzSound();
    showToast('يرجى إدخال رقم هاتف صحيح مكون من 11 رقماً قبل إرسال الرسالة!', 'error');
    return;
  }
  db.chatMessages.push({
    id: 'msg_' + Date.now(),
    storeId: store.id,
    senderRole: 'customer',
    senderName: `${custName} (${custPhone})`,
    customerPhone: custPhone,
    text,
    time: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
  });
  input.value = '';
  saveState();
  playWaterDropSound();
}

function renderMerchantChatAndReviews() {
  const store = db.stores.find(s => s.id === currentSelectedStoreId);
  if (!store) return;
  const isOpen = getStoreScheduleStatus(store).isOpen;
  const pill = document.getElementById('merchant-chat-status-pill');
  const box = document.getElementById('merchant-chat-box');
  const input = document.getElementById('merchant-chat-input');
  const btn = document.getElementById('merchant-chat-send-btn');

  if (pill) {
    pill.innerText = isOpen ? '🟢 مفتوح (ضمن المواعيد)' : '🔴 خارج مواعيد الفتح';
    pill.className = isOpen
      ? 'text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800'
      : 'text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-red-100 text-red-700';
  }

  if (input && btn) {
    input.disabled = !isOpen;
    btn.disabled = !isOpen;
    input.placeholder = isOpen ? 'اكتب ردك على العميل...' : 'الشات مغلق خارج مواعيد الفتح...';
    btn.classList.toggle('opacity-50', !isOpen);
    btn.classList.toggle('cursor-not-allowed', !isOpen);
  }

  if (box) {
    const msgs = (db.chatMessages || []).filter(m => m.storeId === store.id);
    box.innerHTML = msgs.length ? msgs.map(m => {
      const isMerchant = m.senderRole === 'merchant';
      return `
        <div class="flex flex-col ${isMerchant ? 'items-end' : 'items-start'}">
          <div class="max-w-[85%] rounded-xl px-3 py-2 text-xs ${isMerchant ? 'bg-brand-500 text-white' : 'bg-white border border-slate-200 text-slate-800'}">
            <div class="flex items-center justify-between gap-2 text-[10px] opacity-80 font-bold mb-0.5">
              <span>${escapeHTML(m.senderName)}</span>
              <span>${m.time}</span>
            </div>
            <p class="font-semibold">${escapeHTML(m.text)}</p>
          </div>
        </div>
      `;
    }).join('') : '<p class="text-xs text-slate-400 text-center py-8">لا توجد رسائل من العملاء بعد</p>';
    box.scrollTop = box.scrollHeight;
  }

  const revEl = document.getElementById('merchant-reviews-list');
  if (revEl) {
    const list = (db.reviews || []).filter(r => r.targetType === 'store' && r.targetId === store.id);
    revEl.innerHTML = list.length ? list.map(r => `
      <div class="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs space-y-1">
        <div class="flex items-center justify-between">
          <strong class="text-slate-800">${escapeHTML(r.authorName)}</strong>
          <span class="text-amber-600 font-black">${renderStarsText(r.rating)} (${r.rating}/5)</span>
        </div>
        <p class="text-slate-600">${escapeHTML(r.comment)}</p>
        <span class="text-[10px] text-slate-400 block">${r.date}</span>
      </div>
    `).join('') : '<p class="text-xs text-slate-400 text-center py-6">لا توجد تقييمات على هذا المحل بعد</p>';
  }
}

function sendMerchantChatMessage(e) {
  e.preventDefault();
  const store = db.stores.find(s => s.id === currentSelectedStoreId);
  if (!store) return;
  if (!getStoreScheduleStatus(store).isOpen) {
    playErrorBuzzSound();
    showToast('المحل خارج مواعيد الفتح — لا يمكن إرسال رسائل شات حالياً', 'error');
    return;
  }
  const input = document.getElementById('merchant-chat-input');
  const text = (input?.value || '').trim();
  if (!text) return;
  db.chatMessages.push({
    id: 'msg_' + Date.now(),
    storeId: store.id,
    senderRole: 'merchant',
    senderName: store.name,
    text,
    time: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
  });
  input.value = '';
  saveState();
  playWaterDropSound();
}

function onReviewTargetTypeChange() {
  const type = document.getElementById('review-target-type')?.value || 'store';
  const label = document.getElementById('review-entity-label');
  const sel = document.getElementById('review-entity-select');
  if (!label || !sel) return;

  if (type === 'driver') {
    label.innerText = 'اختر الطيار';
    sel.innerHTML = (db.drivers || []).map(d => {
      const rat = getDriverAverageRating(d.id);
      return `<option value="${d.id}">🏍️ ${escapeHTML(d.name)} ${rat.count ? `(${rat.avg}★)` : ''}</option>`;
    }).join('');
  } else {
    label.innerText = 'اختر المحل أو الصيدلية';
    sel.innerHTML = (db.stores || []).map(s => {
      const rat = getStoreAverageRating(s.id);
      return `<option value="${s.id}">${s.icon || '🏪'} ${escapeHTML(s.name)} ${rat.count ? `(${rat.avg}★)` : ''}</option>`;
    }).join('');
  }
}

function submitCustomerReview(e) {
  e.preventDefault();
  const targetType = document.getElementById('review-target-type')?.value || 'store';
  const targetId = document.getElementById('review-entity-select')?.value || '';
  const rating = Math.max(1, Math.min(5, parseInt(document.getElementById('review-rating-select')?.value || '5', 10) || 5));
  const authorName = (document.getElementById('review-author-name')?.value || '').trim() || 'عميل';
  const comment = (document.getElementById('review-comment-input')?.value || '').trim();
  if (!targetId || !comment) {
    playErrorBuzzSound();
    showToast('يرجى اختيار الجهة وكتابة التعليق أولاً', 'error');
    return;
  }

  const targetObj = targetType === 'driver'
    ? db.drivers.find(d => d.id === targetId)
    : db.stores.find(s => s.id === targetId);
  const targetName = targetObj?.name || (targetType === 'driver' ? 'طيار' : 'محل');

  db.reviews.unshift({
    id: 'rev_' + Date.now(),
    targetType,
    targetId,
    targetName,
    rating,
    authorName,
    comment,
    date: `${new Date().toLocaleDateString('ar-EG')} • ${new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}`
  });

  document.getElementById('review-comment-input').value = '';
  saveState();
  playOrderSuccessCheckSound();
  showToast(`تم نشر تقييمك (${rating}/5) وتعليقك على (${targetName})`);
}

function renderCustomerReviewsSection() {
  onReviewTargetTypeChange();
  const listEl = document.getElementById('customer-reviews-list');
  if (!listEl) return;
  const reviews = db.reviews || [];
  listEl.innerHTML = reviews.length ? reviews.map(r => `
    <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 space-y-1.5 text-xs">
      <div class="flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full ${r.targetType === 'driver' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'}">
            ${r.targetType === 'driver' ? '🏍️ طيار' : '🏪 محل / صيدلية'}
          </span>
          <strong class="text-slate-900 mr-1">${escapeHTML(r.targetName)}</strong>
        </div>
        <span class="text-amber-600 font-black">${renderStarsText(r.rating)} (${r.rating}/5)</span>
      </div>
      <p class="text-slate-700 font-semibold">"${escapeHTML(r.comment)}"</p>
      <div class="flex items-center justify-between text-[10px] text-slate-400 font-bold">
        <span>بواسطة: ${escapeHTML(r.authorName)}</span>
        <span>${r.date}</span>
      </div>
    </div>
  `).join('') : '<p class="col-span-full text-xs text-slate-400 text-center py-6">لا توجد تقييمات أو تعليقات بعد — كن أول من يقيّم المحلات أو الطيارين!</p>';
}

function renderDriverReviews() {
  const driver = db.drivers.find(d => d.id === currentSelectedDriverId);
  const revEl = document.getElementById('driver-reviews-list');
  if (!driver || !revEl) return;
  const list = (db.reviews || []).filter(r => r.targetType === 'driver' && r.targetId === driver.id);
  revEl.innerHTML = list.length ? list.map(r => `
    <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-xs space-y-1">
      <div class="flex items-center justify-between">
        <strong class="text-slate-800">${escapeHTML(r.authorName)}</strong>
        <span class="text-amber-600 font-black">${renderStarsText(r.rating)} (${r.rating}/5)</span>
      </div>
      <p class="text-slate-700">${escapeHTML(r.comment)}</p>
      <span class="text-[10px] text-slate-400 block">${r.date}</span>
    </div>
  `).join('') : '<p class="col-span-full text-xs text-slate-400 text-center py-6">لا توجد تقييمات وتعليقات موجهة لك كطيار بعد</p>';
}

// =========================================================
// RENDER DISPATCH, BACKUP & TOASTS
// =========================================================
function renderAllViews() {
  updateOnlineDotsInHeader();
  if (activeRole === 'customer') {
    renderCustomerStores();
    renderAdsVisibilityAndStoreAds();
    renderUnifiedCart();
    renderCustomerOrders();
    renderCustomerChatSection();
    updateCustomerOrderStatusOverlay();
    renderCustomerReviewsSection();
  } else if (activeRole === 'merchant') {
    renderMerchantPanel();
    renderMerchantChatAndReviews();
  } else if (activeRole === 'driver') {
    renderDriverPanel();
    renderDriverReviews();
  } else if (activeRole === 'admin') {
    renderAdminPanel();
    renderAdminAdControls();
  }
}

function getStatusBadgeHTML(status) {
  const label = ORDER_STATUS_LABELS[status] || status;
  const styles = {
    pending: 'bg-amber-100 text-amber-800',
    preparing: 'bg-orange-100 text-orange-800',
    ready: 'bg-blue-100 text-blue-800',
    in_delivery: 'bg-purple-100 text-purple-800',
    delivered: 'bg-emerald-100 text-emerald-800',
    cancelled: 'bg-slate-200 text-slate-800',
    rejected: 'bg-red-100 text-red-800'
  };
  return `<span class="${styles[status] || 'bg-slate-100 text-slate-800'} text-xs px-2.5 py-0.5 rounded-full font-bold">${label}</span>`;
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function showToast(msg, type = 'success') {
  const c = document.getElementById('toast-container');
  const d = document.createElement('div');
  d.className = `${type === 'error' ? 'bg-red-600' : 'bg-slate-900'} text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2 border border-slate-700 pointer-events-auto`;
  d.innerHTML = `<i class="fa-solid ${type === 'error' ? 'fa-triangle-exclamation text-amber-400' : 'fa-circle-check text-emerald-400'}"></i><span>${escapeHTML(msg)}</span>`;
  c.appendChild(d);
  setTimeout(() => d.remove(), 3500);
}

function exportLocalDatabaseJSON() {
  try {
    normalizeDbState();
    const payload = { app: 'yalla_sina', exportedAt: new Date().toISOString(), data: db };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yalla-sina-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    playOrderSuccessCheckSound();
    showToast('تم تحميل ملف النسخة الاحتياطية لقاعدة البيانات بنجاح');
  } catch (err) {
    playErrorBuzzSound();
    showToast('حدث خطأ أثناء تصدير قاعدة البيانات', 'error');
  }
}

function importLocalDatabaseJSON(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      const nextDb = parsed && parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
      if (!nextDb || !Array.isArray(nextDb.stores)) throw new Error('Invalid DB format');
      const storesCount = nextDb.stores.length;
      const ordersCount = Array.isArray(nextDb.orders) ? nextDb.orders.length : 0;
      const confirmed = confirm(
        `هل أنت متأكد من استيراد هذه النسخة الاحتياطية؟\n` +
        `سيتم استبدال البيانات الحالية بالكامل:\n` +
        `• عدد المحلات: ${storesCount}\n` +
        `• عدد الطلبات: ${ordersCount}`
      );
      if (!confirmed) {
        showToast('تم إلغاء استيراد قاعدة البيانات');
        return;
      }
      db = nextDb;
      normalizeDbState();
      currentSelectedStoreId = db.stores[0]?.id || '';
      currentSelectedDriverId = db.drivers[0]?.id || '';
      if (saveState()) {
        onLoginRoleChange();
        playOrderSuccessCheckSound();
        showToast('تم استيراد قاعدة البيانات وتطبيق كل التعديلات بنجاح');
      }
    } catch (err) {
      playErrorBuzzSound();
      showToast('الملف غير صالح أو تالف — تأكد من اختيار ملف JSON صحيح', 'error');
    } finally {
      event.target.value = '';
    }
  };
  reader.readAsText(file, 'utf-8');
}

// =========================================================
// ADDED ENHANCEMENTS (QUICK COPY & RECEIPT RE-UPLOAD)
// =========================================================
function copyTextQuick(text, label = 'الرقم') {
  const val = String(text || '').trim();
  if (!val) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(val).then(() => {
      playWaterDropSound();
      showToast(`تم نسخ ${label}: ${val}`);
    }).catch(() => {
      fallbackCopyText(val, label);
    });
  } else {
    fallbackCopyText(val, label);
  }
}

function fallbackCopyText(val, label) {
  try {
    const ta = document.createElement('textarea');
    ta.value = val;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand('copy');
    ta.remove();
    playWaterDropSound();
    showToast(`تم نسخ ${label}: ${val}`);
  } catch (e) {
    playErrorBuzzSound();
    showToast(`تعذر نسخ ${label}`, 'error');
  }
}

function reuploadOrderReceipt(orderId, event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const order = (db.orders || []).find(o => o.id === orderId);
  if (!order) return;

  validateAndReadMedia(file, ['image/jpeg', 'image/png', 'image/webp'], 900 * 1024, (result) => {
    const fp = computeReceiptFingerprint(result);
    const dup = (db.orders || []).find(o => o.id !== orderId && o.receiptFingerprint && o.receiptFingerprint === fp);
    if (dup) {
      playErrorBuzzSound();
      showToast(`تم رفع نفس صورة الإيصال مسبقاً مع الطلب #${dup.id}!`, 'error');
      event.target.value = '';
      return;
    }
    order.receiptImage = result;
    order.receiptFingerprint = fp;
    order.receiptStatus = 'pending_review';
    order.receiptRejectReason = '';
    appendOrderHistory(order, order.status, 'العميل', 'تمت إعادة رفع صورة إيصال التحويل للمراجعة');
    saveState();
    playOrderSuccessCheckSound();
    showToast(`تمت إعادة رفع إيصال الطلب #${order.id} وإرساله للمراجعة ✅`);
    event.target.value = '';
  });
}


// =========================================================
// CUSTOMER ORDER STATUS FULLSCREEN OVERLAY & SOUND
// =========================================================
let lastDismissedOverlayKey = '';
let lastPlayedMotoOrderId = '';

function dismissCustomerOrderOverlay() {
  const overlay = document.getElementById('customer-order-status-overlay');
  if (overlay) {
    const key = overlay.getAttribute('data-status-key') || '';
    lastDismissedOverlayKey = key;
    overlay.classList.add('hidden');
  }
}

function playMotorcycleEngineSound() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(65, now);
    osc.frequency.linearRampToValueAtTime(115, now + 0.35);
    osc.frequency.linearRampToValueAtTime(75, now + 0.75);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.95);
  } catch (e) {}
}

function updateCustomerOrderStatusOverlay() {
  const overlay = document.getElementById('customer-order-status-overlay');
  if (!overlay) return;
  if (activeRole !== 'customer') {
    overlay.classList.add('hidden');
    return;
  }

  const activeOrder = (db.orders || []).find(o => ['pending', 'preparing', 'ready', 'in_delivery'].includes(o.status));
  if (!activeOrder) {
    overlay.classList.add('hidden');
    lastDismissedOverlayKey = '';
    return;
  }

  const statusKey = `${activeOrder.id}_${activeOrder.status}`;
  if (lastDismissedOverlayKey === statusKey) return;

  overlay.setAttribute('data-status-key', statusKey);
  const visual = document.getElementById('order-overlay-visual');
  const title = document.getElementById('order-overlay-title');
  const subtitle = document.getElementById('order-overlay-subtitle');
  const orderIdEl = document.getElementById('order-overlay-order-id');
  if (orderIdEl) orderIdEl.innerText = `#${activeOrder.id} • ${activeOrder.storeName}`;

  if (activeOrder.status === 'pending') {
    if (visual) visual.innerHTML = '<div class="order-wait-spinner"></div>';
    if (title) title.innerText = 'في انتظار استقبال المحل للأوردر...';
    if (subtitle) subtitle.innerText = 'طلبك وصل للمحل وجاري المراجعة والتأكيد الآن';
  } else if (activeOrder.status === 'preparing' || activeOrder.status === 'ready') {
    if (visual) visual.innerHTML = '<div class="order-accepted-check"><i class="fa-solid fa-check"></i></div>';
    if (title) title.innerText = 'تم قبول الأوردر بنجاح!';
    if (subtitle) subtitle.innerText = activeOrder.status === 'ready'
      ? 'الطلب جاهز وفي انتظار استلام الطيار'
      : 'المحل بدأ بتجهيز طلبك حالياً';
  } else if (activeOrder.status === 'in_delivery') {
    if (visual) visual.innerHTML = '<div class="motorcycle-track"><i class="fa-solid fa-motorcycle motorcycle-rider-icon"></i></div>';
    if (title) title.innerText = 'الطيار في الطريق إليك الآن!';
    if (subtitle) subtitle.innerText = `المندوب (${activeOrder.driverName || 'الطيار'}) استلم طلبك وجاري التوصيل`;
    if (lastPlayedMotoOrderId !== activeOrder.id) {
      lastPlayedMotoOrderId = activeOrder.id;
      playMotorcycleEngineSound();
    }
  }
  overlay.classList.remove('hidden');
}

// =========================================================
// DRIVER ADD / EDIT (PHOTO & NAME)
// =========================================================
let pendingDriverAvatarDataUrl = '';

function openEditDriverModal(driverId) {
  const d = (db.drivers || []).find(x => x.id === driverId);
  if (!d) return;
  pendingDriverAvatarDataUrl = d.avatarUrl || '';
  const titleEl = document.getElementById('driver-modal-title');
  if (titleEl) titleEl.innerText = 'تعديل بيانات وصورة الطيار';
  const idEl = document.getElementById('edit-driver-id');
  if (idEl) idEl.value = d.id;
  document.getElementById('driver-name-input').value = d.name || '';
  document.getElementById('driver-phone-input').value = d.phone || '';
  document.getElementById('driver-vehicle-input').value = d.vehicle || 'موتوسيكل';
  document.getElementById('driver-password-input').value = d.password || '';
  const prev = document.getElementById('driver-avatar-preview');
  if (prev) {
    if (d.avatarUrl) { prev.src = d.avatarUrl; prev.classList.remove('hidden'); }
    else prev.classList.add('hidden');
  }
  document.getElementById('modal-add-driver').classList.remove('hidden');
}

function handleDriverPhotoUpload(event) {
  const file = event.target.files?.[0];
  const prev = document.getElementById('driver-avatar-preview');
  if (!file) return;
  validateAndReadMedia(file, ['image/jpeg', 'image/png', 'image/webp'], 700 * 1024, (result) => {
    pendingDriverAvatarDataUrl = result;
    if (prev) {
      prev.src = result;
      prev.classList.remove('hidden');
    }
    playWaterDropSound();
    showToast('تم تحميل صورة الطيار بنجاح');
  });
}

function saveDriverForm(e) {
  e.preventDefault();
  const editId = (document.getElementById('edit-driver-id')?.value || '').trim();
  const phone = document.getElementById('driver-phone-input').value.trim();
  if (!isValidEgyptianPhone(phone)) {
    playErrorBuzzSound();
    showToast('رقم هاتف الطيار يجب أن يتكون من 11 رقماً فقط!', 'error');
    return;
  }
  const payload = {
    name: document.getElementById('driver-name-input').value.trim(),
    phone,
    vehicle: document.getElementById('driver-vehicle-input').value.trim() || 'موتوسيكل',
    password: document.getElementById('driver-password-input').value.trim(),
    avatarUrl: pendingDriverAvatarDataUrl || ''
  };
  if (editId) {
    const idx = db.drivers.findIndex(d => d.id === editId);
    if (idx > -1) db.drivers[idx] = { ...db.drivers[idx], ...payload };
    showToast('تم تحديث اسم وصورة الطيار بنجاح');
  } else {
    db.drivers.push({ id: 'driver_' + Date.now(), online: false, earnings: 0, ...payload });
    showToast('تمت إضافة الطيار الجديد بنجاح');
  }
  pendingDriverAvatarDataUrl = '';
  saveState();
  onLoginRoleChange();
  closeModal('modal-add-driver');
  playOrderSuccessCheckSound();
  e.target.reset();
}

// =========================================================
// ADMIN ORDER ACCEPT/REJECT & SETTLEMENT RESET & MONTH FILTER
// =========================================================
function adminAdvanceOrder(orderId, nextStatus) {
  const order = (db.orders || []).find(o => o.id === orderId);
  if (!order) return;
  if (nextStatus === 'rejected') {
    const reason = prompt('سبب رفض الأوردر من الأدمن:', 'تعذر تنفيذ الطلب حالياً');
    if (!reason || !reason.trim()) return;
    order.status = 'rejected';
    order.cancelReason = reason.trim();
    (order.storeBreakdowns || []).forEach(b => { b.shopStatus = 'rejected'; });
    appendOrderHistory(order, 'rejected', 'الأدمن', `رفض من الأدمن: ${order.cancelReason}`);
    playErrorBuzzSound();
    showToast(`تم رفض الأوردر #${order.id}`, 'error');
  } else {
    order.status = nextStatus;
    (order.storeBreakdowns || []).forEach(b => { if (b.shopStatus === 'pending') b.shopStatus = nextStatus; });
    appendOrderHistory(order, nextStatus, 'الأدمن', 'قبول الأوردر من الإدارة');
    playOrderSuccessCheckSound();
    showToast(`تم قبول الأوردر #${order.id} وتحويله للتجهيز`);
  }
  saveState();
}

function onAdminMonthFilterChange() {
  const val = document.getElementById('admin-month-filter')?.value || '';
  if (!val) {
    setAdminPeriodFilter('all');
    return;
  }
  const [yr, mo] = val.split('-').map(Number);
  adminPeriodFilter = 'custom_month';
  window.__adminSelectedMonth = { yr, mo };
  renderAdminPanel();
}

function resetStoreSettlement(storeId) {
  const st = (db.stores || []).find(s => s.id === storeId);
  if (!st) return;
  if (!confirm(`هل أنت متأكد من تصفير التقفيل لمحل (${st.name}) للبدء من جديد؟\n(ستظل الأوردرات السابقة محفوظة حسب الشهر في الأرشيف)`)) return;
  st.settledAt = Date.now();
  saveState();
  playOrderSuccessCheckSound();
  showToast(`تم تصفير تقفيل (${st.name}) بنجاح ✅`);
}

function resetAllStoresSettlement() {
  if (!confirm('هل أنت متأكد من تصفير التقفيل لجميع المحلات للبدء من جديد؟\n(ستظل الأوردرات السابقة محفوظة حسب الشهر في الأرشيف)')) return;
  const now = Date.now();
  (db.stores || []).forEach(s => { s.settledAt = now; });
  saveState();
  playOrderSuccessCheckSound();
  showToast('تم تصفير تقفيل جميع المحلات بنجاح ✅');
}

// =========================================================
// ضمان ظهور مطعم الـ 98 حتى مع وجود بيانات محفوظة في المتصفح
// =========================================================
(function ensureStore98Visible() {
  function sync98() {
    if (typeof db !== 'undefined' && db && Array.isArray(db.stores)) {
      const s98 = (typeof INITIAL_STORES !== 'undefined')
        ? INITIAL_STORES.find(s => s.id === 'store_98')
        : null;
      const existing = db.stores.find(s => s.id === 'store_98');
      if (!existing && s98) {
        db.stores.unshift(Object.assign({}, s98));
        try {
          if (typeof DB_KEY !== 'undefined') {
            localStorage.setItem(DB_KEY, JSON.stringify(db));
          }
        } catch (e) {}
      } else if (existing && !existing.externalPage) {
        existing.externalPage = 'restaurant98.html';
      }
      if (typeof renderCustomerStores === 'function') renderCustomerStores();
    }
  }

  // Wrap renderCustomerStores so store_98 is never lost even after re-renders or cart jumps
  if (typeof renderCustomerStores === 'function' && !renderCustomerStores.__98Wrapped) {
    const origRenderStores = renderCustomerStores;
    window.renderCustomerStores = function() {
      if (typeof db !== 'undefined' && db && Array.isArray(db.stores)) {
        const existing = db.stores.find(s => s.id === 'store_98');
        const s98 = (typeof INITIAL_STORES !== 'undefined')
          ? INITIAL_STORES.find(s => s.id === 'store_98')
          : null;
        if (!existing && s98) {
          db.stores.unshift(Object.assign({}, s98));
        } else if (existing && !existing.externalPage) {
          existing.externalPage = 'restaurant98.html';
        }
      }
      return origRenderStores.apply(this, arguments);
    };
    window.renderCustomerStores.__98Wrapped = true;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(sync98, 120));
  } else {
    setTimeout(sync98, 120);
  }
  window.addEventListener('pageshow', () => setTimeout(sync98, 120));
})();

// =========================================================
// مزامنة السلة الموحدة بين صفحات المحلات (مثل restaurant98.html) و index.html
// =========================================================
(function unifiedCartSingleSource() {
  const KEY = 'yalla_sina_unified_cart';
  let restoring = false;
  function read() {
    try {
      const cart = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(cart) ? cart.filter(i => i && i.storeId && i.product && i.product.id && Number(i.qty) > 0) : [];
    } catch (e) { return []; }
  }
  function restore() {
    restoring = true;
    try {
      unifiedCart = read();
      if (typeof db !== 'undefined' && db && Array.isArray(db.stores)) {
        renderUnifiedCart();
        updateModalCartBadge();
      }
    } finally { restoring = false; }
  }
  const originalRender = renderUnifiedCart;
  window.renderUnifiedCart = function () {
    const result = originalRender.apply(this, arguments);
    if (!restoring) {
      try { localStorage.setItem(KEY, JSON.stringify(unifiedCart)); } catch(e) { console.warn('Cart save failed',e); }
    }
    return result;
  };
  restore();
  window.addEventListener('storage', e => { if (e.key === KEY) restore(); });
  window.addEventListener('pageshow', restore);
  window.addEventListener('focus', restore);
})();
// =========================================================
// حارس استعادة سريع (منع اختفاء الواجهة أو بيانات الـ DB)
// =========================================================
(function yallaSinaRecoveryGuard() {
  window.exportYallaSinaBackupJSON = function() {
    try {
      const payload = {
        exportedAt: new Date().toISOString(),
        db: localStorage.getItem('abuzneima_v8_fairouz_db') || null,
        unifiedCart: localStorage.getItem('yalla_sina_unified_cart') || null
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'yalla-sina-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {}
  };

  window.addEventListener('error', (ev) => {
    if (ev && ev.message && ev.message.includes('tailwind is not defined')) {
      ev.preventDefault();
    }
  });
})();
(function ensureStoreHadeerVisible() {
  function syncHadeer() {
    if (typeof db !== 'undefined' && db && Array.isArray(db.stores)) {
      const sh = (typeof INITIAL_STORES !== 'undefined')
        ? INITIAL_STORES.find(s => s.id === 'store_hadeer')
        : null;
      const existing = db.stores.find(s => s.id === 'store_hadeer');
      if (!existing && sh) {
        db.stores.push(Object.assign({}, sh));
        try {
          if (typeof DB_KEY !== 'undefined') localStorage.setItem(DB_KEY, JSON.stringify(db));
        } catch (e) {}
      } else if (existing && !existing.externalPage) {
        existing.externalPage = 'hadeer.html';
      }
      if (typeof renderCustomerStores === 'function') renderCustomerStores();
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(syncHadeer, 180));
  } else {
    setTimeout(syncHadeer, 180);
  }
  window.addEventListener('pageshow', () => setTimeout(syncHadeer, 180));
})();

// =========================================================
// دعم صور المنتجات (رفع ملف / Base64 / رابط) وإعادة التوجيه الموحدة للمحلات والمطاعم
// =========================================================
(function yallaSinaImageAndRouting() {
  window.readProductImageInput = function(inputOrUrl, callback) {
    if (!inputOrUrl) return callback('');
    if (typeof inputOrUrl === 'string') return callback(inputOrUrl.trim());
    const file = inputOrUrl.files && inputOrUrl.files[0];
    if (!file) return callback('');
    const reader = new FileReader();
    reader.onload = function(ev) {
      callback(String(ev.target && ev.target.result ? ev.target.result : ''));
    };
    reader.onerror = function() { callback(''); };
    reader.readAsDataURL(file);
  };

  window.attachProductImageToStoreItem = function(storeId, productId, imageUrl) {
    if (typeof db === 'undefined' || !db || !Array.isArray(db.stores)) return false;
    const store = db.stores.find(s => s.id === storeId);
    if (!store || !Array.isArray(store.products)) return false;
    const prod = store.products.find(p => p.id === productId);
    if (!prod) return false;
    prod.imageUrl = String(imageUrl || '').trim();
    try {
      if (typeof DB_KEY !== 'undefined') localStorage.setItem(DB_KEY, JSON.stringify(db));
    } catch (e) {}
    if (typeof renderAllViews === 'function') renderAllViews();
    return true;
  };

  window.routeToStorePage = function(storeId) {
    const pages = {
      store_98: 'restaurant98.html',
      store_hadeer: 'hadeer.html'
    };
    let target = pages[storeId] || '';
    if (!target && typeof db !== 'undefined' && db && Array.isArray(db.stores)) {
      const s = db.stores.find(st => st.id === storeId);
      if (s && s.externalPage) target = s.externalPage;
    }
    if (target) {
      window.location.href = target;
      return true;
    }
    if (typeof openStoreMenu === 'function') {
      openStoreMenu(storeId);
      return true;
    }
    return false;
  };

  // Auto-enhance merchant "add product" forms with image file/URL support if not already present
  function enhanceMerchantImageForm() {
    const form = document.getElementById('add-product-form') || document.querySelector('[data-add-product-form]');
    if (!form || form.dataset.ysImgEnhanced) return;
    form.dataset.ysImgEnhanced = '1';

    const wrap = document.createElement('div');
    wrap.className = 'mt-2 space-y-1.5';
    wrap.innerHTML = `
      <label class="block text-xs font-bold text-slate-700">صورة المنتج (رفع من الجهاز أو رابط)</label>
      <div class="flex flex-wrap gap-2">
        <input type="file" accept="image/*" id="ys-prod-img-file" class="text-xs flex-1" />
        <input type="url" id="ys-prod-img-url" placeholder="https://... أو مسار الصورة" class="border rounded-lg px-2.5 py-1.5 text-xs flex-1" />
      </div>
    `;
    form.insertBefore(wrap, form.querySelector('button[type="submit"]') || null);

    form.addEventListener('submit', function() {
      const urlVal = (document.getElementById('ys-prod-img-url')?.value || '').trim();
      const fileInput = document.getElementById('ys-prod-img-file');
      const applyImg = (imgData) => {
        if (!imgData || typeof db === 'undefined' || !db || !Array.isArray(db.stores)) return;
        const activeStoreId = window.currentStoreId || (db.stores[0] && db.stores[0].id);
        const store = db.stores.find(s => s.id === activeStoreId);
        if (store && Array.isArray(store.products) && store.products.length) {
          const lastProd = store.products[store.products.length - 1];
          if (!lastProd.imageUrl) {
            lastProd.imageUrl = imgData;
            try { if (typeof DB_KEY !== 'undefined') localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) {}
          }
        }
      };
      if (fileInput && fileInput.files && fileInput.files[0]) {
        window.readProductImageInput(fileInput, applyImg);
      } else if (urlVal) {
        applyImg(urlVal);
      }
    }, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(enhanceMerchantImageForm, 250));
  } else {
    setTimeout(enhanceMerchantImageForm, 250);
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
    if (document.getElementById('ys-adm-promo-code')) alert('تم حفظ الكود في هذا المتصفح التجريبي: ' + code);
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
      document.getElementById('view-admin') ||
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
// الإصلاح الشامل v14:
// 1) إظهار كل المحلات + قسم المخابز > مخبز وحلواني الهدير
// 2) إزالة قيود الكميات في كل المحلات والمطاعم
// 3) بوابة صاحب المحل لتعديل الأسعار وإخفاء/إظهار المنتجات
// =========================================================
(function ysV14MasterFix() {
  const DB_KEY = 'abuzneima_v8_fairouz_db';
  const OVR_KEY = 'yalla_sina_owner_overrides_v1';
  const CART_KEY = 'yalla_sina_unified_cart';

  function getAllOverrides() {
    try {
      const parsed = JSON.parse(localStorage.getItem(OVR_KEY) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveAllOverrides(all) {
    try { localStorage.setItem(OVR_KEY, JSON.stringify(all)); } catch (e) {}
  }

  window.ysGetOwnerOverrides = function(storeId) {
    const all = getAllOverrides();
    if (!all[storeId]) all[storeId] = { prices: {}, hidden: {} };
    return all[storeId];
  };

  window.ysOwnerSetPrice = function(storeId, productId, newPrice, rerenderFn) {
    const num = Number(newPrice);
    if (Number.isNaN(num) || num < 0) return false;
    const all = getAllOverrides();
    if (!all[storeId]) all[storeId] = { prices: {}, hidden: {} };
    all[storeId].prices[productId] = num;
    saveAllOverrides(all);

    // Sync into db.stores if present
    try {
      if (typeof db !== 'undefined' && db && Array.isArray(db.stores)) {
        const st = db.stores.find(s => s.id === storeId);
        if (st && Array.isArray(st.products)) {
          const pr = st.products.find(p => p.id === productId);
          if (pr) {
            pr.price = num;
            localStorage.setItem(DB_KEY, JSON.stringify(db));
          }
        }
      }
    } catch (e) {}

    if (typeof rerenderFn === 'function') rerenderFn();
    return true;
  };

  window.ysOwnerToggleHide = function(storeId, productId, isHidden, rerenderFn) {
    const all = getAllOverrides();
    if (!all[storeId]) all[storeId] = { prices: {}, hidden: {} };
    all[storeId].hidden[productId] = Boolean(isHidden);
    saveAllOverrides(all);

    // Sync into db.stores if present
    try {
      if (typeof db !== 'undefined' && db && Array.isArray(db.stores)) {
        const st = db.stores.find(s => s.id === storeId);
        if (st && Array.isArray(st.products)) {
          const pr = st.products.find(p => p.id === productId);
          if (pr) {
            pr.hidden = Boolean(isHidden);
            localStorage.setItem(DB_KEY, JSON.stringify(db));
          }
        }
      }
    } catch (e) {}

    if (typeof rerenderFn === 'function') rerenderFn();
    return true;
  };

  window.ysApplyOwnerOverrides = function(storeId, products, includeHidden = false) {
    const ovr = window.ysGetOwnerOverrides(storeId);
    const list = (products || []).map(p => {
      const hasPriceOvr = ovr.prices && ovr.prices[p.id] !== undefined;
      const hasHideOvr = ovr.hidden && ovr.hidden[p.id] !== undefined;
      const priceVal = hasPriceOvr ? Number(ovr.prices[p.id]) : Number(p.price ?? p.pricePerKg ?? 0);
      const hiddenVal = hasHideOvr ? Boolean(ovr.hidden[p.id]) : Boolean(p.hidden);
      return Object.assign({}, p, {
        price: priceVal,
        pricePerKg: p.pricePerKg !== undefined ? priceVal : undefined,
        hidden: hiddenVal,
        stock: 999999
      });
    });
    return includeHidden ? list : list.filter(p => !p.hidden);
  };

  function restoreAllStoresNonDestructive() {
    if (typeof INITIAL_STORES === 'undefined' || !Array.isArray(INITIAL_STORES)) return;
    let dbObj;
    try { dbObj = JSON.parse(localStorage.getItem(DB_KEY) || '{}'); } catch (e) { dbObj = {}; }
    if (!dbObj || typeof dbObj !== 'object') dbObj = {};
    if (!Array.isArray(dbObj.stores)) dbObj.stores = [];

    const existingIds = new Set(dbObj.stores.map(s => s.id));
    let changed = false;

    INITIAL_STORES.forEach(initStore => {
      if (!existingIds.has(initStore.id)) {
        const clone = JSON.parse(JSON.stringify(initStore));
        if (clone.id === 'store_hadeer') {
          clone.category = 'المخابز';
          clone.name = 'مخبز وحلواني الهدير';
          clone.externalPage = 'hadeer.html';
        }
        if (clone.id === 'store_98') {
          clone.externalPage = 'restaurant98.html';
        }
        dbObj.stores.push(clone);
        changed = true;
      } else {
        const cur = dbObj.stores.find(s => s.id === initStore.id);
        if (cur && cur.id === 'store_hadeer') {
          if (cur.category !== 'المخابز') { cur.category = 'المخابز'; changed = true; }
          if (cur.name !== 'مخبز وحلواني الهدير') { cur.name = 'مخبز وحلواني الهدير'; changed = true; }
          if (cur.externalPage !== 'hadeer.html') { cur.externalPage = 'hadeer.html'; changed = true; }
        }
        if (cur && cur.id === 'store_98' && cur.externalPage !== 'restaurant98.html') {
          cur.externalPage = 'restaurant98.html';
          changed = true;
        }
      }
    });

    // Lift stock limits on every product of every store
    dbObj.stores.forEach(st => {
      if (Array.isArray(st.products)) {
        st.products.forEach(pr => {
          if (Number(pr.stock ?? 0) < 999999) {
            pr.stock = 999999;
            changed = true;
          }
        });
      }
    });

    if (changed) {
      try { localStorage.setItem(DB_KEY, JSON.stringify(dbObj)); } catch (e) {}
    }

    if (typeof db !== 'undefined' && db) {
      db.stores = dbObj.stores;
    }

    if (typeof renderCustomerStores === 'function') renderCustomerStores();
    if (typeof renderAllViews === 'function') renderAllViews();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(restoreAllStoresNonDestructive, 120));
  } else {
    setTimeout(restoreAllStoresNonDestructive, 120);
  }
  window.addEventListener('pageshow', () => setTimeout(restoreAllStoresNonDestructive, 120));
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
    if (e.key === DB_KEY && typeof renderAllViews === 'function') renderAllViews();
  });
  // Cart pageshow is handled by unifiedCartSingleSource.
  // Initial cart sync is handled by unifiedCartSingleSource.
})();

// =========================================================
// إصلاح السلة الموحدة v16 (رفع الأوردرات من 98 والهدير إلى index.html بدون تصفير)
// =========================================================
// Obsolete v16 polling disabled; unifiedCartSingleSource is authoritative.


// Yalla Sina page enhancements (local demo; server-side authorization required for production).
(function(){
 const BKEY='ys_blocked_phones_v1', PKEY='yalla_sina_promo_codes_v1';
 const blocked=()=>{try{return JSON.parse(localStorage.getItem(BKEY)||'[]')}catch(e){return []}};
 window.ysRenderBlockList=function(){const el=document.getElementById('ys-block-list');if(!el)return;el.replaceChildren();blocked().forEach(phone=>{const row=document.createElement('div');row.className='flex items-center justify-between p-2 bg-red-50 rounded-xl';const txt=document.createElement('span');txt.textContent=phone;const btn=document.createElement('button');btn.type='button';btn.className='bg-emerald-700 text-white px-3 py-1 rounded-lg';btn.textContent='فك الحظر';btn.onclick=()=>{localStorage.setItem(BKEY,JSON.stringify(blocked().filter(x=>x!==phone)));ysRenderBlockList()};row.append(txt,btn);el.append(row)})};
 window.ysBlockPhone=function(){const phone=document.getElementById('ys-block-phone')?.value.trim()||'';if(!/^\d{11}$/.test(phone)){alert('اكتب رقم هاتف صحيح من 11 رقم');return}localStorage.setItem(BKEY,JSON.stringify([...new Set([...blocked(),phone])]));ysRenderBlockList()};
 const origSubmit=window.submitUnifiedOrder;
 if(typeof origSubmit==='function')window.submitUnifiedOrder=function(){const phone=document.getElementById('order-phone')?.value.trim();if(blocked().includes(phone)){showToast('هذا الرقم محظور من تقديم الطلبات','error');return}return origSubmit.apply(this,arguments)};
 window.ysApplyCartDiscount=function(){const code=(document.getElementById('ys-discount-code')?.value||'').trim().toUpperCase();const feedback=document.getElementById('ys-discount-message');if(!feedback)return;const result=typeof window.ysVerifyCartPromoCode==='function'?window.ysVerifyCartPromoCode(code):{ok:false};feedback.textContent=result?.ok?'تم تفعيل الخصم':'الكود غير صحيح أو منتهي';ysShowDiscount()};
 window.ysShowDiscount=function(){const el=document.getElementById('ys-discount-total');if(!el)return;let cart=[];try{cart=JSON.parse(localStorage.getItem('yalla_sina_unified_cart')||'[]')}catch(e){}const sub=cart.reduce((a,x)=>a+(Number(x.product?.price)||0)*(Number(x.qty)||0),0);let applied=null;try{applied=JSON.parse(localStorage.getItem('yalla_sina_applied_promo_v1')||'null')}catch(e){}const pct=Number(applied?.discountPercent)||0;const discount=Math.min(sub,Math.max(0,sub*pct/100),Number(applied?.maxDiscountCap)>0?Number(applied.maxDiscountCap):Infinity);el.textContent=applied?'الخصم: '+discount.toFixed(2)+' ج.م | بعد الخصم (قبل الخدمة والتوصيل): '+(sub-discount).toFixed(2)+' ج.م':''};
 // Show assigned driver details on both merchant and customer order cards.
 function driverCards(){if(typeof db==='undefined'||!db?.orders)return;const boxes=[document.getElementById('customer-orders-list'),document.getElementById('merchant-orders-list')];boxes.forEach(box=>{if(!box)return;box.querySelectorAll('.ys-driver-info').forEach(e=>e.remove());db.orders.filter(o=>o.driverId).forEach(o=>{const driver=(db.drivers||[]).find(d=>d.id===o.driverId);const candidates=[...box.querySelectorAll('div')].filter(n=>n.children.length<9&&n.textContent?.includes(o.id));const host=candidates[0];if(!host||host.querySelector('.ys-driver-info'))return;const badge=document.createElement('div');badge.className='ys-driver-info flex items-center gap-2 p-2 rounded-xl bg-blue-50 text-blue-900 text-xs font-bold';if(driver?.imageUrl||driver?.avatar){const img=document.createElement('img');img.src=driver.imageUrl||driver.avatar;img.alt='صورة الطيار';img.className='w-10 h-10 rounded-full object-cover';badge.append(img)}const span=document.createElement('span');span.textContent='الطيار: '+(driver?.name||o.driverName||'غير محدد');badge.append(span);host.append(badge)})})}
 addEventListener('DOMContentLoaded',()=>{ysRenderBlockList();ysShowDiscount();setInterval(driverCards,2500);if(document.body.classList.contains('ys-reviews-page')){const phone=new URLSearchParams(location.search).get('phone');const completed=typeof db!=='undefined'&&db.orders?.some(o=>o.status==='delivered'&&(!phone||o.customerPhone===phone));const form=document.querySelector('#customer-ratings-section form');if(form&&!completed){form.style.display='none';const note=document.createElement('p');note.className='p-4 text-amber-900 font-bold';note.textContent='التقييم متاح بعد وصول طلب مكتمل.';form.before(note)}}});
})();

// Server checkout replaces legacy local-only order submission.
// Checkout removed: customer details are collected in the cart view, then saved centrally.
let ysOrderSending = false;
submitUnifiedOrder = async function(){
 if(ysOrderSending)return;
 if(!Array.isArray(unifiedCart)||!unifiedCart.length){alert('السلة فارغة');return;}
 const dialog=document.getElementById('ys-direct-order');
 if(dialog){dialog.hidden=false;dialog.scrollIntoView({behavior:'smooth',block:'center'});}
 else alert('تعذر فتح نموذج إرسال الطلب');
};
async function ysSendDirectOrder(event){
 event.preventDefault(); if(ysOrderSending)return;
 const form=event.currentTarget;
 if(!form.reportValidity())return;
 const items=unifiedCart.map(x=>({storeId:x.storeId,productId:x.product?.id,qty:Number(x.qty)}));
 if(!items.length || items.some(x=>!x.storeId||!x.productId||!(x.qty>0))){alert('راجع أصناف السلة');return;}
 const button=form.querySelector('button[type=submit]');ysOrderSending=true;button.disabled=true;
 const status=form.querySelector('[data-order-status]');status.textContent='جاري إرسال الطلب...';
 try{
  const body={name:form.elements.name.value.trim(),phone:form.elements.phone.value.trim(),address:form.elements.address.value.trim(),zone:form.elements.zone.value,paymentMethod:'cash',items};
  const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const data=await r.json();if(!r.ok)throw Error(data.error||'تعذر إرسال الطلب');
  status.textContent='تم تسجيل طلبك برقم '+data.id+'، وسيتصل بك المحل لتأكيده. الإجمالي: '+data.totalEGP+' جنيه.';
  form.querySelectorAll('input,textarea,select').forEach(x=>x.disabled=true);
  // Do not automatically delete saved cart before verifying order persistence.
 }catch(e){status.textContent='لم يتم إرسال الطلب: '+e.message;button.disabled=false;ysOrderSending=false;}
}

