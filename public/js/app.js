// API Configuration
const API_URL = 'http://localhost:3000/api';
let authToken = localStorage.getItem('authToken');
let currentUser = null;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  if (authToken) {
    verifyToken();
  }
  loadAuctions();
});

// Authentication Functions
async function handleLogin(e) {
  e.preventDefault();
  const form = e.target;
  const email = form.querySelector('input[type="email"]').value;
  const password = form.querySelector('input[type="password"]').value;

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    if (response.ok) {
      authToken = data.token;
      currentUser = data.user;
      localStorage.setItem('authToken', authToken);
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      updateNavBar();
      closeModal('loginModal');
      showNotification('¡Bienvenido a PUJAZO!', 'success');
    } else {
      showNotification(data.error || 'Error en el login', 'error');
    }
  } catch (error) {
    showNotification('Error de conexión', 'error');
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const form = e.target;
  const inputs = form.querySelectorAll('input');
  const username = inputs[0].value;
  const email = inputs[1].value;
  const password = inputs[2].value;
  const confirmPassword = inputs[3].value;

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password, confirmPassword })
    });

    const data = await response.json();
    if (response.ok) {
      authToken = data.token;
      currentUser = data.user;
      localStorage.setItem('authToken', authToken);
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      updateNavBar();
      closeModal('registerModal');
      showNotification('¡Registro exitoso! Bienvenido a PUJAZO', 'success');
    } else {
      showNotification(data.error || 'Error en el registro', 'error');
    }
  } catch (error) {
    showNotification('Error de conexión', 'error');
  }
}

async function verifyToken() {
  try {
    const response = await fetch(`${API_URL}/auth/verify`, {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });

    const data = await response.json();
    if (data.valid) {
      currentUser = data.user;
      updateNavBar();
    } else {
      logout();
    }
  } catch (error) {
    logout();
  }
}

function logout() {
  authToken = null;
  currentUser = null;
  localStorage.removeItem('authToken');
  localStorage.removeItem('currentUser');
  updateNavBar();
  showNotification('Sesión cerrada', 'info');
}

function updateNavBar() {
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const profileBtn = document.getElementById('profileBtn');
  const createAuctionNavBtn = document.getElementById('createAuctionNavBtn');

  if (authToken && currentUser) {
    loginBtn.classList.add('hidden');
    registerBtn.classList.add('hidden');
    profileBtn.classList.remove('hidden');
    profileBtn.style.display = 'flex';
    
    // Solo mostrar botón de crear subasta si es admin
    if (currentUser.role === 'admin') {
      createAuctionNavBtn.classList.remove('hidden');
    } else {
      createAuctionNavBtn.classList.add('hidden');
    }
    
    document.getElementById('profileUsername').textContent = currentUser.username;
  } else {
    loginBtn.classList.remove('hidden');
    registerBtn.classList.remove('hidden');
    profileBtn.classList.add('hidden');
    createAuctionNavBtn.classList.add('hidden');
  }
}

// Modal Functions
function showLoginModal() {
  closeAllModals();
  const modal = document.getElementById('loginModal');
  modal.classList.remove('hidden');
  modal.style.display = 'block';
}

function showRegisterModal() {
  closeAllModals();
  const modal = document.getElementById('registerModal');
  modal.classList.remove('hidden');
  modal.style.display = 'block';
}

function showCreateAuctionModal() {
  if (!authToken) {
    showNotification('Debes ingresar primero para crear una subasta', 'warning');
    showLoginModal();
    return;
  }
  closeAllModals();
  const modal = document.getElementById('createAuctionModal');
  modal.classList.remove('hidden');
  modal.style.display = 'block';
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add('hidden');
  modal.style.display = 'none';
}

function closeAllModals() {
  document.querySelectorAll('.modal').forEach(modal => {
    modal.classList.add('hidden');
    modal.style.display = 'none';
  });
}

function switchModal(fromId, toId) {
  closeModal(fromId);
  const modal = document.getElementById(toId);
  modal.classList.remove('hidden');
  modal.style.display = 'block';
}

// Auction Functions
async function loadAuctions(category = '', search = '', sort = '-createdAt') {
  try {
    let url = `${API_URL}/auctions?sort=${sort}`;
    if (category) url += `&category=${category}`;
    if (search) url += `&search=${search}`;

    const response = await fetch(url);
    const data = await response.json();

    displayAuctions(data.auctions);
  } catch (error) {
    console.error('Error loading auctions:', error);
  }
}

function displayAuctions(auctions) {
  const grid = document.getElementById('auctionsGrid');
  
  if (auctions.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No hay subastas disponibles</p>';
    return;
  }

  grid.innerHTML = auctions.map(auction => {
    const timeLeft = calculateTimeLeft(auction.endDate);
    const icon = getIconByCategory(auction.category);

    return `
      <div class="auction-card" onclick="viewAuction('${auction._id}')">
        <div class="auction-image">
          ${icon}
          <span class="badge" style="position: absolute; top: 10px; right: 10px; background: #f5576c; color: white; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.8rem;">
            ${auction.bidsCount} pujas
          </span>
        </div>
        <div class="auction-content">
          <h3 class="auction-title">${auction.title}</h3>
          <p class="auction-seller">Por: ${auction.seller.username}</p>
          <div class="auction-price">
            <span class="price-label">Oferta actual:</span>
            <span class="price-value">$${auction.currentPrice.toFixed(2)}</span>
          </div>
          <div class="auction-timer">
            <i class="fas fa-clock"></i> ${timeLeft}
          </div>
          <div class="auction-buttons">
            <button class="btn-bid" onclick="placeBid(event, '${auction._id}')">
              <i class="fas fa-gavel"></i> Pujar
            </button>
            <button class="btn-watch" onclick="watchAuction(event, '${auction._id}')">
              <i class="fas fa-star"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function getIconByCategory(category) {
  const icons = {
    'Electronics': '💻',
    'Art': '🎨',
    'Sports': '⚽',
    'Fashion': '👗',
    'Jewelry': '💍',
    'Collectibles': '⭐'
  };
  return icons[category] || '📦';
}

function calculateTimeLeft(endDate) {
  const now = new Date();
  const end = new Date(endDate);
  const diff = end - now;

  if (diff < 0) return 'Finalizada';

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

async function viewAuction(auctionId) {
  try {
    const response = await fetch(`${API_URL}/auctions/${auctionId}`);
    const data = await response.json();
    
    if (!response.ok) {
      showNotification('Subasta no encontrada', 'error');
      return;
    }

    const auction = data.auction || data;
    const detailDiv = document.getElementById('auctionDetail');
    const timeLeft = calculateTimeLeft(auction.endDate);
    const icon = getIconByCategory(auction.category);

    detailDiv.innerHTML = `
      <div class="auction-detail-image">
        ${icon}
      </div>
      <div class="auction-detail-info">
        <h2>${auction.title}</h2>
        <div class="seller">
          <i class="fas fa-user"></i> ${auction.seller?.username || 'Vendedor'} - ${auction.seller?.feedback?.average || 5}/5 ⭐
        </div>
        <p>${auction.description}</p>
        
        <div class="auction-detail-price">
          <p>Oferta actual:</p>
          <div class="price">$${auction.currentPrice.toFixed(2)}</div>
          <p style="margin-top: 1rem;">Tiempo restante: ${timeLeft}</p>
          <p>${auction.bidsCount || 0} pujas realizadas</p>
        </div>

        <div class="auction-detail-buttons">
          ${authToken ? `
            <div class="bid-form">
              <input type="number" id="bidAmount" placeholder="Ingresar oferta" min="${auction.currentPrice + (auction.minIncrement || 5)}" value="${auction.currentPrice + (auction.minIncrement || 5)}" step="0.01">
              <button onclick="confirmBid('${auction._id}', document.getElementById('bidAmount').value)" class="btn-primary">
                <i class="fas fa-gavel"></i> Pujar
              </button>
            </div>
            <button onclick="contactSeller('${auction.seller?._id}')" class="btn-secondary" style="width: 100%;">
              <i class="fas fa-envelope"></i> Contactar Vendedor
            </button>
          ` : `
            <button onclick="showLoginModal()" class="btn-primary" style="width: 100%;">
              <i class="fas fa-sign-in-alt"></i> Ingresar para Pujar
            </button>
          `}
        </div>

        <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px; margin-top: 1rem; font-size: 0.9rem;">
          <p><strong>Categoría:</strong> ${auction.category || 'Sin categoría'}</p>
          <p><strong>Condición:</strong> ${auction.condition || 'Nueva'}</p>
          <p><strong>Ubicación:</strong> ${auction.location?.city || 'N/A'}, ${auction.location?.country || 'N/A'}</p>
          <p><strong>Envío:</strong> ${auction.shipping?.available ? `$${auction.shipping.cost} (${auction.shipping.estimatedDays} días)` : 'No disponible'}</p>
        </div>
      </div>
    `;

    const modal = document.getElementById('auctionDetailModal');
    modal.classList.remove('hidden');
    modal.style.display = 'block';
  } catch (error) {
    console.error('Error:', error);
    showNotification('Error al cargar la subasta', 'error');
  }
}

async function confirmBid(auctionId, amount) {
  if (!authToken) {
    showLoginModal();
    return;
  }

  if (amount < 0) {
    showNotification('Ingresa un monto válido', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/bids`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify({ auctionId, amount: parseFloat(amount) })
    });

    const data = await response.json();
    if (response.ok) {
      showNotification('¡Puja realizada exitosamente!', 'success');
      closeAllModals();
      loadAuctions();
    } else {
      showNotification(data.error || 'Error al realizar la puja', 'error');
    }
  } catch (error) {
    showNotification('Error de conexión', 'error');
  }
}

async function handleCreateAuction(e) {
  e.preventDefault();
  if (!authToken) {
    showLoginModal();
    return;
  }

  const form = e.target;
  const inputs = form.querySelectorAll('input, textarea, select');

  const auctionData = {
    title: inputs[0].value,
    description: inputs[1].value,
    category: inputs[2].value,
    startingPrice: parseFloat(inputs[3].value),
    endDate: inputs[4].value,
    images: [],
    shipping: {
      available: true,
      cost: 0,
      estimatedDays: parseInt(inputs[5].value) || 5
    },
    location: {
      city: 'Tu Ciudad',
      state: 'Tu Estado',
      country: 'Tu País'
    }
  };

  try {
    const response = await fetch(`${API_URL}/auctions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify(auctionData)
    });

    const data = await response.json();
    if (response.ok) {
      showNotification('¡Subasta creada exitosamente!', 'success');
      form.reset();
      closeModal('createAuctionModal');
      loadAuctions();
    } else {
      showNotification(data.error || 'Error al crear la subasta', 'error');
    }
  } catch (error) {
    showNotification('Error de conexión', 'error');
  }
}

function placeBid(e, auctionId) {
  e.stopPropagation();
  if (!authToken) {
    showLoginModal();
    return;
  }
  viewAuction(auctionId);
}

function watchAuction(e, auctionId) {
  e.stopPropagation();
  showNotification('Subasta añadida a favoritos', 'success');
}

function filterByCategory(category) {
  console.log('Filtrando por categoría:', category);
  loadAuctions(category, '', '-createdAt');
  document.getElementById('subastas').scrollIntoView({ behavior: 'smooth' });
}

function sortAuctions() {
  const sort = document.getElementById('sortSelect').value;
  loadAuctions('', '', sort);
}

function showProfile() {
  if (!authToken) {
    showLoginModal();
    return;
  }
  const profileInfo = `
    <strong>👤 ${currentUser.username}</strong><br>
    📧 ${currentUser.email}<br>
    ⭐ Reputación: ${currentUser.feedback?.average || 5}/5<br>
    🏆 Subastas ganadas: ${currentUser.wonAuctions || 0}<br>
    📦 Artículos vendidos: ${currentUser.soldItems || 0}
  `;
  showNotification(profileInfo, 'info');
}

function contactSeller(sellerId) {
  if (!authToken) {
    showLoginModal();
    return;
  }
  showNotification('Función de mensajería disponible pronto', 'info');
}

// Notifications
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    color: white;
    font-weight: 600;
    z-index: 10000;
    animation: slideInRight 0.3s ease;
  `;

  const colors = {
    'success': '#4CAF50',
    'error': '#f5576c',
    'warning': '#ff9800',
    'info': '#2196F3'
  };

  notification.style.backgroundColor = colors[type] || colors['info'];
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Search
document.getElementById('searchInput')?.addEventListener('input', (e) => {
  loadAuctions('', e.target.value);
});

// Add animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(100px); }
    to { opacity: 1; transform: translateX(0); }
  }
`;
document.head.appendChild(style);
