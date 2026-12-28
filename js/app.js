import { countries, countryOrder } from '../data/countries.js';
import { schools } from '../data/schools.js';
import { news } from '../data/content.js';
import { regions, budgets } from '../data/site.js';
import { esc, consult, consultFields, link, pageIntro } from './ui.js';
import { homePage, boardRows } from './home.js';
import { countriesPage, countryPage, schoolsPage, schoolPage, scholarshipsPage, awardResults, eventsPage, newsPage, articlePage, resultsPage, aboutPage, contactPage, finderPage, hollandPage, searchPage } from './pages.js';
import { renderQuiz, quizClick } from './holland.js';

const main = document.querySelector('main');
const header = document.querySelector('.header');
const consultDialog = document.querySelector('#consult-dialog');
const consultForm = document.querySelector('#consult-form');
const searchDialog = document.querySelector('#search-dialog');
const expertDialog = document.querySelector('#expert-dialog');
const menu = document.querySelector('.menu-toggle');
const countryGroup = document.querySelector('.nav-group');
const homeTitle = 'Du học Hằng Lương: chọn ngành, chọn trường, học bổng và visa';

document.querySelector('#country-panel').innerHTML = regions.map((region) => `<div${region.items.length > 5 ? ' class="wide"' : ''}><h3>${esc(region.name)}</h3><ul>${region.items.map(([name, key]) => `<li>${key
  ? `<a href="#/quoc-gia/${key}">Du học ${esc(name)}</a>`
  : `<button type="button" class="link-button" data-consult data-country="khac" data-context="Du học ${esc(name)}">Du học ${esc(name)}</button>`}</li>`).join('')}</ul></div>`).join('')
  + '<p class="nav-panel-foot">Nước chưa có cẩm nang riêng sẽ mở form đặt lịch tư vấn. <a href="#/quoc-gia">Xem tất cả quốc gia</a></p>';
consultForm.insertAdjacentHTML('afterbegin', consultFields());

const routes = {
  'quoc-gia': (id) => (id ? Object.hasOwn(countries, id) && countryPage(id) : countriesPage()),
  'truong-hoc': (id) => !id && schoolsPage(),
  truong: (id) => Object.hasOwn(schools, id || '') && schoolPage(id),
  'hoc-bong': (id, params) => !id && scholarshipsPage(params),
  'hoi-thao': (id) => !id && eventsPage(),
  'tin-du-hoc': (id) => (id ? news.some((item) => item.id === id) && articlePage(news.find((item) => item.id === id)) : newsPage()),
  'ket-qua-visa': (id) => !id && resultsPage(),
  'gioi-thieu': (id) => !id && aboutPage(),
  'lien-he': (id) => !id && contactPage(),
  'tim-khoa-hoc': (id, params) => !id && finderPage(params),
  'huong-nghiep': (id) => !id && hollandPage(),
  'tim-kiem': (id, params) => !id && searchPage(params.get('q') || ''),
};
const navRoute = { truong: 'truong-hoc', 'tim-khoa-hoc': 'truong-hoc' };

const motion = 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.toggle('motion', motion);
const wipeTargets = '.wall > li, .shot, .about-video';
const upTargets = '.section:not(.reels, .students) .head, .rail-section .shell > h2, :is(.reels, .students) .head > *, .bento > li, .split-head > :not(.side-video), .video, .riasec > li, .timeline > li, .ledger > li, .ledger > div, .columns > *, .stories > li, .partner-list > li, .news-feature, .news-cards > li, .faq > details, .form-panel, .aside-box, .data, .filters, .checks > li, .motto, .group-head, .section-foot, .closing > *, .holland > div > :is(h2, .lede, .button), .process-layout > div > :is(h2, .lede), .contact > div > :is(h2, .lede, .hours), .creed > div > :is(h2, .lede)';
const ruleTargets = '.ledger, .faq, .columns, .riasec, .partner-list, .board-rows, .closing';
const observer = motion && new IntersectionObserver((entries) => {
  let order = 0;
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const item = entry.target;
    observer.unobserve(item);
    if (!item.dataset.rv) {
      item.classList.add('in');
      continue;
    }
    const delay = Math.min(order++, 8) * 70;
    item.style.setProperty('--rv-delay', `${delay}ms`);
    item.classList.add('in');
    setTimeout(() => {
      item.removeAttribute('data-rv');
      item.classList.remove('in');
      item.style.removeProperty('--rv-delay');
    }, delay + 1100);
  }
}, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

function watchMotion() {
  if (!motion) return;
  for (const [selector, kind] of [[wipeTargets, 'wipe'], [upTargets, 'up'], ['.reels-rail', 'cards']]) {
    for (const item of main.querySelectorAll(selector)) {
      if (item.dataset.rv) continue;
      item.dataset.rv = kind;
      observer.observe(item);
    }
  }
  for (const item of main.querySelectorAll(ruleTargets)) {
    item.dataset.rule = '';
    observer.observe(item);
  }
}

function render() {
  const [pathname, query] = location.hash.slice(1).split('?');
  const [page, id] = pathname.split('/').filter(Boolean).map(decodeURIComponent);
  const params = new URLSearchParams(query);
  const content = page ? (Object.hasOwn(routes, page) && routes[page](id, params)) : homePage();
  document.body.classList.toggle('is-home', !page);
  main.innerHTML = content || `${pageIntro('Trang chưa có', 'Đường dẫn này không khớp trang nào của website. Bạn có thể tìm nội dung khác hoặc quay lại trang chủ.')}<section class="section"><div class="shell intro-actions">${link('Về trang chủ', '#/', 'button ink')}<button type="button" class="link-button" data-search>Tìm trên website</button></div></section>`;
  document.title = page ? `${main.querySelector('h1').textContent} | Du học Hằng Lương` : homeTitle;
  const active = `#/${navRoute[page] || page}`;
  document.querySelectorAll('.nav > a, .nav-group > a').forEach((item) => {
    if (item.getAttribute('href') === active) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
  toggleMenu(false);
  updateHeader();
  updateMatcher();
  updateRail();
  pinSteps();
  renderQuiz();
  watchMotion();
  return params;
}

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 24);
}

function toggleMenu(expanded) {
  menu.setAttribute('aria-expanded', String(expanded));
  menu.setAttribute('aria-label', expanded ? 'Đóng danh mục' : 'Mở danh mục');
  menu.querySelector('i').textContent = expanded ? 'close' : 'menu';
  header.classList.toggle('nav-open', expanded);
  if (!expanded) togglePanel(false);
}

function togglePanel(open) {
  countryGroup.classList.toggle('open', open);
  countryGroup.querySelector('.nav-more').setAttribute('aria-expanded', String(open));
}

function scrollToId(id, smooth = true) {
  const target = document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (target) target.scrollIntoView({ behavior: smooth && !calm ? 'smooth' : 'instant', block: 'start' });
}

function updateMatcher() {
  const form = document.querySelector('[data-matcher]');
  if (!form) return;
  const data = new FormData(form);
  const budget = budgets.find(([key]) => key === data.get('budget'));
  const level = data.get('level');
  const priority = data.get('priority');
  const list = countryOrder.filter((key) => {
    const country = countries[key];
    if (level && (level === 'english') !== Boolean(country.languageOnly)) return false;
    if (budget && country.budget[0] >= budget[3]) return false;
    return !priority || country.priorities.includes(priority);
  }).sort((a, b) => countries[a].budget[0] - countries[b].budget[0]);
  const chosen = budget || level || priority;
  document.querySelector('#matcher-count').textContent = chosen ? `${list.length} trên 7 điểm đến khớp lựa chọn của bạn` : 'Cả bảy điểm đến, xếp theo chi phí tăng dần';
  document.querySelector('#matcher-reset').hidden = !chosen;
  document.querySelector('#matcher-results').innerHTML = list.length
    ? boardRows(list)
    : `<li class="board-empty"><p>Chưa có điểm đến khớp các lựa chọn này. Thử nới ngân sách, hoặc để tư vấn viên tìm phương án chuyển tiếp.</p>${consult('Hỏi tư vấn viên', { context: 'Tìm điểm đến theo ngân sách', variant: 'secondary' })}</li>`;
}

function updateAwards(form) {
  const [count, html] = awardResults(form.dataset.country, form.elements.tier.value, form.elements.q.value);
  document.querySelector('#award-results').innerHTML = html;
  document.querySelector('#award-count').textContent = `${count} suất`;
}

function playReel(link) {
  const playing = main.querySelector('.reel iframe');
  if (playing) {
    playing.previousElementSibling.hidden = false;
    playing.remove();
  }
  const frame = document.createElement('iframe');
  frame.title = link.dataset.title;
  frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(link.dataset.reel)}?autoplay=1&playsinline=1&rel=0`;
  link.hidden = true;
  link.after(frame);
  frame.focus();
}

function updateRail() {
  for (const rail of main.querySelectorAll('.reels-rail')) {
    rail.parentElement.querySelector('[data-rail="-1"]').hidden = rail.scrollLeft < 8;
    rail.parentElement.querySelector('[data-rail="1"]').hidden = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8;
  }
}
main.addEventListener('scroll', updateRail, { capture: true, passive: true });
window.addEventListener('resize', updateRail);

const stepPace = 0.7;
const canPin = motion && CSS.supports('overflow-x', 'clip');
let stepsPin = null;
let pinnedWidth = 0;
function pinSteps() {
  const section = main.querySelector('.route');
  stepsPin = null;
  if (!section) return;
  const stick = section.firstElementChild;
  const rail = section.querySelector('.reels-rail');
  const cards = [...rail.children];
  section.classList.toggle('pinned', canPin);
  const room = window.innerHeight - header.offsetHeight - document.querySelector('.mobile-contact').offsetHeight;
  if (!canPin || stick.offsetHeight > room + 160) {
    section.classList.remove('pinned');
    section.style.height = '';
    cards.forEach((card) => { card.style.transform = ''; });
    updateRail();
    return;
  }
  rail.scrollLeft = 0;
  pinnedWidth = window.innerWidth;
  const width = cards[0].offsetWidth;
  const rest = (rail.clientWidth - width) / (cards.length - 1);
  const start = width + (window.innerWidth > 820 ? 23 : 12);
  const top = header.offsetHeight + Math.max((room - stick.offsetHeight) / 2, 0);
  const { paddingTop, paddingBottom } = getComputedStyle(section);
  stick.style.top = `${top}px`;
  section.style.height = `${stick.offsetHeight + parseFloat(paddingTop) + parseFloat(paddingBottom) + ((start - rest) * (cards.length - 1)) / stepPace}px`;
  stepsPin = { section, cards, start, rest, from: top - parseFloat(paddingTop) };
  moveSteps();
}
function moveSteps() {
  if (!stepsPin) return;
  const { section, cards, start, rest, from } = stepsPin;
  const passed = Math.max(from - section.getBoundingClientRect().top, 0) * stepPace;
  cards.forEach((card, index) => {
    card.style.transform = `translate3d(${Math.max(index * rest, index * start - passed)}px, 0, 0)`;
  });
}
window.addEventListener('scroll', moveSteps, { passive: true });
window.addEventListener('resize', () => {
  if (stepsPin && window.innerWidth === pinnedWidth && matchMedia('(pointer: coarse)').matches) return;
  pinSteps();
});
document.fonts.ready.then(pinSteps);

function openConsult(button) {
  const context = document.querySelector('#consult-context');
  consultForm.reset();
  consultForm.elements.name.setCustomValidity('');
  consultForm.elements.phone.setCustomValidity('');
  consultForm.elements.country.value = button.dataset.country || '';
  context.textContent = button.dataset.context || '';
  context.hidden = !context.textContent;
  document.querySelector('#consult-intro').hidden = false;
  document.querySelector('#consult-success').hidden = true;
  consultForm.hidden = false;
  consultDialog.setAttribute('aria-labelledby', 'consult-title');
  consultDialog.showModal();
  consultForm.elements.name.focus();
}

function route(path, form) {
  const params = new URLSearchParams([...new FormData(form)].filter(([, value]) => String(value).trim()));
  const query = params.toString();
  location.hash = `/${path}${query ? `?${query}` : ''}`;
}

document.addEventListener('click', (event) => {
  const control = event.target.closest('button, a');
  if (!control) {
    if (!event.target.closest('.nav-group')) togglePanel(false);
    return;
  }
  if (control === menu) toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
  if (control.classList.contains('nav-more')) togglePanel(!countryGroup.classList.contains('open'));
  else if (!control.closest('.nav-group') || control.closest('.nav-panel')) togglePanel(false);
  if (control.closest('.nav-panel')) {
    countryGroup.classList.add('closed');
    control.blur();
  }
  if (control.hasAttribute('data-consult')) openConsult(control);
  if (control.hasAttribute('data-search')) {
    searchDialog.showModal();
    searchDialog.querySelector('input').focus();
  }
  if (control.hasAttribute('data-scroll')) scrollToId(control.dataset.scroll);
  if (control.hasAttribute('data-rail')) {
    const rail = control.parentElement.querySelector('.reels-rail');
    const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollBy({ left: step * Number(control.dataset.rail), behavior: calm ? 'instant' : 'smooth' });
  }
  const plainClick = !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
  if (control.hasAttribute('data-reel') && plainClick) {
    event.preventDefault();
    playReel(control);
  }
  if (control.hasAttribute('data-video') && plainClick) {
    event.preventDefault();
    const frame = expertDialog.querySelector('iframe');
    expertDialog.classList.toggle('is-short', control.hasAttribute('data-short'));
    expertDialog.querySelector('h2').textContent = control.dataset.title;
    frame.title = control.dataset.title;
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(control.dataset.video)}?autoplay=1&rel=0`;
    expertDialog.querySelector('[data-expert-fallback]').href = control.href;
    expertDialog.showModal();
  }
  if (control.hasAttribute('data-award-country')) {
    const form = control.closest('form');
    for (const tab of control.parentElement.children) tab.setAttribute('aria-pressed', String(tab === control));
    form.dataset.country = control.dataset.awardCountry;
    updateAwards(form);
  }
  if (control.hasAttribute('data-flight-toggle')) {
    const paused = control.getAttribute('aria-pressed') !== 'true';
    control.setAttribute('aria-pressed', String(paused));
    control.closest('.hero').classList.toggle('flight-paused', paused);
  }
  if (control.closest('#quiz')) quizClick(control);
  if (control.hasAttribute('data-close')) control.closest('dialog').close();
  if (control.closest('.nav') && control.tagName === 'A') toggleMenu(false);
  if (control.classList.contains('skip')) {
    event.preventDefault();
    main.focus();
  }
});
countryGroup.addEventListener('mouseleave', () => countryGroup.classList.remove('closed'));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') togglePanel(false); });

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.dataset.filter) {
    event.preventDefault();
    route(form.dataset.filter, form);
  }
  if (form.id === 'search-form' || form.hasAttribute('data-site-search')) {
    event.preventDefault();
    if (searchDialog.open) searchDialog.close();
    route('tim-kiem', form);
  }
  if (form.hasAttribute('data-award-filter') || form.hasAttribute('data-matcher')) event.preventDefault();
  if (form.classList.contains('consult-form')) {
    event.preventDefault();
    if (!form.hidden && isConsultValid(form)) submitConsult(form);
  }
});

document.addEventListener('input', (event) => {
  const form = event.target.closest('form');
  if (!form) return;
  if (form.classList.contains('consult-form')) event.target.setCustomValidity('');
  if (form.hasAttribute('data-award-filter')) updateAwards(form);
});
document.addEventListener('change', (event) => {
  if (event.target.closest('[data-matcher]')) updateMatcher();
});
document.addEventListener('reset', (event) => {
  if (event.target.hasAttribute('data-matcher')) setTimeout(updateMatcher);
});

function isConsultValid(form) {
  const { name, phone } = form.elements;
  if (!name.value.trim()) name.setCustomValidity('Vui lòng nhập họ và tên.');
  if (!/^(?:0|\+84)\d{9}$/.test(phone.value.replace(/[\s.-]/g, ''))) phone.setCustomValidity('Vui lòng nhập số điện thoại Việt Nam hợp lệ.');
  return form.reportValidity();
}

function saveConsult(form, context) {
  const record = Object.fromEntries(new FormData(form));
  record.name = record.name.trim();
  record.context = context;
  record.page = location.hash || '#/';
  record.createdAt = new Date().toISOString();
  const tags = new URLSearchParams(location.search);
  record.campaign = Object.fromEntries([...tags].filter(([key]) => /^utm_(source|medium|campaign|content|term)$|^(gclid|fbclid)$/.test(key)));
  try {
    sessionStorage.setItem('hang-luong-last-preview-request', JSON.stringify(record));
    return ['Đã ghi nhận yêu cầu thử', 'Thông tin chỉ lưu trong phiên xem trước, chưa gửi tới Hằng Lương.'];
  } catch {
    return ['Trình duyệt đang chặn lưu phiên', 'Bạn vẫn có thể tiếp tục xem bản mẫu.'];
  }
}

function submitConsult(form) {
  const isInline = form !== consultForm;
  const [title, message] = saveConsult(form, isInline ? 'Form trên trang' : document.querySelector('#consult-context').textContent);
  form.hidden = true;
  if (isInline) {
    const result = form.parentElement.querySelector('[data-consult-result]');
    result.innerHTML = `<h3>${title}</h3><p>${message}</p>`;
    result.hidden = false;
    result.focus();
    return;
  }
  const success = document.querySelector('#consult-success');
  const confirmation = success.querySelector('h2');
  confirmation.textContent = title;
  success.querySelector('p').textContent = message;
  document.querySelector('#consult-intro').hidden = true;
  success.hidden = false;
  confirmation.id = 'consult-confirmation';
  consultDialog.setAttribute('aria-labelledby', 'consult-confirmation');
  success.querySelector('button').focus();
}

function afterRoute(params) {
  const group = location.hash.startsWith('#/truong-hoc') && params.get('country');
  if (group) scrollToId(`nhom-${group}`, false);
  else window.scrollTo({ top: 0, behavior: 'instant' });
  updateHeader();
}

window.addEventListener('hashchange', () => {
  afterRoute(render());
  main.focus({ preventScroll: true });
});
window.addEventListener('scroll', updateHeader, { passive: true });
expertDialog.addEventListener('close', () => expertDialog.querySelector('iframe').removeAttribute('src'));
afterRoute(render());
