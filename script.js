// ── LAPTOP DATA ──
const laptops = [
  { id:1,  name:"MacBook Air M2",           brand:"Apple",     cpu:"Apple M2 (8-core)",        ram:8,  storage:"256 GB SSD",  gpu:"8-core GPU",      price:99900,  icon:"🍎",
    tags:["Thin & Light","Long Battery","macOS"],        desc:"The ultra-slim M2-powered Air offers extraordinary performance and all-day battery life in a fanless design. Perfect for students and creative professionals." },
  { id:2,  name:"MacBook Pro 14 M3",        brand:"Apple",     cpu:"Apple M3 Pro (11-core)",    ram:16, storage:"512 GB SSD",  gpu:"14-core GPU",     price:169900, icon:"🍎",
    tags:["Pro Performance","Retina","macOS"],            desc:"Pro-grade performance for developers and editors. Liquid Retina XDR display and unbeatable efficiency." },
  { id:3,  name:"Dell XPS 15 9530",         brand:"Dell",      cpu:"Intel Core i7-13700H",      ram:16, storage:"512 GB NVMe", gpu:"NVIDIA RTX 4060", price:149999, icon:"💻",
    tags:["4K OLED","Creator","Windows 11"],              desc:"The definitive Windows laptop for creators. Stunning OLED display and discrete GPU make it a powerhouse for video and photo work." },
  { id:4,  name:"HP Pavilion 15",           brand:"HP",        cpu:"Intel Core i5-1235U",       ram:8,  storage:"512 GB SSD",  gpu:"Intel Iris Xe",   price:54990,  icon:"💙",
    tags:["Value Pick","Office","FHD IPS"],               desc:"Excellent everyday laptop with a bright IPS display and snappy performance for productivity and browsing." },
  { id:5,  name:"Lenovo IdeaPad Slim 5",    brand:"Lenovo",    cpu:"AMD Ryzen 5 7530U",         ram:16, storage:"512 GB SSD",  gpu:"AMD Radeon",      price:62990,  icon:"🔴",
    tags:["Ryzen Power","Slim","Office"],                 desc:"A compelling mid-range option combining Ryzen efficiency with a slim chassis and good display quality." },
  { id:6,  name:"ASUS ROG Zephyrus G14",   brand:"ASUS",      cpu:"AMD Ryzen 9 7940HS",        ram:16, storage:"1 TB NVMe",   gpu:"NVIDIA RTX 4060", price:134990, icon:"🎮",
    tags:["Gaming","Compact","High Refresh"],             desc:"The ultimate compact gaming laptop — tiny form factor with desktop-class GPU performance and a class-leading display." },
  { id:7,  name:"Acer Aspire 3",            brand:"Acer",      cpu:"Intel Core i3-1215U",       ram:8,  storage:"256 GB SSD",  gpu:"Intel UHD",       price:37990,  icon:"🔷",
    tags:["Budget","Entry Level","Light"],                desc:"An affordable and reliable entry-level laptop for students, light web browsing, and basic productivity tasks." },
  { id:8,  name:"Lenovo ThinkPad E14 Gen 5",brand:"Lenovo",    cpu:"Intel Core i5-1335U",       ram:8,  storage:"512 GB SSD",  gpu:"Intel Iris Xe",   price:72990,  icon:"🖤",
    tags:["Business","Durable","IPS"],                   desc:"Business reliability in a slim form. Military-grade durability with the signature ThinkPad keyboard experience." },
  { id:9,  name:"MSI Stealth 15 A13V",      brand:"MSI",       cpu:"Intel Core i7-13620H",      ram:16, storage:"1 TB NVMe",   gpu:"NVIDIA RTX 4060", price:119990, icon:"🎯",
    tags:["Gaming","Thin","144Hz"],                      desc:"A slim gaming machine that packs serious GPU power without the bulky chassis of traditional gaming laptops." },
  { id:10, name:"HP Omen 16",               brand:"HP",        cpu:"AMD Ryzen 7 7745HX",        ram:16, storage:"1 TB SSD",    gpu:"NVIDIA RTX 4070", price:139999, icon:"🔥",
    tags:["Gaming","165Hz","RGB"],                       desc:"Serious gaming performance with a high-refresh display, powerful Ryzen HX chip and top-tier GPU for AAA titles." },
  { id:11, name:"Acer Swift Go 14",         brand:"Acer",      cpu:"AMD Ryzen 5 7530U",         ram:16, storage:"512 GB SSD",  gpu:"AMD Radeon",      price:58990,  icon:"⚡",
    tags:["OLED","Portable","Slim"],                     desc:"A sleek ultrabook with a gorgeous OLED display and efficient Ryzen internals — great for media consumption on the go." },
  { id:12, name:"ASUS VivoBook 15",         brand:"ASUS",      cpu:"Intel Core i3-1215U",       ram:8,  storage:"512 GB SSD",  gpu:"Intel UHD",       price:44990,  icon:"🟢",
    tags:["Budget","FHD","Light"],                       desc:"A reliable everyday laptop for students, featuring a vibrant FHD display and decent battery life at an affordable price." },
  { id:13, name:"Dell Inspiron 16 Plus",    brand:"Dell",      cpu:"Intel Core i7-13700H",      ram:32, storage:"1 TB NVMe",   gpu:"NVIDIA RTX 4070", price:154990, icon:"🌀",
    tags:["Creator","2.5K IPS","USB4"],                  desc:"A powerhouse for creators who need the combination of fast CPU, high RAM, and a colour-accurate display in one package." },
  { id:14, name:"Lenovo Legion 5i Gen 8",   brand:"Lenovo",    cpu:"Intel Core i5-13500HX",     ram:16, storage:"512 GB SSD",  gpu:"NVIDIA RTX 4060", price:99990,  icon:"⚔️",
    tags:["Gaming","144Hz","Good Thermals"],             desc:"A well-balanced gaming laptop offering strong GPU performance, good thermals, and a high-refresh display at a fair price." },
  { id:15, name:"Microsoft Surface Laptop 5",brand:"Microsoft",cpu:"Intel Core i5-1235U",       ram:16, storage:"512 GB SSD",  gpu:"Intel Iris Xe",   price:119990, icon:"🪟",
    tags:["Premium","Touch","Windows 11"],               desc:"Elegant, understated design with a premium build quality and a beautiful PixelSense touchscreen for the Windows faithful." },
  { id:16, name:"ASUS ZenBook 14 OLED",     brand:"ASUS",      cpu:"AMD Ryzen 7 7730U",         ram:16, storage:"512 GB SSD",  gpu:"AMD Radeon",      price:89990,  icon:"🌙",
    tags:["OLED","Slim","Ultra Portable"],               desc:"A slim laptop headlined by a vibrant OLED display and capable Ryzen 7 internals — perfect for productivity and media." },
];

// ── STATE ──
let activeFilters = { price: "all", ram: "all", cpu: "all" };
let searchQ = "";

// ── HELPERS ──
function formatPrice(p) {
  return "₹" + p.toLocaleString("en-IN");
}

function matchesFilters(laptop) {
  const { price, ram, cpu } = activeFilters;

  // Price filter
  if (price === "under50k" && laptop.price >= 50000) return false;
  if (price === "50-80k"   && (laptop.price < 50000 || laptop.price > 80000)) return false;
  if (price === "above80k" && laptop.price <= 80000) return false;

  // RAM filter
  if (ram !== "all" && laptop.ram !== parseInt(ram)) return false;

  // CPU filter
  if (cpu !== "all") {
    const c = laptop.cpu.toLowerCase();
    if (cpu === "i3"       && !c.includes("i3"))      return false;
    if (cpu === "i5"       && !c.includes("i5"))      return false;
    if (cpu === "i7"       && !c.includes("i7"))      return false;
    if (cpu === "ryzen"    && !c.includes("ryzen"))   return false;
    if (cpu === "m-series" && !c.includes("apple m")) return false;
  }

  // Search filter
  if (searchQ) {
    const q = searchQ.toLowerCase();
    const match =
      laptop.name.toLowerCase().includes(q)  ||
      laptop.brand.toLowerCase().includes(q) ||
      laptop.cpu.toLowerCase().includes(q);
    if (!match) return false;
  }

  return true;
}

// ── RENDER CARDS ──
function renderCards() {
  const grid     = document.getElementById("grid");
  const filtered = laptops.filter(matchesFilters);

  // Update count
  document.getElementById("count").textContent = filtered.length;

  // Empty state
  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty">
        <div class="icon">🔍</div>
        <h3>No laptops found</h3>
        <p>Try adjusting filters or search query.</p>
      </div>`;
    return;
  }

  // Build card HTML
  grid.innerHTML = filtered.map((laptop, index) => `
    <div class="card" style="animation-delay: ${index * 0.04}s">
      <div class="card-header">
        <div class="card-icon">${laptop.icon}</div>
        <div class="card-title-wrap">
          <div class="card-name">${laptop.name}</div>
          <div class="card-brand">${laptop.brand}</div>
        </div>
        <div class="price-badge">${formatPrice(laptop.price)}</div>
      </div>

      <div class="specs">
        <div class="spec-item">
          <span class="spec-key">Processor</span>
          <span class="spec-val">${laptop.cpu}</span>
        </div>
        <div class="spec-item">
          <span class="spec-key">RAM</span>
          <span class="spec-val">${laptop.ram} GB</span>
        </div>
        <div class="spec-item">
          <span class="spec-key">Storage</span>
          <span class="spec-val">${laptop.storage}</span>
        </div>
        <div class="spec-item">
          <span class="spec-key">GPU</span>
          <span class="spec-val">${laptop.gpu}</span>
        </div>
      </div>

      <div class="tag-row">
        ${laptop.tags.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>

      <button class="btn-detail" onclick="openModal(${laptop.id})">View Details →</button>
    </div>
  `).join("");
}

// ── MODAL ──
function openModal(id) {
  const laptop = laptops.find(x => x.id === id);

  document.getElementById("modalContent").innerHTML = `
    <div class="modal-name">${laptop.name}</div>
    <div class="modal-brand">${laptop.brand}</div>
    <div class="modal-price">${formatPrice(laptop.price)}</div>

    <div class="modal-specs">
      <div class="modal-spec">
        <span class="spec-key">Processor</span>
        <div class="spec-val">${laptop.cpu}</div>
      </div>
      <div class="modal-spec">
        <span class="spec-key">RAM</span>
        <div class="spec-val">${laptop.ram} GB DDR5</div>
      </div>
      <div class="modal-spec">
        <span class="spec-key">Storage</span>
        <div class="spec-val">${laptop.storage}</div>
      </div>
      <div class="modal-spec">
        <span class="spec-key">GPU</span>
        <div class="spec-val">${laptop.gpu}</div>
      </div>
    </div>

    <div class="tag-row" style="margin-bottom: 1rem">
      ${laptop.tags.map(t => `<span class="tag highlight">${t}</span>`).join("")}
    </div>

    <div class="modal-desc">${laptop.desc}</div>
  `;

  document.getElementById("modalOverlay").classList.add("open");
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
}

// ── EVENT LISTENERS ──

// Close modal via button
document.getElementById("modalClose").addEventListener("click", closeModal);

// Close modal by clicking backdrop
document.getElementById("modalOverlay").addEventListener("click", function(e) {
  if (e.target === this) closeModal();
});

// Close modal with Escape key
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") closeModal();
});

// Filter chips
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    const filterType = chip.dataset.filter;

    // Deactivate sibling chips, activate clicked chip
    document.querySelectorAll(`.chip[data-filter="${filterType}"]`)
      .forEach(c => c.classList.remove("active"));
    chip.classList.add("active");

    activeFilters[filterType] = chip.dataset.val;
    renderCards();
  });
});

// Search input
document.getElementById("searchInput").addEventListener("input", function() {
  searchQ = this.value.trim();
  renderCards();
});

// ── INIT ──
renderCards();
