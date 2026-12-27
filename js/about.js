import { home } from '../data/content.js';
import { icon, esc, tint } from './ui.js';

const ribbon = `<svg class="ribbon" viewBox="0 0 1300 560" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" stroke-width="94" aria-hidden="true">
      <path d="M-70 600C40 330 210 90 410 120s200 330 10 340S250 170 520 40 900-60 960-120" opacity=".1"/>
      <path d="M640-90c-10 260 110 560 370 590s380-230 210-330-470 20-620 180-190 220-210 290" opacity=".08"/></svg>`;

export function aboutSection() {
  const { about } = home;
  return `<section class="section" aria-labelledby="about-title"><div class="shell"><div class="about-red">${ribbon}
    <div class="about-red-top"><div class="about-red-copy"><h2 id="about-title">${tint(about.title)}</h2><p class="lede">${esc(about.description)}</p><a class="button light" href="#/gioi-thieu">Đọc thêm về Hằng Lương${icon('arrow_forward')}</a></div>
      <a class="about-video" href="https://www.youtube.com/watch?v=${esc(about.videoId)}" target="_blank" rel="noopener" data-video="${esc(about.videoId)}" data-title="Giới thiệu Du học Hằng Lương" aria-haspopup="dialog" aria-label="Xem video giới thiệu Hằng Lương">
        <img src="assets/${esc(about.cover)}.webp" width="900" height="474" loading="lazy" alt="Văn phòng Hằng Lương tại TP.HCM"><span class="reel-play" aria-hidden="true"></span></a></div>
    <ul class="about-red-facts">${about.facts.map(([name, text, mark]) => `<li>${icon(mark)}<strong>${esc(name)}</strong><span>${esc(text)}</span></li>`).join('')}</ul></div></div></section>`;
}
