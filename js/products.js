
// Render product sections and handle add-to-cart
(function(){
  const root = document.getElementById('product-root');
  const descriptions = {
    'Air Purifying': 'Plants that help remove toxins and improve indoor air quality. Great for bedrooms and workspaces.',
    'Aromatic': 'Fragrant plants that add a soothing natural scent to your home and can be used in teas or cooking.'
  };

  if(!root) return;

  // Group products by category
  const groups = PRODUCTS.reduce((acc,p)=>{
    (acc[p.category] ||= []).push(p);
    return acc;
  }, {});

  for(const [category, items] of Object.entries(groups)){
    const h = document.createElement('h2');
    h.className = 'h-section container';
    h.textContent = category + ' Plants';
    root.appendChild(h);

    const p = document.createElement('p'); p.className='container'; p.style.color='#6b7280'; p.style.marginTop='-0.25rem'; p.textContent = descriptions[category] || ''; root.appendChild(p);

    const grid = document.createElement('div');
    grid.className = 'grid container';
    root.appendChild(grid);

    items.forEach(p=>{
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div style="position:relative">
          <img src="${p.image}" alt="${p.name}">
          ${p.sale ? '<span class="sale">SALE</span>' : ''}
        </div>
        <div class="body">
          <div class="title">${p.name}</div>
          <div class="desc">${p.desc}</div>
          <div class="row">
            <div class="price">${PN.formatCurrency(p.price)}</div>
            <button class="btn" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>`;
      grid.appendChild(card);
    });
  }

  root.addEventListener('click', (e)=>{
    const btn = e.target.closest('button[data-id]');
    if(!btn) return;
    const id = btn.getAttribute('data-id');
    const item = PRODUCTS.find(p=>p.id===id);
    const cart = PN.loadCart();
    cart[id] = cart[id] || { id, name:item.name, price:item.price, image:item.image, quantity:0 };
    cart[id].quantity += 1;
    PN.saveCart(cart);
    PN.updateCartBadge();
    btn.textContent = 'Added ✓';
    setTimeout(()=>btn.textContent='Add to Cart', 800);
  });
})();
