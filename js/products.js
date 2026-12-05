/* products.js
   product data + everything that draws products on a page.
   Swap the images in assets/images and edit this list to change the catalogue. */

var PRODUCTS = [
  { id: 1, name: "Midnight Oversized Hoodie", cat: "Tops", price: 2799, old: 3499, img: "assets/images/black hoodie.png",
    sizes: ["S", "M", "L", "XL"], trending: false, best: true, 
    desc: "A heavy 420 gsm fleece hoodie cut boxy through the shoulder, with a small embroidered mark on the chest. Sits wide, drapes clean.",
    details: ["420 gsm brushed cotton fleece", "Dropped shoulder, boxy fit", "Double-layer hood with flat cords", "Machine wash cold, dry in shade"] },
  { id: 2, name: "Cocoa Knit Polo", cat: "Tops", price: 2499, old: 0, img: "assets/images/brown t shirt.png",
    sizes: ["S", "M", "L", "XL"], trending: true, best: true,
    desc: "A textured long-sleeve polo in deep cocoa. Soft rib cuffs, a three-button placket and a relaxed fit that works with trousers or denim.",
    details: ["Cotton-blend jacquard knit", "Three-button placket", "Rib collar, cuffs and hem", "Gentle wash, lay flat to dry"] },
  { id: 3, name: "Everyday White Tee", cat: "Tops", price: 899, old: 0, img: "assets/images/white t shirt.png",
    sizes: ["S", "M", "L", "XL"], trending: true, best: false, badge: "",
    desc: "The base layer. Mid-weight combed cotton, a neck that keeps its shape and a length that tucks or hangs equally well.",
    details: ["220 gsm combed cotton", "Ribbed crew neck", "Pre-washed, minimal shrink", "Machine wash warm"] },
  { id: 4, name: "Olive Boxy Tee", cat: "Tops", price: 999, old: 0, img: "assets/images/green t shirt.png",
    sizes: ["S", "M", "L", "XL"], trending: false, best: false, badge: "",
    desc: "A boxy tee in a dusty olive garment dye. Slightly cropped, wide through the body and soft from the first wear.",
    details: ["240 gsm garment-dyed cotton", "Boxy cropped fit", "Double-needle hem", "Wash inside out"] },
  { id: 5, name: "Ecru Linen Shirt", cat: "Shirts", price: 2199, old: 0, img: "assets/images/Ecru Linen Shirt.png",
    sizes: ["S", "M", "L", "XL"], trending: true, best: true, badge: "",
    desc: "A breathable linen-cotton shirt with a soft collar and one chest pocket. Wear it buttoned for dinner or open over a tee.",
    details: ["Linen-cotton blend", "Soft unstructured collar", "Corozo-effect buttons", "Machine wash cold"] },
  { id: 6, name: "Bone Textured Overshirt", cat: "Shirts", price: 3299, old: 3999, img: "assets/images/Bone Textured Overshirt.png",
    sizes: ["M", "L", "XL"], trending: true, best: true, 
    desc: "A woven overshirt with a crinkled hand-feel and horn-look buttons. Wear it open over a tee or buttoned up on its own.",
    details: ["Slub cotton weave", "Chest patch pocket", "Horn-effect buttons", "Relaxed, slightly cropped length"] },
  { id: 7, name: "Sandstone Wide Cargo", cat: "Bottoms", price: 2999, old: 0, img: "assets/images/brown cargo 2.png",
    sizes: ["28", "30", "32", "34", "36"], trending: false, best: true, badge: "",
    desc: "Wide-leg cargo trousers in washed sandstone twill. Big side pockets, a soft break at the ankle and a mid-rise waist.",
    details: ["Washed cotton twill", "Wide straight leg", "Two cargo pockets, two slip pockets", "Zip fly with button closure"] },
  { id: 8, name: "Studio Black Trousers", cat: "Bottoms", price: 2699, old: 3299, img: "assets/images/black cargo pant.png",
    sizes: ["28", "30", "32", "34", "36"], trending: true, best: false, badge: "Sale",
    desc: "Fluid wide-leg trousers in a matte black twill. Pleated front, side-adjust waist and a drape that photographs well.",
    details: ["Cotton-viscose twill", "Single pleat, wide leg", "Side waist adjusters", "Dry clean or gentle wash"] },
  { id: 9, name: "Washed Stone Shorts", cat: "Bottoms", price: 1499, old: 0, img: "assets/images/shorts.png",
    sizes: ["28", "30", "32", "34", "36"], trending: true, best: false, badge: "New",
    desc: "Knee-length shorts in washed stone cotton. Elastic back waist, drawcord front and pockets deep enough for a phone.",
    details: ["Washed cotton canvas", "Knee length, relaxed fit", "Drawcord and elastic waist", "Machine wash cold"] },
  { id: 10, name: "Charcoal Sweat Shorts", cat: "Bottoms", price: 1299, old: 0, img: "assets/images/black shorts.png",
    sizes: ["S", "M", "L", "XL"], trending: false, best: false, badge: "",
    desc: "Heavy loopback sweat shorts for weekends and travel days. Wide leg, soft inside, clean outside.",
    details: ["340 gsm loopback cotton", "Wide leg, above the knee", "Flat drawcord", "Machine wash cold"] },
  { id: 11, name: "Court White Sneakers", cat: "Footwear", price: 4599, old: 0, img: "assets/images/shooes 2.png",
    sizes: ["7", "8", "9", "10", "11"], trending: false, best: true, badge: "",
    desc: "Clean low-top leather sneakers in off-white. Cushioned sole, tonal stitching, goes with everything else in this store.",
    details: ["Full-grain leather upper", "Cushioned rubber cupsole", "Padded collar", "Wipe clean with a damp cloth"] },
  { id: 12, name: "Obsidian Low Sneakers", cat: "Footwear", price: 4999, old: 0, img: "assets/images/shooes 3.png",
    sizes: ["7", "8", "9", "10", "11"], trending: false, best: false, badge: "New",
    desc: "Black leather low-tops on a bone-white sole. Sharp enough for dinner, comfortable enough for a full day on your feet.",
    details: ["Smooth leather upper", "Bone rubber cupsole", "Cushioned insole", "Wipe clean, polish when needed"] },
  { id: 13, name: "Steel Link Watch", cat: "Accessories", price: 5999, old: 0, img: "assets/images/watch 1.png",
    sizes: ["One size"], trending: true, best: true, badge: "",
    desc: "A 40 mm stainless steel watch with a charcoal dial and a brushed link bracelet. Quartz movement, water resistant to 50 m.",
    details: ["40 mm stainless steel case", "Charcoal dial, luminous hands", "Link bracelet with fold clasp", "1 year warranty"] },
  { id: 14, name: "Tan Leather Watch", cat: "Accessories", price: 4499, old: 0, img: "assets/images/watch 3.png",
    sizes: ["One size"], trending: false, best: true, badge: "",
    desc: "A dress watch with a cream dial, gold-tone case and a chestnut leather strap that softens with wear.",
    details: ["38 mm gold-tone case", "Cream dial, slim hands", "Genuine leather strap", "1 year warranty"] },
  { id: 15, name: "Six-Panel Cap", cat: "Accessories", price: 899, old: 0, img: "assets/images/cap 2.png",
    sizes: ["One size"], trending: false, best: false, badge: "",
    desc: "A soft, unstructured six-panel cap in black cotton twill with a tonal mark on the front and an adjustable strap.",
    details: ["Cotton twill", "Unstructured crown", "Metal-buckle adjuster", "Spot clean"] },
  { id: 16, name: "Canvas Everyday Tote", cat: "Accessories", price: 1199, old: 0, img: "assets/images/bag 3.png",
    sizes: ["One size"], trending: false, best: false, badge: "",
    desc: "A sturdy canvas tote with long handles and an inside pocket. Holds a laptop, a gym kit or a whole grocery run.",
    details: ["12 oz natural canvas", "Reinforced stitched handles", "Inside zip pocket", "Hand wash"] },
  { id: 17, name: "Shield Sunglasses", cat: "Accessories", price: 1799, old: 0, img: "assets/images/sunglasses 2.png",
    sizes: ["One size"], trending: false, best: false, badge: "New",
    desc: "Black acetate frames with smoked UV400 lenses. A wide fit that works on most faces.",
    details: ["Acetate frame", "UV400 smoked lenses", "Includes hard case", "Wipe with microfibre cloth"] }
];

var CATEGORIES = ["Tops", "Shirts", "Bottoms", "Footwear", "Accessories"];

function money(n) {
  return "\u20B9" + n.toLocaleString("en-IN");
}

function findProduct(id) {
  for (var i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].id === Number(id)) return PRODUCTS[i];
  }
  return null;
}

/* one product card. rank is optional (best sellers show 01, 02...) */
function cardHTML(p, rank) {
  var oldPrice = p.old ? '<s>' + money(p.old) + '</s>' : '';
  var badge = p.badge ? '<span class="badge">' + p.badge + '</span>' : '';
  var rankTag = rank ? '<span class="rank">0' + rank + '</span>' : '';
  return '' +
    '<article class="card">' +
      '<div class="card-media">' +
        '<a class="card-img" href="product-details.html?id=' + p.id + '">' +
          '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy">' + badge + rankTag +
        '</a>' +
        '<button class="quick-add" data-add="' + p.id + '">Add to cart</button>' +
      '</div>' +
      '<div class="card-body">' +
        '<div>' +
          '<h3><a href="product-details.html?id=' + p.id + '">' + p.name + '</a></h3>' +
          '<p class="card-cat">' + p.cat + '</p>' +
        '</div>' +
        '<p class="price">' + money(p.price) + oldPrice + '</p>' +
      '</div>' +
    '</article>';
}

function drawCards(el, list, ranked) {
  if (!el) return;
  el.innerHTML = list.map(function (p, i) { return cardHTML(p, ranked ? i + 1 : 0); }).join("");
}

/* ---------- home page ---------- */
function initHome() {
  var trending = PRODUCTS.filter(function (p) { return p.trending; });
  var best = PRODUCTS.filter(function (p) { return p.best; }).slice(0, 4);
  drawCards(document.getElementById("trendingGrid"), trending);
  drawCards(document.getElementById("bestGrid"), best, true);

  // category counts on the tiles
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var cat = el.getAttribute("data-count");
    var n = PRODUCTS.filter(function (p) { return p.cat === cat; }).length;
    el.textContent = n + (n === 1 ? " piece" : " pieces");
  });

  // slider arrows
  var slider = document.getElementById("trendingGrid");
  document.querySelectorAll("[data-slide]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dir = Number(btn.getAttribute("data-slide"));
      slider.scrollBy({ left: dir * slider.clientWidth * 0.8, behavior: "smooth" });
    });
  });
}

/* ---------- shop page ---------- */
var shopState = { q: "", cat: "All", sort: "featured", max: 6000 };

function initShop() {
  var grid = document.getElementById("shopGrid");
  if (!grid) return;

  var params = new URLSearchParams(window.location.search);
  shopState.q = (params.get("q") || "").trim();
  var catParam = params.get("cat");
  if (catParam && CATEGORIES.indexOf(catParam) > -1) shopState.cat = catParam;

  var searchBox = document.getElementById("shopSearch");
  var sortBox = document.getElementById("shopSort");
  var priceBox = document.getElementById("shopPrice");
  var catList = document.getElementById("catList");

  searchBox.value = shopState.q;

  var html = '<button data-cat="All">All pieces <span>' + PRODUCTS.length + '</span></button>';
  CATEGORIES.forEach(function (c) {
    var n = PRODUCTS.filter(function (p) { return p.cat === c; }).length;
    html += '<button data-cat="' + c + '">' + c + ' <span>' + n + '</span></button>';
  });
  catList.innerHTML = html;

  catList.addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    shopState.cat = btn.getAttribute("data-cat");
    drawShop();
  });
  searchBox.addEventListener("input", function () {
    shopState.q = searchBox.value.trim();
    drawShop();
  });
  sortBox.addEventListener("change", function () {
    shopState.sort = sortBox.value;
    drawShop();
  });
  priceBox.addEventListener("input", function () {
    shopState.max = Number(priceBox.value);
    drawShop();
  });
  document.getElementById("clearFilters").addEventListener("click", resetShop);
  document.getElementById("clearFilters2").addEventListener("click", resetShop);

  // mobile filter drawer
  var panel = document.getElementById("filters");
  document.getElementById("filterToggle").addEventListener("click", function () {
    panel.classList.toggle("open");
  });

  drawShop();
}

function resetShop() {
  shopState = { q: "", cat: "All", sort: "featured", max: 6000 };
  document.getElementById("shopSearch").value = "";
  document.getElementById("shopSort").value = "featured";
  document.getElementById("shopPrice").value = 6000;
  drawShop();
}

function drawShop() {
  var grid = document.getElementById("shopGrid");
  var q = shopState.q.toLowerCase();

  var list = PRODUCTS.filter(function (p) {
    var inCat = shopState.cat === "All" || p.cat === shopState.cat;
    var inSearch = !q || (p.name + " " + p.cat).toLowerCase().indexOf(q) > -1;
    return inCat && inSearch && p.price <= shopState.max;
  });

  if (shopState.sort === "low") list.sort(function (a, b) { return a.price - b.price; });
  if (shopState.sort === "high") list.sort(function (a, b) { return b.price - a.price; });

  document.querySelectorAll("#catList button").forEach(function (b) {
    b.classList.toggle("active", b.getAttribute("data-cat") === shopState.cat);
  });

  document.getElementById("priceLabel").textContent =
    shopState.max >= 6000 ? "Any price" : "Up to " + money(shopState.max);
  document.getElementById("resultCount").textContent =
    list.length + (list.length === 1 ? " piece" : " pieces");

  var empty = document.getElementById("emptyShop");
  if (list.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
  } else {
    empty.hidden = true;
    drawCards(grid, list);
  }
}

/* ---------- product details page ---------- */
function initDetails() {
  var box = document.getElementById("detailBox");
  if (!box) return;

  var id = new URLSearchParams(window.location.search).get("id");
  var p = findProduct(id);

  if (!p) {
    box.innerHTML = '<div class="empty"><h2>We could not find that piece</h2>' +
      '<p>It may have been removed. Head back to the collection to keep browsing.</p>' +
      '<a class="btn" href="products.html">Back to collection</a></div>';
    return;
  }

  document.title = p.name + " | KALVORA";

  var selectedSize = p.sizes.length === 1 ? p.sizes[0] : "";
  var qty = 1;

  var sizeBtns = p.sizes.map(function (s) {
    return '<button type="button" class="size' + (s === selectedSize ? ' active' : '') +
      '" data-size="' + s + '">' + s + '</button>';
  }).join("");

  var oldPrice = p.old ? '<s>' + money(p.old) + '</s>' : '';
  var detailList = p.details.map(function (d) { return '<li>' + d + '</li>'; }).join("");

  box.innerHTML = '' +
    '<div class="gallery"><div class="shot"><img src="' + p.img + '" alt="' + p.name + '"></div></div>' +
    '<div class="info">' +
      '<p class="crumbs"><a href="products.html">Collection</a> / <a href="products.html?cat=' + p.cat + '">' + p.cat + '</a></p>' +
      '<h1>' + p.name + '</h1>' +
      '<p class="price big">' + money(p.price) + oldPrice + '</p>' +
      '<p class="lead">' + p.desc + '</p>' +
      '<div class="field"><span class="label">Size</span><div class="sizes" id="sizes">' + sizeBtns + '</div>' +
        '<p class="hint" id="sizeHint" hidden>Pick a size first.</p></div>' +
      '<div class="field"><span class="label">Quantity</span>' +
        '<div class="qty"><button type="button" id="qMinus" aria-label="Decrease">&minus;</button>' +
        '<span id="qVal">1</span><button type="button" id="qPlus" aria-label="Increase">+</button></div></div>' +
      '<button class="btn wide" id="addBtn">Add to cart</button>' +
      '<ul class="spec">' + detailList + '</ul>' +
      '<p class="assure">Free shipping above \u20B93,000 &nbsp;/&nbsp; 30-day easy returns</p>' +
    '</div>';

  document.getElementById("sizes").addEventListener("click", function (e) {
    var b = e.target.closest(".size");
    if (!b) return;
    selectedSize = b.getAttribute("data-size");
    document.querySelectorAll(".size").forEach(function (x) { x.classList.remove("active"); });
    b.classList.add("active");
    document.getElementById("sizeHint").hidden = true;
  });

  var qVal = document.getElementById("qVal");
  document.getElementById("qMinus").addEventListener("click", function () {
    if (qty > 1) qty--;
    qVal.textContent = qty;
  });
  document.getElementById("qPlus").addEventListener("click", function () {
    if (qty < 10) qty++;
    qVal.textContent = qty;
  });

  document.getElementById("addBtn").addEventListener("click", function () {
    if (!selectedSize) {
      document.getElementById("sizeHint").hidden = false;
      return;
    }
    Cart.add(p.id, selectedSize, qty);
    showToast(p.name + " added to your cart");
  });

  // related: same category first, then anything else
  var related = PRODUCTS.filter(function (x) { return x.id !== p.id && x.cat === p.cat; });
  PRODUCTS.forEach(function (x) {
    if (x.id !== p.id && related.indexOf(x) === -1) related.push(x);
  });
  drawCards(document.getElementById("relatedGrid"), related.slice(0, 4));
}
