/* Moor Graphix — Case Study Share Bar
   Drop-in: <script src="../assets/js/share.js" defer></script>
   Optional placement: put <div data-mg-share></div> where you want the bar.
   Without it, the bar is inserted after the page's first <section>. */
(function () {
  if (window.__mgShare) return;
  window.__mgShare = true;

  var meta = function (sel) { var m = document.querySelector(sel); return m ? m.getAttribute('content') : ''; };
  var canon = document.querySelector('link[rel="canonical"]');
  var baseUrl = (canon && canon.href) || meta('meta[property="og:url"]') || (location.origin + location.pathname);
  var title = meta('meta[property="og:title"]') || document.title;
  var desc = meta('meta[property="og:description"]') || meta('meta[name="description"]');

  function tagged(src) {
    var sep = baseUrl.indexOf('?') > -1 ? '&' : '?';
    return baseUrl + sep + 'utm_source=' + src + '&utm_medium=social&utm_campaign=case_study_share';
  }

  var css = '' +
    '.mg-share{max-width:1100px;margin:48px auto;padding:22px 26px;display:flex;flex-wrap:wrap;align-items:center;gap:14px 18px;' +
    'border:1px solid rgba(106,171,255,.25);border-radius:14px;background:rgba(80,140,255,.06);font-family:Syne,sans-serif;position:relative;z-index:2}' +
    '.mg-share__label{color:#F0E6D2;font-size:.8rem;letter-spacing:.18em;text-transform:uppercase;margin-right:auto}' +
    '.mg-share__btns{display:flex;flex-wrap:wrap;gap:10px}' +
    '.mg-share__btn{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;cursor:pointer;' +
    'border:1px solid rgba(106,171,255,.35);background:rgba(80,140,255,.12);color:#6AABFF;font:600 .8rem Syne,sans-serif;' +
    'letter-spacing:.06em;text-decoration:none;transition:background .2s,color .2s,transform .2s}' +
    '.mg-share__btn:hover,.mg-share__btn:focus-visible{background:#6AABFF;color:#020408;transform:translateY(-1px);outline:none}' +
    '.mg-share__btn svg{width:16px;height:16px;fill:currentColor}' +
    '.mg-share__toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(20px);opacity:0;pointer-events:none;' +
    'background:#F0E6D2;color:#020408;padding:12px 20px;border-radius:10px;font:600 .85rem Syne,sans-serif;transition:all .3s;z-index:9999;max-width:90vw;text-align:center}' +
    '.mg-share__toast.on{opacity:1;transform:translateX(-50%) translateY(0)}' +
    '@media(max-width:640px){.mg-share{margin:32px 16px;padding:18px}.mg-share__label{width:100%}}' +
    '@media(prefers-reduced-motion:reduce){.mg-share__btn,.mg-share__toast{transition:none}}';

  var icons = {
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.4-3.4a3 3 0 1 1 4.2 4.2l-2.1 2.1a1 1 0 1 1-1.4-1.4l2.1-2.1a1 1 0 1 0-1.4-1.4L12 13.4a1 1 0 0 1-1.4 0zm2.8-2.8a1 1 0 0 1 0 1.4L10 15.4a3 3 0 1 1-4.2-4.2l2.1-2.1a1 1 0 1 1 1.4 1.4l-2.1 2.1a1 1 0 1 0 1.4 1.4L12 10.6a1 1 0 0 1 1.4 0z"/></svg>'
  };

  var toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'mg-share__toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('on');
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove('on'); }, 3200);
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (res) {
      var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); res();
    });
  }

  function track(net) {
    try { if (window.gtag) gtag('event', 'share', { method: net, content_type: 'case_study', item_id: location.pathname }); } catch (e) {}
  }

  function popup(url) {
    var w = 600, h = 640, l = (screen.width - w) / 2, t = (screen.height - h) / 2;
    var win = window.open(url, 'mgshare', 'width=' + w + ',height=' + h + ',left=' + l + ',top=' + t + ',noopener');
    if (!win) location.href = url;
  }

  var actions = {
    linkedin: function () { popup('https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(tagged('linkedin'))); },
    facebook: function () { popup('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(tagged('facebook'))); },
    instagram: function () {
      var u = tagged('instagram');
      if (navigator.share && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
        navigator.share({ title: title, text: desc, url: u }).catch(function () {});
      } else {
        copy(u).then(function () { toast('Link copied — paste it into your Instagram story or bio.'); });
      }
    },
    copy: function () { copy(tagged('copy')).then(function () { toast('Case study link copied.'); }); }
  };

  function build() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    var bar = document.createElement('aside');
    bar.className = 'mg-share';
    bar.setAttribute('aria-label', 'Share this case study');
    bar.innerHTML = '<span class="mg-share__label">Share this case study</span><div class="mg-share__btns">' +
      '<button type="button" class="mg-share__btn" data-net="linkedin" aria-label="Share on LinkedIn">' + icons.linkedin + 'LinkedIn</button>' +
      '<button type="button" class="mg-share__btn" data-net="facebook" aria-label="Share on Facebook">' + icons.facebook + 'Facebook</button>' +
      '<button type="button" class="mg-share__btn" data-net="instagram" aria-label="Share on Instagram">' + icons.instagram + 'Instagram</button>' +
      '<button type="button" class="mg-share__btn" data-net="copy" aria-label="Copy link">' + icons.link + 'Copy Link</button>' +
      '</div>';

    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-net]'); if (!b) return;
      var net = b.getAttribute('data-net'); actions[net](); track(net);
    });

    var slot = document.querySelector('[data-mg-share]');
    if (slot) { slot.replaceWith(bar); return; }

    var hero = document.querySelector('.hero');
    var anchor = hero;
    if (hero && hero.nextElementSibling && /strip/.test(hero.nextElementSibling.className || '')) anchor = hero.nextElementSibling;
    var end = document.querySelector('.cta-wrap') || document.querySelector('footer');

    if (anchor) anchor.parentNode.insertBefore(bar, anchor.nextSibling);
    else if (end) end.parentNode.insertBefore(bar, end);
    else document.body.appendChild(bar);

    if (anchor && end) {
      var bar2 = bar.cloneNode(true);
      bar2.addEventListener('click', function (e) {
        var b = e.target.closest('[data-net]'); if (!b) return;
        var net = b.getAttribute('data-net'); actions[net](); track(net);
      });
      end.parentNode.insertBefore(bar2, end);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
