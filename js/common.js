
// Common utilities: storage, format, and navbar badge
const CART_KEY = 'pn_cart_v1';

function loadCart(){
  try{
    const c = JSON.parse(localStorage.getItem(CART_KEY));
    return c && typeof c==='object' ? c : {};
  }catch(e){ return {}; }
}
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function cartCount(cart = loadCart()){
  return Object.values(cart).reduce((a,b)=>a + (b.quantity||0), 0);
}
function formatCurrency(n){ return '₹' + Number(n).toLocaleString('en-IN'); }


// Update the navbar cart badge if present
function updateCartBadge(){
  const el = document.getElementById('cart-count');
  if(!el) return;
  el.textContent = cartCount();
}
document.addEventListener('DOMContentLoaded', updateCartBadge);

// Expose for other scripts
window.PN = { loadCart, saveCart, cartCount, formatCurrency, CART_KEY, updateCartBadge };
