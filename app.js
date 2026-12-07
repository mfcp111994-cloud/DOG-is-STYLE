const CURRENCY_FORMATTER = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const FALLBACK_PRODUCTS = [
  { id: "DS-01", name: "Pet Shampoo", category: "Grooming", priceCentavos: 22000, stock: 25, description: "Gentle daily wash for clean, soft fur." },
  { id: "DS-02", name: "Fur Conditioner", category: "Grooming", priceCentavos: 24000, stock: 20, description: "Smoothing rinse that helps detangle coats." },
  { id: "DS-03", name: "Pet Powder", category: "Grooming", priceCentavos: 15000, stock: 30, description: "Light dusting powder for fresh between-bath care." },
  { id: "DS-04", name: "Dog Cologne", category: "Grooming", priceCentavos: 18000, stock: 25, description: "Mild, pet-friendly scent for daily outings." },
  { id: "DS-05", name: "Paw Balm", category: "Care", priceCentavos: 19500, stock: 22, description: "Moisturizing balm for dry or rough paw pads." },
  { id: "DS-06", name: "Dog Sneakers", category: "Footwear", priceCentavos: 55000, stock: 15, description: "Breathable walk sneakers with gripped soles." },
  { id: "DS-07", name: "Pet Boots", category: "Footwear", priceCentavos: 62000, stock: 15, description: "Sturdy ankle boots for wet or rough pavement." },
  { id: "DS-08", name: "Denim Jacket", category: "Apparel", priceCentavos: 78000, stock: 12, description: "Classic pet denim jacket with easy snap closure." },
  { id: "DS-09", name: "Dog Hoodie", category: "Apparel", priceCentavos: 65000, stock: 18, description: "Cozy fleece hoodie for cool mornings and errands." },
  { id: "DS-10", name: "Pet Polo Shirt", category: "Apparel", priceCentavos: 48000, stock: 20, description: "Smart casual knit polo for stylish strolls." },
  { id: "DS-11", name: "Dog Collar", category: "Walk Gear", priceCentavos: 26000, stock: 30, description: "Everyday adjustable collar with secure buckle." },
  { id: "DS-12", name: "Pet Harness", category: "Walk Gear", priceCentavos: 45000, stock: 20, description: "Chest-friendly harness for balanced walking control." },
  { id: "DS-13", name: "Dog Leash", category: "Walk Gear", priceCentavos: 32000, stock: 25, description: "Durable lead with comfortable handle and clip." },
  { id: "DS-14", name: "Pet Bandana", category: "Accessories", priceCentavos: 14000, stock: 35, description: "Lightweight neck bandana for casual style." },
  { id: "DS-15", name: "Dog Sunglasses", category: "Accessories", priceCentavos: 35000, stock: 16, description: "Fun tinted eyewear for sunny photo walks." },
];

const state = {
  products: [],
  basket: new Map(), // productId -> qty
};

function formatPeso(centavos) {
  const safe = Number.isFinite(Number(centavos)) ? Math.round(Number(centavos)) : 0;
  return CURRENCY_FORMATTER.format(safe / 100);
}

function getPriceCentavos(product) {
  return Math.round(Number(product.priceCentavos ?? product.price_centavos ?? 0));
}

function getProductById(id) {
  return state.products.find((item) => String(item.id) === String(id));
}

function getTotalItemsSold() {
  return state.products.reduce((sum, item) => {
    const starting = Number(item.startingStock ?? item.starting_stock ?? item.stock ?? 0);
    const current = Number(item.stock ?? 0);
    return sum + Math.max(0, starting - current);
  }, 0);
}

function showMessage(text, isError = false) {
  const box = document.getElementById("status-message") || document.getElementById("receipt");
  if (!box) return;
  box.textContent = text;
  box.style.color = isError ? "#991b1b" : "#1f2937";
}

async function loadProducts() {
  try {
    await fetch("/api/reset-stock", { method: "POST" });
    const res = await fetch("/api/products", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const list = Array.isArray(data.products) ? data.products : Array.isArray(data) ? data : [];
    state.products = (list.length > 0 ? list : FALLBACK_PRODUCTS).map((item) => ({
      ...item,
      startingStock: Number(item.startingStock ?? item.starting_stock ?? item.stock ?? 0),
      stock: Number(item.stock ?? 0),
      priceCentavos: getPriceCentavos(item),
    }));
  } catch (_) {
    state.products = FALLBACK_PRODUCTS.map((item) => ({
      ...item,
      startingStock: item.stock,
    }));
  }

  for (const [id, qty] of state.basket.entries()) {
    const prod = getProductById(id);
    if (!prod || prod.stock <= 0) {
      state.basket.delete(id);
    } else if (qty > prod.stock) {
      state.basket.set(id, prod.stock);
    }
  }

  renderAll();
}

function addToBasket(productId) {
  const prod = getProductById(productId);
  if (!prod || prod.stock <= 0) {
    showMessage("Out of stock.", true);
    return;
  }

  const currentQty = state.basket.get(productId) || 0;
  if (currentQty >= prod.stock) {
    showMessage(`Maximum available stock for ${prod.name} is ${prod.stock}.`, true);
    return;
  }

  state.basket.set(productId, currentQty + 1);
  showMessage("");
  renderAll();
}

function removeFromBasket(productId) {
  const currentQty = state.basket.get(productId) || 0;
  if (currentQty <= 1) {
    state.basket.delete(productId);
  } else {
    state.basket.set(productId, currentQty - 1);
  }
  renderAll();
}

function computeBasketSubtotalCentavos() {
  let subtotal = 0;
  for (const [id, qty] of state.basket.entries()) {
    const prod = getProductById(id);
    if (prod) {
      subtotal += getPriceCentavos(prod) * qty;
    }
  }
  return subtotal;
}

function renderShelf() {
  const container =
    document.getElementById("product-list") ||
    document.getElementById("products") ||
    document.getElementById("shelf");
  if (!container) return;

  container.innerHTML = "";

  state.products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    const nameEl = document.createElement("h3");
    nameEl.textContent = product.name;

    const metaEl = document.createElement("p");
    metaEl.className = "product-meta";
    metaEl.textContent = `${product.category || "Pet Gear"} · ${product.stock} in stock`;

    const descEl = document.createElement("p");
    descEl.className = "product-desc";
    descEl.textContent = product.description || "";

    const priceEl = document.createElement("strong");
    priceEl.className = "product-price";
    priceEl.textContent = formatPeso(getPriceCentavos(product));

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = product.stock > 0 ? "Add to basket" : "Sold out";
    btn.disabled = product.stock <= 0;
    btn.addEventListener("click", () => addToBasket(product.id));

    card.append(nameEl, metaEl, descEl, priceEl, btn);
    container.appendChild(card);
  });
}

function renderBasket() {
  const itemsContainer =
    document.getElementById("basket-items") ||
    document.getElementById("cart-items") ||
    document.getElementById("basket");
  const countEl =
    document.getElementById("basket-count") ||
    document.getElementById("cart-count");
  const totalEl =
    document.getElementById("estimated-total") ||
    document.getElementById("basket-total") ||
    document.getElementById("total-amount");
  const soldEl = document.getElementById("total-items-sold");
  const placeOrderBtn =
    document.getElementById("place-order-btn") ||
    document.getElementById("checkout-btn");

  let totalQty = 0;
  for (const qty of state.basket.values()) {
    totalQty += qty;
  }

  if (countEl) {
    countEl.textContent = String(totalQty);
  }

  if (soldEl) {
    soldEl.textContent = String(getTotalItemsSold());
  }

  if (itemsContainer) {
    itemsContainer.innerHTML = "";
    if (state.basket.size === 0) {
      const emptyEl = document.createElement("p");
      emptyEl.textContent = "Your basket is empty.";
      itemsContainer.appendChild(emptyEl);
    } else {
      for (const [id, qty] of state.basket.entries()) {
        const prod = getProductById(id);
        if (!prod) continue;

        const row = document.createElement("div");
        row.className = "basket-row";

        const lineTotal = getPriceCentavos(prod) * qty;
        const label = document.createElement("span");
        label.textContent = `${prod.name} × ${qty} — ${formatPeso(lineTotal)}`;

        const minusBtn = document.createElement("button");
        minusBtn.type = "button";
        minusBtn.textContent = "−";
        minusBtn.setAttribute("aria-label", `Remove one ${prod.name}`);
        minusBtn.addEventListener("click", () => removeFromBasket(id));

        row.append(label, minusBtn);
        itemsContainer.appendChild(row);
      }
    }
  }

  const subtotalCentavos = computeBasketSubtotalCentavos();
  if (totalEl) {
    totalEl.textContent = formatPeso(subtotalCentavos);
  }

  if (placeOrderBtn) {
    placeOrderBtn.disabled = state.basket.size === 0;
  }
}

function renderAll() {
  renderShelf();
  renderBasket();
}

async function handlePlaceOrder() {
  if (state.basket.size === 0) {
    showMessage("Add at least one item to your basket before placing an order.", true);
    return;
  }

  const items = Array.from(state.basket.entries()).map(([id, qty]) => ({ id, qty }));

  try {
    const res = await fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `Order failed (${res.status})`);
    }

    const totalFormatted =
      data.formattedTotal ||
      formatPeso(data.totalCentavos ?? data.total_centavos ?? computeBasketSubtotalCentavos());

    state.basket.clear();
    await loadProducts();
    showMessage(`Order confirmed for DOG is STYLE! Total paid: ${totalFormatted}.`, false);
  } catch (err) {
    showMessage(err.message || "Unable to complete order.", true);
  }
}

async function handleResetStock() {
  try {
    const res = await fetch("/api/reset-stock", { method: "POST" });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `Reset failed (${res.status})`);
    }

    state.basket.clear();
    await loadProducts();
    showMessage("Stock has been reset to starting inventory.", false);
  } catch (err) {
    showMessage(err.message || "Unable to reset stock.", true);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const placeOrderBtn =
    document.getElementById("place-order-btn") ||
    document.getElementById("checkout-btn");
  const resetStockBtn = document.getElementById("reset-stock-btn");

  if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", handlePlaceOrder);
  }
  if (resetStockBtn) {
    resetStockBtn.addEventListener("click", handleResetStock);
  }

  loadProducts();
});