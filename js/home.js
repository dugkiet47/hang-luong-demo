import { countries } from '../data/countries.js';
import { highlights } from '../data/scholarships.js';
import { home, students, shots, events, news, holland, videos, reels } from '../data/content.js';
import { results, resultGroups } from '../data/archive.js';
import { levels, fields, budgets, priorities } from '../data/site.js';
import { schools } from '../data/schools.js';
import { aboutSection } from './about.js';
import { stepArt, ring } from './art.js';
import { icon, esc, tint, select, link, consult, head, facts, countryPairs, asPairs, shot, studentCards, videoTile, reelRail, rail, eventRows, eventsNote, faqItems, newsFeature, newsList, resultRows, contactSection } from './ui.js';

export function boardRows(keys) {
  return keys.map((key, index) => {
    const country = countries[key];
    return `<li style="--i:${index}"><a class="board-row" href="#/quoc-gia/${key}">
      <img src="assets/thumb-${country.image}.webp" alt="" width="192" height="136" loading="lazy">
      <span class="board-name"><strong>${esc(country.name)}</strong><small>${esc(country.tagline)}</small></span>
      <span class="board-cell"><small>${icon('payments')}Chi phí</small>${esc(country.fee)}</span>
      <span class="board-cell"><small>${icon('workspace_premium')}Học bổng</small>${esc(country.award)}</span>
      ${icon('arrow_forward')}
    </a></li>`;
  }).join('');
}

function toggles(mark, legend, name, pairs) {
  return `<fieldset><legend>${icon(mark)}${legend}</legend><div class="toggles">${pairs.map(([value, label]) => `<label><input type="radio" name="${name}" value="${esc(value)}"><span>${esc(label)}</span></label>`).join('')}</div></fieldset>`;
}

const pick = (id) => videos.find((video) => video.id === id);
const resultNames = Object.fromEntries(resultGroups);
const latestResults = ['Phạm Quang Ngọc', 'Nguyễn Lê Yến Nhi', 'Nguyễn Nhật Giang', 'Huỳnh Ngọc Hân', 'Phạm Trần Quỳnh Anh'].map((name) => results.find((item) => item[0] === name));

const schoolCount = (key) => Object.values(schools).filter((school) => school.country === key).length;

export function homePage() {
  const { hero } = home;
  return `<section class="hero">
  <div class="sky-scene" aria-hidden="true">
    <picture><source media="(max-width: 620px)" srcset="assets/study-sky-mobile.webp"><img class="sky-art" src="assets/study-sky.webp" alt="" width="1536" height="1024" fetchpriority="high"></picture>
    <img class="sky-plane" src="assets/study-plane.webp" alt="" width="420" height="220">
  </div>
  <div class="shell hero-inner">
    <div class="hero-copy">
      <h1>${tint(hero.title)} <em>${tint(hero.secondLine)}</em></h1>
      <p>${esc(hero.description)}</p>
      <form class="hero-finder" data-filter="tim-khoa-hoc" aria-label="Tìm trường và khóa học">
        ${select(`${icon('public')}Quốc gia`, 'country', countryPairs, '', 'Chọn nước')}
        ${select(`${icon('menu_book')}Ngành học`, 'field', asPairs(fields), '', 'Chọn ngành')}
        ${select(`${icon('school')}Bậc học`, 'level', asPairs(levels), '', 'Chọn bậc')}
        <button type="submit" class="button primary">${icon('search')}Tìm trường</button>
      </form>
    </div>
    <div class="hero-photos">${hero.photos.map((column, x) => `<div>${column.map(([file, alt, height, focus], y) => `<span style="--h:${height}%;--d:${160 + x * 110 + y * 70}ms"><img src="assets/${esc(file)}.webp" alt="${esc(alt)}" width="720" height="480" style="object-position:${esc(focus)}"${x + y ? '' : ' fetchpriority="high"'}></span>`).join('')}</div>`).join('')}</div>
  </div>
  <button class="flight-toggle" type="button" data-flight-toggle aria-pressed="false"><span aria-hidden="true" class="flight-toggle-icon"></span><span class="sr-only">Tạm dừng máy bay</span></button>
  </section>

  ${aboutSection()}

  <section class="section snug rail-section" aria-labelledby="dest-title"><div class="shell">
    <h2 id="dest-title">${tint(home.topDestinations.title)}</h2>
    ${rail(home.topDestinations.items.map(([key, focus], index) => `<li class="dest" style="--i:${index}"><a href="#/quoc-gia/${key}"><img src="assets/${countries[key].image}.webp" alt="" width="454" height="576" loading="lazy" style="object-position:${focus}"><span class="dest-count">${icon('school')}${schoolCount(key)} trường</span><strong>${esc(countries[key].name)}</strong></a></li>`).join(''), 'Điểm đến du học', 'điểm đến')}
  </div></section>

  <section class="section snug rail-section route" aria-labelledby="steps-title"><div class="route-stick"><div class="shell">
    <h2 id="steps-title">${tint(home.process.title)}</h2>
    ${rail(home.process.steps.map((step, index) => `<li class="step" style="--i:${index}"><span class="step-number">${ring}<b>${index + 1}</b></span><h3>${esc(step.stage)}</h3><p>${esc(step.company)}.</p><p><b>Phía gia đình:</b> ${esc(step.family.charAt(0).toLowerCase() + step.family.slice(1))}.</p>${stepArt[index]}</li>`).join(''), 'Sáu bước du học cùng Hằng Lương', 'bước', 'ol')}
  </div></div></section>

  <section class="section snug reels" aria-labelledby="reels-title"><div class="shell">
    <div class="head"><div><h2 id="reels-title">${tint(home.reels.title)}</h2><p class="lede">${home.reels.lines.map((line) => `<span>${esc(line)}</span>`).join('')}</p></div><button class="button primary reels-cta" type="button" data-consult>${icon('calendar_month')}Đặt lịch tư vấn</button></div>
    ${reelRail(reels)}
  </div></section>

  <section class="section snug students" aria-labelledby="students-title"><div class="shell">
    <div class="head"><div><h2 id="students-title">${tint(home.stories.title)}</h2></div><a class="button primary reels-cta" href="#/ket-qua-visa">${icon('fact_check')}Xem cả ${results.length} kết quả visa</a></div>
    ${studentCards(students)}
  </div></section>`;
}

export function homeDraft() {
  const [firstNews, ...moreNews] = news;
  return `<section class="section"><div class="shell">
    <div class="group latest-results"><div class="group-head"><h3>Kết quả mới đăng</h3>${link(`Xem cả ${results.length} kết quả visa`, '#/ket-qua-visa')}</div>${resultRows(latestResults, resultNames)}</div>
  </div></section>

  <section class="section board" aria-labelledby="board-title"><div class="shell">
    <div class="head"><div><h2 id="board-title">${tint(home.destinations.title)}</h2><p class="lede">${esc(home.matcher.description)}</p></div>${link('Cẩm nang từng nước', '#/quoc-gia')}</div>
    <form data-matcher aria-label="Lọc điểm đến">
      <div class="filters">
        ${toggles('payments', 'Ngân sách mỗi năm', 'budget', budgets)}
        ${toggles('school', 'Bậc học', 'level', [['degree', 'Đại học'], ['post', 'Sau đại học'], ['diploma', 'Cao đẳng, học nghề'], ['english', 'Tiếng Anh, IELTS']])}
        ${toggles('flag', 'Ưu tiên', 'priority', priorities)}
      </div>
      <div class="board-status"><p id="matcher-count" role="status"></p><button type="reset" class="link-button" id="matcher-reset" hidden>Bỏ lựa chọn</button></div>
    </form>
    <ul class="board-rows" id="matcher-results"></ul>
    <p class="note">${esc(home.matcher.note)} ${link('Xem trường theo từng nước', '#/truong-hoc')}</p>
  </div></section>

  <section class="section"><div class="shell">
    ${head(home.scholarships.title, home.scholarships.description, link('Tra cứu học bổng theo nước', '#/hoc-bong'))}
    <div class="award-layout">
      <div><ul class="ledger value-list">${highlights[0].items.map(([name, value, text]) => `<li><strong>${esc(name)}</strong><b>${esc(value)}</b><p>${esc(text)}</p></li>`).join('')}</ul>
        <div class="section-foot"><p>${esc(home.scholarships.note)}</p>${consult('Gửi học bạ để xét học bổng', { context: 'Xét học bổng theo học bạ', variant: 'secondary' })}</div></div>
      ${shot(shots.award, 'r11')}
    </div>
  </div></section>

  <section class="section band" aria-labelledby="holland-title"><div class="shell holland">
    <div><h2 id="holland-title">${tint(home.holland.title)}</h2><p class="lede">${esc(home.holland.description)}</p>
      <ul class="checks">${home.holland.points.map((point) => `<li>${icon('check')}<span>${esc(point)}</span></li>`).join('')}</ul>
      <a class="button ink" href="#/huong-nghiep">${icon('psychology')}Làm trắc nghiệm Holland</a></div>
    <ul class="riasec" aria-label="Sáu nhóm RIASEC">${Object.entries(holland.groups).map(([letter, [name, , , mark]]) => `<li><b aria-hidden="true">${letter}</b>${icon(mark)}<strong>${esc(name)}</strong></li>`).join('')}</ul>
  </div></section>

  <section class="section snug"><div class="shell split">
    <div class="split-head"><h2>${tint(home.events.title)}</h2><p class="lede">${esc(home.events.description)}</p>${link('Lịch theo từng nước', '#/hoi-thao')}
      <div class="side-video">${videoTile(pick('nip2N1u3zWU'))}</div></div>
    <div>${eventRows(events.slice(0, 3))}${eventsNote}</div>
  </div></section>

  <section class="section snug"><div class="shell">
    ${head(home.guides.title, '', link('Xem tất cả bài', '#/tin-du-hoc'))}
    <div class="news">${newsFeature(firstNews)}${newsList(moreNews.slice(0, 3))}</div>
  </div></section>

  <section class="section snug"><div class="shell split">
    <div class="split-head"><h2>${tint(home.faq.title)}</h2><p class="lede">Chưa thấy câu hỏi của bạn? Gọi <a class="text-link" href="tel:0932233521">${icon('call')}093 2233 521</a> trong giờ làm việc.</p></div>
    ${faqItems(home.faq.questions)}
  </div></section>

  ${contactSection(home.contact.title, home.contact.description)}`;
}
