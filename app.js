// Atualiza ano no footer
document.getElementById('year').textContent = new Date().getFullYear();

// Estado simples do carrinho
let cartCount = 0;
const cartCountEl = document.getElementById('cartCount');
const toastEl = document.getElementById('toast');

// Delegação de eventos para botões "Adicionar ao carrinho"
document.addEventListener('click', (ev) => {
  const btn = ev.target.closest('.add-to-cart');
  if (!btn) return;

  const product = btn.dataset.product || 'Produto';
  cartCount++;
  cartCountEl.textContent = cartCount;
  cartCountEl.setAttribute('aria-label', `${cartCount} item(ns) no carrinho`);

  showToast(`✅ <strong>${product}</strong> adicionado ao carrinho!`);
});

// Feedback visual acessível
function showToast(html) {
  toastEl.innerHTML = html;
  toastEl.classList.add('toast--show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    toastEl.classList.remove('toast--show');
  }, 2000);
}
