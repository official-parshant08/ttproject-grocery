// Online Grocery Delivery System Dataset
const groceryProducts = [
  // 1. Fruits & Vegetables
  {
    id: 1,
    name: "Fresh Organic Bananas (1 Dozen)",
    category: "Fruits & Vegetables",
    price: 50,
    brand: "FreshFarm",
    isVeg: true,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&q=80",
    description: "Farm-fresh organic bananas rich in potassium and nutrients. Grown naturally without chemical pesticides."
  },
  {
    id: 2,
    name: "Red Farm Apples (1kg)",
    category: "Fruits & Vegetables",
    price: 140,
    brand: "NaturePick",
    isVeg: true,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&q=80",
    description: "Crisp and sweet red apples sourced directly from Himalayan mountain orchards."
  },
  {
    id: 3,
    name: "Organic Green Broccoli (500g)",
    category: "Fruits & Vegetables",
    price: 70,
    brand: "FreshFarm",
    isVeg: true,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=500&q=80",
    description: "Nutrient-dense fresh green broccoli heads packed with vitamin C and Dietary Fiber."
  },
  {
    id: 4,
    name: "Fresh Red Tomatoes (1kg)",
    category: "Fruits & Vegetables",
    price: 40,
    brand: "NaturePick",
    isVeg: true,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&q=80",
    description: "Juicy ripe red tomatoes perfect for salads, gravies, and everyday cooking."
  },

  // 2. Dairy Products
  {
    id: 5,
    name: "Pure Cow Milk (1L)",
    category: "Dairy Products",
    price: 64,
    brand: "Amulya",
    isVeg: true,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&q=80",
    description: "Pasteurized homogenized full-cream cow milk delivered fresh every morning."
  },
  {
    id: 6,
    name: "Cheddar Cheese Block (200g)",
    category: "Dairy Products",
    price: 190,
    brand: "Britannia",
    isVeg: true,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=500&q=80",
    description: "Rich and creamy aged cheddar cheese block ideal for sandwiches and baking."
  },
  {
    id: 7,
    name: "Greek Vanilla Yogurt (400g)",
    category: "Dairy Products",
    price: 110,
    brand: "Epigamia",
    isVeg: true,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=80",
    description: "High-protein strained Greek yogurt naturally flavored with real vanilla beans."
  },

  // 3. Snacks
  {
    id: 8,
    name: "Classic Salted Potato Chips",
    category: "Snacks",
    price: 30,
    brand: "Lays",
    isVeg: true,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&q=80",
    description: "Thinly sliced crisp potato chips seasoned with sea salt."
  },
  {
    id: 9,
    name: "Smoky Chicken Jerky Bites (100g)",
    category: "Snacks",
    price: 240,
    brand: "SnackMaster",
    isVeg: false,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80",
    description: "Savory hardwood-smoked chicken jerky bites rich in high protein."
  },
  {
    id: 10,
    name: "Roasted Almonds & Cashews (250g)",
    category: "Snacks",
    price: 360,
    brand: "NuttyChoice",
    isVeg: true,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80",
    description: "Premium California almonds and whole cashews roasted to perfection."
  },

  // 4. Beverages
  {
    id: 11,
    name: "100% Pure Orange Juice (1L)",
    category: "Beverages",
    price: 125,
    brand: "Tropicana",
    isVeg: true,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&q=80",
    description: "100% squeezed orange juice with natural pulp and vitamin C."
  },
  {
    id: 12,
    name: "Sparkling Lemon Drink (500ml)",
    category: "Beverages",
    price: 45,
    brand: "Kinley",
    isVeg: true,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=500&q=80",
    description: "Fizzy refreshing sparkling lemon soda to instantly quench your thirst."
  },

  // 5. Household Items
  {
    id: 13,
    name: "Eco Liquid Dishwash Gel (750ml)",
    category: "Household Items",
    price: 155,
    brand: "Vim",
    isVeg: true,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1585842378054-ee2e52f94ba2?w=500&q=80",
    description: "Concentrated lemon power dishwashing liquid gel that removes tough grease easily."
  },
  {
    id: 14,
    name: "Microfiber Cleaning Cloths (Pack of 4)",
    category: "Household Items",
    price: 210,
    brand: "CleanHome",
    isVeg: true,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=500&q=80",
    description: "Lint-free, scratch-free multi-surface microfiber cloths for home cleaning."
  }
];

// Shopping Cart State
let groceryCart = [];

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  renderCategorySelectOptions();
  renderBrandCheckboxFilters();
  renderGroceryProducts(groceryProducts);
  setupGroceryEventListeners();
  updateGroceryCartUI();
});

// Render Product Cards Grid
function renderGroceryProducts(productsToRender) {
  const container = document.getElementById("groceryProductsContainer");
  if (!container) return;

  if (productsToRender.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center py-5">
        <i class="bi bi-search display-3 text-muted"></i>
        <h4 class="mt-3 text-muted">No grocery items found matching your filters.</h4>
        <button class="btn btn-outline-success mt-2 rounded-pill px-4" onclick="resetGroceryFilters()">Reset All Filters</button>
      </div>
    `;
    return;
  }

  container.innerHTML = productsToRender.map(product => `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="product-card h-100 d-flex flex-column">
        <div class="product-img-container">
          <span class="diet-badge badge ${product.isVeg ? 'bg-success-subtle text-success border border-success' : 'bg-danger-subtle text-danger border border-danger'}">
            <span class="${product.isVeg ? 'veg-icon' : 'nonveg-icon'} me-1"></span> ${product.isVeg ? 'Veg' : 'Non-Veg'}
          </span>
          <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80'">
        </div>
        <div class="p-3 d-flex flex-column flex-grow-1">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <span class="badge bg-light text-secondary border">${product.brand}</span>
            <span class="small star-rating"><i class="bi bi-star-fill"></i> ${product.rating}</span>
          </div>
          <h6 class="fw-bold text-dark mb-1 text-truncate" title="${product.name}">${product.name}</h6>
          <p class="text-muted small mb-2">${product.category}</p>
          <div class="mt-auto d-flex align-items-center justify-content-between pt-2 border-top">
            <span class="price-display">₹${product.price}</span>
            <div class="btn-group">
              <button class="btn btn-sm btn-outline-secondary" onclick="openProductModal(${product.id})" title="View Details">
                <i class="bi bi-eye"></i>
              </button>
              <button class="btn btn-sm btn-success" onclick="addGroceryToCart(${product.id})" title="Add to Cart">
                <i class="bi bi-cart-plus-fill"></i> Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// Render Brand Checkbox Options
function renderBrandCheckboxFilters() {
  const brandContainer = document.getElementById("brandFilterContainer");
  if (!brandContainer) return;
  const brands = [...new Set(groceryProducts.map(p => p.brand))];
  
  brandContainer.innerHTML = brands.map(brand => `
    <div class="form-check">
      <input class="form-check-input brand-checkbox" type="checkbox" value="${brand}" id="brand_${brand}" onchange="applyGroceryFilters()">
      <label class="form-check-label small" for="brand_${brand}">${brand}</label>
    </div>
  `).join('');
}

// Render Category Dropdown Options
function renderCategorySelectOptions() {
  const categorySelect = document.getElementById("categorySelectFilter");
  if (!categorySelect) return;
  const categories = [...new Set(groceryProducts.map(p => p.category))];
  
  categorySelect.innerHTML = `<option value="All">All Categories</option>` + 
    categories.map(c => `<option value="${c}">${c}</option>`).join('');
}

// Setup Event Listeners
function setupGroceryEventListeners() {
  // Search Bar Input Filter
  document.getElementById("grocerySearchInput")?.addEventListener("input", applyGroceryFilters);

  // Price Range Slider Filter
  const priceRange = document.getElementById("priceRangeFilter");
  const priceDisplay = document.getElementById("priceRangeDisplay");
  if (priceRange && priceDisplay) {
    priceRange.addEventListener("input", (e) => {
      priceDisplay.textContent = `₹${e.target.value}`;
      applyGroceryFilters();
    });
  }

  // Dietary Radio Filters (All / Veg / NonVeg)
  document.querySelectorAll('input[name="dietFilter"]').forEach(radio => {
    radio.addEventListener("change", applyGroceryFilters);
  });

  // Category Select Dropdown Filter
  document.getElementById("categorySelectFilter")?.addEventListener("change", applyGroceryFilters);
}

// Main Filter Logic Function
function applyGroceryFilters() {
  const searchQuery = document.getElementById("grocerySearchInput")?.value.toLowerCase().trim() || "";
  const category = document.getElementById("categorySelectFilter")?.value || "All";
  const maxPrice = parseFloat(document.getElementById("priceRangeFilter")?.value || 500);
  const dietRadio = document.querySelector('input[name="dietFilter"]:checked')?.value || "All";
  const checkedBrands = Array.from(document.querySelectorAll('.brand-checkbox:checked')).map(cb => cb.value);

  const filtered = groceryProducts.filter(product => {
    // 1. Search Query Filter
    const matchesSearch = product.name.toLowerCase().includes(searchQuery) || 
                          product.brand.toLowerCase().includes(searchQuery) ||
                          product.category.toLowerCase().includes(searchQuery);
    
    // 2. Category Filter
    const matchesCategory = (category === "All") || (product.category === category);
    
    // 3. Price Filter
    const matchesPrice = product.price <= maxPrice;
    
    // 4. Dietary Preference Filter
    let matchesDiet = true;
    if (dietRadio === "Veg") matchesDiet = product.isVeg === true;
    if (dietRadio === "NonVeg") matchesDiet = product.isVeg === false;

    // 5. Brand Checkbox Filter
    const matchesBrand = checkedBrands.length === 0 || checkedBrands.includes(product.brand);

    return matchesSearch && matchesCategory && matchesPrice && matchesDiet && matchesBrand;
  });

  renderGroceryProducts(filtered);
}

// Filter Category Click from Navigation Pills
function filterByCategoryPill(categoryName, element) {
  document.querySelectorAll('.nav-category .nav-link').forEach(link => link.classList.remove('active'));
  if (element) element.classList.add('active');

  const categorySelect = document.getElementById("categorySelectFilter");
  if (categorySelect) {
    categorySelect.value = categoryName;
  }
  applyGroceryFilters();
}

// Reset Filters
function resetGroceryFilters() {
  document.getElementById("grocerySearchInput").value = "";
  document.getElementById("categorySelectFilter").value = "All";
  document.getElementById("priceRangeFilter").value = 500;
  document.getElementById("priceRangeDisplay").textContent = "₹500";
  document.getElementById("dietAll").checked = true;
  document.querySelectorAll('.brand-checkbox').forEach(cb => cb.checked = false);
  
  document.querySelectorAll('.nav-category .nav-link').forEach(link => link.classList.remove('active'));
  document.querySelector('.nav-category .nav-link')?.classList.add('active');

  applyGroceryFilters();
}

// Open Product Details Modal
function openProductModal(productId) {
  const product = groceryProducts.find(p => p.id === productId);
  if (!product) return;

  document.getElementById("modalProductImg").src = product.image;
  document.getElementById("modalProductName").textContent = product.name;
  document.getElementById("modalProductCategory").textContent = product.category;
  document.getElementById("modalProductBrand").textContent = product.brand;
  document.getElementById("modalProductPrice").textContent = `₹${product.price}`;
  document.getElementById("modalProductDescription").textContent = product.description;
  document.getElementById("modalProductQty").value = 1;

  const dietBadge = document.getElementById("modalProductDiet");
  dietBadge.className = `badge ${product.isVeg ? 'bg-success-subtle text-success border border-success' : 'bg-danger-subtle text-danger border border-danger'}`;
  dietBadge.textContent = product.isVeg ? 'Vegetarian' : 'Non-Vegetarian';

  const addBtn = document.getElementById("modalAddToCartBtn");
  addBtn.onclick = () => {
    const qty = parseInt(document.getElementById("modalProductQty").value) || 1;
    addGroceryToCart(product.id, qty);
    bootstrap.Modal.getInstance(document.getElementById("productDetailsModal"))?.hide();
  };

  const modal = new bootstrap.Modal(document.getElementById("productDetailsModal"));
  modal.show();
}

// Shopping Cart Functions
function addGroceryToCart(productId, quantity = 1) {
  const product = groceryProducts.find(p => p.id === productId);
  if (!product) return;

  const existingIndex = groceryCart.findIndex(item => item.id === productId);
  if (existingIndex > -1) {
    groceryCart[existingIndex].quantity += quantity;
  } else {
    groceryCart.push({ ...product, quantity: quantity });
  }

  updateGroceryCartUI();
  showToastNotification(`${product.name} added to cart!`);
}

function removeGroceryFromCart(productId) {
  groceryCart = groceryCart.filter(item => item.id !== productId);
  updateGroceryCartUI();
}

function updateGroceryCartQty(productId, change) {
  const item = groceryCart.find(i => i.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeGroceryFromCart(productId);
    } else {
      updateGroceryCartUI();
    }
  }
}

function updateGroceryCartUI() {
  const cartBadge = document.getElementById("cartBadgeCount");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const cartTotalEl = document.getElementById("cartTotal");

  const totalItems = groceryCart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartBadge) cartBadge.textContent = totalItems;

  if (!cartItemsContainer) return;

  if (groceryCart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="text-center py-5 text-muted">
        <i class="bi bi-cart-x display-4 mb-2"></i>
        <p class="mb-0 fw-semibold">Your shopping cart is empty.</p>
        <small>Add some fresh groceries to get started!</small>
      </div>
    `;
    if (cartSubtotalEl) cartSubtotalEl.textContent = "₹0";
    if (cartTotalEl) cartTotalEl.textContent = "₹0";
    return;
  }

  const subtotal = groceryCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 300 ? 0 : 40;
  const grandTotal = subtotal + deliveryFee;

  cartItemsContainer.innerHTML = groceryCart.map(item => `
    <div class="d-flex align-items-center justify-content-between border-bottom py-3">
      <div class="d-flex align-items-center gap-3">
        <img src="${item.image}" alt="${item.name}" width="50" height="50" class="rounded object-fit-cover">
        <div>
          <h6 class="mb-0 fw-bold small text-truncate" style="max-width: 140px;">${item.name}</h6>
          <small class="text-muted">₹${item.price} each</small>
        </div>
      </div>
      <div class="d-flex align-items-center gap-2">
        <div class="btn-group btn-group-sm">
          <button class="btn btn-outline-secondary" onclick="updateGroceryCartQty(${item.id}, -1)">-</button>
          <span class="btn btn-light disabled text-dark fw-bold" style="width:36px;">${item.quantity}</span>
          <button class="btn btn-outline-secondary" onclick="updateGroceryCartQty(${item.id}, 1)">+</button>
        </div>
        <span class="fw-bold text-dark small" style="min-width: 50px; text-align: right;">₹${item.price * item.quantity}</span>
        <button class="btn btn-link text-danger p-0 ms-1" onclick="removeGroceryFromCart(${item.id})">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    </div>
  `).join('');

  if (cartSubtotalEl) cartSubtotalEl.textContent = `₹${subtotal}`;
  if (cartTotalEl) cartTotalEl.textContent = `₹${grandTotal} ${deliveryFee === 0 ? '(Free Delivery)' : '(+₹40 Delivery)'}`;
}

// Toast Helper
function showToastNotification(message) {
  let toastEl = document.getElementById("cartToast");
  if (!toastEl) return;
  document.getElementById("toastMessage").textContent = message;
  const toast = new bootstrap.Toast(toastEl, { delay: 2000 });
  toast.show();
}
