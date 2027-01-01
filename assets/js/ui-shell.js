(function () {
  const CURRENCY_KEY = 'erp_prototype_currency';
  const FX_RATES = {
    BDT: { symbol: 'BDT', rate: 1 },
    SAR: { symbol: 'SAR', rate: 0.031 },
    AED: { symbol: 'AED', rate: 0.030 },
    USD: { symbol: 'USD', rate: 0.0083 }
  };

  window.getActiveCurrency = function () {
    return localStorage.getItem(CURRENCY_KEY) || 'BDT';
  };

  window.setActiveCurrency = function (curr) {
    if (!FX_RATES[curr]) return;
    localStorage.setItem(CURRENCY_KEY, curr);
  };

  window.formatMoney = function (bdtAmount) {
    const curr = window.getActiveCurrency();
    const cfg = FX_RATES[curr] || FX_RATES.BDT;
    const val = Number(bdtAmount || 0) * cfg.rate;
    const formatted = curr === 'BDT'
      ? Math.round(val).toLocaleString()
      : val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return `${cfg.symbol} ${formatted}`;
  };

  window.toggleMobileSidebar = function (forceClose) {
    const sidebar = document.querySelector('.sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (!sidebar) return;
    const open = forceClose === true ? false : !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', open);
    if (backdrop) backdrop.classList.toggle('show', open);
  };

  window.erpLogout = function () {
    localStorage.removeItem('erp_demo_user');
    const isPortal = window.location.pathname.replace(/\\/g, '/').includes('/portals/');
    window.location.href = (isPortal ? '../' : '') + 'login.html';
  };

  window.initErpShell = function (opts = {}) {
    const isPortal = window.location.pathname.replace(/\\/g, '/').includes('/portals/');
    const root = isPortal ? '../' : '';
    const portal = isPortal ? '' : 'portals/';

    if (!document.querySelector('link[rel="icon"]')) {
      const fav = document.createElement('link');
      fav.rel = 'icon';
      fav.type = 'image/png';
      fav.href = `${root}assets/uploads/favicon.png`;
      document.head.appendChild(fav);
    }

    const navGroups = [
      {
        label: 'Core & Investment',
        items: [
          { key: 'dashboard', label: 'Dashboard', icon: 'bi-grid-1x2-fill', href: `${root}admin.html` },
          { key: 'public-home', label: 'Public Website (Front)', icon: 'bi-house-fill', href: `${root}index.html` },
          { key: 'investor', label: 'Investor & Share Transfer', icon: 'bi-arrow-left-right', href: `${portal}investor.html` },
          { key: 'wallet', label: 'Digital Wallet & Ledger', icon: 'bi-wallet2', href: `${portal}wallet.html` }
        ]
      },
      {
        label: 'Business Operations',
        items: [
          { key: 'manpower', label: 'Manpower & Recruitment', icon: 'bi-people-fill', href: `${portal}manpower.html` },
          { key: 'real-estate', label: 'Real Estate & Installments', icon: 'bi-building-fill', href: `${portal}real-estate.html` },
          { key: 'construction', label: 'Construction Projects', icon: 'bi-hammer', href: `${portal}construction.html` },
          { key: 'hospitality', label: 'Hotel, Hostel & Rentals', icon: 'bi-house-door-fill', href: `${portal}hospitality.html` }
        ]
      },
      {
        label: 'Finance & Enterprise',
        items: [
          { key: 'accounting', label: 'Accounting, HR, CRM & CMS', icon: 'bi-journal-check', href: `${portal}accounting-erp.html` },
          { key: 'reports', label: 'Reports & Analytics', icon: 'bi-bar-chart-line-fill', href: `${portal}reports-analytics.html` },
          { key: 'notifications', label: 'Notification Center', icon: 'bi-bell-fill', href: `${portal}notifications.html` },
          { key: 'cms', label: 'Public Website & CMS', icon: 'bi-globe2', href: `${portal}cms.html` },
          { key: 'settings', label: 'System Settings', icon: 'bi-gear-fill', href: `${portal}settings.html` }
        ]
      }
    ];

    const sidebarEl = document.getElementById('erpSidebar');
    if (sidebarEl) {
      sidebarEl.innerHTML = `
        <div class="sidebar-brand">
          <div class="brand-badge" style="background:#fff;padding:2px;overflow:hidden;"><img src="${root}assets/uploads/logo.png" alt="Al Shaab Trading &amp; Contracting" style="width:100%;height:100%;object-fit:contain;"></div>
          <div>
            <div class="brand-title">Al Shaab Trading & Contracting</div>
            <div class="brand-sub">Multi-Business Management</div>
          </div>
        </div>
        <nav class="sidebar-nav">
          ${navGroups.map(g => `
            <div class="sidebar-section">${g.label}</div>
            ${g.items.map(item => `
              <a href="${item.href}" class="${opts.activeKey === item.key ? 'active' : ''}"${item.underDev ? ` data-under-dev="${item.underDev}" data-progress="${item.progress || 65}"` : ''}>
                <i class="bi ${item.icon}"></i>
                <span>${item.label}</span>
              </a>
            `).join('')}
          `).join('')}
        </nav>
        <div class="sidebar-support">
          <div class="d-flex align-items-center gap-2">
            <div class="support-icon"><i class="bi bi-headset"></i></div>
            <div>
              <div class="fw-semibold text-white small">Need Help?</div>
              <div class="text-secondary" style="font-size:0.74rem;">Qatar (+974) Support</div>
              <div class="text-light" style="font-size:0.76rem;">+974 3010 9954</div>
              <div class="text-secondary" style="font-size:0.7rem;">info@alshaabtrading.com</div>
            </div>
          </div>
        </div>
      `;
    }

    if (!document.getElementById('sidebarBackdrop')) {
      const bd = document.createElement('div');
      bd.id = 'sidebarBackdrop';
      bd.className = 'sidebar-backdrop';
      bd.onclick = () => window.toggleMobileSidebar(true);
      document.body.appendChild(bd);
    }

    const topbarEl = document.getElementById('erpTopbar');
    if (topbarEl) {
      const db = typeof getDB === 'function' ? getDB() : { notices: [] };
      const notices = db.notices || [];
      const curr = window.getActiveCurrency();
      const extraActions = opts.rightActionsHtml || '';

      const rawUser = (localStorage.getItem('erp_demo_user') || '').trim();
      const roleMatch = rawUser.match(/^(.+?)\s*\(([^)]+)\)$/);
      const userName = roleMatch ? roleMatch[1].trim() : (rawUser || 'Admin User');
      const userRole = roleMatch ? roleMatch[2].trim() : 'Super Admin';
      const initials = userName.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'AU';

      topbarEl.innerHTML = `
        <div class="d-flex align-items-center gap-2 flex-wrap">
          <button class="btn btn-sm btn-outline-secondary d-lg-none" type="button" onclick="toggleMobileSidebar()" aria-label="Toggle navigation">
            <i class="bi bi-list"></i>
          </button>
          <h5 class="mb-0 fw-bold">${opts.pageTitle || 'Al Shaab Trading & Contracting'}</h5>
          <span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle">Under Development — UI/UX Prototype</span>
        </div>
        <div class="d-flex align-items-center gap-2 flex-wrap">
          <select class="form-select form-select-sm w-auto" id="erpCurrencySelect" aria-label="Currency selector">
            <option value="BDT" ${curr === 'BDT' ? 'selected' : ''}>BDT (৳)</option>
            <option value="SAR" ${curr === 'SAR' ? 'selected' : ''}>SAR (﷼)</option>
            <option value="AED" ${curr === 'AED' ? 'selected' : ''}>AED (د.إ)</option>
            <option value="USD" ${curr === 'USD' ? 'selected' : ''}>USD ($)</option>
          </select>
          <div class="dropdown">
            <button class="btn btn-sm btn-light border position-relative" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Notifications">
              <i class="bi bi-bell"></i>
              <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style="font-size:0.65rem;">${notices.length}</span>
            </button>
            <ul class="dropdown-menu dropdown-menu-end shadow-sm" style="min-width:270px;">
              <li class="dropdown-header fw-bold">System Notifications (${notices.length})</li>
              ${notices.slice(0, 4).map(n => `
                <li><div class="dropdown-item-text small border-top py-2">
                  <div class="fw-semibold">${n.title}</div>
                  <div class="text-muted">${n.audience} • ${n.date}</div>
                </div></li>
              `).join('') || '<li><div class="dropdown-item-text small text-muted">No notifications</div></li>'}
            </ul>
          </div>
          ${extraActions}
          <div class="dropdown ps-2 border-start">
            <button class="btn btn-sm btn-light border-0 d-flex align-items-center gap-2 p-1" type="button" data-bs-toggle="dropdown" aria-expanded="false">
              <div class="rounded-circle text-white d-flex align-items-center justify-content-center" style="width:28px;height:28px;font-size:0.75rem;background:var(--accent,#3c8dbc);">${initials}</div>
              <div class="text-start d-none d-md-block" style="line-height:1.15;">
                <div class="fw-semibold" style="font-size:0.78rem;">${userName}</div>
                <div class="text-muted" style="font-size:0.68rem;">${userRole}</div>
              </div>
              <i class="bi bi-chevron-down small text-muted d-none d-md-inline"></i>
            </button>
            <ul class="dropdown-menu dropdown-menu-end shadow-sm">
              <li class="dropdown-header small">${userName} (${userRole})</li>
              <li><hr class="dropdown-divider"></li>
              <li><button class="dropdown-item small text-danger" type="button" onclick="erpLogout()"><i class="bi bi-box-arrow-right me-2"></i>Sign out</button></li>
            </ul>
          </div>
        </div>
      `;

      const sel = document.getElementById('erpCurrencySelect');
      if (sel) {
        sel.addEventListener('change', e => {
          window.setActiveCurrency(e.target.value);
          if (typeof opts.onCurrencyChange === 'function') opts.onCurrencyChange(e.target.value);
        });
      }
    }

    if (!document.getElementById('erpUnderDevModal')) {
      const modalWrap = document.createElement('div');
      modalWrap.innerHTML = `
        <div class="modal fade under-dev-modal" id="erpUnderDevModal" tabindex="-1" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content border-0 shadow-lg">
              <div class="under-dev-header">
                <span class="under-dev-pill"><i class="bi bi-cone-striped"></i> Under Development</span>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body p-2 text-center">
                <div class="under-dev-stage rounded-3 mb-3">
                  <img id="underDevImg" src="${root}assets/uploads/under-development.jpeg" alt="Under Development" class="rounded-3"
                    onerror="this.classList.add('d-none'); document.getElementById('underDevFallbackIcon').classList.remove('d-none');">
                  <div id="underDevFallbackIcon" class="d-none mx-auto rounded-circle bg-warning-subtle text-warning-emphasis d-inline-flex align-items-center justify-content-center" style="width:76px;height:76px;font-size:2.1rem;">
                    <i class="bi bi-cone-striped"></i>
                  </div>
                </div>
                <h5 class="fw-bold mb-1" id="underDevTitle">Module Under Development</h5>
                <p class="text-muted small mb-4" id="underDevMsg">This SRS v1.1 module is currently in active UI/UX &amp; backend integration.</p>
                <div class="d-flex justify-content-center gap-2 flex-wrap mb-2">
                  <a href="${root}admin.html" class="btn btn-outline-secondary btn-sm px-3"><i class="bi bi-grid-1x2 me-1"></i>Back to Dashboard</a>
                  <button type="button" class="btn btn-primary btn-sm px-4" data-bs-dismiss="modal">Continue Preview<i class="bi bi-arrow-right ms-1"></i></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modalWrap.firstElementChild);
    }

    window.showUnderDevModal = function (title) {
      const modalEl = document.getElementById('erpUnderDevModal');
      if (!modalEl) return;
      const modTitle = title || 'Module Under Development';
      const titleEl = document.getElementById('underDevTitle');
      const msgEl = document.getElementById('underDevMsg');
      if (titleEl) titleEl.textContent = modTitle;
      if (msgEl) msgEl.textContent = `${modTitle} is currently in active UI/UX & backend integration.`;
      if (window.bootstrap && bootstrap.Modal) {
        bootstrap.Modal.getOrCreateInstance(modalEl).show();
      }
    };

    if (!window.__erpShellListenersBound) {
      window.__erpShellListenersBound = true;
      document.addEventListener('click', e => {
        const trigger = e.target.closest('[data-under-dev]');
        if (!trigger) return;
        e.preventDefault();
        window.toggleMobileSidebar(true);
        window.showUnderDevModal(
          trigger.getAttribute('data-under-dev'),
          trigger.getAttribute('data-progress')
        );
      });

      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') window.toggleMobileSidebar(true);
      });
    }

    const autoOpenPages = [
      'admin.html',
      'portals/investor.html',
      'portals/manpower.html',
      'portals/real-estate.html',
      'portals/construction.html',
      'portals/hospitality.html',
      'portals/wallet.html',
      'portals/accounting-erp.html',
      'portals/reports-analytics.html',
      'portals/notifications.html',
      'portals/cms.html',
      'portals/settings.html'
    ];
    const currentPath = window.location.pathname.replace(/\\/g, '/');
    const shouldAutoOpen = currentPath.endsWith('/') || autoOpenPages.some(p => currentPath.endsWith('/' + p) || currentPath === p);

    if (shouldAutoOpen || document.body.getAttribute('data-auto-under-dev') === 'true') {
      window.showUnderDevModal(opts.pageTitle || 'Module Under Development', 65);
    }
  };
})();
