
(function(){
  const tableBody = document.getElementById('cart-body');
  const summaryTotal = document.getElementById('cart-total');
  const empty = document.getElementById('empty-state');
  const filled = document.getElementById('filled-state');
  if(!tableBody) return;

  function render(){
    const cart = PN.loadCart();
    const entries = Object.values(cart);
    tableBody.innerHTML = '';
    if(entries.length === 0){
      empty.style.display = 'block';
      filled.style.display = 'none';
      summaryTotal.textContent = '$0.00';
      PN.updateCartBadge();
      return;
    }
    empty.style.display = 'none';
    filled.style.display = 'block';

    let total = 0;
    entries.forEach(item=>{
      const line = item.price * item.quantity;
      total += line;
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><img class="cart-thumb" src="${item.image}" alt="${item.name}"></td>
        <td><strong>${item.name}</strong><div class="muted">${PN.formatCurrency(item.price)} each</div></td>
        <td>
          <div class="qty-controls" data-id="${item.id}">
            <button data-action="dec">−</button>
            <span>${item.quantity}</span>
            <button data-action="inc">+</button>
          </div>
        </td>
        <td><strong>${PN.formatCurrency(line)}</strong></td>
        <td><button class="btn danger" data-action="del" data-id="${item.id}">Delete</button></td>`;
      tableBody.appendChild(tr);
    });
    summaryTotal.textContent = PN.formatCurrency(total);
    PN.updateCartBadge();
  }

  document.getElementById('cart-table')
    .addEventListener('click', (e)=>{
      const action = e.target.getAttribute('data-action');
      if(!action) return;
      const id = e.target.getAttribute('data-id') || e.target.closest('.qty-controls')?.getAttribute('data-id');
      const cart = PN.loadCart();
      const entry = cart[id];
      if(!entry) return;

      if(action==='inc') entry.quantity += 1;
      if(action==='dec') entry.quantity = Math.max(0, entry.quantity - 1);
      if(action==='del' || entry.quantity===0) delete cart[id];
      PN.saveCart(cart);
      render();
    });

  document.getElementById('btn-checkout').addEventListener('click', ()=>{
    if(PN.cartCount()===0){ alert('Your cart is empty.'); return; }
    localStorage.removeItem(PN.CART_KEY);
    render();
    alert('Thank you for your purchase! (Demo checkout clears the cart.)');
  });

  // initial
  render();
})();
