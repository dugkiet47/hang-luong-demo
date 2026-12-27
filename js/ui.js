import { countries, countryOrder } from '../data/countries.js';
import { schools } from '../data/schools.js';
import { contact, offices, officeHours, branches, timeSlots } from '../data/site.js';

export const icon = (name) => `<i aria-hidden="true">${name}</i>`;
export const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
export const fold = (value) => String(value).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd');
export const countryPairs = countryOrder.map((key) => [key, countries[key].name]);
export const asPairs = (items) => items.map((item, index) => [String(index), item]);

const option = (value, name, current) => `<option value="${esc(value)}"${value === current ? ' selected' : ''}>${esc(name)}</option>`;
export function select(label, name, pairs, current = '', placeholder = 'Tất cả') {
  return `<label>${label}<select name="${name}">${option('', placeholder, current)}${pairs.map(([value, text]) => option(value, text, current)).join('')}</select></label>`;
}

export const link = (label, href, variant = 'text-link') => `<a class="${variant}" href="${href}">${label}${variant === 'text-link' ? ` ${icon('arrow_forward')}` : ''}</a>`;
export const sourceLink = (href, label = 'Xem nguồn chính thức') => `<a href="${esc(href)}" class="text-link" target="_blank" rel="noopener">${label} ${icon('arrow_outward')}</a>`;

export function consult(label = 'Đặt lịch tư vấn', { country = '', context = '', variant = 'primary' } = {}) {
  const style = variant === 'link' ? 'link-button' : `button ${variant}`;
  return `<button class="${style}" type="button" data-consult data-country="${esc(country)}" data-context="${esc(context)}">${variant === 'link' ? '' : icon('calendar_month')}${label}</button>`;
}

export const tint = (title) => esc(title).replace(/\*([^*]+)\*/g, '<span class="tint-a">$1</span>').replace(/_([^_]+)_/g, '<span class="tint-y">$1</span>');

export function head(title, lede = '', action = '') {
  return `<div class="head"><div><h2>${tint(title)}</h2>${lede ? `<p class="lede">${esc(lede)}</p>` : ''}</div>${action}</div>`;
}

export function crumbs(trail, current) {
  return `<nav class="breadcrumb" aria-label="Vị trí trang"><a href="#/">Trang chủ</a>${trail.map(([label, href]) => `${icon('chevron_right')}<a href="${href}">${esc(label)}</a>`).join('')}${icon('chevron_right')}<span>${esc(current)}</span></nav>`;
}

export function pageIntro(title, description, { label = '', trail = [], extra = '' } = {}) {
  return `<section class="page-intro"><div class="shell">${crumbs(trail, label || title)}<h1>${esc(title)}</h1><p class="lede">${esc(description)}</p>${extra}</div></section>`;
}

export function closing(title = 'Trao đổi với tư vấn viên Hằng Lương', text = 'Cùng xem ngành học, ngân sách và những bước cần chuẩn bị.', context = {}) {
  return `<section class="section snug"><div class="shell closing"><div><h2>${esc(title)}</h2><p>${esc(text)}</p></div>${consult(undefined, context)}</div></section>`;
}

export const note = (text) => `<p class="note has-icon">${icon('info')}<span>${esc(text)}</span></p>`;
const factIcons = { 'Học phí': 'payments', 'Học phí trung bình': 'payments', 'Học bổng': 'workspace_premium', 'Ưu đãi': 'workspace_premium', 'Làm thêm': 'schedule', Visa: 'fact_check', 'Sau tốt nghiệp': 'trending_up', 'Trường tiêu biểu': 'school', 'Thời lượng': 'schedule', 'Địa điểm': 'location_on', 'Thế mạnh': 'menu_book', 'Đầu vào': 'description' };
export const factRows = (items) => items.map(([term, detail, mark]) => `<div><dt>${icon(mark || factIcons[term] || 'chevron_right')}${esc(term)}</dt><dd>${esc(detail)}</dd></div>`).join('');
export const facts = (items) => `<dl class="ledger facts">${factRows(items)}</dl>`;
export const jump = (pairs, prefix) => `<div class="jump" role="group" aria-label="Đi nhanh tới">${pairs.map(([key, name]) => `<button type="button" class="link-button" data-scroll="${prefix}-${key}">${esc(name)}</button>`).join('')}</div>`;
export const mapLink = (office) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Du học Hằng Lương ${office.address}`)}`;

const weekdays = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
export function dateParts(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  return { day: String(day).padStart(2, '0'), month, year, weekday: weekdays[new Date(year, month - 1, day).getDay()], short: `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}` };
}

export function consultFields() {
  return `<label><span>Họ và tên <em aria-hidden="true">*</em></span><input name="name" autocomplete="name" required maxlength="75" placeholder="Học sinh hoặc phụ huynh"></label>
    <label><span>Số điện thoại (Zalo) <em aria-hidden="true">*</em></span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" required maxlength="18" placeholder="Nhập số điện thoại"></label>
    ${select('Quốc gia quan tâm', 'country', [...countryPairs, ['khac', 'Nước khác']], '', 'Chưa xác định')}
    <label>Nơi tư vấn<select name="branch">${branches.map((item) => `<option>${esc(item)}</option>`).join('')}</select></label>
    <label class="span-full">Khung giờ hẹn<select name="time">${timeSlots.map((item) => `<option>${esc(item)}</option>`).join('')}</select></label>
    <label class="span-full">Ghi chú<textarea name="note" maxlength="400" placeholder="Ví dụ: muốn tìm học bổng 50% ngành công nghệ thông tin tại Úc hoặc Malaysia"></textarea></label>
    <p class="form-note span-full">Bản xem trước. Vui lòng dùng thông tin thử nghiệm, dữ liệu chỉ lưu trong phiên trình duyệt.</p>`;
}

export function schoolTable(keys, { withCountry = false } = {}) {
  return `<table class="data schools"><thead><tr><th scope="col">Trường</th><th scope="col">Thế mạnh</th><th scope="col">Học phí</th><th scope="col">Đầu vào</th><th scope="col">Học bổng</th></tr></thead>
    <tbody>${keys.map((key) => {
    const school = schools[key];
    return `<tr><th scope="row" class="school-name"><a href="#/truong/${key}">${esc(school.name)}</a><small>${esc(school.place)}${withCountry ? `, ${esc(countries[school.country].name)}` : ''}</small></th>
      <td data-label="Thế mạnh">${esc(school.strengths)}</td><td data-label="Học phí" class="strong">${esc(school.tuition)}</td><td data-label="Đầu vào">${esc(school.entry)}</td><td data-label="Học bổng" class="strong">${esc(school.award)}</td></tr>`;
  }).join('')}</tbody></table>`;
}

export function awardRows(list) {
  return `<ul class="ledger awards">${list.map((item) => `<li>
    <div><p class="award-value">${esc(item.value)}</p><small class="with-icon">${icon('schedule')}${esc(item.deadline)}</small></div>
    <div><h3 lang="en">${esc(item.name)}</h3><small>${esc(item.school)}, ${esc(countries[item.country].name)}</small></div>
    <p class="award-terms">${esc(item.terms)}. ${esc(item.extra)}.</p>
    ${consult('Hỏi về suất này', { country: item.country, context: `Học bổng: ${item.name}`, variant: 'link' })}
  </li>`).join('')}</ul>`;
}

export function eventRows(list) {
  return `<ul class="ledger events">${list.map((event) => {
    const date = dateParts(event.date);
    return `<li><div class="event-date"><b>${date.day}</b><span>Tháng ${date.month}, ${date.year}</span></div>
      <div><p class="event-meta"><b>${esc(countries[event.country].name)}</b><span>${icon('schedule')}${date.weekday}, ${esc(event.time)}</span><span>${icon('location_on')}${esc(event.place)}</span></p>
        <h3>${esc(event.title)}</h3><p>${event.points.map(esc).join('. ')}.</p></div>
      ${consult('Giữ chỗ', { country: event.country, context: `Hội thảo ${date.short}: ${event.title}`, variant: 'secondary' })}
    </li>`;
  }).join('')}</ul>`;
}
export const eventsNote = note('Lịch trên bản xem trước là dữ liệu minh họa. Ngày và địa điểm chính thức do Hằng Lương cập nhật.');

export const faqItems = (questions) => `<div class="faq">${questions.map(([question, answer]) => `<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join('')}</div>`;

export function entries(items) {
  return `<ul class="ledger entries">${items.map(([tag, title, text, href]) => `<li>${tag ? `<small>${esc(tag)}</small>` : ''}<h3>${esc(title)}</h3><p>${esc(text)}</p>${href ? sourceLink(href, 'Xem bài gốc') : ''}</li>`).join('')}</ul>`;
}

const photoSizes = { r45: [800, 1000], r32: [900, 600], r11: [800, 800], fill: [900, 900] };
export function photo(file, alt, ratio = 'r32', focus = '') {
  const [width, height] = photoSizes[ratio];
  return file
    ? `<img class="photo ${ratio}" src="assets/${esc(file)}.webp" alt="${esc(alt)}" width="${width}" height="${height}" loading="lazy"${focus ? ` style="object-position:${esc(focus)}"` : ''}>`
    : `<div class="slot ${ratio}" role="img" aria-label="Khung chờ ảnh: ${esc(alt)}">${icon('info')}<span>Chỗ chèn ảnh</span><small>${esc(alt)}</small></div>`;
}

export const shot = ([file, alt, caption], ratio = 'r32', focus = '') => `<figure class="shot">${photo(file, alt, ratio, focus)}<figcaption>${esc(caption)}</figcaption></figure>`;

export function studentWall(list) {
  return `<ul class="wall">${list.map(([name, outcome, detail, file, source, focus]) => {
    const figure = `<figure><span class="wall-photo">${photo(file, `Ảnh học viên ${name}`, 'fill', focus)}</span>
      <figcaption><strong>${esc(name)}</strong><b>${esc(outcome)}</b><span>${esc(detail)}</span></figcaption></figure>`;
    return `<li>${source ? `<a href="${esc(source)}" target="_blank" rel="noopener" aria-label="${esc(name)}, ${esc(outcome)}. Mở bài gốc trên website Hằng Lương">${figure}</a>` : figure}</li>`;
  }).join('')}</ul>`;
}

export const studentCards = (list) => `<ul class="bento">${list.map(([name, outcome, detail, file, source, focus]) => {
  const country = [outcome, detail].map((text) => text.match(/du học (.+)$/i)?.[1]).find(Boolean);
  return `<li class="student"><span class="student-photo">${photo(file, `Ảnh học viên ${name}`, 'fill', focus)}<span class="tag">${icon('location_on')}${esc(country)}</span></span>
      <p class="student-outcome">${esc(outcome)}</p><h3>${esc(name)}</h3><p class="student-detail">${esc(detail)}</p>
      <a class="button outline" href="${esc(source)}" target="_blank" rel="noopener" aria-label="Đọc bài về ${esc(name)} trên website Hằng Lương">Đọc bài gốc${icon('arrow_outward')}</a></li>`;
}).join('')}</ul>`;

export function videoTile(video) {
  const url = video.short ? `https://www.youtube.com/shorts/${video.id}` : `https://www.youtube.com/watch?v=${video.id}`;
  const [file, width, height] = video.short ? ['oar2', 720, 1280] : ['hq720', 1280, 720];
  return `<a class="video${video.short ? ' short' : ''}" href="${url}" target="_blank" rel="noopener" data-video="${video.id}"${video.short ? ' data-short' : ''} data-title="${esc(video.title)}" aria-haspopup="dialog">
    <span class="video-thumb"><img src="https://i.ytimg.com/vi/${video.id}/${file}.jpg" alt="" width="${width}" height="${height}" loading="lazy"><span class="video-play" aria-hidden="true"><span class="play-mark"></span></span></span>
    <small>${esc(video.kind)}${video.short ? ', video ngắn' : ''}</small><strong>${esc(video.title)}</strong></a>`;
}

export const rail = (items, label, thing, tag = 'ul') => `<div class="reels-frame"><${tag} class="reels-rail" aria-label="${label}">${items}</${tag}>
    <button type="button" class="reels-arrow back" data-rail="-1" aria-label="Xem ${thing} trước" hidden>${icon('arrow_forward')}</button>
    <button type="button" class="reels-arrow" data-rail="1" aria-label="Xem ${thing} tiếp theo">${icon('arrow_forward')}</button></div>`;

export function reelRail(list) {
  return rail(list.map((reel, index) => `<li class="reel" style="--i:${index}"><a href="https://www.youtube.com/shorts/${esc(reel.id)}" target="_blank" rel="noopener" data-reel="${esc(reel.id)}" data-title="${esc(reel.title)}" aria-label="Phát video: ${esc(reel.title)}">
      <img src="${reel.cover ? `assets/${esc(reel.cover)}.webp` : `https://i.ytimg.com/vi/${esc(reel.id)}/oar2.jpg`}" alt="" width="345" height="438" loading="lazy" style="object-position:50% ${esc(reel.focus || '50%')}"><span class="reel-play" aria-hidden="true"></span><span class="reel-name">${esc(reel.name)}</span></a></li>`).join(''), 'Video ngắn', 'video');
}

export function videoRows(list) {
  const rows = [];
  let row = [];
  let total = 0;
  for (const video of list) {
    const weight = video.short ? 81 : 256;
    if (row.length && (total >= 418 || total + weight > 520)) {
      rows.push([row, total]);
      row = [];
      total = 0;
    }
    row.push(video);
    total += weight;
  }
  if (row.length) rows.push([row, total]);
  return `<div class="video-rows">${rows.map(([items, sum]) => `<div class="video-row">${items.map(videoTile).join('')}${sum < 400 ? `<span class="video-gap g${Math.round((418 - sum) / 81)}" aria-hidden="true"></span>` : ''}</div>`).join('')}</div>`;
}

export const storyList = (stories) => `<ul class="stories">${stories.map((item) => `<li><small>${esc(countries[item.country].name)}, ${esc(item.category.toLowerCase())}</small><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p>${sourceLink(item.source, 'Xem bài trên website Hằng Lương')}</li>`).join('')}</ul>`;

export const newsMeta = (item) => `<p class="news-meta"><b>${esc(item.category)}</b>${item.updated ? `, cập nhật ${esc(item.updated)}` : ''}, khoảng ${item.minutes} phút đọc</p>`;
export function newsFeature(item, tag = 'h3') {
  return `<a class="news-feature" href="#/tin-du-hoc/${item.id}"><img src="assets/${esc(item.image || item.thumb)}.webp" alt="" width="1200" height="675" loading="lazy">${newsMeta(item)}<${tag}>${esc(item.title)}</${tag}><p>${esc(item.summary)}</p></a>`;
}
export const newsList = (items, variant = '') => `<ul class="ledger news-list${variant ? ` ${variant}` : ''}">${items.map((item) => `<li><a href="#/tin-du-hoc/${item.id}"><img src="assets/${esc(item.thumb)}.webp" alt="" width="400" height="267" loading="lazy"><span>${newsMeta(item)}<h3>${esc(item.title)}</h3></span></a></li>`).join('')}</ul>`;

export const resultRows = (list, countryNames) => `<ul class="ledger results">${list.map(([name, country, outcome, detail, year, source]) => `<li>
    <strong>${esc(name)}</strong>
    <p><b>${esc(outcome)}</b>${detail ? `<span>${esc(detail)}</span>` : ''}</p>
    <small>${countryNames ? `${esc(countryNames[country])}, ` : ''}${year}</small>
    ${sourceLink(source, 'Bài gốc')}</li>`).join('')}</ul>`;

export function contactSection(title, description) {
  return `<section class="section band" aria-labelledby="contact-title"><div class="shell contact">
    <div>
      <h2 id="contact-title">${tint(title)}</h2><p class="lede">${esc(description)}</p>
      <ul class="ledger offices">${offices.map((office) => `<li>${icon('location_on')}<strong>${esc(office.name)}</strong><span>${esc(office.address)}</span><a class="text-link" href="${mapLink(office)}" target="_blank" rel="noopener" aria-label="Chỉ đường tới ${esc(office.name)}">${icon('directions')}Chỉ đường</a></li>`).join('')}</ul>
      <dl class="hours">${officeHours.map(([days, hours]) => `<div><dt>${icon('schedule')}${esc(days)}</dt><dd>${esc(hours)}</dd></div>`).join('')}<div><dt>${icon('call')}Hotline</dt><dd><a href="tel:${contact.phone}">${contact.phoneText}</a>, <a href="tel:${contact.phone2}">${contact.phone2Text}</a></dd></div></dl>
    </div>
    <div class="form-panel">
      <form class="consult-form" data-inline-consult novalidate>${consultFields()}<button class="button primary span-full" type="submit">${icon('calendar_month')}Gửi yêu cầu đặt lịch</button></form>
      <div class="success" data-consult-result role="status" tabindex="-1" hidden></div>
    </div>
  </div></section>`;
}
