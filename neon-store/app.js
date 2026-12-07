
const CATEGORIES = [
  { id: "playstation", name: "PlayStation", icon: "PS", sub: "بطاقات بلايستيشن" },
  { id: "xbox", name: "Xbox", icon: "X", sub: "بطاقات إكس بوكس" },
  { id: "steam", name: "Steam", icon: "S", sub: "بطاقات ستيم" },
  { id: "roblox", name: "Roblox", icon: "R", sub: "بطاقات روبلوكس" },
  { id: "apple", name: "Apple", icon: "A", sub: "بطاقات آبل" },
  { id: "google-play", name: "Google Play", icon: "G", sub: "بطاقات جوجل بلاي" },
  { id: "telecom", name: "الاتصالات", icon: "5G", sub: "شحن الاتصالات" },
  { id: "other", name: "متاجر أخرى", icon: "+", sub: "بطاقات متنوعة" }
];

const PRODUCTS = [
  { id:"ps-50-sa", name:"PlayStation 50 ريال", category:"playstation", brand:"PlayStation", value:50, currency:"SAR", region:"SA", sellingPrice:null, image:"images/ps-50.png" },
  { id:"ps-100-sa", name:"PlayStation 100 ريال", category:"playstation", brand:"PlayStation", value:100, currency:"SAR", region:"SA", sellingPrice:null, image:"images/ps-100.png" },
  { id:"ps-10-us", name:"PlayStation 10 دولار", category:"playstation", brand:"PlayStation", value:10, currency:"USD", region:"US", sellingPrice:null, image:"images/ps-us-10.png" },

  { id:"xbox-50-sa", name:"Xbox 50 ريال", category:"xbox", brand:"Xbox", value:50, currency:"SAR", region:"SA", sellingPrice:null, image:"images/xbox-50.png" },
  { id:"xbox-100-sa", name:"Xbox 100 ريال", category:"xbox", brand:"Xbox", value:100, currency:"SAR", region:"SA", sellingPrice:null, image:"images/xbox-100.png" },
  { id:"xbox-200-sa", name:"Xbox 200 ريال", category:"xbox", brand:"Xbox", value:200, currency:"SAR", region:"SA", sellingPrice:null, image:"images/xbox-200.png" },

  { id:"steam-20-sa", name:"Steam 20 ريال", category:"steam", brand:"Steam", value:20, currency:"SAR", region:"SA", sellingPrice:null, image:"images/steam-20.png" },
  { id:"steam-50-sa", name:"Steam 50 ريال", category:"steam", brand:"Steam", value:50, currency:"SAR", region:"SA", sellingPrice:null, image:"images/steam-50.png" },
  { id:"steam-100-sa", name:"Steam 100 ريال", category:"steam", brand:"Steam", value:100, currency:"SAR", region:"SA", sellingPrice:null, image:"images/steam-100.png" },

  { id:"roblox-20-sa", name:"Roblox 20 ريال", category:"roblox", brand:"Roblox", value:20, currency:"SAR", region:"SA", sellingPrice:null, image:"images/roblox-20.png" },
  { id:"roblox-50-sa", name:"Roblox 50 ريال", category:"roblox", brand:"Roblox", value:50, currency:"SAR", region:"SA", sellingPrice:null, image:"images/roblox-50.png" },
  { id:"roblox-100-sa", name:"Roblox 100 ريال", category:"roblox", brand:"Roblox", value:100, currency:"SAR", region:"SA", sellingPrice:null, image:"images/roblox-100.png" },

  { id:"apple-50-sa", name:"Apple 50 ريال", category:"apple", brand:"Apple", value:50, currency:"SAR", region:"SA", sellingPrice:null, image:"images/apple-50.png" },
  { id:"apple-100-sa", name:"Apple 100 ريال", category:"apple", brand:"Apple", value:100, currency:"SAR", region:"SA", sellingPrice:null, image:"images/apple-100.png" },
  { id:"apple-250-sa", name:"Apple 250 ريال", category:"apple", brand:"Apple", value:250, currency:"SAR", region:"SA", sellingPrice:null, image:"images/apple-250.png" },

  { id:"google-20-sa", name:"Google Play 20 ريال", category:"google-play", brand:"Google Play", value:20, currency:"SAR", region:"SA", sellingPrice:null, image:"images/google-20.png" },
  { id:"google-50-sa", name:"Google Play 50 ريال", category:"google-play", brand:"Google Play", value:50, currency:"SAR", region:"SA", sellingPrice:null, image:"images/google-50.png" },
  { id:"google-100-sa", name:"Google Play 100 ريال", category:"google-play", brand:"Google Play", value:100, currency:"SAR", region:"SA", sellingPrice:null, image:"images/google-100.png" },

  { id:"stc-100-sa", name:"شحن STC 100 ريال", category:"telecom", brand:"STC", value:100, currency:"SAR", region:"SA", sellingPrice:null, image:"images/stc-100.png" },
  { id:"mobily-100-sa", name:"شحن موبايلي 100 ريال", category:"telecom", brand:"Mobily", value:100, currency:"SAR", region:"SA", sellingPrice:null, image:"images/mobily-100.png" },
  { id:"zain-100-sa", name:"شحن زين 100 ريال", category:"telecom", brand:"Zain", value:100, currency:"SAR", region:"SA", sellingPrice:null, image:"images/zain-100.png" },

  { id:"amazon-50-sa", name:"Amazon 50 ريال", category:"other", brand:"Amazon", value:50, currency:"SAR", region:"SA", sellingPrice:null, image:"images/amazon-50.png" }
];

const STORAGE = {
  cart: "neonCart",
  account: "neonDemoAccount",
  messages: "neonDemoMessages",
  orders: "neonDemoOrders"
};

const readStore = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
};

const saveStore = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const money = value => {
  if (value === null || value === undefined) return "يحدد لاحقًا";
  return `${Number(value).toLocaleString("ar-SA")} ﷼`;
};

const originalValue = product => {
  const amount = Number(product.value).toLocaleString("ar-SA");
  if (product.currency === "SAR") return `${amount} ﷼`;
  return `${amount} ${product.currency}`;
};

const regionName = region => region === "US" ? "أمريكا 🇺🇸" : "السعودية 🇸🇦";

const getProduct = id => PRODUCTS.find(product => product.id === id);

function art(product) {
  const image = product.image || "";
  const fallback = `
    <div class="art-placeholder">
      <strong>${product.brand}</strong>
      <span>${originalValue(product)}</span>
      <small>${regionName(product.region)}</small>
    </div>`;

  return `
    <div class="product-art">
      <img src="${image}" alt="${product.brand}"
        onerror="this.remove();this.parentElement.insertAdjacentHTML('beforeend', ${JSON.stringify(fallback)})">
      <span class="art-value">${originalValue(product)}</span>
    </div>`;
}

function productCard(product) {
  return `
    <article class="product-card">
      ${art(product)}
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${regionName(product.region)} · ${product.brand}</p>
        <div class="product-meta">
          <span>سعر NEON</span>
          <b class="price-pending">${money(product.sellingPrice)}</b>
        </div>
        <a class="small-link" href="product.html?id=${encodeURIComponent(product.id)}">عرض التفاصيل</a>
      </div>
    </article>`;
}

function renderCategories() {
  const container = document.getElementById("categoryGrid");
  if (!container) return;

  container.innerHTML = CATEGORIES.map(category => `
    <a class="category-card" href="category.html?cat=${category.id}">
      <span class="category-icon">${category.icon}</span>
      <strong>${category.name}</strong>
      <small>${category.sub}</small>
    </a>`).join("");
}

function renderHome() {
  const container = document.getElementById("featuredProducts");
  if (!container) return;

  const featured = PRODUCTS.slice(0, 8);
  container.innerHTML = featured.map(productCard).join("");
}

function renderCategory() {
  const container = document.getElementById("allProducts");
  if (!container) return;

  const params = new URLSearchParams(location.search);
  const selectedCategory = params.get("cat") || "all";
  const selectedRegion = params.get("region") || "all";

  let filtered = PRODUCTS.filter(product => {
    const categoryMatch = selectedCategory === "all" || product.category === selectedCategory;
    const regionMatch = selectedRegion === "all" || product.region === selectedRegion;
    return categoryMatch && regionMatch;
  });

  const title = document.getElementById("categoryTitle");
  if (title) {
    const category = CATEGORIES.find(item => item.id === selectedCategory);
    title.textContent = category ? category.name : "كل البطاقات";
  }

  const filterRow = document.getElementById("filterRow");
  if (filterRow) {
    const categories = [
      { id:"all", name:"الكل" },
      ...CATEGORIES
    ];

    filterRow.innerHTML = `
      <div class="filter-group">
        ${categories.map(item => `
          <a class="filter-chip ${selectedCategory === item.id ? "active" : ""}"
            href="category.html?cat=${item.id}&region=${selectedRegion}">${item.name}</a>
        `).join("")}
      </div>
      <div class="filter-group region-filters">
        <a class="filter-chip ${selectedRegion === "all" ? "active" : ""}"
          href="category.html?cat=${selectedCategory}&region=all">كل المناطق</a>
        <a class="filter-chip ${selectedRegion === "SA" ? "active" : ""}"
          href="category.html?cat=${selectedCategory}&region=SA">السعودية 🇸🇦</a>
        <a class="filter-chip ${selectedRegion === "US" ? "active" : ""}"
          href="category.html?cat=${selectedCategory}&region=US">أمريكا 🇺🇸</a>
      </div>`;
  }

  container.innerHTML = filtered.length
    ? filtered.map(productCard).join("")
    : `<div class="empty-state"><h2>لا توجد بطاقات هنا</h2><p>جرّب اختيار منطقة أو قسم آخر.</p></div>`;
}

function renderProduct() {
  const container = document.getElementById("productDetail");
  if (!container) return;

  const params = new URLSearchParams(location.search);
  const product = getProduct(params.get("id"));

  if (!product) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>البطاقة غير موجودة</h2>
        <a class="btn primary" href="category.html?cat=all">عرض البطاقات</a>
      </div>`;
    return;
  }

  container.innerHTML = `
    <div class="detail-layout">
      <div class="detail-art">${art(product)}</div>
      <div class="detail-copy">
        <span class="eyebrow">NEON DIGITAL CARD</span>
        <h1>${product.name}</h1>
        <p>تأكد من توافق منطقة البطاقة مع منطقة حسابك قبل الشراء.</p>
        <div class="detail-line"><span>المنصة</span><b>${product.brand}</b></div>
        <div class="detail-line"><span>قيمة البطاقة</span><b>${originalValue(product)}</b></div>
        <div class="detail-line"><span>منطقة الاستخدام</span><b>${regionName(product.region)}</b></div>
        <div class="detail-line"><span>سعر البيع</span><b class="price-pending">${money(product.sellingPrice)}</b></div>
        <div class="notice">
          <b>تنبيه قبل الطلب</b>
          <p>هذه بطاقة ضمن نموذج تجريبي. لا يوجد مخزون أو تسليم أكواد أو دفع حقيقي حاليًا.</p>
        </div>
        <button class="btn primary full-btn" type="button" onclick="addToCart('${product.id}')">
          أضف إلى السلة
        </button>
      </div>
    </div>`;
}

function getCart() {
  return readStore(STORAGE.cart, []);
}

function updateCount() {
  const count = getCart().reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach(element => {
    element.textContent = count;
  });
}

function addToCart(id) {
  const product = getProduct(id);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === id);

  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });

  saveStore(STORAGE.cart, cart);
  updateCount();
  alert("تمت إضافة البطاقة إلى السلة التجريبية.");
}

function removeFromCart(id) {
  const cart = getCart().filter(item => item.id !== id);
  saveStore(STORAGE.cart, cart);
  renderCart();
  updateCount();
}

function renderCart() {
  const container = document.getElementById("cartContent");
  if (!container) return;

  const cart = getCart();

  if (!cart.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>سلتك فارغة</h2>
        <p>ابدأ باختيار البطاقات التي تناسبك.</p>
        <a class="btn primary" href="category.html?cat=all">تصفح البطاقات</a>
      </div>`;
    return;
  }

  const items = cart.map(item => {
    const product = getProduct(item.id);
    if (!product) return "";
    return `
      <div class="cart-row">
        ${art(product)}
        <div class="cart-row-main">
          <b>${product.name}</b>
          <small>${regionName(product.region)} · ${originalValue(product)}</small>
          <small>الكمية: ${item.quantity}</small>
          <small>سعر البيع: ${money(product.sellingPrice)}</small>
        </div>
        <button class="remove-btn" onclick="removeFromCart('${product.id}')">حذف</button>
      </div>`;
  }).join("");

  container.innerHTML = `
    <div>${items}</div>
    <div class="cart-summary">
      <div>
        <b>ملخص السلة</b>
        <p>الأسعار النهائية غير معتمدة بعد.</p>
        <p>لا يمكن إتمام عملية شراء حقيقية في النسخة التجريبية.</p>
      </div>
      <button class="btn primary" type="button" onclick="showDemoCheckoutNotice()">متابعة تجريبية</button>
    </div>`;
}

function showDemoCheckoutNotice() {
  alert("هذه نسخة تجريبية من NEON. لم يتم تفعيل الدفع أو الطلبات أو تسليم الأكواد.");
}

function getAccount() {
  return readStore(STORAGE.account, null);
}

function createDemoAccount(name, email) {
  const account = {
    name: name.trim(),
    email: email.trim(),
    points: 0,
    createdAt: new Date().toISOString()
  };

  saveStore(STORAGE.account, account);
  return account;
}

function logoutDemoAccount() {
  localStorage.removeItem(STORAGE.account);
  location.reload();
}

function membershipLevel(points) {
  if (points >= 5000) return { name:"NEON VIP", next:null };
  if (points >= 2000) return { name:"بلاتيني", next:5000 };
  if (points >= 500) return { name:"ذهبي", next:2000 };
  return { name:"أساسي", next:500 };
}

function renderAccount() {
  const container = document.getElementById("accountContent");
  if (!container) return;

  const account = getAccount();

  if (!account) {
    container.innerHTML = `
      <form id="accountForm" class="account-form">
        <label for="accountName">الاسم</label>
        <input id="accountName" name="name" required maxlength="40" placeholder="اسمك">
        <label for="accountEmail">البريد الإلكتروني</label>
        <input id="accountEmail" name="email" type="email" required placeholder="name@example.com">
        <button class="btn primary full-btn" type="submit">إنشاء حساب تجريبي</button>
        <p class="form-note">الحساب محلي على هذا الجهاز فقط، وليس نظام تسجيل حقيقيًا.</p>
      </form>`;

    document.getElementById("accountForm").addEventListener("submit", event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      createDemoAccount(form.get("name"), form.get("email"));
      renderAccount();
    });
    return;
  }

  const level = membershipLevel(account.points || 0);

  container.innerHTML = `
    <div class="account-panel">
      <span class="eyebrow">NEON MEMBER</span>
      <h2>مرحبًا، ${escapeHTML(account.name)}</h2>
      <div class="account-stats">
        <div><small>رصيد النقاط</small><strong>${account.points || 0}</strong></div>
        <div><small>مستوى العضوية</small><strong>${level.name}</strong></div>
      </div>
      <p>تجمع 10 نقاط مقابل كل ريال في الطلبات المدفوعة والمكتملة بعد تفعيل نظام الطلبات الحقيقي.</p>
      <p>يمكن استبدال النقاط بخصم يصل إلى 10% وفق شروط البرنامج بعد إطلاقه.</p>
      <button class="remove-btn" onclick="logoutDemoAccount()">تسجيل الخروج التجريبي</button>
    </div>`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  }[char]));
}

function renderFAQ() {
  const container = document.getElementById("faqContent");
  if (!container) return;

  const questions = [
    ["ما هو NEON؟", "NEON مشروع متجر تجريبي لعرض البطاقات الرقمية في مكان واحد."],
    ["هل يمكنني شراء بطاقة الآن؟", "لا. النسخة الحالية تجريبية ولا تدعم الدفع أو تسليم الأكواد."],
    ["لماذا توجد بطاقات أمريكية وسعودية؟", "لأن بعض البطاقات تعمل في مناطق محددة فقط. يجب أن تتطابق منطقة البطاقة مع منطقة حسابك."],
    ["هل الأسعار نهائية؟", "لا. أسعار البيع تعتمد على تكلفة المورد والتوفر والضرائب ورسوم الدفع."],
    ["كيف يعمل نظام النقاط؟", "الخطة المقترحة تمنح 10 نقاط لكل ريال في الطلبات المدفوعة والمكتملة، وسيتم تفعيلها بعد إطلاق النظام الحقيقي."],
    ["هل الصور رسمية؟", "الصور التصميمية المؤقتة ليست صورًا رسمية. سيتم استخدام مواد معتمدة عند توفرها."]
  ];

  container.innerHTML = questions.map((item, index) => `
    <details class="faq-item">
      <summary>${item[0]}</summary>
      <p>${item[1]}</p>
    </details>`).join("");
}

function renderSupport() {
  const container = document.getElementById("supportContent");
  if (!container) return;

  container.innerHTML = `
    <form id="supportForm" class="support-form">
      <label for="supportName">الاسم</label>
      <input id="supportName" name="name" required maxlength="40">
      <label for="supportEmail">البريد الإلكتروني</label>
      <input id="supportEmail" name="email" type="email" required>
      <label for="supportMessage">رسالتك</label>
      <textarea id="supportMessage" name="message" required maxlength="1000" rows="5"></textarea>
      <button class="btn primary full-btn" type="submit">إرسال تجريبي</button>
      <p class="form-note">الرسالة تحفظ محليًا في هذا المتصفح فقط ولا تصل إلى فريق دعم حقيقي.</p>
    </form>`;

  document.getElementById("supportForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const messages = readStore(STORAGE.messages, []);

    messages.push({
      name: form.get("name"),
      email: form.get("email"),
      message: form.get("message"),
      date: new Date().toISOString()
    });

    saveStore(STORAGE.messages, messages);
    event.currentTarget.reset();
    alert("تم حفظ رسالتك تجريبيًا على هذا الجهاز.");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCount();
  renderCategories();
  renderHome();
  renderCategory();
  renderProduct();
  renderCart();
  renderAccount();
  renderFAQ();
  renderSupport();
});
