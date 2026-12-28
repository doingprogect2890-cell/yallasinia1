// =========================================================
// مخبز وحلواني الهدير - نظام الوزن (¼ - ½ - كيلو - وأكثر) + التورتة بالعدد والقيمة
// =========================================================
const HD_STORE_ID = 'store_hadeer';
const HD_STORE_NAME = 'مخبز وحلواني الهدير';
const HD_CART_KEY = 'yalla_sina_unified_cart';

// الأسعار الأساسية للكيلو الواحد (يمكن تعديلها لاحقاً حسب أسعار المحل)
const HD_PRODUCTS = [{"id": "hd_new_1", "name": "فينو 2.5", "price": 2.5, "pricePerKg": 2.5, "unit": "piece", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_2", "name": "فينو 3", "price": 3, "pricePerKg": 3, "unit": "piece", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_3", "name": "فطير صغير", "price": 15, "pricePerKg": 15, "unit": "piece", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_4", "name": "فطيرة وسط", "price": 50, "pricePerKg": 50, "unit": "piece", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_5", "name": "فطيرة كبيرة", "price": 100, "pricePerKg": 100, "unit": "piece", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_6", "name": "عيش أبيض (4 أرغفة)", "price": 10, "pricePerKg": 10, "unit": "piece", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_7", "name": "عيش أبيض (6 أرغفة)", "price": 15, "pricePerKg": 15, "unit": "piece", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_8", "name": "عيش سن", "price": 80, "pricePerKg": 80, "unit": "kg", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_9", "name": "عيش الحبة الكاملة (4 أرغفة)", "price": 10, "pricePerKg": 10, "unit": "piece", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_10", "name": "عيش الحبة الكاملة (6 أرغفة)", "price": 15, "pricePerKg": 15, "unit": "piece", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_11", "name": "فايش و", "price": 100, "pricePerKg": 100, "unit": "kg", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_12", "name": "فيش ك", "price": 120, "pricePerKg": 120, "unit": "kg", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_13", "name": "بقسماط", "price": 100, "pricePerKg": 100, "unit": "kg", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_14", "name": "بقسماط بكمون", "price": 120, "pricePerKg": 120, "unit": "kg", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_15", "name": "كرواسون جبنة", "price": 10, "pricePerKg": 10, "unit": "piece", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_16", "name": "كرواسون عسل", "price": 15, "pricePerKg": 15, "unit": "piece", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_17", "name": "دنش", "price": 25, "pricePerKg": 25, "unit": "piece", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_18", "name": "قرص", "price": 120, "pricePerKg": 120, "unit": "kg", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_19", "name": "قرص بالعجوة", "price": 120, "pricePerKg": 120, "unit": "kg", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_20", "name": "قرص جبنة", "price": 80, "pricePerKg": 80, "unit": "kg", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_21", "name": "قرص سادة", "price": 80, "pricePerKg": 80, "unit": "kg", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_22", "name": "قراقيش", "price": 120, "pricePerKg": 120, "unit": "kg", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_23", "name": "قراقيش ملبن", "price": 140, "pricePerKg": 140, "unit": "kg", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_24", "name": "قرقيش عجوة", "price": 140, "pricePerKg": 140, "unit": "kg", "section": "مخبوزات", "desc": ""}, {"id": "hd_new_25", "name": "مشكل حلويات", "price": 120, "pricePerKg": 120, "unit": "kg", "section": "حلويات", "desc": ""}, {"id": "hd_new_26", "name": "جاتو صغير", "price": 10, "pricePerKg": 10, "unit": "piece", "section": "حلويات", "desc": ""}, {"id": "hd_new_27", "name": "جاتو كبير", "price": 20, "pricePerKg": 20, "unit": "piece", "section": "حلويات", "desc": ""}, {"id": "hd_new_28", "name": "تورتة (سعر ابتدائي، حسب التفاصيل)", "price": 150, "pricePerKg": 150, "unit": "piece", "section": "تورت", "desc": "السعر النهائي حسب التفاصيل من 150 إلى 1500 جنيه"}];

let activeHdSection = 'الكل';

function getUnifiedCart() {
  try {
    const raw = localStorage.getItem(HD_CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveUnifiedCart(cart) {
  try {
    localStorage.setItem(HD_CART_KEY, JSON.stringify(cart)); try { window.dispatchEvent(new Event('storage')); } catch(e) {}
  } catch (e) {}
  updateHdCartUI();
}

function showHdToast(msg) {
  const el = document.getElementById('hd-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__hdToastTimer);
  window.__hdToastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
}

function weightLabel(w) {
  const val = Number(w) || 1;
  if (val === 0.25) return 'ربع كيلو (¼)';
  if (val === 0.5) return 'نصف كيلو (½)';
  if (val === 0.75) return 'ثلاث أرباع كيلو (¾)';
  if (val === 1) return '1 كيلو';
  if (val === 1.5) return '1.5 كيلو';
  return `${val} كيلو`;
}

function updateCardWeightPrice(productId) {
  const p = HD_PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  const sel = document.getElementById(`hd-weight-${productId}`);
  const customInput = document.getElementById(`hd-custom-kg-${productId}`);
  const priceEl = document.getElementById(`hd-price-${productId}`);
  if (!sel || !priceEl) return;

  let kg = Number(sel.value);
  if (p.unit === 'piece' && (!Number.isInteger(kg) || kg < 1)) kg = 1;
  if (sel.value === 'custom') {
    if (customInput) customInput.classList.remove('hidden');
    kg = p.unit === 'piece' ? Math.max(1, Math.floor(Number(customInput?.value) || 1)) : Math.max(0.25, Number(customInput?.value) || 1);
  } else {
    if (customInput) customInput.classList.add('hidden');
  }
  const computed = Math.round(p.pricePerKg * kg * 100) / 100;
  priceEl.textContent = `${computed} ج.م`;
}

function addWeightedProductToCart(productId) {
  const p = HD_PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  const sel = document.getElementById(`hd-weight-${productId}`);
  const customInput = document.getElementById(`hd-custom-kg-${productId}`);
  let kg = sel && sel.value !== 'custom' ? Number(sel.value) : Number(customInput?.value);
  if (!Number.isFinite(kg) || kg <= 0 || kg > 100 || (p.unit === 'piece' && !Number.isInteger(kg))) { showHdToast('الكمية غير صحيحة'); return; }
  const price = Math.round(p.pricePerKg * kg * 100) / 100;
  const label = p.unit === 'piece' ? `${kg} قطعة` : weightLabel(kg);

  const itemId = `${p.id}_${kg}`;
  const fullName = `${p.name} — ${label}`;
  const cart = getUnifiedCart();
  const existing = cart.find(c => c.storeId === HD_STORE_ID && c.product && c.product.id === itemId);
  if (existing) {
    existing.qty = (Number(existing.qty) || 1) + 1;
  } else {
    cart.push({
      storeId: HD_STORE_ID,
      storeName: HD_STORE_NAME,
      product: {
        id: itemId,
        name: fullName,
        price,
        section: p.section,
        stock: 999999
      },
      qty: 1
    });
  }
  saveUnifiedCart(cart);
  showHdToast(`تمت إضافة "${fullName}" (${price} ج.م) إلى السلة الموحدة`);
}

function addCustomCakeToCart() {
  const name = (document.getElementById('hd-cake-name')?.value || 'تورتة حسب الطلب').trim();
  const count = Math.max(1, parseInt(document.getElementById('hd-cake-count')?.value, 10) || 1);
  const unitVal = Math.max(50, Number(document.getElementById('hd-cake-value')?.value) || 250);
  const itemId = `hd_cake_${Date.now()}`;
  const fullName = `${name} (تورتة بقيمة ${unitVal} ج.م)`;

  const cart = getUnifiedCart();
  cart.push({
    storeId: HD_STORE_ID,
    storeName: HD_STORE_NAME,
    product: {
      id: itemId,
      name: fullName,
      price: unitVal,
      section: 'تورت',
      stock: 999999
    },
    qty: count
  });
  saveUnifiedCart(cart);
  showHdToast(`تمت إضافة ${count} × ${fullName} إلى السلة الموحدة`);
}

function selectHdSection(sec) {
  activeHdSection = sec;
  renderHdCategoriesBar();
  renderHdMenu(document.getElementById('hd-search')?.value || '');
}

function renderHdCategoriesBar() {
  const bar = document.getElementById('hd-categories-bar');
  if (!bar) return;
  const secs = ['الكل', ...new Set(HD_PRODUCTS.map(p => p.section))];
  bar.innerHTML = secs.map(sec => {
    const active = sec === activeHdSection ? 'is-active' : '';
    return `<button type="button" onclick="selectHdSection('${sec}')" class="hd-cat-pill ${active}">${sec}</button>`;
  }).join('');
}

function renderHdMenu(query = '') {
  const container = document.getElementById('hd-menu-container');
  if (!container) return;
  const q = String(query || '').trim().toLowerCase();

  const filtered = HD_PRODUCTS.filter(p => {
    const mSec = activeHdSection === 'الكل' || p.section === activeHdSection;
    const mQ = !q || p.name.toLowerCase().includes(q) || p.section.toLowerCase().includes(q);
    return mSec && mQ;
  });

  if (!filtered.length) {
    container.innerHTML = '<div class="hd-card rounded-2xl p-6 text-center font-bold text-amber-900">لا توجد منتجات مطابقة.</div>';
    return;
  }

  container.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
      ${filtered.map(p => `
        <div class="hd-card rounded-2xl p-3.5 flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-start justify-between gap-2">
              <h4 class="font-black text-sm text-slate-900">${p.name}</h4>
              <span class="text-[10px] font-extrabold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full shrink-0">${p.section}</span>
            </div>
            <p class="text-[11px] text-slate-600 font-semibold mt-1">${p.desc}</p>
            <p class="text-[11px] font-extrabold text-amber-800 mt-1">${p.unit === 'piece' ? 'سعر القطعة' : 'سعر الكيلو'}: ${p.pricePerKg} ج.م</p>
          </div>

          <div class="space-y-2 border-t border-amber-100 pt-2.5">
            <div class="flex items-center gap-2">
              <select id="hd-weight-${p.id}" onchange="updateCardWeightPrice('${p.id}')" class="flex-1 bg-amber-50 border border-amber-300 rounded-xl px-2.5 py-1.5 text-xs font-extrabold text-amber-950 outline-none">
                ${p.unit === 'piece' ? `<option value="1" selected>1 قطعة</option><option value="2">2 قطعة</option><option value="3">3 قطع</option><option value="5">5 قطع</option><option value="custom">عدد مخصص...</option>` : `
              <option value="0.25">ربع كيلو (¼)</option>
                <option value="0.5">نصف كيلو (½)</option>
                <option value="0.75">ثلاث أرباع كيلو (¾)</option>
                <option value="1" selected>1 كيلو</option>
                <option value="1.5">1.5 كيلو</option>
                <option value="2">2 كيلو</option>
                <option value="3">3 كيلو</option>
                <option value="custom">وزن مخصص بالكيلو...</option>` }
              </select>
              <span id="hd-price-${p.id}" class="text-sm font-black text-amber-900 shrink-0">${p.pricePerKg} ج.م</span>
            </div>
            <input id="hd-custom-kg-${p.id}" type="number" min="0.25" step="0.25" value="2.5" oninput="updateCardWeightPrice('${p.id}')" placeholder="اكتب الوزن بالكيلو" class="hidden w-full bg-white border border-amber-300 rounded-xl px-3 py-1.5 text-xs font-bold outline-none" />
            <button type="button" onclick="addWeightedProductToCart('${p.id}')" class="hd-btn-primary w-full font-extrabold text-xs py-2 rounded-xl shadow flex items-center justify-center gap-1.5">
              <i class="fa-solid fa-cart-plus"></i>
              <span>أضف للسلة الموحدة</span>
            </button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function updateHdCartUI() {
  const cart = getUnifiedCart();
  const totalQty = cart.reduce((s, item) => s + (Number(item.qty) || 0), 0);
  const total = cart.reduce((s, item) => s + (Number(item.product?.price) || 0) * (Number(item.qty) || 1), 0);
  const badge = document.getElementById('hd-cart-count');
  const totalEl = document.getElementById('hd-cart-total');
  const box = document.getElementById('hd-cart-items');
  if (badge) badge.textContent = String(totalQty);
  if (totalEl) totalEl.textContent = `${total} ج.م`;
  if (!box) return;
  if (!cart.length) {
    box.innerHTML = '<p class="text-slate-400 text-center py-6">السلة فارغة</p>';
    return;
  }
  box.innerHTML = cart.map(item => `
    <div class="flex items-center justify-between bg-amber-50 border border-amber-100 rounded-xl p-2 gap-1.5">
      <div class="min-w-0">
        <div class="font-extrabold text-slate-900 truncate">${item.product?.name || ''}</div>
        <div class="text-[10px] text-amber-800 font-bold">${item.storeName || HD_STORE_NAME} • ${item.product?.price || 0} ج.م</div>
      </div>
      <span class="bg-amber-900 text-white text-[10px] font-black px-2 py-0.5 rounded-full shrink-0">×${item.qty || 1}</span>
    </div>
  `).join('');
}

window.addEventListener('DOMContentLoaded', () => {
  renderHdCategoriesBar();
  renderHdMenu();
  updateHdCartUI();
  const searchInput = document.getElementById('hd-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => renderHdMenu(e.target.value));
  }
});

// =========================================================
// دعم صورة مخصصة للتورت/المخبوزات في الهدير + إعادة التوجيه
// =========================================================
(function hadeerImageAndRouting() {
  window.setHadeerCakeImage = function(inputOrUrl) {
    const apply = (src) => {
      window.__hdCustomCakeImage = src || '';
      if (typeof showHdToast === 'function') showHdToast('تم تحديد صورة التورتة');
    };
    if (typeof inputOrUrl === 'string') return apply(inputOrUrl.trim());
    const file = inputOrUrl && inputOrUrl.files && inputOrUrl.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => apply(String(ev.target.result || ''));
    reader.readAsDataURL(file);
  };

  window.routeToYallaSinaStore = function(storeId) {
    const map = { store_98: 'restaurant98.html', store_hadeer: 'hadeer.html' };
    window.location.href = map[storeId] || 'index.html';
  };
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
// لوحة صاحب مخبز وحلواني الهدير (تعديل أسعار الكيلو + إخفاء/إظهار المنتجات)
// =========================================================
(function hdOwnerPortal() {
  const OVR_KEY = 'yalla_sina_owner_overrides_v1';
  const STORE_ID = 'store_hadeer';
  const AUTH_KEY = 'ys_owner_auth_store_hadeer';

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

  function syncHdPricesInMemory() {
    if (typeof HD_PRODUCTS === 'undefined' || !Array.isArray(HD_PRODUCTS)) return;
    const ovr = getOvr();
    HD_PRODUCTS.forEach(p => {
      if (ovr.prices && ovr.prices[p.id] !== undefined) {
        p.pricePerKg = Number(ovr.prices[p.id]);
      }
      p.hidden = Boolean(ovr.hidden && ovr.hidden[p.id]);
    });
  }

  window.openHdOwnerModal = function() {
    syncHdPricesInMemory();
    document.getElementById('hd-owner-modal')?.classList.remove('hidden');
    const isAuthed = sessionStorage.getItem(AUTH_KEY) === '1';
    document.getElementById('hd-owner-login-box')?.classList.toggle('hidden', isAuthed);
    document.getElementById('hd-owner-panel-box')?.classList.toggle('hidden', !isAuthed);
    if (isAuthed) window.renderHdOwnerList('');
  };

  window.closeHdOwnerModal = function() {
    document.getElementById('hd-owner-modal')?.classList.add('hidden');
  };

  window.submitHdOwnerLogin = function() {
    const u = (document.getElementById('hd-owner-user')?.value || '').trim();
    const p = (document.getElementById('hd-owner-pass')?.value || '').trim();
    const err = document.getElementById('hd-owner-login-err');
    if (false) { // تم تعطيل تسجيل الدخول غير الآمن؛ يلزم خادم مصادقة آمن
      sessionStorage.setItem(AUTH_KEY, '1');
      if (err) err.classList.add('hidden');
      document.getElementById('hd-owner-login-box')?.classList.add('hidden');
      document.getElementById('hd-owner-panel-box')?.classList.remove('hidden');
      window.renderHdOwnerList('');
    } else if (err) {
      err.classList.remove('hidden');
    }
  };

  window.logoutHdOwner = function() {
    sessionStorage.removeItem(AUTH_KEY);
    document.getElementById('hd-owner-login-box')?.classList.remove('hidden');
    document.getElementById('hd-owner-panel-box')?.classList.add('hidden');
  };

  window.saveHdOwnerPrice = function(productId) {
    const input = document.getElementById('hd-ovr-price-' + productId);
    const val = Number(input?.value);
    if (Number.isNaN(val) || val < 0) return;
    saveOvr(productId, { price: val });
    syncHdPricesInMemory();
    if (typeof renderHdMenu === 'function') renderHdMenu(document.getElementById('hd-search')?.value || '');
    if (typeof showHdToast === 'function') showHdToast('تم تحديث سعر الكيلو بنجاح');
  };

  window.toggleHdOwnerHide = function(productId, hideNow) {
    saveOvr(productId, { hidden: Boolean(hideNow) });
    syncHdPricesInMemory();
    window.renderHdOwnerList(document.getElementById('hd-owner-search')?.value || '');
    if (typeof renderHdMenu === 'function') renderHdMenu(document.getElementById('hd-search')?.value || '');
    if (typeof showHdToast === 'function') showHdToast(hideNow ? 'تم إخفاء المنتج' : 'تم إظهار المنتج');
  };

  window.renderHdOwnerList = function(q = '') {
    syncHdPricesInMemory();
    const box = document.getElementById('hd-owner-products-list');
    if (!box || typeof HD_PRODUCTS === 'undefined') return;
    const term = String(q || '').trim().toLowerCase();
    const items = HD_PRODUCTS.filter(p => !term || p.name.toLowerCase().includes(term) || (p.section || '').toLowerCase().includes(term));
    box.innerHTML = items.map(p => `
      <div class="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl border ${p.hidden ? 'bg-slate-100 border-slate-300 opacity-75' : 'bg-amber-50/50 border-amber-200'} text-xs">
        <div class="min-w-[140px]">
          <div class="font-black text-slate-900">${p.name} ${p.hidden ? '<span class="text-[10px] bg-slate-700 text-white px-1.5 py-0.5 rounded">مخفي</span>' : ''}</div>
          <div class="text-[10px] text-slate-500 font-bold">${p.section || 'عام'} • ${p.unit === 'piece' ? 'سعر القطعة' : 'سعر الكيلو'}</div>
        </div>
        <div class="flex items-center gap-1.5">
          <input id="hd-ovr-price-${p.id}" type="number" min="0" value="${p.pricePerKg}" class="w-20 border rounded-lg px-2 py-1 text-xs font-black text-center bg-white" />
          <button type="button" onclick="saveHdOwnerPrice('${p.id}')" class="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-2.5 py-1 rounded-lg">حفظ</button>
          <button type="button" onclick="toggleHdOwnerHide('${p.id}', ${!p.hidden})" class="${p.hidden ? 'bg-amber-600' : 'bg-red-700'} text-white font-bold px-2.5 py-1 rounded-lg">${p.hidden ? 'إظهار' : 'إخفاء'}</button>
        </div>
      </div>
    `).join('');
  };

  const __origRenderHd = typeof renderHdMenu === 'function' ? renderHdMenu : null;
  if (__origRenderHd) {
    window.renderHdMenu = function(query) {
      syncHdPricesInMemory();
      const backup = Array.isArray(HD_PRODUCTS) ? HD_PRODUCTS.slice() : [];
      const visible = backup.filter(p => !p.hidden);
      HD_PRODUCTS.length = 0;
      visible.forEach(p => HD_PRODUCTS.push(p));
      try {
        __origRenderHd.apply(this, arguments);
      } finally {
        HD_PRODUCTS.length = 0;
        backup.forEach(p => HD_PRODUCTS.push(p));
      }
    };
  }

  window.addEventListener('DOMContentLoaded', () => {
    syncHdPricesInMemory();
    if (typeof renderHdMenu === 'function') renderHdMenu(document.getElementById('hd-search')?.value || '');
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

window.renderHdOwnerOrders = function() {
  if (typeof window.ysGetStoreOrdersAndCommissions !== 'function') return;
  const { orders, totals } = window.ysGetStoreOrdersAndCommissions('store_hadeer', 'مخبز وحلواني الهدير');
  const statsEl = document.getElementById('hd-owner-orders-box-stats');
  const listEl = document.getElementById('hd-owner-orders-box-list');
  if (statsEl) {
    statsEl.innerHTML = `
      <div class="bg-white p-2 rounded-xl border">الطلبات<br><span class="text-amber-900 font-black">${totals.ordersCount}</span></div>
      <div class="bg-white p-2 rounded-xl border">المبيعات<br><span class="text-emerald-800 font-black">${totals.grossSales} ج</span></div>
      <div class="bg-white p-2 rounded-xl border">نسبة 2%<br><span class="text-amber-800 font-black">${totals.fee2Percent} ج</span></div>
      <div class="bg-white p-2 rounded-xl border">نسبة 3%<br><span class="text-red-800 font-black">${totals.fee3Percent} ج</span></div>
    `;
  }
  if (listEl) {
    listEl.innerHTML = orders.length
      ? orders.map(o => `<div class="bg-white p-2 rounded-xl border flex justify-between"><span>#${o.id || ''} — ${o.customerName || 'عميل'}<br><b>${ysMerchantDeliveryStatus(o, 'store_hadeer')}</b>${o.status === 'in_delivery' && !(o.storeBreakdowns || []).find(b=>b.storeId==='store_hadeer')?.handoffConfirmedAt ? `<button type="button" onclick="ysConfirmOwnerHandoff('store_hadeer','${o.id}')" class="bg-blue-700 text-white rounded px-2 py-1 text-[10px] mt-1">تأكيد تسليم الطلب للطيار</button>` : ''}</span><span class="font-black">${o.total || o.subtotal || o.totalAmount || 0} ج</span></div>`).join('')
      : '<p class="text-slate-400 text-center py-2">لا توجد أوردرات مسجلة لمخبز الهدير بعد.</p>';
  }
};


// Additional owner products in local testing storage. Server synchronization required before launch.
(function ownerExtraProducts() {
  const KEY = 'ys_extra_products_hadeer';
  const AUTH = 'ys_owner_auth_store_hadeer';
  const list = HD_PRODUCTS;
  function read() { try { const a=JSON.parse(localStorage.getItem(KEY)||'[]'); return Array.isArray(a)?a:[]; } catch(e){return [];} }
  const known = new Set(list.map(p=>p.id));
  for(const item of read()) {if(item && !known.has(item.id) && Number.isFinite(Number(item.pricePerKg)) && Number(item.pricePerKg)>0) list.push(item);}
  window.ysAddOwnerProduct_hd = function() {
    if(sessionStorage.getItem(AUTH)!=='1') {alert('يجب تسجيل الدخول لصاحب المحل');return;}
    const stem = 'hd-new-';
    const name=document.getElementById(stem+'name')?.value.trim();
    const section=document.getElementById(stem+'section')?.value.trim()||'مخبوزات';
    const price=Number(document.getElementById(stem+'price')?.value);
    if(!name||name.length>90||!Number.isFinite(price)||price<=0||price>100000) {alert('اكتب اسم منتج وسعر صحيح أكبر من الصفر');return;}
    const product={id:'hd_custom_'+Date.now(),name,section,pricePerKg:Math.round(price*100)/100,stock:999999,desc:'منتج جديد'};
    list.push(product);localStorage.setItem(KEY,JSON.stringify(read().concat([product])));
    if(typeof window.renderHdOwnerList==='function')window.renderHdOwnerList('');
    if(typeof window.renderHdMenu==='function')window.renderHdMenu('');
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
  if('store_hadeer'==='store_98' && typeof window.renderR98OwnerOrders==='function') window.renderR98OwnerOrders();
  if('store_hadeer'==='store_hadeer' && typeof window.renderHdOwnerOrders==='function') window.renderHdOwnerOrders();
});
