// 공통: 기준일 · 로그인 상태 · 등록 데이터 (서버 없음, 각자 브라우저 안에만 저장)
const PER_PAGE = 8;
const KEY_LIST = 'kn_practice_restaurants';
const KEY_LOGIN = 'kn_practice_login';
const ADMIN_ID = 'kitchen_admin';
const ADMIN_PW = 'practice1215';

// 기준일: 실제 오늘(한국 시간). 리허설 때는 주소 뒤에 ?today=2026-12-16 처럼 붙여 바꿀 수 있다.
function today() {
  const q = new URLSearchParams(location.search).get('today');
  if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) sessionStorage.setItem('kn_today', q);
  const saved = sessionStorage.getItem('kn_today');
  if (saved) return saved;
  return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
}
function visibleNotices() {
  const t = today();
  return NOTICES.filter(n => !n.show || n.show <= t).sort((a, b) => b.posted.localeCompare(a.posted) || b.id - a.id);
}

function isLoggedIn() { return sessionStorage.getItem(KEY_LOGIN) === '1'; }
function requireLogin() { if (!isLoggedIn()) location.replace('login.html?next=' + encodeURIComponent(location.pathname.split('/').pop())); }
function logout() { sessionStorage.removeItem(KEY_LOGIN); location.href = 'login.html'; }

function addedRestaurants() { try { return JSON.parse(localStorage.getItem(KEY_LIST) || '[]'); } catch (e) { return []; } }
function allRestaurants() { return SEED_RESTAURANTS.concat(addedRestaurants()); }
function saveRestaurant(r) { const l = addedRestaurants(); l.push(r); localStorage.setItem(KEY_LIST, JSON.stringify(l)); }
function resetRestaurants() { localStorage.removeItem(KEY_LIST); }

function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

// 머리 · 꼬리
function header(active) {
  const admin = active === 'admin' || active === 'list';
  document.write(`
  <div class="banner">교육용 가상 사이트입니다. 실제 기관 · 실제 공고가 아닙니다. (AI Agent 실무 응용 2차 실습 ⑨)</div>
  <header class="top"><div class="wrap">
    <a class="brand" href="index.html">창업지원 알림판</a>
    <nav>
      <a href="index.html" class="${active === 'notice' ? 'on' : ''}">공고 목록</a>
      <a href="admin.html" class="${active === 'admin' ? 'on' : ''}">식당 등록</a>
      <a href="list.html" class="${active === 'list' ? 'on' : ''}">등록 목록</a>
      ${admin && isLoggedIn() ? '<a href="#" onclick="logout();return false;">로그아웃</a>' : ''}
    </nav>
  </div></header>`);
}
