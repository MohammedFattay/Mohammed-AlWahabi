// Al-Wahhabi Real Estate Prestige - Shared Navigation, Drawer & Utilities
(function () {
  const NAV_ITEMS = [
    { href: 'index.html', label: 'الرئيسية', icon: 'domain', key: 'home' },
    { href: 'listings.html', label: 'العروض المتاحة', icon: 'real_estate_agent', key: 'listings', badge: '17' },
    { href: 'request.html', label: 'طلب / عرض عقار', icon: 'add_business', key: 'request' },
    { href: 'academy.html', label: 'الأكاديمية العقارية', icon: 'school', key: 'academy' },
    { href: 'booking.html', label: 'حجز استشارة', icon: 'calendar_month', key: 'booking' },
    { href: 'brochure.html', label: 'استوديو البروشور', icon: 'menu_book', key: 'brochure' },
    { href: 'index.html#real-estate-tools', label: 'أدوات وأنظمة عقارية', icon: 'account_balance', key: 'tools' },
  ];

  function getCurrentPageKey() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    if (path === '' || path === 'index.html') return 'home';
    if (path.startsWith('listings') || path.startsWith('property')) return 'listings';
    if (path.startsWith('request')) return 'request';
    if (path.startsWith('academy')) return 'academy';
    if (path.startsWith('booking')) return 'booking';
    if (path.startsWith('brochure')) return 'brochure';
    return 'home';
  }

  function injectMobileDrawer() {
    if (document.getElementById('mobile-drawer')) return;
    const currentKey = getCurrentPageKey();

    const drawer = document.createElement('div');
    drawer.id = 'mobile-drawer';
    drawer.className = 'fixed inset-0 z-[70] hidden';
    drawer.setAttribute('aria-hidden', 'true');

    const linksHtml = NAV_ITEMS.map((item) => {
      const isActive = item.key === currentKey;
      const activeCls = isActive
        ? 'bg-fal-gold-light text-navy-deep font-bold border border-fal-gold/40'
        : 'text-on-surface hover:bg-surface-container-low';
      const badgeHtml = item.badge
        ? `<span class="mr-auto px-2 py-0.5 rounded-full bg-fal-gold text-navy-deep text-[11px] font-bold">${item.badge}</span>`
        : '';
      return `
        <a href="${item.href}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeCls}">
          <span class="material-symbols-outlined text-[20px] ${isActive ? 'text-secondary' : 'text-fal-gold'}">${item.icon}</span>
          <span class="font-label-lg text-label-lg">${item.label}</span>
          ${badgeHtml}
        </a>
      `;
    }).join('');

    drawer.innerHTML = `
      <div id="mobile-drawer-backdrop" class="fixed inset-0 bg-navy-deep/50 backdrop-blur-sm opacity-0"></div>
      <aside id="mobile-drawer-panel" class="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-warm-ivory shadow-2xl flex flex-col translate-x-full z-10 pt-safe pb-safe">
        <div class="p-5 border-b border-fal-gold/20 flex items-center justify-between bg-surface-container-low">
          <div class="flex items-center gap-3">
            <img src="assets/images/mohammed-alwahhabi.jpg" alt="محمد الوهابي" class="w-11 h-11 rounded-full object-cover border-2 border-fal-gold" />
            <div class="flex flex-col">
              <span class="font-headline-sm text-navy-deep font-bold leading-tight">محمد الوهابي</span>
              <span class="font-caption text-caption text-secondary">رخصة فال: 1100008160</span>
            </div>
          </div>
          <button type="button" id="close-mobile-drawer" class="w-10 h-10 rounded-lg flex items-center justify-center text-navy-deep hover:bg-surface-container-high" aria-label="إغلاق القائمة">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        <div class="flex-1 overflow-y-auto p-4 flex flex-col gap-1.5">
          ${linksHtml}
        </div>
        <div class="p-4 border-t border-fal-gold/20 bg-surface-container-low flex flex-col gap-2.5">
          <a href="https://wa.me/966580231330?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D8%A8%D8%A7%D9%84%D8%AA%D8%AD%D8%AF%D8%AB%20%D9%85%D8%B9%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%88%D9%87%D8%A7%D8%A8%D9%8A%20%D8%A8%D8%AE%D8%B5%D9%88%D8%B5%20%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%B1" target="_blank" rel="noopener noreferrer" class="w-full py-3 px-4 rounded-xl bg-whatsapp-green text-white font-label-md font-bold flex items-center justify-center gap-2 shadow-sm hover:bg-whatsapp-hover">
            <span class="material-symbols-outlined text-[20px]">chat</span>
            <span>تواصل فوري عبر واتساب</span>
          </a>
          <a href="tel:+966580231330" class="w-full py-2.5 px-4 rounded-xl bg-surface-elevated border border-fal-gold/30 text-navy-deep font-label-md font-mono font-bold flex items-center justify-center gap-2">
            <span class="material-symbols-outlined text-fal-gold text-[18px]">call</span>
            <span>0580231330</span>
          </a>
        </div>
      </aside>
    `;

    document.body.appendChild(drawer);

    const backdrop = document.getElementById('mobile-drawer-backdrop');
    const panel = document.getElementById('mobile-drawer-panel');
    const closeBtn = document.getElementById('close-mobile-drawer');

    window.openMobileDrawer = function () {
      drawer.classList.remove('hidden');
      drawer.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => {
        backdrop.classList.remove('opacity-0');
        panel.classList.remove('translate-x-full');
      });
    };

    window.closeMobileDrawer = function () {
      backdrop.classList.add('opacity-0');
      panel.classList.add('translate-x-full');
      setTimeout(() => {
        drawer.classList.add('hidden');
        drawer.setAttribute('aria-hidden', 'true');
      }, 280);
    };

    backdrop.addEventListener('click', window.closeMobileDrawer);
    closeBtn.addEventListener('click', window.closeMobileDrawer);
    document.querySelectorAll('[data-open-drawer]').forEach((btn) => {
      btn.addEventListener('click', window.openMobileDrawer);
    });
  }

  function injectMobileBottomNav() {
    if (document.getElementById('mobile-bottom-nav')) return;
    const currentKey = getCurrentPageKey();

    const nav = document.createElement('nav');
    nav.id = 'mobile-bottom-nav';
    nav.className = 'md:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe bg-warm-ivory/95 backdrop-blur-xl border-t border-fal-gold/20 shadow-[0_-4px_20px_rgba(8,18,32,0.08)]';

    const items = [
      { href: 'index.html', label: 'الرئيسية', icon: 'domain', key: 'home' },
      { href: 'listings.html', label: 'العروض', icon: 'real_estate_agent', key: 'listings', badge: '17' },
      { href: 'request.html', label: 'طلب/عرض', icon: 'add_business', key: 'request' },
      { href: 'academy.html', label: 'الأكاديمية', icon: 'school', key: 'academy' },
      {
        href: 'https://wa.me/966580231330?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D8%A8%D8%A7%D9%84%D8%AA%D8%AD%D8%AF%D8%AB%20%D9%85%D8%B9%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D9%88%D9%87%D8%A7%D8%A8%D9%8A%20%D8%A8%D8%AE%D8%B5%D9%88%D8%B5%20%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%B1',
        label: 'واتساب',
        icon: 'chat',
        key: 'whatsapp',
        external: true,
      },
    ];

    nav.innerHTML = `<div class="h-16 px-2 flex items-center justify-around">${items
      .map((item) => {
        if (item.external) {
          return `
            <a href="${item.href}" target="_blank" rel="noopener noreferrer" class="flex flex-col items-center justify-center min-w-[60px] h-12 text-whatsapp-green hover:text-whatsapp-hover transition-all group">
              <div class="w-8 h-8 rounded-full bg-whatsapp-green/10 flex items-center justify-center group-hover:bg-whatsapp-green group-hover:text-white transition-all">
                <span class="material-symbols-outlined text-[20px]">${item.icon}</span>
              </div>
              <span class="font-caption text-[11px] mt-0.5 font-bold">${item.label}</span>
            </a>
          `;
        }
        const isActive = item.key === currentKey;
        const badgeHtml = item.badge
          ? `<span class="absolute -top-1 -right-2 px-1.5 py-0.2 bg-secondary text-white rounded-full font-caption text-[10px] font-bold leading-tight shadow-sm">${item.badge}</span>`
          : '';
        return `
          <a href="${item.href}" ${isActive ? 'aria-current="page"' : ''} class="flex flex-col items-center justify-center min-w-[60px] h-12 transition-all group ${
            isActive ? 'text-navy-deep font-bold' : 'text-on-surface-variant hover:text-navy-deep'
          }">
            <div class="relative flex items-center justify-center">
              <span class="material-symbols-outlined text-[22px] ${isActive ? 'text-fal-gold' : ''} group-hover:scale-110 transition-transform">${item.icon}</span>
              ${badgeHtml}
            </div>
            <span class="font-caption text-[11px] mt-0.5">${item.label}</span>
          </a>
        `;
      })
      .join('')}</div>`;

    document.body.appendChild(nav);
  }

  window.showToast = function (msg) {
    let toast = document.getElementById('global-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'global-toast';
      toast.className = 'fixed bottom-20 md:bottom-6 left-6 z-[80] transform translate-y-10 opacity-0 transition-all duration-300 pointer-events-none flex items-center gap-2.5 px-4 py-3 rounded-xl bg-navy-deep text-white shadow-xl border border-fal-gold/30';
      toast.innerHTML = `<span class="material-symbols-outlined text-fal-gold text-sm" style="font-variation-settings:'FILL' 1;">check_circle</span><span id="global-toast-text" class="font-label-md text-sm"></span>`;
      document.body.appendChild(toast);
    }
    const textEl = document.getElementById('global-toast-text');
    if (textEl) textEl.textContent = msg;
    toast.classList.remove('translate-y-10', 'opacity-0');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
      toast.classList.add('translate-y-10', 'opacity-0');
    }, 2600);
  };

  window.copyText = function (text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        window.showToast(label || 'تم النسخ بنجاح');
      });
    } else {
      window.showToast(label || 'تم النسخ بنجاح');
    }
  };

  function injectPrototypeBanner() {
    if (document.getElementById('prototype-top-banner')) return;

    const banner = document.createElement('div');
    banner.id = 'prototype-top-banner';
    banner.setAttribute('role', 'status');
    banner.className =
      'w-full bg-navy-deep text-warm-ivory border-b border-fal-gold/40 px-3 py-1.5 text-center print:hidden';
    banner.innerHTML = `
      <div class="max-w-7xl mx-auto flex items-center justify-center gap-2 text-[11px] sm:text-xs font-medium tracking-wide leading-snug">
        <span class="material-symbols-outlined text-fal-gold text-[15px] shrink-0" style="font-variation-settings:'FILL' 1;">design_services</span>
        <span>نموذج تطوير مقترح — نسخة خاصة للمعاينة والتقييم — غير رسمي</span>
      </div>
    `;

    const header = document.querySelector('header');
    if (header) {
      header.insertBefore(banner, header.firstChild);
      const main = document.querySelector('main');
      if (main) {
        const adjustMainPadding = () => {
          const bannerHeight = banner.offsetHeight || 0;
          if (!main.dataset.basePt) {
            main.dataset.basePt = String(parseFloat(getComputedStyle(main).paddingTop) || 0);
          }
          main.style.paddingTop = `${parseFloat(main.dataset.basePt) + bannerHeight}px`;
        };
        adjustMainPadding();
        window.addEventListener('resize', adjustMainPadding);
      }
    } else {
      document.body.insertBefore(banner, document.body.firstChild);
    }
  }

  function injectPrototypeFooterNote() {
    if (document.getElementById('prototype-footer-note')) return;
    const footer = document.querySelector('footer');
    if (!footer) return;

    const note = document.createElement('div');
    note.id = 'prototype-footer-note';
    note.className =
      'mt-4 pt-3 border-t border-fal-gold/20 text-center text-[11px] text-secondary font-caption tracking-wide print:hidden';
    note.textContent = 'تصور رقمي مستقل — نموذج تجريبي غير رسمي';

    const container = footer.querySelector('.max-w-7xl') || footer;
    container.appendChild(note);
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectPrototypeBanner();
    injectPrototypeFooterNote();
    injectMobileDrawer();
    injectMobileBottomNav();
  });
})();
