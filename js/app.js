// ============= Social Orbit BD App v3 - Orders + Manual Payment Flow =============
// LocalStorage-based. Admin auto-seeded: admin@socialorbitbd.com / admin123

const KEYS = {
  USERS: 'sobd_users',
  SESSION: 'sobd_session',
  PENDING: 'sobd_pending_payments',
  ORDERS: 'sobd_pending_orders'
};

// ===== Service catalog (used by services.html for price calc and order form) =====
const SERVICES = [
  // Facebook
  { id: 'fb_page_followers', platform: 'Facebook', name: 'Facebook Followers (বাংলাদেশি রিয়েল)', rate: 300, min: 500, max: 100000, delivery: '০–30 ঘণ্টা' },
   { id: 'fb_page_global_followers', platform: 'Facebook', name: 'Facebook Followers (Global)', rate: 99, min: 100, max: 100000, delivery: '০–0.5 ঘণ্টা' },
  { id: 'fb_page_likes', platform: 'Facebook', name: 'Facebook Page Likes (HQ)', rate: 150, min: 500, max: 100000, delivery: 'ইনস্ট্যান্ট' },
   { id: 'fb_page_reviews', platform: 'Facebook', name: 'Facebook Page Reviews(Bangladeshi ID)', rate: 7000, min: 10, max: 500, delivery: '0-5 ঘণ্টা' },
  { id: 'fb_post_react', platform: 'Facebook', name: 'Facebook Post Reactions (Like)', rate: 200, min: 100, max: 100000, delivery: '0–0.5 ঘণ্টা' },
  { id: 'fb_post_react', platform: 'Facebook', name: 'Facebook Post Reactions (Love)', rate: 200, min: 100, max: 100000, delivery: '0–0.5 ঘণ্টা' },
  { id: 'fb_post_react', platform: 'Facebook', name: 'Facebook Post Reactions (Care)', rate: 200, min: 100, max: 100000, delivery: '0–0.5 ঘণ্টা' },
  { id: 'fb_post_react', platform: 'Facebook', name: 'Facebook Post Reactions (Haha)', rate: 200, min: 100, max: 100000, delivery: '0–0.5 ঘণ্টা' },
  { id: 'fb_post_react', platform: 'Facebook', name: 'Facebook Post Reactions (Wow)', rate: 200, min: 100, max: 100000, delivery: '0–0.5 ঘণ্টা' },
  { id: 'fb_post_react', platform: 'Facebook', name: 'Facebook Post Reactions (Sad)', rate: 200, min: 100, max: 100000, delivery: '0–0.5ঘণ্টা' },
  { id: 'fb_post_share', platform: 'Facebook', name: 'Facebook Post Shares', rate: 250, min: 100, max: 100000, delivery: '0–1 ঘণ্টা' },
  { id: 'fb_video_views', platform: 'Facebook', name: 'Facebook Video Views (Monetized)', rate: 50, min: 1000, max: 300000, delivery: 'ইনস্ট্যান্ট' },
  { id: 'fb_story_views', platform: 'Facebook', name: 'Facebook Story Views', rate: 99, min: 1000, max: 30000, delivery: 'ইনস্ট্যান্ট' },
  { id: 'fb_story_react', platform: 'Facebook', name: 'Facebook Story Reactions', rate: 250, min: 100, max: 100000, delivery: '0–0.5 ঘণ্টা' },
  { id: 'fb_custom_comment', platform: 'Facebook', name: 'Emoji Comments', rate: 500, min: 10, max: 2000, delivery: '2–6 ঘণ্টা' },
   { id: 'fb_custom_comment', platform: 'Facebook', name: 'Custom Comments', rate: 1000, min: 10, max: 2000, delivery: '2–6 ঘণ্টা' },
    { id: 'fb_custom_comment', platform: 'Facebook', name: 'Custom Unique Comments', rate: 1500, min: 10, max: 2000, delivery: '2–6 ঘণ্টা' },
  { id: 'fb_group_member', platform: 'Facebook', name: 'Facebook Group Members', rate: 250, min: 100, max: 20000, delivery: '1–2 ঘণ্টা' },
  // Instagram
  { id: 'ig_followers', platform: 'Instagram', name: 'Instagram Followers (HQ রিয়েল লুকিং)', rate: 180, min: 100, max: 50000, delivery: '০–0.5ঘণ্টা' },
   { id: 'ig_followers', platform: 'Instagram', name: 'Instagram Followers (HQ রিয়েল Bangladeshi)', rate: 300, min: 1000, max: 5000, delivery: '০–24ঘণ্টা' },
  { id: 'ig_post_likes', platform: 'Instagram', name: 'Instagram Post Likes (HQ)', rate: 100, min: 100, max: 20000, delivery: 'ইনস্ট্যান্ট' },
  { id: 'ig_reel_views', platform: 'Instagram', name: 'Instagram Reel Views', rate: 50, min: 100000, max: 1000000, delivery: 'ইনস্ট্যান্ট' },
  { id: 'ig_story_views', platform: 'Instagram', name: 'Instagram Story Views', rate: 80, min: 1000, max: 200000, delivery: 'ইনস্ট্যান্ট' },
  { id: 'ig_story_likes', platform: 'Instagram', name: 'Instagram Story Likes', rate: 150, min: 100, max: 20000, delivery: 'ইনস্ট্যান্ট' },
  { id: 'ig_post_save', platform: 'Instagram', name: 'Instagram post Save', rate: 150, min: 100, max: 10000, delivery: '1–2 ঘণ্টা' },
   { id: 'ig_post_shares', platform: 'Instagram', name: 'Instagram post Share', rate: 150, min: 100, max: 10000, delivery: '1–2 ঘণ্টা' },
 { id: 'ig_post_repost', platform: 'Instagram', name: 'Instagram Repost', rate: 300, min: 100, max: 10000, delivery: '1–2 ঘণ্টা' },
  { id: 'ig_Emoji_comments', platform: 'Instagram', name: 'Instagram Emoji Comments', rate: 500, min: 50, max: 10000, delivery: '1–10ঘণ্টা' },
   { id: 'ig_custom_comment', platform: 'Instagram', name: 'Instagram Custom Comment', rate: 700, min: 50, max: 10000, delivery: '1–10 ঘণ্টা' },
  // YouTube
  { id: 'yt_subscribers', platform: 'YouTube', name: 'YouTube subscriber (Real)', rate: 700, min: 200, max: 10000, delivery: '2–24ঘণ্টা' },
  { id: 'yt_video_views', platform: 'YouTube', name: 'YouTube video views (HQ রিয়েল)', rate: 150, min: 1000, max: 150000, delivery: '1–2 ঘণ্টা' },
  { id: 'yt_likes', platform: 'YouTube', name: 'YouTube Likes (HQ)', rate: 350, min: 100, max: 10000, delivery: 'ইনস্ট্যান্ট' },
  { id: 'yt_watch_time', platform: 'YouTube', name: 'YouTube Watch Time (1000 hours)', rate: 3000, min: 100, max: 5000, delivery: '2–3 days' },
  { id: 'yt_custom_comment', platform: 'YouTube', name: 'YouTube Custom Comment', rate: 1500, min: 100, max: 5000, delivery: '2–12 ঘণ্টা' },
  // TikTok
  { id: 'tt_followers', platform: 'TikTok', name: 'TikTok Follow', rate: 350, min: 1000, max: 5000, delivery: '০–24 ঘণ্টা' },
  { id: 'tt_video_views', platform: 'TikTok', name: 'TikTok Video Views', rate: 50, min: 1000, max: 1000000, delivery: 'ইনস্ট্যান্ট' },
  { id: 'tt_likes', platform: 'TikTok', name: 'TikTok Likes', rate: 200, min: 100, max: 20000, delivery: 'ইনস্ট্যান্ট' },
  { id: 'tt_shares', platform: 'TikTok', name: 'TikTok Shares', rate: 250, min: 100, max: 10000, delivery: '1–2 ঘণ্টা' },
  { id: 'tt_custom_comment', platform: 'TikTok', name: 'TikTok Custom Comment', rate: 1500, min: 100, max: 10000, delivery: '6–12 ঘণ্টা' }

];

function findService(id) { return SERVICES.find(s => s.id === id); }

function hashPassword(pwd){
  let h = 0;
  for (let i = 0; i < pwd.length; i++) {
    h = ((h << 5) - h) + pwd.charCodeAt(i);
    h |= 0;
  }
  return 'h_' + Math.abs(h);
}

const getUsers = () => JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
const saveUsers = (u) => localStorage.setItem(KEYS.USERS, JSON.stringify(u));
const getSession = () => JSON.parse(localStorage.getItem(KEYS.SESSION) || 'null');
const setSession = (s) => localStorage.setItem(KEYS.SESSION, JSON.stringify(s));
const clearSession = () => localStorage.removeItem(KEYS.SESSION);

const getPendingPayments = () => JSON.parse(localStorage.getItem(KEYS.PENDING) || '[]');
const savePendingPayments = (p) => localStorage.setItem(KEYS.PENDING, JSON.stringify(p));

const getOrders = () => JSON.parse(localStorage.getItem(KEYS.ORDERS) || '[]');
const saveOrders = (o) => localStorage.setItem(KEYS.ORDERS, JSON.stringify(o));

// Auto-seed admin account
function seedAdmin() {
  const users = getUsers();
  if (!users.find(u => u.role === 'admin')) {
    users.push({
      id: 'u_admin',
      name: 'Admin',
      email: 'admin@socialorbitbd.com',
      phone: '+8801627968107',
      password: hashPassword('admin1971'),
      role: 'admin',
      balance: 0,
      createdAt: new Date().toISOString(),
      orders: [],
      deposits: []
    });
    saveUsers(users);
  }
}

function signup(name, email, phone, password) {
  const users = getUsers();
  if (users.find(u => u.email === email)) return { ok: false, msg: 'এই ইমেইল দিয়ে আগেই একাউন্ট আছে!' };
  const u = {
    id: 'u_' + Date.now(),
    name, email, phone,
    password: hashPassword(password),
    role: 'user',
    balance: 10,
    createdAt: new Date().toISOString(),
    orders: [], deposits: []
  };
  users.push(u); saveUsers(users);
  setSession({ id: u.id, name: u.name, email: u.email, role: u.role });
  return { ok: true, user: u };
}

function login(email, password) {
  const users = getUsers();
  const u = users.find(x => x.email === email && x.password === hashPassword(password));
  if (!u) return { ok: false, msg: 'ইমেইল বা পাসওয়ার্ড ভুল!' };
  setSession({ id: u.id, name: u.name, email: u.email, role: u.role || 'user' });
  return { ok: true, user: u };
}

function currentUser() {
  const s = getSession();
  if (!s) return null;
  return getUsers().find(u => u.id === s.id) || null;
}

function updateUser(user) {
  const users = getUsers();
  const i = users.findIndex(u => u.id === user.id);
  if (i >= 0) {
    users[i] = user;
    saveUsers(users);
  }
  const sess = getSession();
  if (sess && sess.id === user.id) {
    sess.name = user.name; sess.email = user.email; sess.role = user.role;
    setSession(sess);
  }
}

function logout() {
  clearSession();
  window.location.href = 'index.html';
}

// ===== Order logic =====
// Calculate price for a service+quantity
function calcPrice(serviceId, quantity) {
  const s = findService(serviceId);
  if (!s) return { ok: false, msg: 'সার্ভিস পাওয়া যায়নি' };
  const qty = parseInt(quantity, 10);
  if (!qty || qty <= 0) return { ok: false, msg: 'সঠিক পরিমাণ দিন' };
  if (qty < s.min) return { ok: false, msg: 'মিনিমাম ' + s.min + ' হতে হবে' };
  if (qty > s.max) return { ok: false, msg: 'ম্যাক্সিমাম ' + s.max + ' পর্যন্ত' };
  // rate is per 1000 units
  const total = (qty / 1000) * s.rate;
  return { ok: true, total: total, qty: qty, service: s };
}

// Submit order → saves to pending queue, ALSO adds to user.orders so dashboard shows it immediately
function submitOrder(user, serviceId, link, quantity) {
  const calc = calcPrice(serviceId, quantity);
  if (!calc.ok) return calc;
  if (!link || !/^https?:\/\//i.test(link)) {
    return { ok: false, msg: 'একটি সঠিক লিংক দিন (http/https দিয়ে শুরু)' };
  }
  if ((user.balance || 0) < calc.total) {
    return { ok: false, msg: 'আপনার ব্যালেন্সে পর্যাপ্ত টাকা নেই। দরকার: ৳' + calc.total + ', আছে: ৳' + (user.balance || 0) };
  }

  const order = {
    id: 'ord_' + Date.now(),
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    serviceId: serviceId,
    serviceName: calc.service.name,
    platform: calc.service.platform,
    rate: calc.service.rate,
    link: link,
    quantity: calc.qty,
    total: Math.round(calc.total * 100) / 100,
    delivery: calc.service.delivery,
    status: 'pending',              // pending → in_progress → completed | rejected
    submittedAt: new Date().toISOString(),
    processedAt: null,
    completedAt: null,
    processedBy: null,
    completionNote: null
  };

  // Save to global pending order queue (admin will see & complete)
  const all = getOrders();
  all.unshift(order);
  saveOrders(all);

  // Deduct balance
  user.balance = (user.balance || 0) - order.total;
  // Also attach to user.orders history
  user.orders = user.orders || [];
  user.orders.unshift({
    orderId: order.id,
    service: order.serviceName,
    platform: order.platform,
    link: order.link,
    quantity: order.quantity,
    total: order.total,
    status: order.status,
    date: order.submittedAt
  });
  updateUser(user);
  return { ok: true, order: order, newBalance: user.balance };
}

// Admin starts work
function startOrder(orderId) {
  const all = getOrders();
  const idx = all.findIndex(o => o.id === orderId);
  if (idx < 0) return { ok: false, msg: 'অর্ডার পাওয়া যায়নি' };
  if (all[idx].status !== 'pending') return { ok: false, msg: 'ইতোমধ্যে প্রসেস করা হচ্ছে' };
  const session = getSession();
  all[idx].status = 'in_progress';
  all[idx].processedAt = new Date().toISOString();
  all[idx].processedBy = session ? session.id : null;
  saveOrders(all);
  // Reflect in user.orders history
  const users = getUsers();
  const u = users.find(x => x.id === all[idx].userId);
  if (u && u.orders) {
    const o = u.orders.find(x => x.orderId === orderId);
    if (o) o.status = 'in_progress';
    saveUsers(users);
  }
  return { ok: true, order: all[idx] };
}

// Admin marks order complete (after delivering to client)
function completeOrder(orderId, note) {
  const all = getOrders();
  const idx = all.findIndex(o => o.id === orderId);
  if (idx < 0) return { ok: false, msg: 'অর্ডার পাওয়া যায়নি' };
  if (all[idx].status === 'completed') return { ok: false, msg: 'ইতোমধ্যে সম্পন্ন' };
  if (all[idx].status === 'rejected') return { ok: false, msg: 'রিজেক্ট করা অর্ডার সম্পন্ন করা যাবে না' };
  const session = getSession();
  all[idx].status = 'completed';
  all[idx].completedAt = new Date().toISOString();
  all[idx].processedBy = session ? session.id : null;
  all[idx].completionNote = note || ('অ্যাডমিন ' + (session ? session.name : '') + ' সম্পন্ন করেছে');
  saveOrders(all);
  // Reflect in user.orders history
  const users = getUsers();
  const u = users.find(x => x.id === all[idx].userId);
  if (u && u.orders) {
    const o = u.orders.find(x => x.orderId === orderId);
    if (o) o.status = 'completed';
    saveUsers(users);
  }
  return { ok: true, order: all[idx] };
}

// Admin rejects order & refunds balance
function rejectOrder(orderId, note) {
  const all = getOrders();
  const idx = all.findIndex(o => o.id === orderId);
  if (idx < 0) return { ok: false, msg: 'অর্ডার পাওয়া যায়নি' };
  if (all[idx].status === 'completed') return { ok: false, msg: 'সম্পন্ন অর্ডার রিজেক্ট করা যাবে না' };
  if (all[idx].status === 'rejected') return { ok: false, msg: 'ইতোমধ্যে রিজেক্ট করা হয়েছে' };
  const session = getSession();
  // Refund
  const users = getUsers();
  const uIdx = users.findIndex(x => x.id === all[idx].userId);
  if (uIdx >= 0) {
    users[uIdx].balance = (users[uIdx].balance || 0) + all[idx].total;
    if (users[uIdx].orders) {
      const o = users[uIdx].orders.find(x => x.orderId === orderId);
      if (o) o.status = 'rejected';
    }
    saveUsers(users);
  }
  all[idx].status = 'rejected';
  all[idx].processedAt = new Date().toISOString();
  all[idx].processedBy = session ? session.id : null;
  all[idx].completionNote = note || 'অ্যাডমিন রিজেক্ট করেছে — টাকা ফেরত দেওয়া হয়েছে';
  saveOrders(all);
  return { ok: true, order: all[idx] };
}

function deleteOrder(orderId) {
  const all = getOrders().filter(o => o.id !== orderId);
  saveOrders(all);
}

function getUserOrdersFromQueue(userId) {
  return getOrders().filter(o => o.userId === userId);
}

// ===== Payment logic (unchanged from v2) =====
function submitPayment(user, method, amount, trxId, senderNumber) {
  const payment = {
    id: 'pay_' + Date.now(),
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    method: method,
    amount: parseFloat(amount),
    trxId: trxId,
    senderNumber: senderNumber,
    status: 'pending',
    submittedAt: new Date().toISOString(),
    processedAt: null,
    processedBy: null
  };
  const all = getPendingPayments();
  all.unshift(payment);
  savePendingPayments(all);
  return payment;
}

function approvePayment(paymentId) {
  const all = getPendingPayments();
  const idx = all.findIndex(p => p.id === paymentId);
  if (idx < 0) return { ok: false, msg: 'পেমেন্ট পাওয়া যায়নি' };
  if (all[idx].status !== 'pending') return { ok: false, msg: 'ইতোমধ্যে প্রসেস করা হয়েছে' };

  const p = all[idx];
  const session = getSession();
  const users = getUsers();
  const userIdx = users.findIndex(u => u.id === p.userId);
  if (userIdx < 0) return { ok: false, msg: 'ইউজার পাওয়া যায়নি' };

  users[userIdx].balance = (users[userIdx].balance || 0) + p.amount;
  users[userIdx].deposits = users[userIdx].deposits || [];
  users[userIdx].deposits.unshift({
    amount: p.amount,
    method: p.method,
    trxId: p.trxId,
    status: 'completed',
    date: new Date().toISOString()
  });
  saveUsers(users);

  all[idx].status = 'approved';
  all[idx].processedAt = new Date().toISOString();
  all[idx].processedBy = session ? session.id : null;
  savePendingPayments(all);

  if (session && session.id === users[userIdx].id) {
    session.balance = users[userIdx].balance;
    setSession(session);
  }
  return { ok: true, payment: all[idx] };
}

function rejectPayment(paymentId) {
  const all = getPendingPayments();
  const idx = all.findIndex(p => p.id === paymentId);
  if (idx < 0) return { ok: false, msg: 'পেমেন্ট পাওয়া যায়নি' };
  if (all[idx].status !== 'pending') return { ok: false, msg: 'ইতোমধ্যে প্রসেস করা হয়েছে' };
  const session = getSession();
  all[idx].status = 'rejected';
  all[idx].processedAt = new Date().toISOString();
  all[idx].processedBy = session ? session.id : null;
  savePendingPayments(all);
  return { ok: true, payment: all[idx] };
}

function deletePayment(paymentId) {
  const all = getPendingPayments();
  const filtered = all.filter(p => p.id !== paymentId);
  savePendingPayments(filtered);
}

function getUserPayments(userId) {
  return getPendingPayments().filter(p => p.userId === userId);
}

function requireAuth() {
  const u = currentUser();
  if (!u) {
    alert('অনুগ্রহ করে প্রথমে লগইন করুন!');
    window.location.href = 'login.html';
    return null;
  }
  return u;
}

function requireAdmin() {
  const u = currentUser();
  if (!u) { window.location.href = 'login.html'; return null; }
  if (u.role !== 'admin') {
    alert('এই পেজ শুধুমাত্র অ্যাডমিনের জন্য!');
    window.location.href = 'dashboard.html';
    return null;
  }
  return u;
}

function renderNavAuth() {
  const session = getSession();
  const box = document.querySelector('.auth-box');
  if (!box) return;

  if (session) {
    const isAdmin = session.role === 'admin';
    box.innerHTML = `<div class="nav-user">
        <span style="${isAdmin ? 'background:var(--accent);color:var(--dark)' : ''}">${isAdmin ? '👑' : '👤'} ${session.name}</span>
        <a href="#" onclick="logout();return false;">Logout</a>
      </div>`;
  } else {
    box.innerHTML = `<a href="login.html" class="nav-cta">Login</a>
      <a href="signup.html" class="nav-cta accent">Sign Up</a>`;
  }

  if (session && session.role === 'admin') {
    const navLinks = document.getElementById('navLinks');
    if (navLinks && !navLinks.querySelector('a[href="admin.html"]')) {
      const li = document.createElement('li');
      li.innerHTML = '<a href="admin.html" style="color:#EAB308;font-weight:800">👑 Admin</a>';
      const dashLink = navLinks.querySelector('a[href="dashboard.html"]');
      if (dashLink && dashLink.parentElement) {
        navLinks.insertBefore(li, dashLink.parentElement.nextSibling);
      } else {
        navLinks.appendChild(li);
      }
    }
  }
}

function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
}

function setupPricingTabs() {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });
}

// ===== Order Form: build dropdowns, auto price calc, submit =====
function setupOrderForm() {
  const container = document.getElementById('orderFormContainer');
  if (!container) return;

  const user = currentUser();
  if (!user) {
    container.innerHTML = '<div class="alert alert-info">📦 অর্ডার করতে <a href="login.html" style="color:var(--primary);font-weight:700">লগইন</a> করুন অথবা <a href="signup.html" style="color:var(--primary);font-weight:700">সাইন আপ</a> করুন।</div>';
    return;
  }

  const platforms = [...new Set(SERVICES.map(s => s.platform))];
  const optionPlatforms = platforms.map(p => `<option value="${p}">${p}</option>`).join('');

  container.innerHTML = `
    <div class="order-form">
      <h3 style="color:var(--primary);margin-bottom:6px">🚀 নতুন অর্ডার করুন</h3>
      <p style="color:var(--gray);font-size:13px;margin-bottom:18px">প্ল্যাটফর্ম ও সার্ভিস বাছাই করুন → পরিমাণ লিখুন → দাম অটো হিসাব হবে → লিংক দিন → Submit।</p>
      <div id="orderAlert"></div>
      <div class="form-grid">
        <div class="form-group">
          <label>📱 প্ল্যাটফর্ম *</label>
          <select id="ofPlatform" onchange="onPlatformChange()">
            <option value="">-- বাছাই করুন --</option>
            ${optionPlatforms}
          </select>
        </div>
        <div class="form-group">
          <label>🛠 সার্ভিস *</label>
          <select id="ofService" onchange="onServiceChange()">
            <option value="">-- প্রথমে প্ল্যাটফর্ম বাছাই করুন --</option>
          </select>
        </div>
        <div class="form-group">
          <label>🔗 প্রোফাইল/পোস্ট লিংক *</label>
          <input type="url" id="ofLink" placeholder="https://facebook.com/yourpage" required>
        </div>
        <div class="form-group">
          <label>🔢 পরিমাণ (Quantity) *</label>
          <input type="number" id="ofQty" placeholder="যেমন: 1000" min="1" oninput="onQtyChange()">
        </div>
      </div>
      <div class="price-box" id="priceBox" style="display:none">
        <div class="price-row"><span>ন্যূনতম পরিমাণ:</span><b id="pbMin">-</b></div>
        <div class="price-row"><span>সর্বোচ্চ পরিমাণ:</span><b id="pbMax">-</b></div>
        <div class="price-row"><span>প্রতি ১০০০ রেট:</span><b id="pbRate">-</b></div>
        <div class="price-row"><span>ডেলিভারি:</span><b id="pbDelivery">-</b></div>
        <div class="price-total"><span>💰 মোট মূল্য:</span><b id="pbTotal" style="color:var(--accent-dark);font-size:28px">৳ ০</b></div>
      </div>
      <button id="ofSubmit" class="submit-btn" onclick="submitOrderForm()" disabled>📦 অর্ডার সাবমিট করুন</button>
      <div style="margin-top:14px;font-size:13px;color:var(--gray)">💼 আপনার বর্তমান ব্যালেন্স: <b style="color:var(--success)" id="ofBalance">৳ ${(user.balance || 0).toLocaleString('en-IN')}</b></div>
    </div>
  `;
}

function onPlatformChange() {
  const p = document.getElementById('ofPlatform').value;
  const svcSelect = document.getElementById('ofService');
  if (!p) {
    svcSelect.innerHTML = '<option value="">-- প্রথমে প্ল্যাটফর্ম বাছাই করুন --</option>';
    return;
  }
  const filtered = SERVICES.filter(s => s.platform === p);
  svcSelect.innerHTML = '<option value="">-- সার্ভিস বাছাই করুন --</option>' +
    filtered.map(s => `<option value="${s.id}">${s.name} (৳${s.rate}/১০০০)</option>`).join('');
  onServiceChange();
}

function onServiceChange() {
  const sid = document.getElementById('ofService').value;
  const box = document.getElementById('priceBox');
  if (!sid) { box.style.display = 'none'; document.getElementById('ofSubmit').disabled = true; return; }
  const s = findService(sid);
  if (!s) return;
  box.style.display = 'block';
  document.getElementById('pbMin').textContent = s.min.toLocaleString('en-IN');
  document.getElementById('pbMax').textContent = s.max.toLocaleString('en-IN');
  document.getElementById('pbRate').textContent = '৳ ' + s.rate;
  document.getElementById('pbDelivery').textContent = s.delivery;
  onQtyChange();
}

function onQtyChange() {
  const sid = document.getElementById('ofService').value;
  const qty = document.getElementById('ofQty').value;
  const totalEl = document.getElementById('pbTotal');
  const submitBtn = document.getElementById('ofSubmit');
  if (!sid || !qty) { totalEl.textContent = '৳ ০'; submitBtn.disabled = true; return; }
  const calc = calcPrice(sid, qty);
  if (!calc.ok) {
    totalEl.innerHTML = '<span style="color:var(--danger);font-size:14px">⚠ ' + calc.msg + '</span>';
    submitBtn.disabled = true; return;
  }
  totalEl.textContent = '৳ ' + calc.total.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  // Disable if insufficient balance
  const u = currentUser();
  if (u && (u.balance || 0) < calc.total) {
    submitBtn.disabled = true;
    submitBtn.textContent = '❌ অপর্যাপ্ত ব্যালেন্স — অ্যাড ফান্ড করুন';
  } else {
    submitBtn.disabled = false;
    submitBtn.textContent = '📦 অর্ডার সাবমিট করুন (৳' + calc.total.toFixed(2) + ')';
  }
}

function submitOrderForm() {
  const user = requireAuth();
  if (!user) return;
  const sid = document.getElementById('ofService').value;
  const link = document.getElementById('ofLink').value.trim();
  const qty = document.getElementById('ofQty').value;
  const box = document.getElementById('orderAlert');
  if (!sid) { box.innerHTML = '<div class="alert alert-error">❌ সার্ভিস বাছাই করুন</div>'; return; }
  if (!link) { box.innerHTML = '<div class="alert alert-error">❌ লিংক দিন</div>'; return; }
  if (!qty) { box.innerHTML = '<div class="alert alert-error">❌ পরিমাণ দিন</div>'; return; }
  const result = submitOrder(user, sid, link, qty);
  if (!result.ok) {
    box.innerHTML = '<div class="alert alert-error">❌ ' + result.msg + '</div>';
    return;
  }
  box.innerHTML = '<div class="alert alert-success">✅ অর্ডার সফলভাবে সাবমিট হয়েছে! অ্যাডমিন শীঘ্রই প্রসেস করবে। আইডি: <b>' + result.order.id + '</b></div>';
  // Refresh fresh user from storage (balance deducted)
  const freshUser = currentUser();
  document.getElementById('ofBalance').textContent = '৳ ' + (freshUser.balance || 0).toLocaleString('en-IN');
  // Reset form fields (but keep platform/service choice for repeat order)
  document.getElementById('ofLink').value = '';
  document.getElementById('ofQty').value = '';
  document.getElementById('pbTotal').textContent = '৳ ০';
  document.getElementById('ofSubmit').disabled = true;
  document.getElementById('ofSubmit').textContent = '📦 অর্ডার সাবমিট করুন';
  // Optionally redirect to dashboard
  setTimeout(() => { window.location.href = 'dashboard.html'; }, 1800);
}

document.addEventListener('DOMContentLoaded', () => {
  seedAdmin();
  renderNavAuth();
  setActiveNav();
  setupPricingTabs();
  setupOrderForm();
});
