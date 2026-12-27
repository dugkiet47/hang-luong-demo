import { holland } from '../data/content.js';
import { esc, consult } from './ui.js';

const KEY = 'hang-luong-holland';
const total = holland.statements.length;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved.slice(0, total) : [];
  } catch { return []; }
}
function save(answers) {
  try { localStorage.setItem(KEY, JSON.stringify(answers)); } catch { /* trình duyệt chặn lưu: vẫn làm bài được trong phiên này */ }
}
let answers = load();

function question() {
  const index = answers.length;
  const [, text] = holland.statements[index];
  return `<div class="quiz-top"><span>Câu ${index + 1} trên ${total}</span><span>${Math.round((index / total) * 100)}%</span></div>
    <div class="quiz-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${index}" aria-label="Tiến độ làm bài"><span style="width:${(index / total) * 100}%"></span></div>
    <h2 tabindex="-1">${esc(text)}</h2>
    <div class="quiz-answers">${holland.answers.map(([label, score]) => `<button type="button" data-quiz-answer="${score}">${esc(label)}</button>`).join('')}</div>
    <div class="quiz-foot"><button type="button" class="link-button" data-quiz-back${index ? '' : ' disabled'}>Quay lại câu trước</button><span>Bài làm tự lưu trên máy này.</span></div>`;
}

function result() {
  const scores = Object.fromEntries(Object.keys(holland.groups).map((letter) => [letter, 0]));
  holland.statements.forEach(([letter], index) => { scores[letter] += answers[index] || 0; });
  const max = (total / 6) * 2;
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const top = ranked.slice(0, 3);
  const code = top.map(([letter]) => letter).join('');
  return `<div class="quiz-result"><div class="quiz-top"><span>Kết quả của bạn</span><span>Mã Holland ${code}</span></div>
    <h2 tabindex="-1">Bạn nghiêng về nhóm ${top.map(([letter]) => esc(holland.groups[letter][0])).join(', ')}</h2>
    <ul class="score-list">${ranked.map(([letter, score], index) => `<li${index < 3 ? ' class="top"' : ''}><b>${letter}</b><strong>${esc(holland.groups[letter][0])}</strong><span class="bar"><span style="width:${(score / max) * 100}%"></span></span><em>${score}/${max}</em></li>`).join('')}</ul>
    ${top.map(([letter]) => `<p><b>${esc(holland.groups[letter][0])}:</b> ${esc(holland.groups[letter][2])}.</p>`).join('')}
    <p class="note">Kết quả cho biết xu hướng sở thích, chưa xét học lực và ngân sách. Tư vấn viên đọc kết quả cùng bạn để chọn ngành và trường cụ thể.</p>
    <div class="quiz-actions">${consult('Đặt lịch đọc kết quả', { context: `Kết quả Holland: ${code}` })}<button type="button" class="button secondary" data-quiz-reset>Làm lại</button></div></div>`;
}

export function renderQuiz(focus = false) {
  const root = document.querySelector('#quiz');
  if (!root) return;
  root.innerHTML = answers.length >= total ? result() : question();
  if (focus) root.querySelector('h2').focus({ preventScroll: true });
}

export function quizClick(control) {
  if (control.hasAttribute('data-quiz-answer')) answers.push(Number(control.dataset.quizAnswer));
  else if (control.hasAttribute('data-quiz-back')) answers.pop();
  else if (control.hasAttribute('data-quiz-reset')) answers = [];
  else return;
  save(answers);
  renderQuiz(true);
}
