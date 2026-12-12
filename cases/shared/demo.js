(function () {
  var framed = window.self !== window.top;
  var css = [
    '.pd-badge{position:fixed;left:14px;bottom:14px;z-index:9999;display:flex;align-items:center;gap:8px;height:40px;padding:0 16px 0 12px;border-radius:20px;background:#262a31;color:#f5f6f3;font:600 14px/1 system-ui,-apple-system,"Segoe UI",sans-serif;text-decoration:none;box-shadow:0 8px 24px -8px rgba(0,0,0,.5)}',
    '.pd-badge i{display:flex;gap:2px}.pd-badge i b{width:6px;height:12px;border-radius:2px;background:#8b919a}.pd-badge i b:last-child{background:#ff5a1f}',
    '.pd-badge:hover{background:#ff5a1f;color:#fff}.pd-badge:hover i b{background:#fff}',
    '.pd-badge{transform:translateY(80px);opacity:0;transition:transform .3s cubic-bezier(.2,.9,.3,1),opacity .2s}.pd-badge.on,.pd-badge:focus-visible{transform:none;opacity:1}',
    '.pd-toast{position:fixed;right:18px;bottom:18px;z-index:10000;width:min(360px,calc(100vw - 24px));background:#fff;color:#1d2228;border-radius:16px;box-shadow:0 24px 60px -20px rgba(0,0,0,.55),0 0 0 1px rgba(0,0,0,.06);font:400 14px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;overflow:hidden;transform:translateY(24px);opacity:0;transition:transform .35s cubic-bezier(.2,.9,.3,1.2),opacity .25s}',
    '.pd-toast.on{transform:none;opacity:1}',
    '.pd-toast__head{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#f1f4f7;border-bottom:1px solid #e3e8ee}',
    '.pd-toast__ava{width:34px;height:34px;border-radius:50%;background:#2aa3e6;display:grid;place-items:center;flex:none}',
    '.pd-toast__ava svg{width:18px;height:18px}',
    '.pd-toast__who{flex:1;min-width:0}.pd-toast__who b{display:block;font-weight:700;font-size:14px}.pd-toast__who span{color:#6b7480;font-size:12px}',
    '.pd-toast__x{width:28px;height:28px;border:0;border-radius:50%;background:transparent;font-size:20px;line-height:1;color:#6b7480;cursor:pointer}',
    '.pd-toast__x:hover{background:#e3e8ee}',
    '.pd-toast__body{padding:14px 16px 6px}',
    '.pd-toast__title{font-weight:700;font-size:15px;margin-bottom:8px}',
    '.pd-toast__row{display:grid;grid-template-columns:96px 1fr;gap:8px;padding:3px 0;border-top:1px dashed #e3e8ee}',
    '.pd-toast__row span{color:#6b7480}.pd-toast__row b{font-weight:600;word-break:break-word}',
    '.pd-toast__btns{display:flex;gap:8px;padding:10px 16px 14px}',
    '.pd-toast__btns span{flex:1;text-align:center;padding:8px 0;border-radius:8px;background:#eef6fc;color:#1f7fc0;font-weight:600;font-size:13px}',
    '.pd-toast__note{padding:10px 16px;background:#fff6ef;color:#9a4a1d;font-size:12px;border-top:1px solid #f6dfcd}',
    '@media (max-width:560px){.pd-toast{right:12px;bottom:12px}.pd-badge{left:10px;bottom:10px;height:36px;font-size:13px}}',
    '@media (prefers-reduced-motion:reduce){.pd-toast,.pd-badge{transition:none}}'
  ].join('');
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  if (!framed && location.search.indexOf('shot') < 0) {
    var a = document.createElement('a');
    a.className = 'pd-badge';
    a.href = '../../index.html#cases';
    a.innerHTML = '<i aria-hidden="true"><b></b><b></b><b></b></i>Портфолио «Подача»';
    document.addEventListener('DOMContentLoaded', function () {
      document.body.appendChild(a);
      var show = function () { a.classList.toggle('on', window.scrollY > 260); };
      window.addEventListener('scroll', show, { passive: true });
      show();
    });
  }

  var timer;
  window.leadDemo = function (title, rows, who) {
    who = who || 'диспетчеру';
    var old = document.querySelector('.pd-toast');
    if (old) old.remove();
    clearTimeout(timer);
    var t = document.createElement('div');
    t.className = 'pd-toast';
    t.setAttribute('role', 'status');
    var now = new Date();
    var hm = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2);
    t.innerHTML =
      '<div class="pd-toast__head"><span class="pd-toast__ava"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M21.4 4.2 2.9 11.4c-1 .4-1 1.8.1 2.1l4.6 1.4 1.8 5.5c.3.8 1.3 1 1.9.4l2.6-2.5 4.8 3.5c.7.5 1.7.1 1.9-.7l3.3-15.4c.2-1-.8-1.8-1.7-1.4Zm-3.6 4-8.4 7.6-.3 3.4-1.4-4.3 10.1-6.7Z"/></svg></span>' +
      '<span class="pd-toast__who"><b>Бот заявок</b><span>' + esc(who) + ', ' + hm + '</span></span>' +
      '<button class="pd-toast__x" type="button" aria-label="Закрыть">×</button></div>' +
      '<div class="pd-toast__body"><div class="pd-toast__title">Новая заявка: ' + esc(title) + '</div>' +
      rows.filter(function (r) { return r[1] !== undefined && r[1] !== ''; }).map(function (r) {
        return '<div class="pd-toast__row"><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>';
      }).join('') +
      '</div><div class="pd-toast__btns"><span>Взять в работу</span><span>Отправить КП</span></div>' +
      '<div class="pd-toast__note">Так заявка придёт ' + esc(who) + ' в Telegram или MAX. Это демо: данные никуда не отправлены.</div>';
    document.body.appendChild(t);
    t.querySelector('.pd-toast__x').addEventListener('click', function () { t.remove(); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { t.classList.add('on'); }); });
    timer = setTimeout(function () { t.classList.remove('on'); setTimeout(function () { t.remove(); }, 400); }, 14000);
  };
})();
