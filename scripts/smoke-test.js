const BASE = 'http://localhost:5000';
const wait = ms => new Promise(r => setTimeout(r, ms));

async function req(path, opts={}){
  const res = await fetch(BASE+path, opts);
  const text = await res.text();
  let body = null;
  try { body = JSON.parse(text); } catch(e){ body = text; }
  return { status: res.status, body };
}

(async ()=>{
  console.log('Starting smoke tests...');

  try{
    // 1. Signup farmer
    const farmer = { name: 'Test Farmer', contact: '9999999999', password: 'password1', role: 'farmer', categories: ['Vegetables'] };
    let r = await req('/api/auth/signup', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(farmer) });
    console.log('Farmer signup:', r.status, r.body?.message || r.body);
    await wait(300);

    // 2. Login farmer
    r = await req('/api/auth/login', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ contact: farmer.contact, password: farmer.password }) });
    console.log('Farmer login:', r.status);
    const tokenF = r.body && r.body.token ? r.body.token : null;
    if(!tokenF){ console.error('Farmer login failed:', r.body); process.exit(1); }
    await wait(300);

    // 3. Create product
    const productPayload = { name: 'potato', category: 'Vegetables', quantity: 100, pricePerKg: 20, description: 'Test potatoes' };
    r = await req('/api/products', { method: 'POST', headers: {'Content-Type':'application/json','Authorization':'Bearer '+tokenF}, body: JSON.stringify(productPayload) });
    console.log('Create product:', r.status, r.body?.message || r.body);
    if(r.status >= 400){ console.error('Create product failed:', r.body); process.exit(1); }
    const product = r.body.product || r.body;
    await wait(300);

    // 4. List products
    r = await req('/api/products');
    console.log('List products:', r.status, Array.isArray(r.body.data)? r.body.data.length+' products' : r.body);
    const firstProduct = (r.body.data && r.body.data[0]) || product;
    const productId = firstProduct._id || (firstProduct.product && firstProduct.product._id) || firstProduct.id;
    const farmerId = (firstProduct.farmerId && (firstProduct.farmerId._id || firstProduct.farmerId)) || product.farmerId || null;
    if(!productId) { console.error('Cannot find product id'); process.exit(1); }
    await wait(300);

    // 5. Signup supermarket
    const market = { name: 'Test Market', contact: '8888888888', password: 'password1', role: 'supermarket' };
    r = await req('/api/auth/signup', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(market) });
    console.log('Market signup:', r.status, r.body?.message || r.body);
    await wait(300);

    // 6. Login supermarket
    r = await req('/api/auth/login', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ contact: market.contact, password: market.password }) });
    console.log('Market login:', r.status);
    const tokenS = r.body && r.body.token ? r.body.token : null;
    if(!tokenS){ console.error('Market login failed:', r.body); process.exit(1); }
    await wait(300);

    // 7. Add to cart
    const addPayload = { productId, farmerId, quantity: 2, pricePerKg: 20 };
    r = await req('/api/cart/add', { method: 'POST', headers: {'Content-Type':'application/json','Authorization':'Bearer '+tokenS}, body: JSON.stringify(addPayload) });
    console.log('Add to cart:', r.status, r.body?.message || r.body);
    if(r.status >= 400){ console.error('Add to cart failed', r.body); process.exit(1); }
    await wait(300);

    // 8. Create order
    const orderPayload = { paymentMethod: 'COD', deliveryAddress: '123 Market St' };
    r = await req('/api/orders/create', { method: 'POST', headers: {'Content-Type':'application/json','Authorization':'Bearer '+tokenS}, body: JSON.stringify(orderPayload) });
    console.log('Create order:', r.status, r.body?.message || r.body);
    if(r.status >= 400){ console.error('Create order failed', r.body); process.exit(1); }

    console.log('Smoke tests passed.');
    process.exit(0);

  } catch (err){
    console.error('Smoke test error:', err);
    process.exit(1);
  }
})();
