// ===== ДАННЫЕ МЕНЮ =====
const menuItems = [
  { id: 1, name: "Шаурма Классик", emoji: "🌯", price: 250, desc: "<strong>Состав:</strong> куриное филе, свежая капуста, помидоры, огурцы, лук, фирменный соус." },
  { id: 2, name: "Шаурма XXL", emoji: "🌮", price: 380, desc: "<strong>Состав:</strong> двойная порция курицы, сыр, маринованные огурцы, помидоры, чесночный соус." },
  { id: 3, name: "Шаурма с говядиной", emoji: "🥙", price: 320, desc: "<strong>Состав:</strong> сочная говядина, капуста, морковь по-корейски, лук, острый соус." },
  { id: 4, name: "Чиз-дог", emoji: "🌭", price: 180, desc: "<strong>Состав:</strong> сочная сосиска, сыр, кетчуп, сырный соус, горчица." },
  { id: 5, name: "Хот-дог классический", emoji: "🌭", price: 150, desc: "<strong>Состав:</strong> сосиска, мягкая булка, кетчуп, горчица, свежий огурчик." },
  { id: 6, name: "Картошка фри", emoji: "🍟", price: 120, desc: "<strong>Состав:</strong> золотистая картошка фри с солью. Большая порция!" },
  { id: 7, name: "Кола 0.5л", emoji: "🥤", price: 100, desc: "<strong>Состав:</strong> освежающий газированный напиток Coca-Cola, 500 мл." },
  { id: 8, name: "Айран", emoji: "🥛", price: 80, desc: "<strong>Состав:</strong> традиционный кисломолочный напиток — идеально к шаурме!" }
];

let cart = [];

function renderMenu() {
  const grid = document.getElementById('menuGrid');
  grid.innerHTML = menuItems.map(item => `
    <div class="card">
      <div class="card-img">${item.emoji}</div>
      <div class="card-body">
        <h3>${item.name}</h3>
        <div class="desc">${item.desc}</div>
        <div class="card-bottom">
          <span class="price">${item.price} ₽</span>
          <button class="btn" onclick="addToCart(${item.id})">В корзину</button>
        </div>
      </div>
    </div>
  `).join('');
}

function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...item, qty: 1 });
  updateCart();
  const toggle = document.querySelector('.cart-toggle');
  toggle.style.transform = 'scale(1.2)';
  setTimeout(() => toggle.style.transform = '', 200);
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCart();
}

function updateCart() {
  const itemsDiv = document.getElementById('cartItems');
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = count;
  if (cart.length === 0) {
    itemsDiv.innerHTML = '<div class="cart-empty">Корзина пуста 🥲<br>Добавьте что-нибудь вкусненькое!</div>';
  } else {
    itemsDiv.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.emoji} ${item.name}</h4>
          <small>${item.price} ₽ × ${item.qty}</small>
        </div>
        <div class="qty-controls">
          <button onclick="changeQty(${item.id}, -1)">−</button>
          <span class="cart-item-price">${item.price * item.qty} ₽</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `).join('');
  }
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartTotal').textContent = total + ' ₽';
}

function toggleCart() {
  document.getElementById('cartPanel').classList.toggle('open');
}

function showOrderForm() {
  if (cart.length === 0) {
    alert('Корзина пуста! Добавьте товары.');
    return;
  }
  document.getElementById('cartView').style.display = 'none';
  document.getElementById('orderForm').classList.add('active');
}

function backToCart() {
  document.getElementById('cartView').style.display = 'flex';
  document.getElementById('cartView').style.flexDirection = 'column';
  document.getElementById('cartView').style.height = '100%';
  document.getElementById('orderForm').classList.remove('active');
}

function submitOrder() {
  const name = document.getElementById('clientName').value.trim();
  const phone = document.getElementById('clientPhone').value.trim();
  const address = document.getElementById('clientAddress').value.trim();
  if (!name || !phone || !address) {
    alert('Заполните обязательные поля (имя, телефон, адрес)');
    return;
  }
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  console.log('📦 Новый заказ:', {
    клиент: name, телефон: phone, адрес: address,
    оплата: document.getElementById('payment').value,
    комментарий: document.getElementById('comment').value,
    товары: cart, сумма: total
  });
  document.getElementById('successModal').classList.add('active');
  cart = [];
  updateCart();
  document.getElementById('clientName').value = '';
  document.getElementById('clientPhone').value = '';
  document.getElementById('clientAddress').value = '';
  document.getElementById('comment').value = '';
  backToCart();
  toggleCart();
}

function closeModal() {
  document.getElementById('successModal').classList.remove('active');
}

renderMenu();