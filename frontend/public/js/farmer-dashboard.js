const API_URL = 'http://localhost:5000/api';
const products = {};
let allProducts = [];

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  document.getElementById('farmerName').textContent = user.name || 'Farmer';
  document.getElementById('farmerEmail').textContent = user.contact || '';
  
  loadProducts();
  
  // Update product list based on category
  document.getElementById('category').addEventListener('change', (e) => {
    updateProductList(e.target.value);
  });
});

async function loadProducts() {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/products/my-products`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    if (response.ok) {
      allProducts = await response.json();
      displayProductsByCategory();
    }
  } catch (error) {
    console.error('Error loading products:', error);
  }
}

function updateProductList(category) {
  const datalist = document.getElementById('productList');
  datalist.innerHTML = '';
  
  const categoryProducts = {
    'Vegetables': ['Tomato', 'Potato', 'Onion', 'Carrot', 'Cabbage', 'Cauliflower', 'Bell Pepper', 'Cucumber', 'Brinjal', 'Ladyfinger', 'Radish', 'Beetroot', 'Pumpkin', 'Spinach'],
    'Leafy Vegetables': ['Spinach', 'Coriander', 'Mint', 'Fenugreek', 'Curry Leaves', 'Amaranthus', 'Spring Onion'],
    'Fruits': ['Apple', 'Banana', 'Orange', 'Mango', 'Grapes', 'Papaya', 'Watermelon', 'Muskmelon', 'Pomegranate', 'Guava', 'Pineapple', 'Sapota', 'Sweet Lime', 'Strawberry', 'Kiwi'],
    'Dairy Products': ['Milk', 'Curd', 'Paneer', 'Butter', 'Ghee', 'Cheese', 'Buttermilk', 'Cream']
  };
  
  const items = categoryProducts[category] || [];
  items.forEach(item => {
    const option = document.createElement('option');
    option.value = item;
    datalist.appendChild(option);
  });
}

async function addProduct(event) {
  event.preventDefault();
  
  const category = document.getElementById('category').value;
  const name = document.getElementById('productName').value;
  const quantity = parseFloat(document.getElementById('quantity').value);
  const pricePerKg = parseFloat(document.getElementById('pricePerKg').value);
  
  if (!category || !name || !quantity || !pricePerKg) {
    showMessage('All fields are required', 'error');
    return;
  }
  
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/products/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        category,
        name,
        quantity,
        pricePerKg
      })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      showMessage('Product added successfully!', 'success');
      event.target.reset();
      loadProducts();
    } else {
      showMessage(data.message || 'Error adding product', 'error');
    }
  } catch (error) {
    console.error('Error:', error);
    showMessage('Error adding product', 'error');
  }
}

function displayProductsByCategory() {
  const categories = ['Vegetables', 'Leafy Vegetables', 'Fruits', 'Dairy Products'];
  
  categories.forEach(category => {
    const categoryProducts = allProducts.filter(p => p.category === category);
    const gridId = category.toLowerCase().replace(' ', '') + 'Grid';
    const emptyId = category.toLowerCase().replace(' ', '') + 'Empty';
    
    const grid = document.getElementById(gridId);
    const empty = document.getElementById(emptyId);
    
    if (categoryProducts.length === 0) {
      grid.innerHTML = '';
      empty.style.display = 'block';
    } else {
      empty.style.display = 'none';
      grid.innerHTML = categoryProducts.map(product => `
        <div class="product-card">
          <h3>${product.name}</h3>
          <p><strong>Quantity:</strong> ${product.quantity} kg</p>
          <p><strong>Price:</strong> ₹${product.pricePerKg}/kg</p>
          <div class="product-actions">
            <button class="btn-small btn-edit" onclick="editProduct('${product._id}')">Edit</button>
            <button class="btn-small btn-delete" onclick="deleteProduct('${product._id}')">Delete</button>
          </div>
        </div>
      `).join('');
    }
  });
}

async function deleteProduct(productId) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/products/${productId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    
    if (response.ok) {
      showMessage('Product deleted successfully!', 'success');
      loadProducts();
    }
  } catch (error) {
    console.error('Error:', error);
    showMessage('Error deleting product', 'error');
  }
}

function showTab(tabName) {
  // Hide all tabs
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  
  // Deactivate all buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Show selected tab
  document.getElementById(tabName).classList.add('active');
  
  // Activate corresponding button
  event.target.classList.add('active');
}

function showMessage(message, type) {
  const messageDiv = document.getElementById('message');
  messageDiv.className = type === 'error' ? 'error-message' : 'success-message';
  messageDiv.textContent = message;
  messageDiv.style.display = 'block';
  
  setTimeout(() => {
    messageDiv.style.display = 'none';
  }, 5000);
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '../index.html';
}
