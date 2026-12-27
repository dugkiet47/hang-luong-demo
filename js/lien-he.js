/* Cụm liên hệ nhanh ở góc dưới bên phải, dùng chung cho 3 mẫu: Zalo, Hotline, Yêu cầu gọi lại.
   Hình thức nằm trong lien-he.css, chọn theo <body data-lien-he="1|2|3">.
   Bản demo: form gọi lại chưa gửi đi đâu. Khi làm web thật, nối vào nơi lưu khách và thông báo Zalo. */
const PHONE = '0932233521';
const PHONE_TEXT = '093 2233 521';
const icons = {
  zalo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.49 10.2722v-.4496h1.3467v6.3218h-.7704a.576.576 0 01-.5763-.5729l-.0006.0005a3.273 3.273 0 01-1.9372.6321c-1.8138 0-3.2844-1.4697-3.2844-3.2823 0-1.8125 1.4706-3.2822 3.2844-3.2822a3.273 3.273 0 011.9372.6321l.0006.0005zM6.9188 7.7896v.205c0 .3823-.051.6944-.2995 1.0605l-.03.0343c-.0542.0615-.1815.206-.2421.2843L2.024 14.8h4.8948v.7682a.5764.5764 0 01-.5767.5761H0v-.3622c0-.4436.1102-.6414.2495-.8476L4.8582 9.23H.1922V7.7896h6.7266zm8.5513 8.3548a.4805.4805 0 01-.4803-.4798v-7.875h1.4416v8.3548H15.47zM20.6934 9.6C22.52 9.6 24 11.0807 24 12.9044c0 1.8252-1.4801 3.306-3.3066 3.306-1.8264 0-3.3066-1.4808-3.3066-3.306 0-1.8237 1.4802-3.3044 3.3066-3.3044zm-10.1412 5.253c1.0675 0 1.9324-.8645 1.9324-1.9312 0-1.065-.865-1.9295-1.9324-1.9295s-1.9324.8644-1.9324 1.9295c0 1.0667.865 1.9312 1.9324 1.9312zm10.1412-.0033c1.0737 0 1.945-.8707 1.945-1.9453 0-1.073-.8713-1.9436-1.945-1.9436-1.0753 0-1.945.8706-1.945 1.9436 0 1.0746.8697 1.9453 1.945 1.9453z"/></svg>',
  call: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z"/><path d="M20.5 3.5 14 10m0-5.5V10h5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const glass = document.body.dataset.lienHe === '3' ? '<span class="glass" data-glass="20" aria-hidden="true"></span>' : '';

document.body.insertAdjacentHTML('beforeend', `
<nav class="lh" aria-label="Liên hệ nhanh">${glass}
  <a class="lh-zalo" href="https://zalo.me/${PHONE}" target="_blank" rel="noopener" aria-label="Nhắn Zalo cho Hằng Lương">${icons.zalo}<span>Zalo</span></a>
  <a class="lh-call" href="tel:${PHONE}" aria-label="Gọi hotline ${PHONE_TEXT}">${icons.call}<span>Hotline</span></a>
  <button class="lh-back" type="button" aria-haspopup="dialog" aria-label="Yêu cầu gọi lại">${icons.back}<span class="lh-long">Yêu cầu gọi lại</span><span class="lh-short" aria-hidden="true">Gọi lại</span></button>
</nav>
<dialog class="lh-dialog" aria-labelledby="lh-title">
  <button class="lh-close" type="button" aria-label="Đóng"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
  <form class="lh-form" novalidate>
    <h2 id="lh-title">Để Hằng Lương gọi lại</h2>
    <p>Tư vấn viên sẽ gọi theo khung giờ bạn chọn.</p>
    <label>Số điện thoại<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required aria-describedby="lh-error"></label>
    <p class="lh-error" id="lh-error" role="alert" hidden>Hãy nhập số điện thoại 10 chữ số, bắt đầu bằng số 0.</p>
    <label>Gọi vào lúc<select name="time"><option>Giờ hành chính</option><option>Sáng Thứ Bảy</option><option>Ngoài giờ, hẹn trước</option></select></label>
    <button class="lh-send" type="submit">Yêu cầu gọi lại</button>
    <small>Bản xem trước, vui lòng nhập số thử nghiệm.</small>
  </form>
  <div class="lh-done" role="status" tabindex="-1" hidden><h2>Đã ghi nhận yêu cầu thử</h2><p>Đây là bản xem trước nên yêu cầu chưa được gửi tới Hằng Lương.</p><button class="lh-send" type="button" data-close>Đóng</button></div>
</dialog>`);

const dialog = document.querySelector('.lh-dialog');
const form = dialog.querySelector('form');
const done = dialog.querySelector('.lh-done');
const error = dialog.querySelector('.lh-error');
const phone = form.elements.phone;
function showError(show) {
  error.hidden = !show;
  phone.setAttribute('aria-invalid', String(show));
}
document.querySelector('.lh-back').addEventListener('click', () => {
  form.reset();
  showError(false);
  form.hidden = false;
  done.hidden = true;
  dialog.showModal();
  phone.focus();
});
dialog.addEventListener('click', ({ target }) => { if (target === dialog || target.closest('.lh-close, [data-close]')) dialog.close(); });
phone.addEventListener('input', () => showError(false));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!/^(0|\+?84)\d{9}$/.test(phone.value.replace(/[\s.-]/g, ''))) { showError(true); phone.focus(); return; }
  form.hidden = true;
  done.hidden = false;
  done.focus();
});

/* Mẫu 3: thanh kính đổi chữ trắng hoặc đen theo nền phía sau. */
if (glass) {
  const bar = document.querySelector('.lh');
  const hero = document.querySelector('#hero');
  const update = () => {
    const box = bar.getBoundingClientRect();
    const middle = box.top + box.height / 2;
    const back = hero.getBoundingClientRect();
    bar.classList.toggle('is-over-dark', back.top < middle && back.bottom > middle);
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}
