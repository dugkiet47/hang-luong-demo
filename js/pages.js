import { countries, countryOrder } from '../data/countries.js';
import { schools, partners } from '../data/schools.js';
import { scholarships, tiers, guide, highlights } from '../data/scholarships.js';
import { home, stories, students, shots, resultsSource, events, community, milestones, news, holland, videos, channel, aboutPage as about } from '../data/content.js';
import { results as visaResults, resultGroups } from '../data/archive.js';
import { contact, offices, officeHours, regions, levels, fields } from '../data/site.js';
import { icon, esc, fold, select, link, sourceLink, consult, head, crumbs, pageIntro, closing, note, facts, factRows, jump, mapLink, dateParts, countryPairs, asPairs, shot, studentWall, videoRows, schoolTable, awardRows, eventRows, eventsNote, faqItems, entries, storyList, newsMeta, newsFeature, newsList, resultRows, contactSection } from './ui.js';

const channelLink = sourceLink(channel, 'Xem kênh YouTube Hằng Lương');
const videoSection = (title, list, variant = 'snug') => (list.length ? `<section class="section ${variant}"><div class="shell">${head(title, '', channelLink)}${videoRows(list)}</div></section>` : '');

const schoolsIn = (country) => Object.keys(schools).filter((key) => schools[key].country === country);
const otherCountries = regions.flatMap((region) => region.items.filter(([, key]) => !key).map(([name]) => name));
const columns = (items, body) => `<div class="columns">${items.map(([title, ...rest]) => `<div><h3>${esc(title)}</h3>${body(rest)}</div>`).join('')}</div>`;
const paragraph = ([text]) => `<p>${esc(text)}</p>`;
const asideBox = (title, text, action, extra = '') => `<aside class="aside-box">${icon('support_agent')}<h2>${esc(title)}</h2><p>${esc(text)}</p>${action}${extra}</aside>`;
const faqSection = (title, questions) => `<section class="section snug"><div class="shell split"><div class="split-head"><h2>${esc(title)}</h2></div>${faqItems(questions)}</div></section>`;

export function countriesPage() {
  return `${pageIntro('Chọn nước du học', 'Điều kiện tuyển sinh, học phí, học bổng và chính sách visa của bảy điểm đến Hằng Lương làm hồ sơ nhiều nhất.', { label: 'Quốc gia', extra: jump(countryPairs, 'nuoc') })}
  <section class="section"><div class="shell"><ul class="ledger country-rows">${countryOrder.map((key) => {
    const country = countries[key];
    return `<li id="nuoc-${key}"><img src="assets/${country.image}.webp" alt="${esc(country.city)}" width="720" height="480" loading="lazy">
      <div><h2><a href="#/quoc-gia/${key}">Du học ${esc(country.name)}</a></h2><p class="tagline">${esc(country.tagline)}</p><p>${esc(country.intro)}</p>
        <dl class="facts">${factRows([...country.facts.slice(0, 2), ['Trường tiêu biểu', country.facts.at(-1)[1]]])}</dl>
        <div class="intro-actions">${link(`${icon('menu_book')}Cẩm nang du học ${esc(country.name)}`, `#/quoc-gia/${key}`, 'button secondary')}${link(`Trường tại ${esc(country.name)}`, `#/truong-hoc?country=${key}`)}${link(`Học bổng ${esc(country.name)}`, `#/hoc-bong?country=${key}`)}</div>
      </div></li>`;
  }).join('')}</ul></div></section>
  <section class="section snug"><div class="shell"><h2 class="minor">Các nước khác</h2><p class="lede">Hằng Lương cũng nhận hồ sơ các nước dưới đây. Chọn một nước để đặt lịch với tư vấn viên phụ trách.</p>
    <div class="others">${otherCountries.map((name) => `<button type="button" class="link-button" data-consult data-country="khac" data-context="Du học ${esc(name)}">${esc(name)}</button>`).join('')}</div></div></section>
  ${closing('Chưa biết nên chọn nước nào?', 'Bắt đầu từ mục tiêu học tập và ngân sách của gia đình.')}`;
}

export function countryPage(key) {
  const country = countries[key];
  const localAwards = scholarships.filter((item) => item.country === key);
  const localEvents = events.filter((item) => item.country === key);
  const context = { country: key, context: `Du học ${country.name}` };
  return `<section class="page-intro"><div class="shell intro-split"><div>
    ${crumbs([['Quốc gia', '#/quoc-gia']], country.name)}
    <h1>Du học ${esc(country.name)}</h1><p class="lede">${esc(country.intro)}</p>
    <div class="intro-actions">${consult(`Tư vấn hồ sơ ${esc(country.name)}`, context)}${link(`Xem trường tại ${esc(country.name)}`, `#/truong-hoc?country=${key}`)}</div>
  </div><img src="assets/${country.image}.webp" alt="${esc(country.city)}" width="720" height="480" fetchpriority="high"></div></section>

  <section class="section"><div class="shell detail">
    <div><h2 class="minor">Thông tin chính</h2>${facts(country.facts)}
      ${country.system ? `<h2 class="minor">Hệ thống giáo dục</h2><p>${esc(country.system)}</p>` : ''}
      <h2 class="minor">Ngành thế mạnh</h2><p class="inline-list">${country.fields.map(esc).join('. ')}.</p>
    </div>
    ${asideBox('Hồ sơ của bạn hợp với trường nào?', 'Gửi học bạ và chứng chỉ tiếng Anh nếu có. Tư vấn viên trả lời về trường, học bổng và khả năng xin visa.', consult('Gửi hồ sơ để được xem', { ...context, variant: 'secondary' }), `<a class="text-link" href="tel:${contact.phone}">${icon('call')}Gọi ${contact.phoneText}</a>`)}
  </div></section>

  ${country.policies ? `<section class="section snug"><div class="shell"><h2 class="minor">Chính sách cần biết</h2>${columns(country.policies, paragraph)}
    ${note('Chính sách visa và làm thêm thay đổi theo từng thời điểm. Hằng Lương đối chiếu lại khi bạn nộp hồ sơ.')}</div></section>` : ''}

  ${country.costs ? `<section class="section snug"><div class="shell split"><div class="split-head"><h2>Chi phí tham khảo</h2><p class="lede">Học phí và tỷ giá thay đổi theo trường và kỳ nhập học.</p></div>
    <ul class="ledger costs">${country.costs.map(([label, value]) => `<li><span>${esc(label)}</span><b>${esc(value)}</b></li>`).join('')}</ul></div></section>` : ''}

  ${country.requirements ? `<section class="section snug"><div class="shell"><h2 class="minor">Yêu cầu đầu vào theo bậc học</h2>${columns(country.requirements, (items) => `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`)}</div></section>` : ''}

  ${country.steps ? `<section class="section snug"><div class="shell"><h2 class="minor">Quy trình xin visa</h2><ol class="ledger steps numbered">${country.steps.map(([title, text]) => `<li><strong>${esc(title)}</strong><span>${esc(text)}</span></li>`).join('')}</ol></div></section>` : ''}

  <section class="section band"><div class="shell">${head(`Trường tại ${country.name}`, '', link('Tìm theo ngành và bậc học', `#/tim-khoa-hoc?country=${key}`))}${schoolTable(schoolsIn(key))}
    ${note('Học phí và học bổng là mức tham khảo, trường cập nhật theo từng kỳ nhập học.')}</div></section>

  ${videoSection(`Video về du học ${country.name}`, videos.filter((video) => video.country === key), '')}

  ${localAwards.length ? `<section class="section snug"><div class="shell">${head(`Học bổng ${country.name}`, '', link(`Tất cả học bổng ${esc(country.name)}`, `#/hoc-bong?country=${key}`))}${awardRows(localAwards.slice(0, 3))}</div></section>` : ''}

  ${localEvents.length ? `<section class="section snug"><div class="shell"><h2 class="minor">Hội thảo về ${esc(country.name)}</h2>${eventRows(localEvents)}${eventsNote}</div></section>` : ''}

  ${country.faq ? faqSection('Phụ huynh thường hỏi', country.faq) : ''}
  ${closing(`Trao đổi về du học ${country.name}`, 'Chuẩn bị học bạ và ngân sách dự kiến để buổi tư vấn sát với nhu cầu.', context)}`;
}

export function schoolsPage() {
  return `${pageIntro('Trường đối tác theo quốc gia', 'Hằng Lương là đại diện tuyển sinh của các trường dưới đây. Mỗi dòng ghi thế mạnh, học phí, đầu vào và học bổng.', { label: 'Trường học', extra: `${jump(countryPairs, 'nhom')}` })}
  <section class="section"><div class="shell">${countryOrder.map((key) => `<div class="group" id="nhom-${key}"><div class="group-head"><h2>Trường tại ${esc(countries[key].name)}</h2>${link(`Cẩm nang du học ${esc(countries[key].name)}`, `#/quoc-gia/${key}`)}</div>
    ${schoolTable(schoolsIn(key))}</div>`).join('')}
    ${note('Học phí và học bổng là mức tham khảo, trường cập nhật theo từng kỳ nhập học.')}</div></section>
  ${closing('Chưa thấy trường bạn tìm?', 'Danh sách trên chỉ gồm các trường tiêu biểu. Hãy hỏi tư vấn viên về trường bạn quan tâm.')}`;
}

export function schoolPage(key) {
  const school = schools[key];
  const country = countries[school.country];
  const context = { country: school.country, context: school.name };
  const word = fold(school.name.replace(/University|College|of|Singapore/g, '').trim().split(' ')[0]);
  const related = scholarships.filter((item) => item.country === school.country && fold(item.school).includes(word));
  const others = schoolsIn(school.country).filter((item) => item !== key);
  const intro = school.photo
    ? `<section class="page-intro"><div class="shell intro-split"><div>${crumbs([['Trường học', '#/truong-hoc'], [country.name, `#/truong-hoc?country=${school.country}`]], school.name)}<h1>${esc(school.name)}</h1><p class="lede">${esc(school.note)}</p></div>
      <img src="assets/${school.photo}.webp" alt="Khuôn viên ${esc(school.name)}" width="720" height="480" fetchpriority="high"></div></section>`
    : pageIntro(school.name, school.note, { trail: [['Trường học', '#/truong-hoc'], [country.name, `#/truong-hoc?country=${school.country}`]] });
  return `${intro}
  <section class="section"><div class="shell detail"><div><h2 class="minor">Thông tin trường</h2>
      ${facts([['Địa điểm', school.place], ['Thế mạnh', school.strengths], ['Học phí', school.tuition], ['Đầu vào', school.entry], ['Học bổng', school.award]])}
      ${school.website ? `<p class="note">${sourceLink(school.website, 'Website của trường')}</p>` : ''}</div>
    ${asideBox(`Kiểm tra hồ sơ vào ${school.name}`, 'Chuẩn bị học bạ, chứng chỉ tiếng Anh nếu có và kỳ bạn dự định nhập học.', consult('Tư vấn hồ sơ trường này', context))}</div></section>
  ${related.length ? `<section class="section snug"><div class="shell"><h2 class="minor">Học bổng của trường</h2>${awardRows(related)}</div></section>` : ''}
  ${videoSection(`Video về ${school.name}`, videos.filter((video) => video.school === key))}
  ${others.length ? `<section class="section band"><div class="shell">${head(`Trường khác tại ${country.name}`, '', link('Tất cả trường', `#/truong-hoc?country=${school.country}`))}${schoolTable(others)}</div></section>` : ''}`;
}

export function awardResults(country, tier, query) {
  const words = fold(query || '').split(/\s+/).filter(Boolean);
  const list = scholarships.filter((item) => (!country || item.country === country) && (!tier || item.tier === tier) && words.every((word) => fold(`${item.name} ${item.school} ${item.value} ${item.extra}`).includes(word)));
  if (!list.length) return [0, `<div class="empty"><h3>Không có suất nào khớp bộ lọc</h3><p>Thử bỏ bớt điều kiện, hoặc gửi học bạ để tư vấn viên tìm suất hợp với GPA của bạn.</p>${consult('Tìm học bổng theo học bạ', { country, context: 'Tìm học bổng theo học bạ', variant: 'secondary' })}</div>`];
  if (country) return [list.length, awardRows(list)];
  return [list.length, countryOrder.filter((key) => list.some((item) => item.country === key)).map((key) => `<div class="group"><div class="group-head"><h2>Học bổng ${esc(countries[key].name)}</h2><p>Thường gặp: ${esc(countries[key].award.charAt(0).toLowerCase() + countries[key].award.slice(1))}</p></div>${awardRows(list.filter((item) => item.country === key))}</div>`).join('')];
}

export function scholarshipsPage(params) {
  const country = Object.hasOwn(countries, params.get('country') || '') ? params.get('country') : '';
  const [count, results] = awardResults(country, '', '');
  return `${pageIntro('Tra cứu học bổng du học', 'Các suất từ trường đối tác tại Úc, Mỹ, Anh, Canada, Singapore, Malaysia và Philippines, kèm điều kiện và kinh nghiệm chuẩn bị hồ sơ.', { label: 'Học bổng', extra: `<div class="intro-actions">${consult('Thẩm định hồ sơ học bổng', { context: 'Thẩm định hồ sơ học bổng' })}<button type="button" class="link-button" data-scroll="cam-nang-hoc-bong">Xem cẩm nang và điều kiện</button></div>` })}
  <section class="section"><div class="shell">
    <form class="filter" data-award-filter data-country="${country}" aria-label="Lọc học bổng">
      <div class="tabs" role="group" aria-label="Chọn quốc gia"><button type="button" data-award-country="" aria-pressed="${!country}">Tất cả</button>${countryPairs.map(([key, name]) => `<button type="button" data-award-country="${key}" aria-pressed="${key === country}">${esc(name)}</button>`).join('')}</div>
      <div class="filter-row">${select('Mức học bổng', 'tier', tiers, '', 'Mọi mức')}<label>Tìm theo tên trường hoặc học bổng<input type="search" name="q" maxlength="60" placeholder="Ví dụ: Sunway, Deakin"></label><p class="filter-count" id="award-count" role="status">${count} suất</p></div>
    </form>
    <div id="award-results">${results}</div>
    ${note('Giá trị và điều kiện là mức tham khảo. Mức học bổng thay đổi theo kỳ, Hằng Lương xác nhận lại với trường khi nộp hồ sơ.')}
  </div></section>

  <section class="section snug"><div class="shell pair">${highlights.slice(1).map((group) => `<div><h2 class="minor">${esc(group.title)}</h2><ul class="ledger value-list">${group.items.map(([name, value, text]) => `<li><strong>${esc(name)}</strong><b>${esc(value)}</b><p>${esc(text)}</p></li>`).join('')}</ul></div>`).join('')}</div></section>

  <section class="section band" id="cam-nang-hoc-bong"><div class="shell">${head('Cẩm nang xin học bổng', 'Kinh nghiệm xử lý hồ sơ tại Hằng Lương, để phân biệt suất cạnh tranh cao và suất vừa sức.')}
    ${columns(guide.groups, paragraph)}</div></section>
  <section class="section"><div class="shell pair">
    <div><h2 class="minor">Hồ sơ cần có</h2><ul class="ledger">${guide.documents.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div>
    <div><h2 class="minor">Nên nộp đơn khi nào</h2><ul class="ledger entries">${guide.timeline.map(([when, text]) => `<li><h3>${esc(when)}</h3><p>${esc(text)}</p></li>`).join('')}</ul></div>
  </div></section>
  <section class="section snug"><div class="shell"><h2 class="minor">Bốn điều dễ làm hụt học bổng</h2>${columns(guide.cautions, paragraph)}</div></section>
  <section class="section snug"><div class="shell"><h2 class="minor">GPA và mức học bổng thường gặp tại Malaysia</h2>
    <table class="data"><thead><tr><th scope="col">GPA THPT</th><th scope="col">Mức học bổng</th><th scope="col">Trường tiêu biểu</th></tr></thead>
    <tbody>${guide.malaysiaTable.map(([gpa, value, list]) => `<tr><th scope="row">${esc(gpa)}</th><td data-label="Mức học bổng" class="strong">${esc(value)}</td><td data-label="Trường">${esc(list)}</td></tr>`).join('')}</tbody></table></div></section>
  ${faqSection('Hỏi nhanh về học bổng', guide.faq)}
  ${closing('Gửi học bạ để biết mình hợp suất nào', 'Tư vấn viên đối chiếu GPA và tiếng Anh của bạn với quỹ học bổng đang mở.', { context: 'Xét học bổng theo học bạ' })}`;
}

export function eventsPage() {
  return `${pageIntro('Lịch hội thảo theo quốc gia', 'Tham dự trực tiếp hoặc trực tuyến cùng đại diện tuyển sinh. Mang theo bảng điểm để được xem hồ sơ và xét học bổng tại chỗ.', { label: 'Hội thảo', extra: jump(countryPairs, 'hoi-thao') })}
  <section class="section"><div class="shell">
    ${countryOrder.map((key) => `<div class="group" id="hoi-thao-${key}"><div class="group-head"><h2>Hội thảo du học ${esc(countries[key].name)}</h2><p>Miễn phí tham dự</p></div>${eventRows(events.filter((item) => item.country === key))}</div>`).join('')}
    ${eventsNote}
  </div></section>
  ${videoSection('Nhìn lại các sự kiện vừa qua', videos.filter((video) => video.event && !video.office), 'band')}
  <section class="section"><div class="shell">${head('Ảnh sự kiện qua các năm', 'Từ tập huấn với trường đối tác năm 2026 đến các ngày hội du học năm 2019. Ảnh lấy từ website Hằng Lương.', sourceLink('https://www.duhochangluong.edu.vn/album.html', 'Xem thư viện ảnh'))}
    <div class="strip">${shots.events.map((item) => shot(item)).join('')}</div></div></section>
  <section class="section snug"><div class="shell pair">
    <div><h2 class="minor">Sự kiện đã diễn ra</h2>${entries(milestones)}</div>
    <div><h2 class="minor">Hoạt động cộng đồng</h2>${entries(community)}</div>
  </div></section>
  ${closing('Không sắp xếp được theo lịch hội thảo?', 'Hằng Lương hẹn riêng tại văn phòng hoặc trực tuyến, kể cả ngoài giờ hành chính nếu hẹn trước.', { context: 'Hẹn riêng ngoài lịch hội thảo' })}`;
}

export function newsPage() {
  const [first, ...rest] = news;
  const company = rest.filter((item) => item.category === 'Tin Hằng Lương');
  const guides = rest.filter((item) => item.category !== 'Tin Hằng Lương');
  return `${pageIntro('Tin và cẩm nang du học', 'Hướng dẫn xin visa, kinh nghiệm xin học bổng, so sánh chi phí và tin hoạt động của Hằng Lương.', { label: 'Tin du học', extra: `<p class="intro-source">${sourceLink('https://www.duhochangluong.edu.vn/tin-tuc-hl7.html', 'Xem toàn bộ bài trên website Hằng Lương')}</p>` })}
  <section class="section"><div class="shell news">${newsFeature(first, 'h2')}${newsList(guides.slice(0, 4))}</div></section>
  <section class="section snug"><div class="shell"><div class="group-head"><h2>Cẩm nang và thông tin trường</h2><p>${guides.length - 4} bài</p></div>${newsList(guides.slice(4), 'two-up')}</div></section>
  <section class="section band"><div class="shell">${head('Tin hoạt động của Hằng Lương', 'Tập huấn với trường đối tác, triển lãm và các buổi gặp đối tác trong năm.')}
    <ul class="news-cards">${company.map((item) => `<li><a href="#/tin-du-hoc/${item.id}"><img src="assets/${esc(item.image || item.thumb)}.webp" alt="" width="1200" height="800" loading="lazy">${newsMeta(item)}<h3>${esc(item.title)}</h3><p>${esc(item.summary)}</p></a></li>`).join('')}</ul></div></section>
  ${closing('Cần tư vấn riêng cho trường hợp của bạn?', 'Mỗi học sinh có điểm xuất phát và mục tiêu khác nhau. Tư vấn viên xem bảng điểm và gợi ý ngành, trường, học bổng.')}`;
}

export function articlePage(item) {
  return `${pageIntro(item.title, `${item.category}${item.updated ? `, cập nhật ${item.updated}` : ''}, khoảng ${item.minutes} phút đọc`, { trail: [['Tin du học', '#/tin-du-hoc']] })}
  <section class="section"><div class="shell detail"><article class="article">
      <img class="article-cover${item.image ? '' : ' small'}" src="assets/${esc(item.image || item.thumb)}.webp" alt="" width="${item.image ? 1200 : 400}" height="${item.image ? 675 : 267}" fetchpriority="high">
      <p class="summary">${esc(item.summary)}</p>
      <h2>Nội dung chính của bài</h2><ol>${item.outline.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>
      ${note('Bản xem trước hiện tóm tắt và mục lục của bài. Toàn văn được chuyển từ website cũ sang khi làm website thật.')}
      <p class="article-actions"><a class="button ink" href="${esc(item.source)}" target="_blank" rel="noopener">Đọc toàn bài trên website Hằng Lương ${icon('arrow_outward')}</a>${item.link ? link('Xem trang liên quan', item.link, 'button secondary') : ''}</p>
    </article>
    ${asideBox('Trao đổi với tư vấn viên', 'Chia sẻ dự định học tập để được hướng dẫn theo trường và kỳ nhập học.', consult(undefined, { context: item.title }))}</div></section>
  <section class="section snug"><div class="shell"><div class="group-head"><h2>Bài khác</h2>${link('Tất cả bài', '#/tin-du-hoc')}</div>${newsList(news.filter((other) => other !== item).slice(0, 3))}</div></section>`;
}

export function resultsPage() {
  const groups = resultGroups.map(([key, name]) => [key, name, visaResults.filter((item) => item[1] === key)]).filter(([, , list]) => list.length);
  return `${pageIntro('Kết quả visa và học bổng của học viên', `${visaResults.length} kết quả Hằng Lương đã đăng trên website công ty trong hai năm 2024 và 2026, xếp theo nước. Mỗi dòng dẫn tới bài gốc.`, { label: 'Kết quả visa', extra: jump(groups.map(([key, name]) => [key, name]), 'ket-qua') })}
  <section class="section"><div class="shell">${head(home.stories.title, home.stories.description, sourceLink(resultsSource, 'Xem mục Khách hàng trên website Hằng Lương'))}${studentWall(students)}</div></section>
  <section class="section snug"><div class="shell">
    ${groups.map(([key, name, list]) => `<div class="group" id="ket-qua-${key}"><div class="group-head"><h2>${esc(name)}</h2><p>${list.length} kết quả</p></div>${resultRows(list)}</div>`).join('')}
    ${note('Tên và kết quả ghi theo bài Hằng Lương đã đăng. Chưa đưa vào bảng: visa du lịch và học sinh dưới 18 tuổi có ghi đủ họ tên.')}
  </div></section>
  ${videoSection('Học viên kể về lúc nhận visa', videos.filter((video) => video.kind === 'Kết quả visa' || video.kind === 'Học viên kể').slice(0, 5), 'band')}
  ${closing('Muốn biết hồ sơ của mình hợp nước nào?', 'Gửi học bạ và ngân sách dự kiến, tư vấn viên đối chiếu với các hồ sơ đã làm.', { context: 'Hỏi về kết quả visa' })}`;
}

function officeSection() {
  return `<section class="section"><div class="shell">${head('Ba văn phòng', officeHours.map(([days, hours]) => `${days}: ${hours.charAt(0).toLowerCase() + hours.slice(1)}`).join('. ') + '.')}
    <ul class="ledger office-rows">${offices.map((office) => `<li><div><h3>${esc(office.name)}</h3><small>Phục vụ ${esc(office.area)}</small></div><p class="with-icon">${icon('location_on')}${esc(office.address)}</p>
      <div class="office-actions">${sourceLink(mapLink(office), 'Chỉ đường')}${consult('Hẹn tại đây', { context: office.name, variant: 'link' })}</div></li>`).join('')}</ul></div></section>`;
}

export function aboutPage() {
  const creed = ([title, text, items]) => `<div><h2>${esc(title)}</h2><p class="lede">${esc(text)}</p>${entries(items.map(([name, detail]) => ['', name, detail]))}</div>`;
  return `${pageIntro('Hằng Lương, tư vấn du học từ năm 2004', about.intro, { label: 'Giới thiệu' })}
  <section class="section"><div class="shell">
    <div class="photo-row">
      <a class="about-video" href="https://www.youtube.com/watch?v=${esc(home.about.videoId)}" target="_blank" rel="noopener" data-video="${esc(home.about.videoId)}" data-title="Giới thiệu Du học Hằng Lương" aria-haspopup="dialog">
        <img src="assets/${esc(home.about.cover)}.webp" width="900" height="474" alt="Văn phòng Hằng Lương tại TP.HCM" fetchpriority="high">
        <span class="about-play"><span class="play-mark" aria-hidden="true"></span>Xem video giới thiệu</span></a>
      <div class="photo-side"><p class="motto">${esc(about.motto)}</p>${shot(shots.team)}</div>
    </div>
  </div></section>
  <section class="section snug"><div class="shell"><div class="creed">${creed(about.vision)}${creed(about.mission)}</div></div></section>
  <section class="section band"><div class="shell">${head('Sáu việc Hằng Lương làm cùng học sinh', 'Từ lúc chọn ngành đến khi tốt nghiệp và đi làm ở nước ngoài.')}
    <ol class="ledger steps">${about.services.map(([title, text, mark]) => `<li>${icon(mark)}<strong>${esc(title)}</strong><span>${esc(text)}</span></li>`).join('')}</ol></div></section>
  <section class="section"><div class="shell"><div class="split">
    <div class="split-head"><h2>Pháp lý và ghi nhận</h2>${shot(shots.fanshawe, 'r45')}</div>
    <div>${facts(about.legal)}<figure class="award-photo"><img src="assets/award.webp" width="1050" height="309" loading="lazy" alt="Hằng Lương nhận giấy khen của Sở Giáo dục và Đào tạo TP.HCM năm 2025"><figcaption class="note">Giấy khen năm học 2024-2025.</figcaption></figure></div>
  </div><div class="strip after-split">${shots.awards.map((item) => shot(item)).join('')}</div></div></section>
  <section class="section snug"><div class="shell">${head(home.partners.title, home.partners.description, link('Xem trường theo quốc gia', '#/truong-hoc'))}
    <ul class="partner-list">${partners.map(([key, name, text]) => `<li>${key ? `<a href="#/truong/${key}">` : '<div>'}<strong>${esc(name)}</strong><span>${esc(text)}</span>${key ? '</a>' : '</div>'}</li>`).join('')}</ul></div></section>
  <section class="section snug"><div class="shell pair">
    <div><h2 class="minor">Sự kiện và hoạt động</h2>${entries(milestones)}</div>
    <div><h2 class="minor">Trách nhiệm với cộng đồng</h2>${entries(community)}</div>
  </div></section>
  <section class="section snug"><div class="shell">${head(home.stories.title, home.stories.description, link(`Xem ${visaResults.length} kết quả visa`, '#/ket-qua-visa'))}${studentWall(students)}${storyList(stories)}</div></section>
  ${videoSection(home.videos.title, videos.filter((video) => video.kind === 'Học viên kể').slice(0, 6), 'band')}
  ${officeSection()}
  ${videoSection('Khai trương văn phòng Tây Ninh', videos.filter((video) => video.office))}`;
}

export function contactPage() {
  return `${pageIntro('Liên hệ và đặt lịch tư vấn', 'Gặp tư vấn viên tại văn phòng hoặc trao đổi trực tuyến, trong giờ hành chính hoặc ngoài giờ nếu hẹn trước.', { label: 'Liên hệ' })}
  ${contactSection(home.contact.title, home.contact.description)}
  <section class="section"><div class="shell pair">
    <div><h2 class="minor">Liên hệ trực tiếp</h2><dl class="ledger facts">
      <div><dt>${icon('call')}Hotline</dt><dd><a class="text-link" href="tel:${contact.phone}">${contact.phoneText}</a>, <a class="text-link" href="tel:${contact.phone2}">${contact.phone2Text}</a></dd></div>
      <div><dt>${icon('mail')}Email</dt><dd><a class="text-link" href="mailto:${contact.email}">${contact.email}</a></dd></div>
      <div><dt>${icon('chat')}Nhắn tin</dt><dd>${sourceLink(contact.zalo, 'Zalo')} ${sourceLink(contact.messenger, 'Messenger')}</dd></div></dl></div>
    <div><h2 class="minor">Tư vấn ngoài giờ</h2><p class="lede">Dành cho phụ huynh và học sinh bận trong giờ làm việc. Chọn “Ngoài giờ, hẹn trước” khi gửi yêu cầu, Hằng Lương gọi lại để chốt giờ gặp.</p><p class="note">${consult('Chọn lịch ngoài giờ', { context: 'Tư vấn ngoài giờ', variant: 'secondary' })}</p></div>
  </div></section>`;
}

export function finderPage(params) {
  const country = Object.hasOwn(countries, params.get('country') || '') ? params.get('country') : '';
  const field = params.get('field') || '';
  const level = params.get('level') || '';
  const query = params.get('q') || '';
  const words = fold(query).split(/\s+/).filter(Boolean);
  const found = Object.keys(schools).filter((key) => {
    const school = schools[key];
    return (!country || school.country === country) && (!field || school.f.includes(Number(field))) && (!level || school.l.includes(Number(level)))
      && words.every((word) => fold(`${school.name} ${school.strengths} ${school.place} ${school.note}`).includes(word));
  });
  const results = found.length ? `${schoolTable(found, { withCountry: !country })}${note('Học phí và học bổng là mức tham khảo, trường cập nhật theo từng kỳ nhập học.')}`
    : `<div class="empty"><h3>Chưa có trường khớp bộ lọc</h3><p>Thử đổi tiêu chí. Danh sách trên website chỉ gồm trường tiêu biểu, tư vấn viên có thể gợi ý thêm.</p>${consult('Hỏi tư vấn viên', { country, context: 'Tìm trường và khóa học', variant: 'secondary' })}</div>`;
  return `${pageIntro('Tìm trường và khóa học', 'Lọc trường đối tác theo quốc gia, nhóm ngành và bậc học.', { label: 'Tìm trường', trail: [['Trường học', '#/truong-hoc']] })}
  <section class="section"><div class="shell">
    <form class="finder" data-filter="tim-khoa-hoc" aria-label="Bộ lọc trường">
      <label>Từ khóa<input type="search" name="q" value="${esc(query)}" maxlength="80" placeholder="Tên trường hoặc ngành, ví dụ: Monash, điều dưỡng"></label>
      ${select('Quốc gia', 'country', countryPairs, country, 'Tất cả quốc gia')}${select('Ngành học', 'field', asPairs(fields), field, 'Tất cả ngành')}${select('Bậc học', 'level', asPairs(levels), level, 'Tất cả bậc học')}
      <button class="button primary" type="submit">${icon('search')}Tìm trường</button></form>
    <div class="group-head"><h2 role="status">${found.length} trường phù hợp${country ? ` tại ${esc(countries[country].name)}` : ''}</h2>${params.size ? link('Xóa bộ lọc', '#/tim-khoa-hoc') : ''}</div>${results}
  </div></section>`;
}

export function hollandPage() {
  return `${pageIntro('Trắc nghiệm hướng nghiệp Holland', 'Xem sở thích nghề nghiệp của bạn nghiêng về nhóm nào trong sáu nhóm RIASEC, để có thêm căn cứ khi chọn ngành.', { label: 'Hướng nghiệp' })}
  <section class="section"><div class="shell detail">
    <div><div class="quiz" id="quiz" aria-live="polite"></div>
      ${note('Bản xem trước dùng 30 câu rút gọn để thử cách vận hành. Bộ 108 câu và quy tắc tính điểm của Hằng Lương được nhập khi làm website thật.')}</div>
    <aside><h2 class="minor">Sáu nhóm RIASEC</h2><ul class="ledger entries">${Object.entries(holland.groups).map(([letter, [name, text, majors, mark]]) => `<li><h3 class="with-icon">${icon(mark)}${letter}, ${esc(name)}</h3><p>${esc(text)}</p><p>Ngành tiêu biểu: ${esc(majors.charAt(0).toLowerCase() + majors.slice(1))}.</p></li>`).join('')}</ul></aside>
  </div></section>`;
}

export function searchPage(query) {
  const index = [
    ...countryOrder.map((key) => [`Du học ${countries[key].name}`, 'Quốc gia', `#/quoc-gia/${key}`, countries[key].tagline]),
    ...Object.entries(schools).map(([key, school]) => [school.name, 'Trường', `#/truong/${key}`, `${school.place}. ${school.strengths}`]),
    ...scholarships.map((item) => [item.name, 'Học bổng', `#/hoc-bong?country=${item.country}`, `${item.school}. ${item.value}`]),
    ...news.map((item) => [item.title, 'Tin du học', `#/tin-du-hoc/${item.id}`, item.summary]),
    ...events.map((item) => [item.title, 'Hội thảo', '#/hoi-thao', `${dateParts(item.date).short}, ${item.place}`]),
    ...visaResults.map(([name, , outcome, detail]) => [name, 'Kết quả visa', '#/ket-qua-visa', `${outcome}${detail ? `. ${detail}` : ''}`]),
    ['Kết quả visa và học bổng của học viên', 'Kết quả visa', '#/ket-qua-visa', 'Malaysia, Singapore, Úc, Canada, Mỹ'],
    ['Trắc nghiệm hướng nghiệp Holland', 'Công cụ', '#/huong-nghiep', 'RIASEC chọn ngành'],
    ['Giới thiệu Hằng Lương', 'Giới thiệu', '#/gioi-thieu', 'Giấy phép, dịch vụ, văn phòng'],
    ['Liên hệ và đặt lịch tư vấn', 'Liên hệ', '#/lien-he', 'Văn phòng TP.HCM, Lâm Đồng, Tây Ninh'],
  ];
  const words = fold(query.trim()).split(/\s+/).filter(Boolean);
  const results = words.length ? index.filter((item) => words.every((word) => fold(item.join(' ')).includes(word))) : [];
  const list = results.length ? `<p class="note" role="status">${results.length} kết quả</p><ul class="ledger search-results">${results.map(([title, type, url, description]) => `<li><a href="${url}"><small>${type}</small><h3>${esc(title)}</h3><p>${esc(description)}</p></a></li>`).join('')}</ul>`
    : query ? `<div class="empty search-results" role="status"><h3>Chưa tìm thấy nội dung cho “${esc(query)}”</h3><p>Thử một từ khóa khác, chẳng hạn Malaysia hoặc học bổng.</p>${link('Xem tất cả quốc gia', '#/quoc-gia')}</div>` : '';
  return `${pageIntro('Tìm trên website', query ? `Kết quả cho “${query}”` : 'Nhập tên trường, quốc gia, học bổng hoặc chủ đề bạn cần.', { label: 'Tìm kiếm' })}
    <section class="section"><div class="shell reading"><form class="search-row" data-site-search><label for="query" class="sr-only">Từ khóa</label><input type="search" id="query" name="q" value="${esc(query)}" required maxlength="100"><button class="button ink" type="submit">${icon('search')}Tìm</button></form>
    ${list}</div></section>`;
}
