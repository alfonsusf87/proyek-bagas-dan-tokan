// Data produk (silakan ganti nama, harga, dan link gambar sesuai kebutuhan)
const products = [
  {
    id: 1,
    name: "Model 3D Mobil tahu bulat",
    category: "3d",
    price: 150000,
    image: "images/mobil-gt.jpg"
  
  },
  {
    id: 2,
    name: "Paket hemat dada + es teh (5 Set)",
    category: "3d",
    price: 75000,
    image: "images/RobloxScreenShot20260817_204943173.jpg"
  },
  {
    id: 3,
    name: "indomie rasa matcha",
    category: "pakaian",
    price: 125000,
    image: "images/slenderman.jpg"
  },
  {
    id: 4,
    name: "Hoodie partai",
    category: "pakaian",
    price: 250000,
    image: "images/justin.jpg"
  }
];

let cart = [];

const productList = document.getElementById("product-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function renderProducts(category = "semua") {
  productList.innerHTML = "";
  const filtered = category === "semua"
    ? products
    : products.filter(item => item.category === category);

  filtered.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="card-body">
        <span class="badge">${product.category === "3d" ? "Aset 3D" : "Pakaian"}</span>
        <h3 class="card-title">${product.name}</h3>
        <div class="card-price">${formatRupiah(product.price)}</div>
        <button class="btn-add" onclick="addToCart(${product.id})">Tambah ke Keranjang</button>
      </div>
    `;
    productList.appendChild(card);
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalItems;
  cartTotalEl.textContent = formatRupiah(totalPrice);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = "<p>Keranjang masih kosong.</p>";
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong><br>
        <small>${item.qty} x ${formatRupiah(item.price)}</small>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">Hapus</button>
    </div>
  `).join("");
}

// Event Filter
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
});

// Event Modal Keranjang
cartBtn.addEventListener("click", () => {
  cartModal.classList.remove("hidden");
  updateCartUI();
});

closeCart.addEventListener("click", () => {
  cartModal.classList.add("hidden");
});

// Checkout ke WhatsApp (ganti nomor 6281234567890 dengan nomor Anda)
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return;

  const lines = cart.map(item => `- ${item.name} (${item.qty}x) = ${formatRupiah(item.price * item.qty)}`);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const message = `Halo Bagaskara, saya mau pesan:\n${lines.join("\n")}\nTotal: ${formatRupiah(total)}`;

  const phone = "6281234567890";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

// Muat pertama kali
renderProducts();