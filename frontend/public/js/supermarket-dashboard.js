const API_URL = 'http://localhost:5000/api';
let allProducts = [];
let filteredProducts = [];
let cartItems = [];
let wishlistItems = [];

document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  loadCart();
  loadWishlist();
  updateCounts();
});

async function loadProducts() {
  try {
    const response = await fetch(`${API_URL}/products/all`);
    if (response.ok) {
      const data = await response.json();
      allProducts = data.products || [];
      filteredProducts = [...allProducts];
      displayProducts(filteredProducts);
    }
  } catch (error) {
    console.error('Error loading products:', error);
  }
}

function displayProducts(products) {
  const grid = document.getElementById('productsGrid');
  const noProducts = document.getElementById('noProducts');
  
  if (products.length === 0) {
    grid.innerHTML = '';
    noProducts.style.display = 'block';
    return;
  }
  
  noProducts.style.display = 'none';
  grid.innerHTML = products.map(product => `
    <div class="product-card">
      <img src="${getProductImage(product.name, product.category)}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/200'">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p><strong>${product.category}</strong></p>
        <p>Available: ${product.quantity} kg</p>
        <p class="price">₹${product.pricePerKg}/kg</p>
        <div class="quantity-selector">
          <button class="quantity-btn" onclick="decreaseQty('qty-${product._id}')">-</button>
          <input type="number" class="quantity-input" id="qty-${product._id}" value="1" min="1" max="${product.quantity}">
          <button class="quantity-btn" onclick="increaseQty('qty-${product._id}', ${product.quantity})">+</button>
        </div>
        <div class="product-actions">
          <button class="btn btn-cart" onclick="addToCart('${product._id}', '${product.name}', ${product.pricePerKg}, '${product.category}', '${product.farmerId}')">🛒 Add to Cart</button>
          <button class="btn btn-wishlist" onclick="addToWishlist('${product._id}', '${product.name}')">❤️ Wishlist</button>
        </div>
      </div>
    </div>
  `).join('');
}

function getProductImage(productName, category) {
  // Add image URLs for each product (from Blinkitt-like style)
  const images = {
    'Tomato': 'https://images.unsplash.com/photo-1592924657669-a461dcccc2d1?w=300',
    'Potato': 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300',
    'Onion': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
    'Carrot': 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=300',
    'Apple': 'https://images.unsplash.com/photo-1560806647-919b6dde4c33?w=300',
    'Banana': 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300',
    'Orange': 'https://images.unsplash.com/photo-1586142388917-932e73cd87df?w=300',
    'Mango': 'https://images.unsplash.com/photo-1564290503260-c2f43ef3a9fc?w=300',
    'Spinach': 'https://images.unsplash.com/photo-1597399270378-1dabaebfade0?w=300',
    'Milk': 'https://images.unsplash.com/photo-1577003833154-a92bbd4e2f0c?w=300',
    'Curd': 'https://images.unsplash.com/photo-1488477181946-6428a0291840?w=300'
  };
  
  return images[productName] || 'https://via.placeholder.com/300x200';
}

function filterByCategory(category) {
  if (category === 'all') {
    filteredProducts = [...allProducts];
  } else {
    filteredProducts = allProducts.filter(p => p.category === category);
  }
  displayProducts(filteredProducts);
}

function searchProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  filteredProducts = allProducts.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.category.toLowerCase().includes(query)
  );
  displayProducts(filteredProducts);
}

function increaseQty(elementId, maxQty) {
  const input = document.getElementById(elementId);
  if (parseInt(input.value) < maxQty) {
    input.value = parseInt(input.value) + 1;
  }
}

function decreaseQty(elementId) {
  const input = document.getElementById(elementId);
  if (parseInt(input.value) > 1) {
    input.value = parseInt(input.value) - 1;
  }
}

async function addToCart(productId, name, price, category, farmerId) {
  const qty = parseInt(document.getElementById(`qty-${productId}`).value);
  
  const cartItem = {
    productId,
    name,
    pricePerKg: price,
    category,
    farmerId,
    quantity: qty
  };
  
  const existingItem = cartItems.find(item => item.productId === productId && item.farmerId === farmerId);
  
  if (existingItem) {
    existingItem.quantity += qty;
  } else {
    cartItems.push(cartItem);
  }
  
  saveCart();
  updateCounts();
  showAlert(`✅ ${name} added to cart!`);
}

async function addToWishlist(productId, name) {
  const wishlistItem = { productId, name };
  
  if (!wishlistItems.find(item => item.productId === productId)) {
    wishlistItems.push(wishlistItem);
    saveWishlist();
    updateCounts();
    showAlert(`❤️ ${name} added to wishlist!`);
  } else {
    showAlert('Already in wishlist');
  }
}

function toggleCart() {
  const modal = document.getElementById('cartModal');
  modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
  
  if (modal.style.display === 'flex') {
    displayCartItems();
  }
}

function displayCartItems() {
  const cartItemsDiv = document.getElementById('cartItems');
  
  if (cartItems.length === 0) {
    cartItemsDiv.innerHTML = '<p style="color: #999; text-align: center; padding: 20px;">Your cart is empty</p>';
    return;
  }
  
  let total = 0;
  cartItemsDiv.innerHTML = cartItems.map((item, index) => {
    const subtotal = item.quantity * item.pricePerKg;
    total += subtotal;
    
    return `
      <div style="padding: 15px; border-bottom: 1px solid #e0e0e0; display: flex; justify-content: space-between; align-items: center;">
        <div style="flex: 1;">
          <h4 style="margin: 0 0 5px 0;">${item.name}</h4>
          <p style="margin: 0; color: #666; font-size: 13px;">₹${item.pricePerKg}/kg × ${item.quantity}kg = ₹${subtotal}</p>
        </div>
        <button onclick="removeFromCart(${index})" style="background: #e74c3c; color: white; border: none; padding: 8px 12px; border-radius: 5px; cursor: pointer;">🗑️</button>
      </div>
    `;
  }).join('');
  
  document.getElementById('cartTotal').textContent = total;
}

function removeFromCart(index) {
  cartItems.splice(index, 1);
  saveCart();
  displayCartItems();
  updateCounts();
}

function toggleWishlist() {
  const items = wishlistItems.map((item, index) => `
    <div style="padding: 10px; border-bottom: 1px solid #e0e0e0; display: flex; justify-content: space-between;">
      <span>${item.name}</span>
      <button onclick="removeFromWishlist(${index})" style="background: #e74c3c; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">Remove</button>
    </div>
  `).join('');
  
  alert(wishlistItems.length === 0 ? 'Wishlist is empty' : items);
}

function removeFromWishlist(index) {
  wishlistItems.splice(index, 1);
  saveWishlist();
  updateCounts();
}

function proceedToCheckout() {
  if (cartItems.length === 0) {
    alert('Cart is empty');
    return;
  }
  
  document.getElementById('cartModal').style.display = 'none';
  document.getElementById('checkoutModal').style.display = 'flex';
}

function closeCheckout() {
  document.getElementById('checkoutModal').style.display = 'none';
}

async function processPayment(event) {
  event.preventDefault();
  
  const paymentMethod = document.getElementById('paymentMethod').value;
  const pincode = document.getElementById('pincode').value;
  const landmark = document.getElementById('landmark').value;
  
  if (!paymentMethod || !pincode) {
    alert('Please fill in all required fields');
    return;
  }
  
  try {
    const token = localStorage.getItem('token');
    const total = cartItems.reduce((sum, item) => sum + (item.quantity * item.pricePerKg), 0);
    
    const response = await fetch(`${API_URL}/orders/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        paymentMethod,
        deliveryAddress: { pincode, landmark }
      })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      if (paymentMethod === 'RAZORPAY') {
        // Load Razorpay
        const options = {
          key: data.razorpayKey,
          amount: total * 100,
          currency: 'INR',
          order_id: data.order.razorpayOrderId,
          handler: async (response) => {
            // Verify payment
            const verifyResponse = await fetch(`${API_URL}/orders/verify-payment`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              },
              body: JSON.stringify({
                razorpayOrderId: data.order.razorpayOrderId,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature
              })
            });
            
            if (verifyResponse.ok) {
              showAlert('✅ Order placed successfully!');
              clearCart();
              closeCheckout();
              loadProducts();
            }
          }
        };
        
        const razorpay = new Razorpay(options);
        razorpay.open();
      } else {
        showAlert('✅ Order placed successfully with ' + paymentMethod + '!');
        clearCart();
        closeCheckout();
      }
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Error placing order: ' + error.message);
  }
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cartItems));
}

function loadCart() {
  const saved = localStorage.getItem('cart');
  cartItems = saved ? JSON.parse(saved) : [];
}

function clearCart() {
  cartItems = [];
  saveCart();
  updateCounts();
}

function saveWishlist() {
  localStorage.setItem('wishlist', JSON.stringify(wishlistItems));
}

function loadWishlist() {
  const saved = localStorage.getItem('wishlist');
  wishlistItems = saved ? JSON.parse(saved) : [];
}

function updateCounts() {
  document.getElementById('cartCount').textContent = cartItems.length;
  document.getElementById('wishlistCount').textContent = wishlistItems.length;
}

function showAlert(message) {
  const alert = document.createElement('div');
  alert.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #2ecc71;
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    z-index: 10000;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
  `;
  alert.textContent = message;
  document.body.appendChild(alert);
  
  setTimeout(() => alert.remove(), 3000);
}

function toggleProfile() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  alert(`Profile: ${user.name}\nEmail: ${user.contact}\n\nClick Logout to exit`);
}
