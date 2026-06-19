/* Cat Dev - funções principais, verificação de email e carrinho
   Observação: este site é estático. A verificação de email abaixo é demonstrativa:
   o código aparece na própria página. Para envio real por email é preciso backend
   ou um serviço de email transacional com chave/API.
*/

const STORAGE_KEYS = {
  cart: 'catdev_cart_v1',
  user: 'catdev_user_v1',
  pending: 'catdev_pending_email_v1',
  session: 'catdev_logged_in_v1'
};

const DEMO_ACCOUNT = {
  name: 'Vitor',
  email: 'admin@gmail.com',
  displayEmail: 'Admin@gmail.com',
  password: '123456',
  emailVerified: true,
  isDemo: true
};

const courses = [
  {
    id: 'html-css-js',
    title: 'HTML, CSS e JavaScript',
    category: 'Frontend',
    categories: ['Frontend'],
    icon: '💻',
    desc: 'Crie páginas modernas, responsivas e interativas do zero, dominando a base do desenvolvimento web.',
    rating: 4.9,
    students: 12450,
    price: 197,
    originalPrice: 497,
    duration: '32h',
    lessons: 64,
    level: 'Iniciante',
    modules: ['Fundamentos da Web', 'HTML semântico', 'CSS moderno e responsivo', 'JavaScript na prática', 'Projeto final completo']
  },
  {
    id: 'react-pro',
    title: 'React Profissional',
    category: 'Frontend',
    categories: ['Frontend'],
    icon: '⚛️',
    desc: 'Aprenda componentes, hooks, rotas, estado global e boas práticas para criar interfaces profissionais.',
    rating: 4.8,
    students: 9820,
    price: 247,
    originalPrice: 597,
    duration: '40h',
    lessons: 78,
    level: 'Intermediário',
    modules: ['Componentes e JSX', 'Hooks essenciais', 'React Router', 'Consumo de APIs', 'Dashboard final']
  },
  {
    id: 'typescript-web',
    title: 'TypeScript para Web',
    category: 'Frontend',
    categories: ['Frontend'],
    icon: '🔷',
    desc: 'Organize projetos JavaScript com tipagem, interfaces, generics e boas práticas para aplicações escaláveis.',
    rating: 4.8,
    students: 6540,
    price: 237,
    originalPrice: 567,
    duration: '28h',
    lessons: 54,
    level: 'Intermediário',
    modules: ['Tipos essenciais', 'Interfaces e generics', 'TypeScript no DOM', 'Configuração de projeto', 'Refatoração prática']
  },
  {
    id: 'ui-css-avancado',
    title: 'CSS Avançado e UI',
    category: 'Frontend',
    categories: ['Frontend'],
    icon: '🎨',
    desc: 'Crie interfaces bonitas com grid, flexbox, animações, responsividade e componentes visuais modernos.',
    rating: 4.7,
    students: 5880,
    price: 187,
    originalPrice: 447,
    duration: '26h',
    lessons: 48,
    level: 'Intermediário',
    modules: ['Flexbox e Grid', 'Design responsivo', 'Animações CSS', 'Componentes UI', 'Landing page final']
  },
  {
    id: 'node-api',
    title: 'Node.js e APIs REST',
    category: 'Backend',
    categories: ['Backend'],
    icon: '🟢',
    desc: 'Construa APIs seguras com Node.js, Express, autenticação, validações e persistência de dados.',
    rating: 4.9,
    students: 8430,
    price: 297,
    originalPrice: 697,
    duration: '45h',
    lessons: 82,
    level: 'Intermediário',
    modules: ['Node e Express', 'Rotas e controllers', 'Banco de dados', 'Autenticação JWT', 'Deploy da API']
  },
  {
    id: 'python-backend',
    title: 'Python Backend',
    category: 'Backend',
    categories: ['Backend'],
    icon: '🐍',
    desc: 'Use Python para criar aplicações backend, automações, APIs e integrações com banco de dados.',
    rating: 4.7,
    students: 7520,
    price: 227,
    originalPrice: 547,
    duration: '36h',
    lessons: 70,
    level: 'Iniciante',
    modules: ['Python essencial', 'Estruturas de dados', 'APIs com FastAPI', 'Banco de dados', 'Automação prática']
  },
  {
    id: 'banco-sql',
    title: 'Banco de Dados SQL',
    category: 'Backend',
    categories: ['Backend'],
    icon: '🗄️',
    desc: 'Aprenda modelagem, consultas SQL, relacionamentos, índices e integração com aplicações reais.',
    rating: 4.8,
    students: 7040,
    price: 217,
    originalPrice: 497,
    duration: '34h',
    lessons: 62,
    level: 'Iniciante',
    modules: ['Modelagem de dados', 'SELECT e JOINs', 'Relacionamentos', 'Índices', 'Projeto com API']
  },
  {
    id: 'flutter-mobile',
    title: 'Apps Mobile com Flutter',
    category: 'Mobile',
    categories: ['Mobile'],
    icon: '📱',
    desc: 'Desenvolva aplicativos bonitos para Android e iOS usando Flutter, Dart e integração com APIs.',
    rating: 4.8,
    students: 6890,
    price: 267,
    originalPrice: 647,
    duration: '42h',
    lessons: 75,
    level: 'Intermediário',
    modules: ['Dart essencial', 'Widgets e layouts', 'Navegação', 'APIs e estado', 'App publicado']
  },
  {
    id: 'react-native-mobile',
    title: 'React Native Mobile',
    category: 'Mobile',
    categories: ['Mobile', 'Frontend'],
    icon: '📲',
    desc: 'Crie apps móveis usando JavaScript, componentes nativos, navegação e consumo de APIs.',
    rating: 4.7,
    students: 6120,
    price: 257,
    originalPrice: 617,
    duration: '39h',
    lessons: 72,
    level: 'Intermediário',
    modules: ['Ambiente React Native', 'Componentes nativos', 'Navegação', 'APIs', 'App completo']
  },
  {
    id: 'kotlin-android',
    title: 'Android com Kotlin',
    category: 'Mobile',
    categories: ['Mobile'],
    icon: '🤖',
    desc: 'Aprenda Kotlin, telas Android, arquitetura básica, persistência local e publicação de apps.',
    rating: 4.6,
    students: 4310,
    price: 247,
    originalPrice: 597,
    duration: '36h',
    lessons: 68,
    level: 'Intermediário',
    modules: ['Kotlin essencial', 'Layouts Android', 'Arquitetura MVVM', 'Banco local', 'Publicação']
  },
  {
    id: 'devops-docker',
    title: 'DevOps com Docker',
    category: 'DevOps',
    categories: ['DevOps'],
    icon: '🐳',
    desc: 'Empacote, publique e automatize aplicações com Docker, pipelines e noções essenciais de infraestrutura.',
    rating: 4.6,
    students: 5120,
    price: 217,
    originalPrice: 497,
    duration: '30h',
    lessons: 58,
    level: 'Intermediário',
    modules: ['Docker básico', 'Containers e imagens', 'Docker Compose', 'CI/CD', 'Deploy automatizado']
  },
  {
    id: 'git-cicd',
    title: 'Git, GitHub e CI/CD',
    category: 'DevOps',
    categories: ['DevOps'],
    icon: '⚙️',
    desc: 'Domine versionamento, branches, pull requests, GitHub Actions e pipelines de entrega contínua.',
    rating: 4.8,
    students: 8360,
    price: 197,
    originalPrice: 497,
    duration: '29h',
    lessons: 52,
    level: 'Iniciante',
    modules: ['Git essencial', 'Branches e PRs', 'GitHub Actions', 'Pipelines', 'Deploy contínuo']
  },
  {
    id: 'kubernetes-cloud',
    title: 'Kubernetes e Cloud',
    category: 'DevOps',
    categories: ['DevOps', 'Backend'],
    icon: '☸️',
    desc: 'Publique aplicações em containers, configure clusters, serviços, escalabilidade e deploy em cloud.',
    rating: 4.6,
    students: 3920,
    price: 337,
    originalPrice: 847,
    duration: '44h',
    lessons: 80,
    level: 'Avançado',
    modules: ['Fundamentos de Kubernetes', 'Pods e services', 'ConfigMaps e secrets', 'Escalabilidade', 'Deploy cloud']
  },
  {
    id: 'fullstack-master',
    title: 'Full Stack Master',
    category: 'Full Stack',
    categories: ['Frontend', 'Backend', 'DevOps'],
    icon: '🚀',
    desc: 'Formação completa para criar aplicações do frontend ao backend, com autenticação, API e deploy.',
    rating: 5.0,
    students: 15800,
    price: 397,
    originalPrice: 997,
    duration: '80h',
    lessons: 140,
    level: 'Completo',
    modules: ['Frontend moderno', 'Backend com API', 'Banco de dados', 'Autenticação', 'Projeto SaaS completo']
  }
];

let currentFilter = 'all';
let currentPage = 'home';
let cart = readJSON(STORAGE_KEYS.cart, []);
window.authMode = 'login';

document.addEventListener('DOMContentLoaded', () => {
  ensureCartControls();
  ensureEmailVerificationBox();
  setupFormShortcuts();
  renderFeaturedCourses();
  renderCourses();
  updateCartCount();
  updateAuthUI();
  updateEmailFeedback();
  initMatrixCanvas();
});

function readJSON(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function escapeHTML(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function formatBRL(value) {
  return Number(value).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function getCourse(id) {
  return courses.find(course => course.id === id);
}

function getCourseCategories(course) {
  if (!course) return [];
  if (Array.isArray(course.categories) && course.categories.length) {
    return course.categories;
  }
  return course.category ? [course.category] : [];
}

function courseCategoriesText(course) {
  return getCourseCategories(course).join(', ');
}

function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/* Navegação */
function navigate(page) {
  currentPage = page;

  document.querySelectorAll('.page').forEach(section => {
    section.classList.remove('active');
  });

  const target = document.getElementById(`page-${page}`);
  if (target) {
    target.classList.add('active');
  }

  document.querySelectorAll('[data-page]').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });

  if (page === 'home') renderFeaturedCourses();
  if (page === 'cursos') renderCourses();

  closeMenu();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('open');
}

function closeMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.remove('open');
}

/* Cursos */
function renderFeaturedCourses() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;
  grid.innerHTML = courses
    .filter(course => ['html-css-js', 'node-api', 'fullstack-master'].includes(course.id))
    .map(course => courseCardHTML(course))
    .join('');
}

function renderCourses(list = courses) {
  const grid = document.getElementById('courses-grid');
  if (!grid) return;

  const query = normalizeText(document.getElementById('course-search')?.value || '');
  const filtered = list.filter(course => {
    const courseCategories = getCourseCategories(course);
    const matchesFilter = currentFilter === 'all' || courseCategories.includes(currentFilter);
    const haystack = normalizeText(`${course.title} ${course.category} ${courseCategories.join(' ')} ${course.desc} ${course.level} ${course.modules.join(' ')}`);
    const matchesSearch = !query || haystack.includes(query);
    return matchesFilter && matchesSearch;
  });

  grid.innerHTML = filtered.length
    ? filtered.map(course => courseCardHTML(course)).join('')
    : `
      <div class="no-results">
        <span class="no-results-icon">🔎</span>
        <p class="no-results-text">Nenhum curso encontrado. Tente outro termo ou categoria.</p>
      </div>
    `;
}

function courseCardHTML(course) {
  const categoriesHTML = getCourseCategories(course)
    .map(category => `<span class="card-category">${escapeHTML(category)}</span>`)
    .join('');

  return `
    <article class="course-card" onclick="showCourseDetail('${course.id}')">
      <span class="card-icon">${course.icon}</span>
      <h3 class="card-title">${escapeHTML(course.title)}</h3>
      <p class="card-desc">${escapeHTML(course.desc)}</p>
      <div class="card-categories">${categoriesHTML}</div>
      <div class="card-stars">
        ${starsHTML(course.rating)}
        <span class="rating-num">${course.rating.toFixed(1)}</span>
      </div>
      <div class="card-meta">
        <span class="card-students">${course.students.toLocaleString('pt-BR')} alunos</span>
        <span class="card-price">${formatBRL(course.price)}</span>
      </div>
      <div class="card-actions">
        <button class="card-link card-button" onclick="event.stopPropagation();showCourseDetail('${course.id}')">Ver detalhes →</button>
        <button class="btn-card-cart" onclick="event.stopPropagation();addToCart('${course.id}')">🛒 Carrinho</button>
      </div>
    </article>
  `;
}

function starsHTML(rating) {
  let output = '';
  for (let index = 1; index <= 5; index += 1) {
    output += `<span class="star${rating >= index ? '' : ' empty'}">★</span>`;
  }
  return output;
}

function setFilter(category, button) {
  currentFilter = category;

  document.querySelectorAll('.chip').forEach(chip => chip.classList.remove('active'));
  if (button) button.classList.add('active');

  renderCourses();
}

function filterCourses() {
  renderCourses();
}

function homeSearch() {
  const homeInput = document.getElementById('home-search');
  const courseInput = document.getElementById('course-search');

  if (homeInput && courseInput) {
    courseInput.value = homeInput.value;
  }

  navigate('cursos');
  renderCourses();
}

function showCourseDetail(id) {
  const course = getCourse(id);
  const detail = document.getElementById('detail-content');
  if (!course || !detail) return;

  detail.innerHTML = `
    <span class="back-link" onclick="navigate('cursos')">← Voltar aos cursos</span>
    <span class="detail-icon">${course.icon}</span>
    <h1 class="detail-title"><span class="grad-text">${escapeHTML(course.title)}</span></h1>

    <div class="detail-info">
      <div class="detail-info-card">
        <div class="detail-info-val">${escapeHTML(course.duration)}</div>
        <div class="detail-info-lbl">Duração</div>
      </div>
      <div class="detail-info-card">
        <div class="detail-info-val">${course.lessons}</div>
        <div class="detail-info-lbl">Aulas</div>
      </div>
      <div class="detail-info-card">
        <div class="detail-info-val">${escapeHTML(course.level)}</div>
        <div class="detail-info-lbl">Nível</div>
      </div>
      <div class="detail-info-card">
        <div class="detail-info-val">${course.rating.toFixed(1)} ★</div>
        <div class="detail-info-lbl">Avaliação</div>
      </div>
    </div>

    <div class="detail-desc">
      <strong>Sobre o curso:</strong><br>
      ${escapeHTML(course.desc)}
    </div>

    <div class="price-box">
      <div class="price-original">${formatBRL(course.originalPrice)}</div>
      <div class="price-current">${formatBRL(course.price)}</div>
      <div class="detail-actions">
        <button class="btn-primary" onclick="addToCart('${course.id}')">🛒 Adicionar ao carrinho</button>
        <button class="btn-outline" onclick="openCart()">Ver carrinho</button>
      </div>
    </div>

    <h3 class="modules-title">Módulos do curso</h3>
    <ul class="modules">
      ${course.modules.map((module, index) => `
        <li class="module-item">
          <span class="module-num">${String(index + 1).padStart(2, '0')}</span>
          <span class="module-name">${escapeHTML(module)}</span>
        </li>
      `).join('')}
    </ul>
  `;

  navigate('detail');
}

/* Carrinho */
function ensureCartControls() {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks && !document.getElementById('nav-cart-btn')) {
    const button = document.createElement('button');
    button.id = 'nav-cart-btn';
    button.className = 'nav-cart-btn';
    button.type = 'button';
    button.onclick = openCart;
    button.innerHTML = '🛒 <span>Carrinho</span> <strong id="cart-count">0</strong>';
    navLinks.insertBefore(button, navLinks.querySelector('.nav-login-btn'));
  }

  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenu && !document.getElementById('mobile-cart-link')) {
    const item = document.createElement('span');
    item.id = 'mobile-cart-link';
    item.className = 'mobile-link';
    item.onclick = () => {
      closeMenu();
      openCart();
    };
    item.innerHTML = '🛒 Carrinho <strong id="mobile-cart-count">0</strong>';
    const loginLink = mobileMenu.querySelector('[data-page="login"]');
    mobileMenu.insertBefore(item, loginLink);
  }

  if (!document.getElementById('cart-overlay')) {
    const overlay = document.createElement('div');
    overlay.id = 'cart-overlay';
    overlay.className = 'cart-overlay';
    overlay.onclick = event => {
      if (event.target.id === 'cart-overlay') closeCart();
    };

    overlay.innerHTML = `
      <aside class="cart-drawer" aria-label="Carrinho de compras">
        <div class="cart-header">
          <div>
            <h2>Carrinho</h2>
            <p id="cart-subtitle">Os seus cursos selecionados</p>
          </div>
          <button class="cart-close" onclick="closeCart()" aria-label="Fechar carrinho">×</button>
        </div>
        <div class="cart-items" id="cart-items"></div>
        <div class="cart-footer">
          <div class="cart-total-row">
            <span>Total</span>
            <strong id="cart-total">R$ 0,00</strong>
          </div>
          <button class="btn-primary cart-checkout" onclick="checkoutCart()">Finalizar pedido</button>
          <button class="btn-outline cart-clear" onclick="clearCart()">Limpar carrinho</button>
        </div>
      </aside>
    `;

    document.body.appendChild(overlay);
  }
}

function saveCart() {
  cart = cart.filter(item => getCourse(item.id) && item.qty > 0);
  writeJSON(STORAGE_KEYS.cart, cart);
  updateCartCount();
  renderCart();
}

function cartTotalQty() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function cartTotalValue() {
  return cart.reduce((sum, item) => {
    const course = getCourse(item.id);
    return sum + (course ? course.price * item.qty : 0);
  }, 0);
}

function updateCartCount() {
  const total = cartTotalQty();
  const count = document.getElementById('cart-count');
  const mobileCount = document.getElementById('mobile-cart-count');

  if (count) count.textContent = String(total);
  if (mobileCount) mobileCount.textContent = String(total);
}

function addToCart(id) {
  const course = getCourse(id);
  if (!course) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
    showToast('Quantidade atualizada no carrinho.');
  } else {
    cart.push({ id, qty: 1 });
    showToast('Curso adicionado ao carrinho.');
  }

  saveCart();
  openCart();
}

function changeCartQty(id, delta) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(entry => entry.id !== id);
  }

  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  showToast('Item removido do carrinho.');
}

function clearCart() {
  if (!cart.length) {
    showToast('O carrinho já está vazio.');
    return;
  }

  cart = [];
  saveCart();
  showToast('Carrinho limpo.');
}

function openCart() {
  ensureCartControls();
  renderCart();
  const overlay = document.getElementById('cart-overlay');
  if (overlay) overlay.classList.add('open');
}

function closeCart() {
  const overlay = document.getElementById('cart-overlay');
  if (overlay) overlay.classList.remove('open');
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const total = document.getElementById('cart-total');
  const subtitle = document.getElementById('cart-subtitle');

  if (!container || !total) return;

  if (!cart.length) {
    container.innerHTML = `
      <div class="cart-empty">
        <span>🛒</span>
        <strong>O carrinho está vazio</strong>
        <p>Adicione um curso para continuar.</p>
      </div>
    `;
  } else {
    container.innerHTML = cart.map(item => {
      const course = getCourse(item.id);
      if (!course) return '';

      return `
        <div class="cart-item">
          <div class="cart-item-icon">${course.icon}</div>
          <div class="cart-item-main">
            <h3>${escapeHTML(course.title)}</h3>
            <p>${escapeHTML(courseCategoriesText(course))} • ${escapeHTML(course.level)}</p>
            <strong>${formatBRL(course.price)}</strong>
            <div class="qty-controls">
              <button onclick="changeCartQty('${course.id}', -1)">−</button>
              <span>${item.qty}</span>
              <button onclick="changeCartQty('${course.id}', 1)">+</button>
              <button class="remove-item" onclick="removeFromCart('${course.id}')">Remover</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  if (subtitle) {
    subtitle.textContent = cart.length
      ? `${cartTotalQty()} item(ns) selecionado(s)`
      : 'Os seus cursos selecionados';
  }

  total.textContent = formatBRL(cartTotalValue());
}

function checkoutCart() {
  if (!cart.length) {
    showToast('Adicione um curso antes de finalizar.');
    return;
  }

  const user = getLoggedUser();
  if (!user || !user.emailVerified) {
    closeCart();
    navigate('login');
    setAuthMode('login');
    showToast('Entre com uma conta com email verificado para finalizar.');
    return;
  }

  const order = cart.map(item => {
    const course = getCourse(item.id);
    return `${item.qty}x ${course.title}`;
  }).join(', ');

  showToast(`Pedido iniciado para ${user.email}: ${order}`);
  cart = [];
  saveCart();
  closeCart();
}

/* Login, cadastro e verificação de email */
function ensureEmailVerificationBox() {
  const loginCard = document.querySelector('.login-card');
  if (!loginCard || document.getElementById('email-verification-box')) return;

  const box = document.createElement('div');
  box.id = 'email-verification-box';
  box.className = 'email-verification-box';
  box.style.display = 'none';
  box.innerHTML = `
    <div class="verification-head">
      <strong>Verificação de email</strong>
      <span id="verification-email"></span>
    </div>
    <p>Digite o código de 6 dígitos para confirmar o cadastro.</p>
    <div class="demo-code" id="verification-demo-code"></div>
    <input class="form-input" id="verification-code" inputmode="numeric" maxlength="6" placeholder="Código de verificação">
    <div class="verification-actions">
      <button class="btn-primary verify-btn" onclick="confirmEmailVerification()">Confirmar email</button>
      <button class="btn-outline resend-btn" onclick="resendVerificationCode()">Reenviar código</button>
    </div>
  `;

  const submit = document.getElementById('auth-submit');
  loginCard.insertBefore(box, submit);
}

function setupFormShortcuts() {
  const email = document.getElementById('auth-email');
  const password = document.getElementById('auth-password');
  const name = document.getElementById('auth-name');

  [email, password, name].forEach(input => {
    if (!input) return;
    input.addEventListener('keydown', event => {
      if (event.key === 'Enter') handleAuth();
    });
  });

  if (email) {
    email.addEventListener('input', updateEmailFeedback);
    email.addEventListener('blur', updateEmailFeedback);
  }
}

function setAuthMode(mode) {
  window.authMode = mode;

  const isRegister = mode === 'register';
  const btnLogin = document.getElementById('btn-login');
  const btnRegister = document.getElementById('btn-register');
  const nameGroup = document.getElementById('name-group');
  const submit = document.getElementById('auth-submit');
  const switchText = document.getElementById('auth-switch-text');
  const switchLink = document.getElementById('auth-switch-link');

  if (btnLogin) btnLogin.classList.toggle('active', !isRegister);
  if (btnRegister) btnRegister.classList.toggle('active', isRegister);
  if (nameGroup) nameGroup.style.display = isRegister ? 'block' : 'none';
  if (submit) submit.textContent = isRegister ? 'Criar Conta e Verificar Email' : 'Entrar na Plataforma';
  if (switchText) switchText.textContent = isRegister ? 'Já tem conta?' : 'Não tem conta?';
  if (switchLink) switchLink.textContent = isRegister ? 'Entrar' : 'Criar Conta';

  const verificationBox = document.getElementById('email-verification-box');
  if (verificationBox) verificationBox.style.display = 'none';

  updateEmailFeedback();
}

function togglePassword() {
  const input = document.getElementById('auth-password');
  const button = document.getElementById('eye-btn');
  if (!input) return;

  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  if (button) button.textContent = show ? '🙈' : '👁️';
}

function isValidEmail(email) {
  const trimmed = String(email || '').trim();
  if (trimmed.length > 254) return false;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) return false;

  const [local, domain] = trimmed.split('@');
  if (!local || !domain || local.length > 64) return false;
  if (domain.includes('..') || trimmed.includes('..')) return false;

  return true;
}

function updateEmailFeedback() {
  const input = document.getElementById('auth-email');
  if (!input) return;

  let help = document.getElementById('email-feedback');
  if (!help) {
    help = document.createElement('small');
    help.id = 'email-feedback';
    help.className = 'input-help';
    input.insertAdjacentElement('afterend', help);
  }

  const value = input.value.trim();

  input.classList.remove('input-error', 'input-success');
  help.textContent = '';
  help.classList.remove('error', 'success');

  if (!value) return;

  if (isValidEmail(value)) {
    input.classList.add('input-success');
    help.textContent = 'Email com formato válido.';
    help.classList.add('success');
  } else {
    input.classList.add('input-error');
    help.textContent = 'Digite um email válido. Exemplo: nome@email.com';
    help.classList.add('error');
  }
}

async function handleAuth() {
  const name = document.getElementById('auth-name')?.value.trim() || '';
  const email = document.getElementById('auth-email')?.value.trim().toLowerCase() || '';
  const password = document.getElementById('auth-password')?.value || '';

  if (!isValidEmail(email)) {
    showToast('Digite um email válido.');
    updateEmailFeedback();
    return;
  }

  if (password.length < 6) {
    showToast('A senha precisa ter pelo menos 6 caracteres.');
    return;
  }

  if (window.authMode === 'register') {
    if (email === DEMO_ACCOUNT.email) {
      showToast('Essa conta já existe. Use a tela de login para entrar.');
      setAuthMode('login');
      return;
    }

    if (name.length < 3) {
      showToast('Digite o seu nome completo.');
      return;
    }

    await startEmailVerification(name, email, password);
    return;
  }

  const user = findAuthUser(email);
  if (!user) {
    showToast('Conta não encontrada. Crie uma conta primeiro.');
    setAuthMode('register');
    return;
  }

  if (!user.emailVerified) {
    showToast('Confirme o email antes de entrar.');
    setAuthMode('register');
    return;
  }

  if (user.isDemo) {
    if (password !== DEMO_ACCOUNT.password) {
      showToast('Senha incorreta.');
      return;
    }
  } else {
    const passwordHash = await hashPassword(password);
    if (user.passwordHash !== passwordHash) {
      showToast('Senha incorreta.');
      return;
    }
  }

  loginUser(user);
  showToast(`Login realizado com sucesso. Bem-vindo, ${user.name.split(' ')[0]}!`);
  navigate('home');
}

async function startEmailVerification(name, email, password) {
  const code = generateVerificationCode();
  const pending = {
    name,
    email,
    passwordHash: await hashPassword(password),
    code,
    expiresAt: Date.now() + 10 * 60 * 1000
  };

  sessionStorage.setItem(STORAGE_KEYS.pending, JSON.stringify(pending));
  showVerificationBox(pending);
  showToast('Código de verificação gerado.');
}

function showVerificationBox(pending) {
  const box = document.getElementById('email-verification-box');
  const emailLabel = document.getElementById('verification-email');
  const demoCode = document.getElementById('verification-demo-code');
  const codeInput = document.getElementById('verification-code');

  if (!box) return;

  box.style.display = 'block';
  if (emailLabel) emailLabel.textContent = pending.email;
  if (demoCode) {
    demoCode.innerHTML = `
      <span>Código demo:</span>
      <strong>${pending.code}</strong>
      <small>Num site real, este código deve ser enviado por email pelo servidor.</small>
    `;
  }
  if (codeInput) {
    codeInput.value = '';
    codeInput.focus();
  }
}

function getPendingVerification() {
  try {
    const value = sessionStorage.getItem(STORAGE_KEYS.pending);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    return null;
  }
}

function confirmEmailVerification() {
  const pending = getPendingVerification();
  const codeInput = document.getElementById('verification-code');
  const code = codeInput?.value.trim() || '';

  if (!pending) {
    showToast('Gere um novo código de verificação.');
    return;
  }

  if (Date.now() > pending.expiresAt) {
    sessionStorage.removeItem(STORAGE_KEYS.pending);
    showToast('Código expirado. Reenvie a verificação.');
    return;
  }

  if (code !== pending.code) {
    showToast('Código incorreto.');
    if (codeInput) codeInput.focus();
    return;
  }

  const user = {
    name: pending.name,
    email: pending.email,
    passwordHash: pending.passwordHash,
    emailVerified: true,
    createdAt: new Date().toISOString()
  };

  loginUser(user);
  sessionStorage.removeItem(STORAGE_KEYS.pending);

  const box = document.getElementById('email-verification-box');
  if (box) box.style.display = 'none';

  showToast('Email verificado e conta criada com sucesso.');
  navigate('home');
}

function resendVerificationCode() {
  const pending = getPendingVerification();

  if (!pending) {
    handleAuth();
    return;
  }

  pending.code = generateVerificationCode();
  pending.expiresAt = Date.now() + 10 * 60 * 1000;
  sessionStorage.setItem(STORAGE_KEYS.pending, JSON.stringify(pending));

  showVerificationBox(pending);
  showToast('Novo código de verificação gerado.');
}

function generateVerificationCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function hashPassword(password) {
  const text = String(password);

  if (window.crypto?.subtle && window.TextEncoder && location.protocol !== 'file:') {
    const encoded = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(hashBuffer))
      .map(byte => byte.toString(16).padStart(2, '0'))
      .join('');
  }

  let hash = 0;
  for (let index = 0; index < text.length; index += 1) {
    hash = ((hash << 5) - hash) + text.charCodeAt(index);
    hash |= 0;
  }

  return `demo-${Math.abs(hash)}`;
}

function findAuthUser(email) {
  const normalizedEmail = String(email || '').trim().toLowerCase();

  if (normalizedEmail === DEMO_ACCOUNT.email) {
    return { ...DEMO_ACCOUNT };
  }

  const storedUser = readJSON(STORAGE_KEYS.user, null);
  if (storedUser?.email === normalizedEmail) return storedUser;

  return null;
}

function loginUser(user) {
  const safeUser = {
    name: user.name,
    email: user.email,
    displayEmail: user.displayEmail || user.email,
    passwordHash: user.passwordHash || null,
    emailVerified: true,
    isDemo: Boolean(user.isDemo),
    createdAt: user.createdAt || new Date().toISOString()
  };

  writeJSON(STORAGE_KEYS.user, safeUser);
  localStorage.setItem(STORAGE_KEYS.session, 'true');
  updateAuthUI();
}

function getLoggedUser() {
  const logged = localStorage.getItem(STORAGE_KEYS.session) === 'true';
  if (!logged) return null;

  const user = readJSON(STORAGE_KEYS.user, null);
  return user?.emailVerified ? user : null;
}

function ensureAccountMenu() {
  const navLinks = document.querySelector('.nav-links');
  if (!navLinks || document.getElementById('account-menu')) return;

  const menu = document.createElement('div');
  menu.id = 'account-menu';
  menu.className = 'account-menu';
  menu.innerHTML = `
    <button type="button" class="account-menu-item" onclick="logout()">Deslogar</button>
  `;

  navLinks.appendChild(menu);

  document.addEventListener('click', event => {
    if (!event.target.closest('.nav-login-btn') && !event.target.closest('#account-menu')) {
      closeAccountMenu();
    }
  });
}

function toggleAccountMenu(event) {
  if (event) event.stopPropagation();

  if (!getLoggedUser()) {
    navigate('login');
    return;
  }

  ensureAccountMenu();

  const menu = document.getElementById('account-menu');
  if (menu) menu.classList.toggle('open');
}

function closeAccountMenu() {
  const menu = document.getElementById('account-menu');
  if (menu) menu.classList.remove('open');
}

function updateAuthUI() {
  const loginButton = document.querySelector('.nav-login-btn');
  const mobileLogin = document.querySelector('.mobile-link[data-page="login"]');
  const user = getLoggedUser();

  ensureAccountMenu();

  if (loginButton) {
    loginButton.textContent = user ? `Olá, ${user.name.split(' ')[0]} ▾` : 'Login';
    loginButton.onclick = user ? toggleAccountMenu : () => navigate('login');
    loginButton.title = user ? 'Abrir menu da conta' : 'Entrar ou criar conta';
  }

  if (!user) closeAccountMenu();

  if (mobileLogin) {
    mobileLogin.textContent = user ? `Deslogar (${user.name.split(' ')[0]})` : 'Login / Criar Conta';
    mobileLogin.onclick = user
      ? () => {
          logout();
          closeMenu();
        }
      : () => {
          navigate('login');
          closeMenu();
        };
  }
}

function logout() {
  closeAccountMenu();
  localStorage.removeItem(STORAGE_KEYS.session);
  updateAuthUI();
  showToast('Sessão encerrada.');
  navigate('home');
}

/* Utilidades */
function showToast(message) {
  const oldToast = document.querySelector('.toast');
  if (oldToast) oldToast.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;

  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function initMatrixCanvas() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;

  const context = canvas.getContext('2d');
  if (!context) return;

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  const characters = '010101<>/{}[]DEV CAT';
  const fontSize = 16;
  let columns = Math.floor(width / fontSize);
  let drops = Array.from({ length: columns }, () => 1);

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    columns = Math.floor(width / fontSize);
    drops = Array.from({ length: columns }, () => 1);
  }

  window.addEventListener('resize', resize);

  function draw() {
    context.fillStyle = 'rgba(6, 13, 26, 0.12)';
    context.fillRect(0, 0, width, height);
    context.fillStyle = '#00b4ff';
    context.font = `${fontSize}px monospace`;

    for (let index = 0; index < drops.length; index += 1) {
      const text = characters[Math.floor(Math.random() * characters.length)];
      context.fillText(text, index * fontSize, drops[index] * fontSize);

      if (drops[index] * fontSize > height && Math.random() > 0.975) {
        drops[index] = 0;
      }

      drops[index] += 1;
    }

    requestAnimationFrame(draw);
  }

  draw();
}

/* Funções globais usadas pelos onclick no HTML */
window.navigate = navigate;
window.toggleMenu = toggleMenu;
window.closeMenu = closeMenu;
window.setFilter = setFilter;
window.filterCourses = filterCourses;
window.homeSearch = homeSearch;
window.showCourseDetail = showCourseDetail;
window.addToCart = addToCart;
window.changeCartQty = changeCartQty;
window.removeFromCart = removeFromCart;
window.clearCart = clearCart;
window.openCart = openCart;
window.closeCart = closeCart;
window.checkoutCart = checkoutCart;
window.setAuthMode = setAuthMode;
window.togglePassword = togglePassword;
window.handleAuth = handleAuth;
window.confirmEmailVerification = confirmEmailVerification;
window.resendVerificationCode = resendVerificationCode;
