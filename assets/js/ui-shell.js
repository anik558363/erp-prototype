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

  window.initErpShell = function (opts = {}) {
    const isPortal = window.location.pathname.replace(/\\/g, '/').includes('/portals/');
    const root = isPortal ? '../' : '';
    const portal = isPortal ? '' : 'portals/';

    const navGroups = [
      {
        label: 'Core & Investment',
        items: [
          { key: 'dashboard', label: 'Dashboard', icon: 'bi-grid-1x2-fill', href: `${root}index.html` },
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
          { key: 'accounting', label: 'Accounting, HR, CRM & CMS', icon: 'bi-journal-check', href: `${portal}accounting-erp.html` }
        ]
      }
    ];

    const sidebarEl = document.getElementById('erpSidebar');
    if (sidebarEl) {
      sidebarEl.innerHTML = `
        <div class="sidebar-brand">
          <div class="brand-badge"><i class="bi bi-layers-half"></i></div>
          <div>
            <div class="brand-title">Projukti ERP Ecosystem</div>
            <div class="brand-sub">Multi-Business Management</div>
          </div>
        </div>
        <nav class="sidebar-nav">
          ${navGroups.map(g => `
            <div class="sidebar-section">${g.label}</div>
            ${g.items.map(item => `
              <a href="${item.href}" class="${opts.activeKey === item.key ? 'active' : ''}">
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
              <div class="text-secondary" style="font-size:0.74rem;">Contact Support</div>
              <div class="text-light" style="font-size:0.76rem;">+880 1711-000000</div>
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

      topbarEl.innerHTML = `
        <div class="d-flex align-items-center gap-2 flex-wrap">
          <button class="btn btn-sm btn-outline-secondary d-lg-none" type="button" onclick="toggleMobileSidebar()" aria-label="Toggle navigation">
            <i class="bi bi-list"></i>
          </button>
          <h5 class="mb-0 fw-bold">${opts.pageTitle || 'Projukti ERP'}</h5>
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
          <div class="d-none d-md-flex align-items-center gap-2 ps-2 border-start">
            <div class="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" style="width:28px;height:28px;font-size:0.75rem;">AU</div>
            <div style="line-height:1.15;">
              <div class="fw-semibold" style="font-size:0.78rem;">Admin User</div>
              <div class="text-muted" style="font-size:0.68rem;">Super Admin</div>
            </div>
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
  };
})();
