(function () {
  'use strict';

  /* =========================================================
     1. CONSTANTS & VISUAL METADATA (MUTED EDITORIAL TINT)
     ========================================================= */
  var MONTHS_ID = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  var DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  var DEFAULT_WALLETS = ['Cash', 'QRIS', 'Bank'];
  var DEFAULT_CATEGORIES = [
    'Food', 'Snack/Coffee', 'Transport', 'Kuliah/RIVAL', 'Needed',
    'Social/Friend', 'Entertainment', 'Charity', 'Savings', 'Other'
  ];

  var MONTH_SCOPED_TABS = { home: true, history: true, budget: true };

  var CATEGORY_META = {
    'Food': {
      color: 'var(--cat-food)',
      bg: 'var(--cat-food-bg)',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3v7"></path></svg>'
    },
    'Snack/Coffee': {
      color: 'var(--cat-snack)',
      bg: 'var(--cat-snack-bg)',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="2" x2="6" y2="4"></line><line x1="10" y1="2" x2="10" y2="4"></line><line x1="14" y1="2" x2="14" y2="4"></line></svg>'
    },
    'Transport': {
      color: 'var(--cat-transport)',
      bg: 'var(--cat-transport-bg)',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="17.5" r="3.5"></circle><circle cx="18.5" cy="17.5" r="3.5"></circle><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h2"></path></svg>'
    },
    'Kuliah/RIVAL': {
      color: 'var(--cat-kuliah)',
      bg: 'var(--cat-kuliah-bg)',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>'
    },
    'Needed': {
      color: 'var(--cat-needed)',
      bg: 'var(--cat-needed-bg)',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>'
    },
    'Social/Friend': {
      color: 'var(--cat-social)',
      bg: 'var(--cat-social-bg)',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>'
    },
    'Entertainment': {
      color: 'var(--cat-entertainment)',
      bg: 'var(--cat-entertainment-bg)',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="3"></rect><line x1="6" y1="12" x2="10" y2="12"></line><line x1="8" y1="10" x2="8" y2="14"></line><circle cx="15" cy="13" r="1" fill="currentColor"></circle><circle cx="18" cy="11" r="1" fill="currentColor"></circle></svg>'
    },
    'Charity': {
      color: 'var(--cat-charity)',
      bg: 'var(--cat-charity-bg)',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>'
    },
    'Savings': {
      color: 'var(--cat-savings)',
      bg: 'var(--cat-savings-bg)',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>'
    },
    'Other': {
      color: 'var(--cat-other)',
      bg: 'var(--cat-other-bg)',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect></svg>'
    },
    'Income': {
      color: 'var(--cat-income)',
      bg: 'var(--cat-income-bg)',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>'
    },
    'Transfer': {
      color: 'var(--cat-transfer)',
      bg: 'var(--cat-transfer-bg)',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>'
    }
  };

  var WALLET_SUBLABELS = {
    'Cash': 'Tunai',
    'QRIS': 'E-Wallet/Scan',
    'Bank': 'Transfer/Debit'
  };

  var WALLET_ICONS = {
    'Cash': '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2"></rect><circle cx="12" cy="12" r="2.5"></circle></svg>',
    'QRIS': '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><path d="M14 14h3v3h-3zM19 19h2v2h-2zM14 20h2"></path></svg>',
    'Bank': '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 22 7 12 2"></polygon><line x1="4" y1="10" x2="4" y2="18"></line><line x1="10" y1="10" x2="10" y2="18"></line><line x1="14" y1="10" x2="14" y2="18"></line><line x1="20" y1="10" x2="20" y2="18"></line><line x1="2" y1="21" x2="22" y2="21"></line></svg>'
  };

  /* =========================================================
     2. UTILITY HELPERS
     ========================================================= */
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatNumber(n) {
    var num = Math.round(Number(n) || 0);
    var sign = num < 0 ? '-' : '';
    var absStr = String(Math.abs(num)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return sign + absStr;
  }

  function formatRp(n) {
    var num = Math.round(Number(n) || 0);
    if (num < 0) return '-Rp ' + formatNumber(Math.abs(num));
    return 'Rp ' + formatNumber(num);
  }

  function formatSignedRp(n) {
    var num = Math.round(Number(n) || 0);
    if (num > 0) return '+Rp ' + formatNumber(num);
    if (num < 0) return '-Rp ' + formatNumber(Math.abs(num));
    return 'Rp 0';
  }

  function parseAmountInput(str) {
    var digits = String(str || '').replace(/[^\d]/g, '');
    return digits ? parseInt(digits, 10) : 0;
  }

  function formatAmountInputEl(inputEl) {
    var val = parseAmountInput(inputEl.value);
    inputEl.value = val > 0 ? formatNumber(val) : '';
    return val;
  }

  function getTodayWIB() {
    var now = new Date(Date.now() + 7 * 3600 * 1000);
    var y = now.getUTCFullYear();
    var m = String(now.getUTCMonth() + 1).padStart(2, '0');
    var d = String(now.getUTCDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function getYesterdayWIB() {
    var now = new Date(Date.now() + 7 * 3600 * 1000 - 86400000);
    var y = now.getUTCFullYear();
    var m = String(now.getUTCMonth() + 1).padStart(2, '0');
    var d = String(now.getUTCDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function formatDatePill(dateStr) {
    if (!dateStr || dateStr.length < 10) return 'Tanggal';
    if (dateStr === getTodayWIB()) return 'Hari ini';
    if (dateStr === getYesterdayWIB()) return 'Kemarin';
    var parts = dateStr.split('-');
    var m = parseInt(parts[1], 10) - 1;
    var d = parseInt(parts[2], 10);
    var shortMonth = (MONTHS_ID[m] || '').slice(0, 3);
    return d + ' ' + shortMonth;
  }

  function formatMonthLabel(monthKey) {
    if (!monthKey || monthKey.indexOf('-') === -1) return 'Bulan Ini';
    var parts = monthKey.split('-');
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    if (!y || !m || m < 1 || m > 12) return monthKey;
    return MONTHS_ID[m - 1] + ' ' + y;
  }

  function shiftMonthKey(monthKey, delta) {
    var parts = (monthKey || '2026-12').split('-');
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10) - 1 + delta;
    var dt = new Date(Date.UTC(y, m, 1));
    return dt.getUTCFullYear() + '-' + String(dt.getUTCMonth() + 1).padStart(2, '0');
  }

  function formatDateHuman(dateStr) {
    if (!dateStr || dateStr.length < 10) return dateStr || '-';
    var parts = dateStr.split('-');
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10) - 1;
    var d = parseInt(parts[2], 10);
    var dt = new Date(Date.UTC(y, m, d));
    var dayName = DAYS_ID[dt.getUTCDay()];
    var shortMonth = (MONTHS_ID[m] || '').slice(0, 3);
    return dayName + ', ' + d + ' ' + shortMonth + ' ' + y;
  }

  function showToast(message, type) {
    var wrap = document.getElementById('toastWrap');
    if (!wrap) return;
    var el = document.createElement('div');
    el.className = 'toast' + (type ? ' ' + type : '');
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-6px)';
      el.style.transition = 'opacity 0.18s ease, transform 0.18s ease';
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 200);
    }, 2800);
  }

  /* =========================================================
     3. THEME & PRIVACY MANAGERS
     ========================================================= */
  var STORAGE_THEME_KEY = 'money_hub_theme';
  var STORAGE_PRIVACY_KEY = 'money_hub_privacy';

  function applyTheme(theme) {
    var resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolved);
    var meta = document.getElementById('metaThemeColor');
    if (meta) meta.setAttribute('content', resolved === 'light' ? '#F6F4EF' : '#09090B');

    var sun = document.getElementById('iconThemeSun');
    var moon = document.getElementById('iconThemeMoon');
    var btn = document.getElementById('btnToggleTheme');
    if (sun && moon) {
      sun.classList.toggle('hidden', resolved === 'light');
      moon.classList.toggle('hidden', resolved === 'dark');
    }
    if (btn) {
      btn.setAttribute('aria-label', resolved === 'dark' ? 'Beralih ke tema terang' : 'Beralih ke tema gelap');
    }
    try { localStorage.setItem(STORAGE_THEME_KEY, resolved); } catch (e) {}
  }

  function initTheme() {
    var current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current);
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  function applyPrivacy(enabled) {
    var on = Boolean(enabled);
    var shell = document.getElementById('appShell');
    if (shell) shell.classList.toggle('privacy-active', on);

    var openIco = document.getElementById('iconPrivacyOpen');
    var closedIco = document.getElementById('iconPrivacyClosed');
    var btn = document.getElementById('btnTogglePrivacy');
    if (openIco && closedIco) {
      openIco.classList.toggle('hidden', on);
      closedIco.classList.toggle('hidden', !on);
    }
    if (btn) {
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-label', on ? 'Tampilkan nominal saldo' : 'Sembunyikan nominal saldo');
    }
    try { localStorage.setItem(STORAGE_PRIVACY_KEY, on ? '1' : '0'); } catch (e) {}
  }

  function initPrivacy() {
    var saved = false;
    try { saved = localStorage.getItem(STORAGE_PRIVACY_KEY) === '1'; } catch (e) {}
    applyPrivacy(saved);
  }

  /* =========================================================
     4. MOCK FALLBACK BACKEND (EXACT GAS CONTRACT + SAVINGS)
     ========================================================= */
  var isGasEnv = (typeof google !== 'undefined' && google && google.script && google.script.run);

  var MockStore = (function () {
    var initialBalances = { Cash: 0, QRIS: 0, Bank: 0 };

    var budgets = {
      '2026-11': { monthKey: '2026-11', weeklyBudget: 100000, targetSavings: 150000, targetNeeded: 90000, targetSocial: 60000 },
      '2026-12': { monthKey: '2026-12', weeklyBudget: 100000, targetSavings: 150000, targetNeeded: 90000, targetSocial: 60000 },
      '2027-01': { monthKey: '2027-01', weeklyBudget: 100000, targetSavings: 150000, targetNeeded: 90000, targetSocial: 60000 }
    };

    var transactions = [
      // November 2026
      { id: 'TX-20261128-001', date: '2026-11-28', type: 'Income', wallet: 'Bank', toWallet: '', category: 'Income', amount: 150000, note: 'Sisa uang saku November', source: 'Migrated' },
      { id: 'TX-20261129-001', date: '2026-11-29', type: 'Expense', wallet: 'Bank', toWallet: '', category: 'Food', amount: 85000, note: 'Makan & stok kost akhir bulan', source: 'Migrated' },
      { id: 'TX-20261130-001', date: '2026-11-30', type: 'Expense', wallet: 'Bank', toWallet: '', category: 'Kuliah/RIVAL', amount: 65000, note: 'Print tugas dan alat tulis', source: 'Migrated' },

      // December 2026
      { id: 'TX-20261201-INC1', date: '2026-12-01', type: 'Income', wallet: 'Bank', toWallet: '', category: 'Income', amount: 927500, note: 'Pemasukan Desember 2026', source: 'Migrated' },
      { id: 'TX-20261201-SAV1', date: '2026-12-01', type: 'Expense', wallet: 'Bank', toWallet: '', category: 'Savings', amount: 150000, note: 'Emergency & Savings Desember 2026', source: 'Migrated' },
      { id: 'TX-20261201-TRF1', date: '2026-12-01', type: 'Transfer', wallet: 'Bank', toWallet: 'QRIS', category: 'Transfer', amount: 450000, note: 'Top up saldo QRIS bulanan', source: 'WebApp' },
      { id: 'TX-20261202-TRF2', date: '2026-12-02', type: 'Transfer', wallet: 'Bank', toWallet: 'Cash', category: 'Transfer', amount: 250000, note: 'Tarik tunai ATM kampus', source: 'WebApp' },

      // W1 (1-7)
      { id: 'TX-20261202-001', date: '2026-12-02', type: 'Expense', wallet: 'Cash', toWallet: '', category: 'Food', amount: 62000, note: 'Makan siang 3 hari', source: 'Migrated' },
      { id: 'TX-20261203-002', date: '2026-12-03', type: 'Expense', wallet: 'Bank', toWallet: '', category: 'Kuliah/RIVAL', amount: 42500, note: 'Alat tulis dan modul belajar', source: 'Migrated' },
      { id: 'TX-20261204-003', date: '2026-12-04', type: 'Expense', wallet: 'QRIS', toWallet: '', category: 'Needed', amount: 70000, note: 'Sabun, deterjen, galon air', source: 'Migrated' },
      { id: 'TX-20261205-004', date: '2026-12-05', type: 'Expense', wallet: 'Cash', toWallet: '', category: 'Transport', amount: 30000, note: 'Bensin motor full tank', source: 'Migrated' },
      { id: 'TX-20261206-005', date: '2026-12-06', type: 'Expense', wallet: 'QRIS', toWallet: '', category: 'Social/Friend', amount: 45000, note: 'Nongkrong bareng teman', source: 'Migrated' },

      // W2 (8-14)
      { id: 'TX-20261209-006', date: '2026-12-09', type: 'Expense', wallet: 'QRIS', toWallet: '', category: 'Food', amount: 58000, note: 'Makan siang kantin pusat', source: 'Migrated' },
      { id: 'TX-20261211-007', date: '2026-12-11', type: 'Expense', wallet: 'QRIS', toWallet: '', category: 'Snack/Coffee', amount: 28000, note: 'Kopi susu & roti nugas', source: 'Migrated' },
      { id: 'TX-20261213-008', date: '2026-12-13', type: 'Expense', wallet: 'Cash', toWallet: '', category: 'Charity', amount: 20000, note: 'Infaq Jumat masjid kampus', source: 'Migrated' },
      { id: 'TX-20261214-009', date: '2026-12-14', type: 'Expense', wallet: 'Cash', toWallet: '', category: 'Other', amount: 12000, note: 'Parkir & fotokopi catatan', source: 'Migrated' },

      // W3 (15-21)
      { id: 'TX-20261216-010', date: '2026-12-16', type: 'Expense', wallet: 'QRIS', toWallet: '', category: 'Food', amount: 64000, note: 'Nasi padang & penyetan', source: 'Migrated' },
      { id: 'TX-20261218-011', date: '2026-12-18', type: 'Expense', wallet: 'QRIS', toWallet: '', category: 'Kuliah/RIVAL', amount: 40000, note: 'Print laporan praktikum & jilid', source: 'Migrated' },
      { id: 'TX-20261219-012', date: '2026-12-19', type: 'Expense', wallet: 'Cash', toWallet: '', category: 'Transport', amount: 25000, note: 'Bensin motor & tambal ban', source: 'Migrated' },
      { id: 'TX-20261220-013', date: '2026-12-20', type: 'Expense', wallet: 'QRIS', toWallet: '', category: 'Snack/Coffee', amount: 22000, note: 'Es teh & camilan malam', source: 'Migrated' },

      // W4 (22-28)
      { id: 'TX-20261222-014', date: '2026-12-22', type: 'Expense', wallet: 'Cash', toWallet: '', category: 'Food', amount: 55000, note: 'Soto ayam & pecel lele', source: 'Migrated' },
      { id: 'TX-20261224-015', date: '2026-12-24', type: 'Expense', wallet: 'QRIS', toWallet: '', category: 'Entertainment', amount: 35000, note: 'Nonton bareng akhir semester', source: 'Migrated' },
      { id: 'TX-20261225-016', date: '2026-12-25', type: 'Expense', wallet: 'Cash', toWallet: '', category: 'Social/Friend', amount: 19000, note: 'Patungan camilan', source: 'Migrated' },
      { id: 'TX-20261226-017', date: '2026-12-26', type: 'Expense', wallet: 'QRIS', toWallet: '', category: 'Snack/Coffee', amount: 18000, note: 'Americano kerja proyek', source: 'Migrated' },
      { id: 'TX-20261227-018', date: '2026-12-27', type: 'Expense', wallet: 'QRIS', toWallet: '', category: 'Needed', amount: 20000, note: 'Pulsa & paket data darurat', source: 'Migrated' },
      { id: 'TX-20261227-019', date: '2026-12-27', type: 'Expense', wallet: 'Cash', toWallet: '', category: 'Other', amount: 8000, note: 'Materai & alat tulis', source: 'Migrated' }
    ];

    var debts = [
      { id: 'DBT-001', date: '2026-11-29', direction: 'Piutang', person: 'Teman A', amount: 52500, wallet: 'QRIS', note: 'Talangan pesan makan bareng', status: 'Belum', paidDate: '' },
      { id: 'DBT-002', date: '2026-11-29', direction: 'Piutang', person: 'Teman B', amount: 20000, wallet: 'QRIS', note: 'Patungan print tugas kelompok', status: 'Belum', paidDate: '' }
    ];

    function getDaysInMonth(year, month1) {
      return new Date(Date.UTC(year, month1, 0)).getUTCDate();
    }

    function buildDashboard(monthKey) {
      var mk = monthKey || '2026-12';
      var parts = mk.split('-');
      var yr = parseInt(parts[0], 10) || 2026;
      var mo = parseInt(parts[1], 10) || 12;
      var daysInMonth = getDaysInMonth(yr, mo);

      var refDate = mk === '2026-12' ? '2026-12-28' : getTodayWIB();
      var refMk = refDate.slice(0, 7);
      var daysElapsed;
      var daysRemaining;
      if (mk < refMk) {
        daysElapsed = daysInMonth;
        daysRemaining = 0;
      } else if (mk > refMk) {
        daysElapsed = 0;
        daysRemaining = daysInMonth;
      } else {
        var refDay = parseInt(refDate.slice(8, 10), 10) || 1;
        daysElapsed = Math.min(refDay, daysInMonth);
        daysRemaining = Math.max(1, daysInMonth - daysElapsed + 1);
      }

      var budget = budgets[mk] || {
        monthKey: mk,
        weeklyBudget: 100000,
        targetSavings: 150000,
        targetNeeded: 90000,
        targetSocial: 60000
      };

      var monthTx = transactions.filter(function (t) {
        return String(t.date || '').slice(0, 7) === mk;
      }).sort(function (a, b) {
        if (b.date !== a.date) return b.date.localeCompare(a.date);
        return b.id.localeCompare(a.id);
      });

      var income = 0;
      var spent = 0;
      var savingsDeposit = 0;
      var savingsWithdraw = 0;
      var catMap = {};
      DEFAULT_CATEGORIES.forEach(function (c) { catMap[c] = 0; });
      var weekSpent = [0, 0, 0, 0, 0];

      monthTx.forEach(function (t) {
        var amt = Number(t.amount) || 0;
        if (t.type === 'Income') {
          if (t.category === 'Savings') {
            savingsWithdraw += amt;
          } else {
            income += amt;
          }
        } else if (t.type === 'Expense') {
          if (t.category === 'Savings') {
            savingsDeposit += amt;
          } else {
            spent += amt;
            var day = parseInt(String(t.date).slice(8, 10), 10) || 1;
            var wIdx = Math.min(4, Math.floor((day - 1) / 7));
            weekSpent[wIdx] += amt;
          }
          if (catMap[t.category] === undefined) catMap[t.category] = 0;
          catMap[t.category] += amt;
        }
      });

      var savings = savingsDeposit - savingsWithdraw;
      catMap['Savings'] = savings;
      var moneyLeft = income - spent - savings;
      var safeDivisor = daysRemaining > 0 ? daysRemaining : 1;
      var safeDailySpend = (daysRemaining > 0 && moneyLeft > 0) ? Math.round(moneyLeft / safeDivisor) : 0;
      var burnRatePerDay = daysElapsed > 0 ? Math.round(spent / daysElapsed) : 0;
      var projectedDaysLeft = burnRatePerDay > 0 ? Math.max(0, Math.floor(moneyLeft / burnRatePerDay)) : (moneyLeft > 0 ? daysRemaining : 0);

      var balMap = { Cash: initialBalances.Cash, QRIS: initialBalances.QRIS, Bank: initialBalances.Bank };
      var spentMonthMap = { Cash: 0, QRIS: 0, Bank: 0 };
      var spentAllTimeMap = { Cash: 0, QRIS: 0, Bank: 0 };
      var totalSavingsAllTime = 0;
      var savMonthMap = {};
      Object.keys(budgets).forEach(function (bk) {
        savMonthMap[bk] = { deposit: 0, withdraw: 0 };
      });
      var savHistory = [];

      transactions.forEach(function (t) {
        var amt = Number(t.amount) || 0;
        var tMk = String(t.date || '').slice(0, 7);
        if (t.type === 'Income' && balMap[t.wallet] !== undefined) {
          balMap[t.wallet] += amt;
        } else if (t.type === 'Expense' && balMap[t.wallet] !== undefined) {
          balMap[t.wallet] -= amt;
          if (t.category !== 'Savings') {
            spentAllTimeMap[t.wallet] += amt;
            if (tMk === mk) spentMonthMap[t.wallet] += amt;
          }
        } else if (t.type === 'Transfer') {
          if (balMap[t.wallet] !== undefined) balMap[t.wallet] -= amt;
          if (balMap[t.toWallet] !== undefined) balMap[t.toWallet] += amt;
        }

        if (t.category === 'Savings' && (t.type === 'Expense' || t.type === 'Income')) {
          if (tMk && !savMonthMap[tMk]) savMonthMap[tMk] = { deposit: 0, withdraw: 0 };
          if (t.type === 'Expense') {
            totalSavingsAllTime += amt;
            if (tMk) savMonthMap[tMk].deposit += amt;
            savHistory.push({ id: t.id, date: t.date, action: 'Setor', wallet: t.wallet, amount: amt, note: t.note || 'Setor Tabungan' });
          } else {
            totalSavingsAllTime -= amt;
            if (tMk) savMonthMap[tMk].withdraw += amt;
            savHistory.push({ id: t.id, date: t.date, action: 'Tarik', wallet: t.wallet, amount: amt, note: t.note || 'Tarik Tabungan' });
          }
        }
      });

      savHistory.sort(function (a, b) {
        if (b.date !== a.date) return b.date.localeCompare(a.date);
        return b.id.localeCompare(a.id);
      });

      var monthlyBreakdown = Object.keys(savMonthMap).sort().map(function (key) {
        var mObj = savMonthMap[key];
        return {
          monthKey: key,
          label: formatMonthLabel(key),
          deposit: mObj.deposit,
          withdraw: mObj.withdraw,
          net: mObj.deposit - mObj.withdraw
        };
      });

      var wallets = DEFAULT_WALLETS.map(function (w) {
        var sm = spentMonthMap[w] || 0;
        var sa = spentAllTimeMap[w] || 0;
        var pm = spent > 0 ? Math.round((sm / spent) * 1000) / 10 : 0;
        return {
          name: w,
          spentMonth: sm,
          spentAllTime: sa,
          pctMonth: pm,
          balance: balMap[w] || 0
        };
      });

      var weekLabels = ['W1 (1-7)', 'W2 (8-14)', 'W3 (15-21)', 'W4 (22-28)'];
      if (daysInMonth > 28) {
        weekLabels.push(daysInMonth === 29 ? 'W5 (29)' : 'W5 (29-' + daysInMonth + ')');
      }
      var weekly = weekLabels.map(function (lbl, idx) {
        var b = Number(budget.weeklyBudget) || 0;
        var s = weekSpent[idx] || 0;
        return { label: lbl, budget: b, spent: s, left: b - s };
      });

      var categories = DEFAULT_CATEGORIES.map(function (c) {
        var s = catMap[c] || 0;
        var pct = spent > 0 ? Math.round((s / spent) * 1000) / 10 : 0;
        return { name: c, spent: s, pct: pct };
      });

      var totalPiutangBelum = 0;
      var totalUtangBelum = 0;
      debts.forEach(function (d) {
        if (d.status === 'Belum') {
          if (d.direction === 'Piutang') totalPiutangBelum += Number(d.amount) || 0;
          if (d.direction === 'Utang') totalUtangBelum += Number(d.amount) || 0;
        }
      });

      var availableSet = {};
      Object.keys(budgets).forEach(function (k) { availableSet[k] = true; });
      transactions.forEach(function (t) { availableSet[String(t.date).slice(0, 7)] = true; });
      availableSet[mk] = true;
      var availableMonths = Object.keys(availableSet).sort();

      return {
        ok: true,
        monthKey: mk,
        availableMonths: availableMonths,
        summary: {
          income: income,
          spent: spent,
          savings: savings,
          moneyLeft: moneyLeft,
          daysInMonth: daysInMonth,
          daysElapsed: daysElapsed,
          daysRemaining: daysRemaining,
          safeDailySpend: safeDailySpend,
          burnRatePerDay: burnRatePerDay,
          projectedDaysLeft: projectedDaysLeft
        },
        savingsSummary: {
          totalAllTime: totalSavingsAllTime,
          selectedMonthNet: savings,
          monthlyBreakdown: monthlyBreakdown,
          history: savHistory
        },
        wallets: wallets,
        weekly: weekly,
        categories: categories,
        budget: Object.assign({}, budget),
        transactions: monthTx,
        debts: debts.slice().reverse(),
        debtSummary: {
          totalPiutangBelum: totalPiutangBelum,
          totalUtangBelum: totalUtangBelum
        },
        config: {
          wallets: DEFAULT_WALLETS.slice(),
          categories: DEFAULT_CATEGORIES.slice()
        }
      };
    }

    return {
      getDashboardData: function (monthKey) {
        return buildDashboard(monthKey);
      },
      addTransaction: function (payload) {
        var amt = Number(payload.amount) || 0;
        if (amt <= 0) throw new Error('Nominal harus lebih dari 0');
        var dt = payload.date || getTodayWIB();
        var id = 'TX-' + dt.replace(/-/g, '') + '-' + String(transactions.length + 1).padStart(3, '0');
        transactions.push({
          id: id,
          date: dt,
          type: payload.type || 'Expense',
          wallet: payload.wallet || 'QRIS',
          toWallet: payload.type === 'Transfer' ? (payload.toWallet || '') : '',
          category: payload.type === 'Income' ? 'Income' : (payload.type === 'Transfer' ? 'Transfer' : (payload.category || 'Other')),
          amount: amt,
          note: payload.note || '',
          source: 'WebApp'
        });
        return buildDashboard(dt.slice(0, 7));
      },
      addSavingsAction: function (payload) {
        var amt = Number(payload.amount) || 0;
        if (amt <= 0) throw new Error('Nominal tabungan harus lebih dari 0');
        var action = payload.action === 'withdraw' ? 'withdraw' : 'deposit';
        var dt = payload.date || getTodayWIB();
        var id = 'TX-' + dt.replace(/-/g, '') + '-SAV' + String(transactions.length + 1);
        var isWithdraw = action === 'withdraw';
        transactions.push({
          id: id,
          date: dt,
          type: isWithdraw ? 'Income' : 'Expense',
          wallet: payload.wallet || 'Bank',
          toWallet: '',
          category: 'Savings',
          amount: amt,
          note: (payload.note && payload.note.trim()) ? payload.note.trim() : (isWithdraw ? 'Tarik Tabungan' : 'Setor Tabungan'),
          source: 'WebApp'
        });
        return buildDashboard(payload.monthKey || dt.slice(0, 7));
      },
      addDebt: function (payload) {
        var amt = Number(payload.amount) || 0;
        if (amt <= 0) throw new Error('Nominal utang/piutang harus lebih dari 0');
        if (!payload.person) throw new Error('Nama orang wajib diisi');
        var id = 'DBT-' + String(debts.length + 1).padStart(3, '0');
        debts.push({
          id: id,
          date: payload.date || getTodayWIB(),
          direction: payload.direction === 'Utang' ? 'Utang' : 'Piutang',
          person: payload.person,
          amount: amt,
          wallet: payload.wallet || 'QRIS',
          note: payload.note || '',
          status: 'Belum',
          paidDate: ''
        });
        return buildDashboard(state.monthKey);
      },
      markDebtPaid: function (debtId, recordCashflow, monthKey) {
        var target = null;
        for (var i = 0; i < debts.length; i++) {
          if (debts[i].id === debtId) { target = debts[i]; break; }
        }
        if (!target) throw new Error('Data utang/piutang tidak ditemukan');
        var today = monthKey === '2026-12' ? '2026-12-28' : getTodayWIB();
        target.status = 'Lunas';
        target.paidDate = today;

        if (recordCashflow === true) {
          var txType = target.direction === 'Piutang' ? 'Income' : 'Expense';
          var txCat = txType === 'Income' ? 'Income' : 'Other';
          transactions.push({
            id: 'TX-' + today.replace(/-/g, '') + '-' + String(transactions.length + 1).padStart(3, '0'),
            date: today,
            type: txType,
            wallet: target.wallet || 'QRIS',
            toWallet: '',
            category: txCat,
            amount: target.amount,
            note: 'Pelunasan ' + target.direction + ' - ' + target.person,
            source: 'WebApp'
          });
        }
        return buildDashboard(monthKey || state.monthKey);
      },
      updateMonthlyBudget: function (payload) {
        var mk = payload.monthKey || state.monthKey || '2026-12';
        budgets[mk] = {
          monthKey: mk,
          weeklyBudget: Math.max(0, Number(payload.weeklyBudget) || 0),
          targetSavings: Math.max(0, Number(payload.targetSavings) || 0),
          targetNeeded: Math.max(0, Number(payload.targetNeeded) || 0),
          targetSocial: Math.max(0, Number(payload.targetSocial) || 0)
        };
        return buildDashboard(mk);
      }
    };
  })();

  /* =========================================================
     5. API CONFIG, ACCESSIBLE MODAL & RPC BRIDGE
     ========================================================= */
  var STORAGE_URL_KEY = 'money_hub_api_url';
  var STORAGE_PIN_KEY = 'money_hub_api_pin';
  var isDemoForced = false;
  var setupAllowCancel = false;
  var lastFocusedBeforeModal = null;

  function getApiConfig() {
    try {
      var url = (localStorage.getItem(STORAGE_URL_KEY) || '').trim();
      var pin = (localStorage.getItem(STORAGE_PIN_KEY) || '').trim();
      if (url && pin) return { url: url, pin: pin };
    } catch (e) {}
    return null;
  }

  function saveApiConfig(url, pin) {
    localStorage.setItem(STORAGE_URL_KEY, String(url || '').trim());
    localStorage.setItem(STORAGE_PIN_KEY, String(pin || '').trim());
  }

  function clearApiConfig() {
    try {
      localStorage.removeItem(STORAGE_URL_KEY);
      localStorage.removeItem(STORAGE_PIN_KEY);
    } catch (e) {}
  }

  function isRemoteApiMode() {
    return !isGasEnv && !isDemoForced && Boolean(getApiConfig());
  }

  function showSetupError(msg) {
    var el = document.getElementById('setupError');
    if (!el) return;
    if (msg) {
      el.textContent = msg;
      el.classList.add('visible');
    } else {
      el.textContent = '';
      el.classList.remove('visible');
    }
  }

  function openSetupOverlay(allowCancel, errorMsg) {
    var overlay = document.getElementById('setupOverlay');
    var cfg = getApiConfig();
    setupAllowCancel = Boolean(allowCancel);
    lastFocusedBeforeModal = document.activeElement;

    document.getElementById('setupApiUrl').value = cfg ? cfg.url : '';
    document.getElementById('setupApiPin').value = cfg ? cfg.pin : '';
    document.getElementById('btnLogoutApi').classList.toggle('hidden', !cfg);
    document.getElementById('btnCloseSetup').classList.toggle('hidden', !setupAllowCancel);
    showSetupError(errorMsg || '');
    overlay.classList.add('open');

    setTimeout(function () {
      var firstInput = document.getElementById('setupApiUrl');
      if (firstInput) firstInput.focus();
    }, 20);
  }

  function closeSetupOverlay() {
    var overlay = document.getElementById('setupOverlay');
    overlay.classList.remove('open');
    showSetupError('');
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      try { lastFocusedBeforeModal.focus(); } catch (e) {}
    }
    lastFocusedBeforeModal = null;
  }

  function handleModalKeydown(e) {
    var overlay = document.getElementById('setupOverlay');
    if (!overlay || !overlay.classList.contains('open')) return;

    if (e.key === 'Escape' && setupAllowCancel) {
      e.preventDefault();
      closeSetupOverlay();
      return;
    }

    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(
        overlay.querySelectorAll('button:not(.hidden):not(:disabled), input:not(:disabled), [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) { return el.offsetParent !== null; });

      if (focusables.length === 0) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function callRemoteApi(action, extraBody, overrideCfg) {
    var cfg = overrideCfg || getApiConfig();
    if (!cfg || !cfg.url || !cfg.pin) {
      openSetupOverlay(false, 'Masukkan URL Web App Apps Script dan PIN rahasia dulu.');
      return Promise.reject(new Error('Belum terhubung ke server API.'));
    }
    var bodyObj = Object.assign({ action: action, pin: cfg.pin }, extraBody || {});
    return fetch(cfg.url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(bodyObj),
      redirect: 'follow'
    })
      .then(function (res) {
        if (!res.ok) {
          throw new Error('Server mengembalikan HTTP ' + res.status + '.');
        }
        return res.text();
      })
      .then(function (text) {
        var data;
        try {
          data = JSON.parse(text);
        } catch (parseErr) {
          throw new Error('Respon server bukan JSON. Pastikan Deploy Apps Script memakai akses "Anyone" dan URL berakhiran /exec.');
        }
        if (!data || data.ok === false) {
          if (!overrideCfg && data && (data.code === 'UNAUTHORIZED' || data.code === 'PIN_NOT_SET')) {
            openSetupOverlay(true, data.error || 'PIN ditolak server.');
          }
          throw new Error((data && data.error) ? data.error : 'Permintaan ditolak oleh server.');
        }
        return data;
      });
  }

  function rpcGetDashboardData(monthKey) {
    if (isGasEnv) {
      return new Promise(function (resolve, reject) {
        google.script.run.withSuccessHandler(resolve).withFailureHandler(reject).getDashboardData(monthKey);
      });
    }
    if (isRemoteApiMode()) {
      return callRemoteApi('getDashboardData', { monthKey: monthKey });
    }
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        try { resolve(MockStore.getDashboardData(monthKey)); }
        catch (err) { reject(err); }
      }, 160);
    });
  }

  function rpcAddTransaction(payload) {
    if (isGasEnv) {
      return new Promise(function (resolve, reject) {
        google.script.run.withSuccessHandler(resolve).withFailureHandler(reject).addTransaction(payload);
      });
    }
    if (isRemoteApiMode()) {
      return callRemoteApi('addTransaction', { payload: payload });
    }
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        try { resolve(MockStore.addTransaction(payload)); }
        catch (err) { reject(err); }
      }, 140);
    });
  }

  function rpcAddSavingsAction(payload) {
    if (isGasEnv) {
      return new Promise(function (resolve, reject) {
        google.script.run.withSuccessHandler(resolve).withFailureHandler(reject).addSavingsAction(payload);
      });
    }
    if (isRemoteApiMode()) {
      return callRemoteApi('addSavingsAction', { payload: payload });
    }
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        try { resolve(MockStore.addSavingsAction(payload)); }
        catch (err) { reject(err); }
      }, 140);
    });
  }

  function rpcAddDebt(payload) {
    if (isGasEnv) {
      return new Promise(function (resolve, reject) {
        google.script.run.withSuccessHandler(resolve).withFailureHandler(reject).addDebt(payload);
      });
    }
    if (isRemoteApiMode()) {
      return callRemoteApi('addDebt', { payload: payload });
    }
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        try { resolve(MockStore.addDebt(payload)); }
        catch (err) { reject(err); }
      }, 140);
    });
  }

  function rpcMarkDebtPaid(debtId, recordCashflow, monthKey) {
    if (isGasEnv) {
      return new Promise(function (resolve, reject) {
        google.script.run.withSuccessHandler(resolve).withFailureHandler(reject).markDebtPaid(debtId, recordCashflow, monthKey);
      });
    }
    if (isRemoteApiMode()) {
      return callRemoteApi('markDebtPaid', { debtId: debtId, recordCashflow: recordCashflow, monthKey: monthKey });
    }
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        try { resolve(MockStore.markDebtPaid(debtId, recordCashflow, monthKey)); }
        catch (err) { reject(err); }
      }, 140);
    });
  }

  function rpcUpdateMonthlyBudget(payload) {
    if (isGasEnv) {
      return new Promise(function (resolve, reject) {
        google.script.run.withSuccessHandler(resolve).withFailureHandler(reject).updateMonthlyBudget(payload);
      });
    }
    if (isRemoteApiMode()) {
      return callRemoteApi('updateMonthlyBudget', { payload: payload });
    }
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        try { resolve(MockStore.updateMonthlyBudget(payload)); }
        catch (err) { reject(err); }
      }, 140);
    });
  }

  /* =========================================================
     6. APP STATE
     ========================================================= */
  var state = {
    activeTab: 'home',
    monthKey: isGasEnv ? '' : '2026-12',
    data: null,
    loading: false,
    showZeroCats: false,
    // Quick-add state
    txType: 'Expense',
    txWallet: 'QRIS',
    txToWallet: 'Cash',
    txCategory: 'Food',
    // Savings action state
    savAction: 'deposit',
    savWallet: 'Bank',
    savFormOpen: false,
    // History filters
    historyQuery: '',
    historyFilter: 'All',
    historyCategory: '',
    // Debt form state
    debtDirection: 'Piutang',
    debtWallet: 'QRIS',
    debtFormOpen: false
  };

  /* =========================================================
     7. RENDERING FUNCTIONS
     ========================================================= */
  function setSkeletonVisible(show) {
    var skel = document.getElementById('homeSkeleton');
    var real = document.getElementById('homeRealContent');
    if (!skel || !real) return;
    skel.classList.toggle('hidden', !show);
    real.classList.toggle('hidden', show);
  }

  function setLoadingIndicator(isLoading, useSkeleton) {
    state.loading = isLoading;
    var btn = document.getElementById('btnRefresh');
    if (isLoading) {
      btn.classList.add('spinning');
      document.getElementById('headerUpdated').textContent = 'Menyinkronkan...';
      if (useSkeleton) setSkeletonVisible(true);
    } else {
      btn.classList.remove('spinning');
      setSkeletonVisible(false);
      var now = new Date();
      var hh = String(now.getHours()).padStart(2, '0');
      var mm = String(now.getMinutes()).padStart(2, '0');
      document.getElementById('headerUpdated').textContent = 'Update ' + hh + ':' + mm;
    }
  }

  function syncDatePillLabels() {
    var txD = document.getElementById('txDate');
    var txLbl = document.getElementById('txDateLabel');
    if (txD && txLbl) txLbl.textContent = formatDatePill(txD.value);

    var savD = document.getElementById('savDate');
    var savLbl = document.getElementById('savDateLabel');
    if (savD && savLbl) savLbl.textContent = formatDatePill(savD.value);
  }

  function renderAll() {
    if (!state.data) return;
    document.getElementById('monthLabel').textContent = formatMonthLabel(state.data.monthKey);
    renderHome();
    renderSavings();
    renderAddSelectors();
    renderHistory();
    renderDebts();
    renderBudget();
    syncDatePillLabels();
  }

  function renderHome() {
    var d = state.data;
    var s = d.summary || {};

    var heroCard = document.getElementById('heroCard');
    var safeDaily = Number(s.safeDailySpend) || 0;
    var burnRate = Number(s.burnRatePerDay) || 0;
    var moneyLeft = Number(s.moneyLeft) || 0;
    var daysRemaining = Number(s.daysRemaining) || 0;
    var projectedDays = Number(s.projectedDaysLeft) || 0;

    heroCard.classList.remove('status-warn', 'status-danger');
    var barClass = '';
    if (moneyLeft <= 0 || (daysRemaining > 0 && safeDaily <= 0)) {
      heroCard.classList.add('status-danger');
      barClass = 'danger';
    } else if (daysRemaining > 0 && (burnRate > safeDaily * 1.15 || safeDaily < 15000)) {
      heroCard.classList.add('status-warn');
      barClass = 'warn';
    }

    document.getElementById('heroSafeDaily').innerHTML =
      escapeHtml(formatRp(safeDaily)) + '<span class="unit">/hari</span>';

    document.getElementById('heroDaysPill').textContent =
      daysRemaining > 0 ? ('Sisa ' + daysRemaining + ' hari') : 'Bulan selesai';

    document.getElementById('heroBurnText').innerHTML =
      'Rata-rata <span class="sensitive-val">' + escapeHtml(formatRp(burnRate)) + '</span>/hari';
    document.getElementById('heroBurnDays').textContent =
      'Cukup ' + projectedDays + ' hari';

    var spendRatio = s.income > 0
      ? Math.min(100, Math.round(((s.spent + Math.max(0, s.savings || 0)) / s.income) * 100))
      : (s.spent > 0 ? 100 : 0);
    var burnBar = document.getElementById('heroBurnBar');
    burnBar.className = 'progress-fill' + (barClass ? ' ' + barClass : '');
    burnBar.style.width = spendRatio + '%';

    // 3 Metrics Strip
    document.getElementById('metricIncome').textContent = formatRp(s.income || 0);
    document.getElementById('metricSpent').textContent = formatRp(s.spent || 0);
    var leftEl = document.getElementById('metricLeft');
    leftEl.textContent = formatRp(moneyLeft);
    leftEl.className = 'metric-cell-val tabular sensitive-val ' + (moneyLeft < 0 ? 'text-expense' : 'text-income');

    // 3 Payment Methods
    var wallets = d.wallets || [];
    document.getElementById('walletsGrid').innerHTML = wallets.map(function (w) {
      var spentMonth = Math.max(0, Number(w.spentMonth) || 0);
      var pctVal = Number(w.pctMonth) || 0;
      var pctLabel = (pctVal > 0 ? String(pctVal).replace('.', ',') : '0') + '%';
      var icon = WALLET_ICONS[w.name] || WALLET_ICONS.Cash;
      return (
        '<div class="wallet-card">' +
          '<div class="wallet-head">' +
            '<span class="wallet-icon">' + icon + '</span>' +
            '<span>' + escapeHtml(w.name) + '</span>' +
          '</div>' +
          '<div class="wallet-bal tabular sensitive-val">' + escapeHtml(formatRp(spentMonth)) + '</div>' +
          '<div class="wallet-pct tabular">' + escapeHtml(pctLabel) + '</div>' +
        '</div>'
      );
    }).join('');

    // Category Breakdown (Segmented Stacked Bar + Tappable Rows)
    renderCategoryChart(d.categories || [], Number(s.spent) || 0);

    // Weekly Cashflow
    var weekly = d.weekly || [];
    var bWeekly = (d.budget && d.budget.weeklyBudget) || 0;
    document.getElementById('weeklyBudgetHint').textContent = 'Target ' + formatRp(bWeekly) + '/minggu';

    var weeklyHtml = weekly.map(function (wk) {
      var budgetVal = Number(wk.budget) || 0;
      var spentVal = Number(wk.spent) || 0;
      var leftVal = Number(wk.left);
      if (isNaN(leftVal)) leftVal = budgetVal - spentVal;
      var pct = budgetVal > 0 ? Math.min(100, Math.round((spentVal / budgetVal) * 100)) : (spentVal > 0 ? 100 : 0);
      var isOver = spentVal > budgetVal && budgetVal > 0;
      var badgeText = isOver ? ('Over ' + formatRp(Math.abs(leftVal))) : ('Sisa ' + formatRp(leftVal));
      var fillCls = isOver ? 'danger' : (pct >= 80 ? 'warn' : '');

      return (
        '<div class="week-row">' +
          '<div class="week-head">' +
            '<span class="week-label">' + escapeHtml(wk.label) + '</span>' +
            '<span class="week-badge tabular sensitive-val ' + (isOver ? 'over' : 'ok') + '">' + escapeHtml(badgeText) + '</span>' +
          '</div>' +
          '<div class="progress-track">' +
            '<div class="progress-fill ' + fillCls + '" style="width: ' + pct + '%;"></div>' +
          '</div>' +
          '<div class="week-sub tabular sensitive-val">' +
            '<span>Aktual ' + escapeHtml(formatRp(spentVal)) + '</span>' +
            '<span>Budget ' + escapeHtml(formatRp(budgetVal)) + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join('');
    document.getElementById('weeklyList').innerHTML = weeklyHtml || '<div class="empty-state">Belum ada data mingguan.</div>';
  }

  function renderCategoryChart(categories, totalSpent) {
    var operating = categories.filter(function (c) { return c.name !== 'Savings'; });
    var sorted = operating.slice().sort(function (a, b) {
      return (Number(b.spent) || 0) - (Number(a.spent) || 0);
    });

    var nonZero = sorted.filter(function (c) { return (Number(c.spent) || 0) > 0; });
    var zeroCats = sorted.filter(function (c) { return (Number(c.spent) || 0) <= 0; });
    var chartTotal = nonZero.reduce(function (acc, c) { return acc + (Number(c.spent) || 0); }, 0);
    document.getElementById('catTotalLabel').textContent = formatRp(chartTotal || totalSpent);

    // Segmented Stacked Horizontal Bar
    var barEl = document.getElementById('catStackedBar');
    if (chartTotal > 0) {
      barEl.innerHTML = nonZero.map(function (c) {
        var val = Number(c.spent) || 0;
        var pct = (val / chartTotal) * 100;
        var meta = CATEGORY_META[c.name] || CATEGORY_META.Other;
        return '<div class="stacked-seg" style="width:' + pct.toFixed(2) + '%; background:' + meta.color + ';" title="' + escapeHtml(c.name) + ' (' + pct.toFixed(1) + '%)"></div>';
      }).join('');
    } else {
      barEl.innerHTML = '';
    }

    // Tappable Category Rows (Jump to Filtered History)
    var rowsToShow = state.showZeroCats ? sorted : nonZero;
    var rowsEl = document.getElementById('catRowsList');

    if (nonZero.length === 0 && !state.showZeroCats) {
      rowsEl.innerHTML = '<div class="empty-state" style="border:none;padding:12px 4px;">Belum ada pengeluaran pada bulan ini.</div>';
    } else {
      var chevSvg = '<svg class="cat-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';
      rowsEl.innerHTML = rowsToShow.map(function (c) {
        var val = Number(c.spent) || 0;
        var meta = CATEGORY_META[c.name] || CATEGORY_META.Other;
        var pctStr = chartTotal > 0 ? Math.round((val / chartTotal) * 100) + '%' : '0%';
        return (
          '<button type="button" class="cat-row-btn' + (val === 0 ? ' is-zero' : '') + '" data-jump-cat="' + escapeHtml(c.name) + '" aria-label="Lihat riwayat kategori ' + escapeHtml(c.name) + '">' +
            '<span class="cat-row-left">' +
              '<span class="cat-icon-box" style="background:' + meta.bg + '; color:' + meta.color + ';">' + meta.icon + '</span>' +
              '<span class="cat-row-name">' + escapeHtml(c.name) + '</span>' +
            '</span>' +
            '<span class="cat-row-right tabular">' +
              '<span class="cat-row-pct">' + pctStr + '</span>' +
              '<span class="cat-row-amt sensitive-val">' + escapeHtml(formatRp(val)) + '</span>' +
              chevSvg +
            '</span>' +
          '</button>'
        );
      }).join('');
    }

    var toggleBtn = document.getElementById('btnToggleZeroCats');
    if (zeroCats.length > 0) {
      toggleBtn.classList.remove('hidden');
      toggleBtn.textContent = state.showZeroCats
        ? 'Sembunyikan kategori Rp 0'
        : ('Tampilkan ' + zeroCats.length + ' kategori kosong');
    } else {
      toggleBtn.classList.add('hidden');
    }
  }

  function renderSavings() {
    var d = state.data || {};
    var sav = d.savingsSummary || {
      totalAllTime: (d.summary && d.summary.savings) || 0,
      selectedMonthNet: (d.summary && d.summary.savings) || 0,
      monthlyBreakdown: [],
      history: []
    };

    var totalAll = Number(sav.totalAllTime) || 0;
    var monthNet = Number(sav.selectedMonthNet) || 0;

    var totalEl = document.getElementById('savingsTotalAllTime');
    totalEl.textContent = formatRp(totalAll);
    totalEl.style.color = totalAll < 0 ? 'var(--expense)' : 'var(--text-primary)';

    document.getElementById('savingsMonthBadge').textContent =
      formatMonthLabel(d.monthKey) + ': ' + formatSignedRp(monthNet);

    // Monthly Breakdown
    var months = sav.monthlyBreakdown || [];
    document.getElementById('savMonthCount').textContent = months.length + ' bulan';
    var monthListEl = document.getElementById('savingsMonthlyList');
    if (months.length === 0) {
      monthListEl.innerHTML = '<div class="empty-state" style="border:none;">Belum ada data rincian tabungan bulanan.</div>';
    } else {
      monthListEl.innerHTML = months.map(function (m) {
        var isCur = m.monthKey === d.monthKey;
        var net = Number(m.net) || 0;
        var dep = Number(m.deposit) || 0;
        var wdr = Number(m.withdraw) || 0;
        var netCls = net > 0 ? 'text-income' : (net < 0 ? 'text-warn' : 'text-muted');
        var subText = (dep > 0 || wdr > 0)
          ? ('Setor ' + formatRp(dep) + (wdr > 0 ? (' · Tarik ' + formatRp(wdr)) : ''))
          : 'Belum ada transaksi';
        return (
          '<div class="savings-month-row' + (isCur ? ' is-current' : '') + '">' +
            '<div class="savings-month-left">' +
              '<div class="savings-month-name">' + escapeHtml(m.label || formatMonthLabel(m.monthKey)) + '</div>' +
              '<div class="savings-month-sub tabular sensitive-val">' + escapeHtml(subText) + '</div>' +
            '</div>' +
            '<div class="savings-month-net tabular sensitive-val ' + netCls + '">' + escapeHtml(formatSignedRp(net)) + '</div>' +
          '</div>'
        );
      }).join('');
    }

    // Savings History (Unified surface card)
    var hist = sav.history || [];
    document.getElementById('savHistoryCount').textContent = hist.length + ' catatan';
    var histEl = document.getElementById('savingsHistoryList');
    if (hist.length === 0) {
      histEl.innerHTML = '<div class="empty-state">Belum ada riwayat setor atau tarik tabungan.</div>';
    } else {
      var itemsHtml = hist.map(function (item) {
        var isWithdraw = String(item.action || '').toLowerCase() === 'tarik';
        var color = isWithdraw ? 'var(--warn)' : 'var(--cat-savings)';
        var bg = isWithdraw ? 'var(--warn-soft)' : 'var(--cat-savings-bg)';
        var amtPrefix = isWithdraw ? '-' : '+';
        var amtCls = isWithdraw ? 'text-warn' : 'text-income';
        var iconSvg = isWithdraw
          ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>'
          : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>';
        var metaLine = (item.action || (isWithdraw ? 'Tarik' : 'Setor')) + ' · ' + (item.wallet || '-') + ' · ' + formatDateHuman(item.date);
        return (
          '<div class="tx-item">' +
            '<div class="tx-icon" style="background:' + bg + '; color:' + color + ';">' + iconSvg + '</div>' +
            '<div class="tx-body">' +
              '<div class="tx-note">' + escapeHtml(item.note || (isWithdraw ? 'Tarik Tabungan' : 'Setor Tabungan')) + '</div>' +
              '<div class="tx-sub">' + escapeHtml(metaLine) + '</div>' +
            '</div>' +
            '<div class="tx-amt tabular sensitive-val ' + amtCls + '">' + escapeHtml(amtPrefix + formatRp(item.amount)) + '</div>' +
          '</div>'
        );
      }).join('');
      histEl.innerHTML = '<div class="tx-group-card">' + itemsHtml + '</div>';
    }
  }

  function updateSavingsFormUI() {
    var card = document.getElementById('savingsFormCard');
    card.classList.toggle('hidden', !state.savFormOpen);
    if (!state.savFormOpen) return;

    var isWithdraw = state.savAction === 'withdraw';
    document.getElementById('savFormTitle').textContent = isWithdraw ? 'Tarik Tabungan (Dana Darurat)' : 'Setor ke Tabungan';
    document.getElementById('savWalletLabel').textContent = isWithdraw ? 'Masuk ke Dompet' : 'Ambil dari Dompet';
    document.getElementById('savNote').placeholder = isWithdraw ? 'Dana darurat / keperluan mendesak' : 'Sisihkan uang saku';
    var btn = document.getElementById('btnSubmitSavings');
    btn.classList.toggle('warn-mode', isWithdraw);
    var btnTxt = document.getElementById('btnSubmitSavingsText');
    if (btnTxt) {
      btnTxt.textContent = isWithdraw ? 'Konfirmasi Tarik Tabungan' : 'Simpan Setor Tabungan';
    }
    syncDatePillLabels();
  }

  function renderAddSelectors() {
    var wallets = (state.data && state.data.config && state.data.config.wallets) || DEFAULT_WALLETS;
    var categories = (state.data && state.data.config && state.data.config.categories) || DEFAULT_CATEGORIES;

    function buildWalletPills(attrName, activeVal, showSub) {
      return wallets.map(function (w) {
        var active = activeVal === w ? ' active' : '';
        var subHint = showSub ? (WALLET_SUBLABELS[w] || '') : '';
        return (
          '<button type="button" class="pill-btn' + active + '" data-' + attrName + '="' + escapeHtml(w) + '" aria-pressed="' + (activeVal === w ? 'true' : 'false') + '">' +
            '<span>' + escapeHtml(w) + '</span>' +
            (subHint ? '<span class="pill-sub">' + escapeHtml(subHint) + '</span>' : '') +
          '</button>'
        );
      }).join('');
    }

    document.getElementById('txWalletPills').innerHTML = buildWalletPills('wallet', state.txWallet, true);
    document.getElementById('txToWalletPills').innerHTML = buildWalletPills('towallet', state.txToWallet, true);
    document.getElementById('savWalletPills').innerHTML = buildWalletPills('savwallet', state.savWallet, true);
    document.getElementById('debtWalletPills').innerHTML = buildWalletPills('debtwallet', state.debtWallet, true);

    document.getElementById('txCategoryGrid').innerHTML = categories.map(function (c) {
      var active = state.txCategory === c ? ' active' : '';
      var meta = CATEGORY_META[c] || CATEGORY_META.Other;
      return (
        '<button type="button" class="cat-pill' + active + '" data-cat="' + escapeHtml(c) + '" aria-pressed="' + (state.txCategory === c ? 'true' : 'false') + '">' +
          '<span class="cat-pill-icon" style="background:' + meta.bg + '; color:' + meta.color + ';">' + meta.icon + '</span>' +
          '<span>' + escapeHtml(c) + '</span>' +
        '</button>'
      );
    }).join('');

    updateTxTypeUI();
  }

  function updateTxTypeUI() {
    var type = state.txType;
    document.querySelectorAll('#txForm .seg-btn').forEach(function (btn) {
      var isOn = btn.getAttribute('data-type') === type;
      btn.classList.toggle('active', isOn);
      btn.setAttribute('aria-selected', isOn ? 'true' : 'false');
    });

    var walletLbl = document.getElementById('walletFieldLabel');
    var toGroup = document.getElementById('toWalletGroup');
    var catGroup = document.getElementById('categoryGroup');
    var submitText = document.getElementById('btnSubmitTxText');

    if (type === 'Transfer') {
      walletLbl.textContent = 'Dari Dompet';
      toGroup.classList.remove('hidden');
      catGroup.classList.add('hidden');
      if (submitText) submitText.textContent = 'Simpan Transfer';
      if (state.txToWallet === state.txWallet) {
        var alt = DEFAULT_WALLETS.find(function (w) { return w !== state.txWallet; }) || 'Cash';
        state.txToWallet = alt;
        document.querySelectorAll('#txToWalletPills .pill-btn').forEach(function (b) {
          var isOn = b.getAttribute('data-towallet') === alt;
          b.classList.toggle('active', isOn);
          b.setAttribute('aria-pressed', isOn ? 'true' : 'false');
        });
      }
    } else if (type === 'Income') {
      walletLbl.textContent = 'Masuk ke Dompet';
      toGroup.classList.add('hidden');
      catGroup.classList.add('hidden');
      if (submitText) submitText.textContent = 'Simpan Pemasukan';
    } else {
      walletLbl.textContent = 'Dompet';
      toGroup.classList.add('hidden');
      catGroup.classList.remove('hidden');
      if (submitText) submitText.textContent = 'Simpan Pengeluaran';
    }
  }

  function renderHistory() {
    var txs = (state.data && state.data.transactions) || [];
    var q = state.historyQuery.trim().toLowerCase();
    var f = state.historyFilter;
    var catFilter = state.historyCategory;

    var catBanner = document.getElementById('historyActiveCatBanner');
    var catNameEl = document.getElementById('historyActiveCatName');
    if (catFilter) {
      catBanner.classList.remove('hidden');
      catNameEl.textContent = catFilter;
    } else {
      catBanner.classList.add('hidden');
    }

    var filtered = txs.filter(function (t) {
      if (catFilter && t.category !== catFilter) return false;
      if (f === 'Cash' || f === 'QRIS' || f === 'Bank') {
        if (t.wallet !== f && t.toWallet !== f) return false;
      } else if (f === 'Expense' || f === 'Income' || f === 'Transfer') {
        if (t.type !== f) return false;
      }
      if (q) {
        var hay = [t.note, t.category, t.wallet, t.toWallet, t.date, String(t.amount)].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    var sumAmount = filtered.reduce(function (acc, t) { return acc + (Number(t.amount) || 0); }, 0);
    document.getElementById('historySummary').innerHTML =
      '<span>' + filtered.length + ' transaksi</span>' +
      '<span class="sensitive-val">Total ' + escapeHtml(formatRp(sumAmount)) + '</span>';

    var container = document.getElementById('historyList');
    if (filtered.length === 0) {
      container.innerHTML = '<div class="empty-state">Tidak ada transaksi yang cocok pada ' + escapeHtml(formatMonthLabel(state.data.monthKey)) + '.</div>';
      return;
    }

    var groups = [];
    var groupMap = {};
    filtered.forEach(function (t) {
      var key = t.date || 'Tanpa Tanggal';
      if (!groupMap[key]) {
        groupMap[key] = { date: key, items: [] };
        groups.push(groupMap[key]);
      }
      groupMap[key].items.push(t);
    });

    container.innerHTML = groups.map(function (g) {
      var dayExpense = g.items.reduce(function (acc, t) {
        return acc + (t.type === 'Expense' && t.category !== 'Savings' ? (Number(t.amount) || 0) : 0);
      }, 0);

      var itemsHtml = g.items.map(function (t) {
        var isSavWithdraw = t.type === 'Income' && t.category === 'Savings';
        var isSavDeposit = t.type === 'Expense' && t.category === 'Savings';
        var metaKey = isSavWithdraw ? 'Savings' : (t.type === 'Income' ? 'Income' : (t.type === 'Transfer' ? 'Transfer' : (t.category || 'Other')));
        var meta = CATEGORY_META[metaKey] || CATEGORY_META.Other;
        var amtPrefix = t.type === 'Income' ? '+' : (t.type === 'Expense' ? '-' : '');
        var amtColor = isSavWithdraw ? 'text-warn' : (isSavDeposit ? 'text-info' : (t.type === 'Income' ? 'text-income' : (t.type === 'Transfer' ? 'text-info' : 'text-expense')));
        var walletLabel = t.type === 'Transfer' && t.toWallet ? (t.wallet + ' -> ' + t.toWallet) : t.wallet;
        var catText = isSavWithdraw ? 'Tarik Tabungan' : (isSavDeposit ? 'Setor Tabungan' : (t.category || t.type));
        var displayTitle = t.note || catText;

        return (
          '<div class="tx-item">' +
            '<div class="tx-icon" style="background:' + meta.bg + '; color:' + meta.color + ';">' + meta.icon + '</div>' +
            '<div class="tx-body">' +
              '<div class="tx-note">' + escapeHtml(displayTitle) + '</div>' +
              '<div class="tx-sub">' + escapeHtml(catText + ' · ' + walletLabel) + '</div>' +
            '</div>' +
            '<div class="tx-amt tabular sensitive-val ' + amtColor + '">' + escapeHtml(amtPrefix + formatRp(t.amount)) + '</div>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="tx-date-group">' +
          '<div class="tx-date-head tabular">' +
            '<span>' + escapeHtml(formatDateHuman(g.date)) + '</span>' +
            (dayExpense > 0 ? '<span class="text-expense sensitive-val">-' + escapeHtml(formatRp(dayExpense)) + '</span>' : '') +
          '</div>' +
          '<div class="tx-group-card">' + itemsHtml + '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderDebts() {
    var ds = (state.data && state.data.debtSummary) || {};
    document.getElementById('sumPiutang').textContent = formatRp(ds.totalPiutangBelum || 0);
    document.getElementById('sumUtang').textContent = formatRp(ds.totalUtangBelum || 0);

    var debts = (state.data && state.data.debts) || [];
    var active = debts.filter(function (d) { return d.status !== 'Lunas'; });
    var settled = debts.filter(function (d) { return d.status === 'Lunas'; });

    document.getElementById('activeDebtCount').textContent = active.length + ' item';
    document.getElementById('settledDebtCount').textContent = settled.length + ' item';

    var activeEl = document.getElementById('activeDebtList');
    if (active.length === 0) {
      activeEl.innerHTML = '<div class="empty-state">Semua utang dan piutang sudah beres.</div>';
    } else {
      activeEl.innerHTML = active.map(function (item) {
        var isPiutang = item.direction === 'Piutang';
        var dirCls = isPiutang ? 'piutang' : 'utang';
        var amtCls = isPiutang ? 'text-warn' : 'text-expense';
        var chkId = 'chk-cf-' + escapeHtml(item.id);
        return (
          '<div class="debt-card" data-debt-id="' + escapeHtml(item.id) + '">' +
            '<div class="debt-top">' +
              '<div>' +
                '<span class="debt-dir-badge ' + dirCls + '">' + escapeHtml(item.direction) + '</span>' +
                '<div class="debt-person">' + escapeHtml(item.person) + '</div>' +
              '</div>' +
              '<div class="debt-amt tabular sensitive-val ' + amtCls + '">' + escapeHtml(formatRp(item.amount)) + '</div>' +
            '</div>' +
            '<div class="debt-meta">' +
              escapeHtml(item.wallet || '-') + ' · ' + escapeHtml(formatDateHuman(item.date)) +
              (item.note ? '<br/>' + escapeHtml(item.note) : '') +
            '</div>' +
            '<div class="debt-actions">' +
              '<label class="checkbox-row" for="' + chkId + '">' +
                '<input type="checkbox" id="' + chkId + '" checked />' +
                '<span>Catat juga ke transaksi saldo</span>' +
              '</label>' +
              '<button type="button" class="btn-lunas" data-mark-paid="' + escapeHtml(item.id) + '">' +
                'Tandai Lunas' +
              '</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    var settledEl = document.getElementById('settledDebtList');
    if (settled.length === 0) {
      settledEl.innerHTML = '<div class="empty-state">Belum ada riwayat pelunasan.</div>';
    } else {
      settledEl.innerHTML = settled.map(function (item) {
        return (
          '<div class="debt-card settled">' +
            '<div class="debt-top">' +
              '<div>' +
                '<span class="debt-dir-badge lunas">Lunas · ' + escapeHtml(item.direction) + '</span>' +
                '<div class="debt-person">' + escapeHtml(item.person) + '</div>' +
              '</div>' +
              '<div class="debt-amt tabular sensitive-val text-income">' + escapeHtml(formatRp(item.amount)) + '</div>' +
            '</div>' +
            '<div class="debt-meta">' +
              escapeHtml(item.wallet || '-') + ' · Lunas: ' + escapeHtml(formatDateHuman(item.paidDate || item.date)) +
              (item.note ? '<br/>' + escapeHtml(item.note) : '') +
            '</div>' +
          '</div>'
        );
      }).join('');
    }
  }

  function getCategorySpent(catName) {
    var cats = (state.data && state.data.categories) || [];
    for (var i = 0; i < cats.length; i++) {
      if (cats[i].name === catName) return Number(cats[i].spent) || 0;
    }
    return 0;
  }

  function renderBudget() {
    var b = (state.data && state.data.budget) || {
      weeklyBudget: 100000,
      targetSavings: 150000,
      targetNeeded: 90000,
      targetSocial: 60000
    };
    document.getElementById('budgetMonthSub').textContent = formatMonthLabel(state.data.monthKey);
    document.getElementById('bWeekly').value = b.weeklyBudget ? formatNumber(b.weeklyBudget) : '';
    document.getElementById('bSavings').value = b.targetSavings ? formatNumber(b.targetSavings) : '';
    document.getElementById('bNeeded').value = b.targetNeeded ? formatNumber(b.targetNeeded) : '';
    document.getElementById('bSocial').value = b.targetSocial ? formatNumber(b.targetSocial) : '';
    updateBudgetBarsLive();
  }

  function updateBudgetBarsLive() {
    if (!state.data) return;
    var s = state.data.summary || {};

    var wTarget = parseAmountInput(document.getElementById('bWeekly').value);
    var sTarget = parseAmountInput(document.getElementById('bSavings').value);
    var nTarget = parseAmountInput(document.getElementById('bNeeded').value);
    var fTarget = parseAmountInput(document.getElementById('bSocial').value);

    var monthlyOpTarget = wTarget * 4;
    var actualSpent = Number(s.spent) || 0;
    var wPct = monthlyOpTarget > 0 ? Math.round((actualSpent / monthlyOpTarget) * 100) : 0;
    document.getElementById('bWeeklyPct').textContent = wPct + '%';
    var wBar = document.getElementById('bWeeklyBar');
    wBar.style.width = Math.min(100, wPct) + '%';
    wBar.className = 'progress-fill ' + (wPct > 100 ? 'danger' : (wPct >= 80 ? 'warn' : ''));
    document.getElementById('bWeeklyActual').textContent = 'Terpakai: ' + formatRp(actualSpent);
    document.getElementById('bWeeklyTarget').textContent = 'Target 4 minggu: ' + formatRp(monthlyOpTarget);

    var actualSav = Math.max(0, Number(s.savings) || 0);
    var sPct = sTarget > 0 ? Math.round((actualSav / sTarget) * 100) : 0;
    document.getElementById('bSavingsPct').textContent = sPct + '%';
    document.getElementById('bSavingsBar').style.width = Math.min(100, sPct) + '%';
    document.getElementById('bSavingsActual').textContent = 'Terkumpul: ' + formatRp(Number(s.savings) || 0);
    document.getElementById('bSavingsTarget').textContent = 'Target: ' + formatRp(sTarget);

    var actualNeeded = getCategorySpent('Needed');
    var nPct = nTarget > 0 ? Math.round((actualNeeded / nTarget) * 100) : 0;
    document.getElementById('bNeededPct').textContent = nPct + '%';
    var nBar = document.getElementById('bNeededBar');
    nBar.style.width = Math.min(100, nPct) + '%';
    nBar.className = 'progress-fill ' + (nPct > 100 ? 'danger' : (nPct >= 80 ? 'warn' : ''));
    document.getElementById('bNeededActual').textContent = 'Kategori Needed: ' + formatRp(actualNeeded);
    document.getElementById('bNeededTarget').textContent = 'Batas: ' + formatRp(nTarget);

    var actualSocial = getCategorySpent('Social/Friend');
    var fPct = fTarget > 0 ? Math.round((actualSocial / fTarget) * 100) : 0;
    document.getElementById('bSocialPct').textContent = fPct + '%';
    var fBar = document.getElementById('bSocialBar');
    fBar.style.width = Math.min(100, fPct) + '%';
    fBar.className = 'progress-fill ' + (fPct > 100 ? 'danger' : (fPct >= 80 ? 'warn' : ''));
    document.getElementById('bSocialActual').textContent = 'Social/Friend: ' + formatRp(actualSocial);
    document.getElementById('bSocialTarget').textContent = 'Batas: ' + formatRp(fTarget);
  }

  /* =========================================================
     8. DATA LOADING & NAVIGATION
     ========================================================= */
  function loadMonth(monthKey, silent) {
    var useSkeleton = !state.data || (monthKey && monthKey !== state.monthKey);
    setLoadingIndicator(true, useSkeleton);
    return rpcGetDashboardData(monthKey)
      .then(function (res) {
        if (!res || res.ok === false) {
          throw new Error((res && res.error) || 'Gagal memuat data dashboard');
        }
        state.data = res;
        state.monthKey = res.monthKey || monthKey || state.monthKey;
        renderAll();
        if (!silent) showToast('Data diperbarui', '');
      })
      .catch(function (err) {
        showToast('Gagal memuat data: ' + (err && err.message ? err.message : String(err)), 'error');
      })
      .finally(function () {
        setLoadingIndicator(false, false);
      });
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.tab-view').forEach(function (v) {
      v.classList.toggle('active', v.id === 'view-' + tabName);
    });
    document.querySelectorAll('.nav-btn').forEach(function (b) {
      var isOn = b.getAttribute('data-tab') === tabName;
      b.classList.toggle('active', isOn);
      if (isOn) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });

    document.getElementById('btnOpenBudget').classList.toggle('active', tabName === 'budget');

    // Contextual Month Bar (visible only on Home, Riwayat, Budget)
    var monthBar = document.getElementById('monthBar');
    if (monthBar) {
      monthBar.classList.toggle('is-hidden', !MONTH_SCOPED_TABS[tabName]);
    }

    var mainContent = document.getElementById('mainContent');
    if (mainContent) mainContent.scrollTop = 0;

    var defDate = isGasEnv || isRemoteApiMode() ? getTodayWIB() : '2026-12-28';
    if (tabName === 'add') {
      var txD = document.getElementById('txDate');
      if (!txD.value) txD.value = defDate;
      syncDatePillLabels();
    } else if (tabName === 'savings') {
      var savD = document.getElementById('savDate');
      if (!savD.value) savD.value = defDate;
      syncDatePillLabels();
    }
  }

  /* =========================================================
     9. EVENT LISTENERS
     ========================================================= */
  function bindEvents() {
    // Bottom Nav
    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-tab'));
      });
    });

    // Header Actions
    document.getElementById('btnOpenBudget').addEventListener('click', function () {
      switchTab(state.activeTab === 'budget' ? 'home' : 'budget');
    });
    document.getElementById('btnBudgetBackHome').addEventListener('click', function () {
      switchTab('home');
    });
    document.getElementById('btnToggleTheme').addEventListener('click', toggleTheme);
    document.getElementById('btnTogglePrivacy').addEventListener('click', function () {
      var shell = document.getElementById('appShell');
      var next = !(shell && shell.classList.contains('privacy-active'));
      applyPrivacy(next);
    });

    // Month Navigation & Refresh
    document.getElementById('btnPrevMonth').addEventListener('click', function () {
      loadMonth(shiftMonthKey(state.monthKey || '2026-12', -1), true);
    });
    document.getElementById('btnNextMonth').addEventListener('click', function () {
      loadMonth(shiftMonthKey(state.monthKey || '2026-12', 1), true);
    });
    document.getElementById('btnRefresh').addEventListener('click', function () {
      loadMonth(state.monthKey, false);
    });

    // Home: Toggle zero categories & Tap category -> Filtered History
    document.getElementById('btnToggleZeroCats').addEventListener('click', function () {
      state.showZeroCats = !state.showZeroCats;
      if (state.data) renderCategoryChart(state.data.categories || [], Number(state.data.summary && state.data.summary.spent) || 0);
    });

    document.getElementById('catRowsList').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-jump-cat]');
      if (!btn) return;
      var catName = btn.getAttribute('data-jump-cat');
      state.historyCategory = catName;
      state.historyFilter = 'All';
      document.querySelectorAll('#historyFilters .filter-chip').forEach(function (c) {
        c.classList.toggle('active', c.getAttribute('data-filter') === 'All');
      });
      renderHistory();
      switchTab('history');
    });

    document.getElementById('btnClearCatFilter').addEventListener('click', function () {
      state.historyCategory = '';
      renderHistory();
    });

    // Date Pill Sync
    ['txDate', 'savDate'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', syncDatePillLabels);
      }
    });

    // Savings Tab Actions
    var savAmountEl = document.getElementById('savAmount');
    savAmountEl.addEventListener('input', function () {
      formatAmountInputEl(savAmountEl);
    });

    document.getElementById('btnOpenDeposit').addEventListener('click', function () {
      state.savAction = 'deposit';
      state.savFormOpen = true;
      updateSavingsFormUI();
      savAmountEl.focus();
    });

    document.getElementById('btnOpenWithdraw').addEventListener('click', function () {
      state.savAction = 'withdraw';
      state.savFormOpen = true;
      updateSavingsFormUI();
      savAmountEl.focus();
    });

    document.getElementById('btnCloseSavForm').addEventListener('click', function () {
      state.savFormOpen = false;
      updateSavingsFormUI();
    });

    document.getElementById('savQuickChips').addEventListener('click', function (e) {
      var btn = e.target.closest('.chip-btn');
      if (!btn) return;
      var addVal = btn.getAttribute('data-sav-add');
      if (addVal === 'reset') {
        savAmountEl.value = '';
        return;
      }
      var next = parseAmountInput(savAmountEl.value) + parseInt(addVal, 10);
      savAmountEl.value = formatNumber(next);
    });

    document.getElementById('savWalletPills').addEventListener('click', function (e) {
      var btn = e.target.closest('.pill-btn');
      if (!btn) return;
      state.savWallet = btn.getAttribute('data-savwallet');
      renderAddSelectors();
    });

    document.getElementById('savingsForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var amount = parseAmountInput(savAmountEl.value);
      if (amount <= 0) {
        showToast('Isi nominal tabungan lebih dari Rp 0 dulu ya.', 'warn');
        savAmountEl.focus();
        return;
      }
      var dateVal = document.getElementById('savDate').value || getTodayWIB();
      var noteVal = document.getElementById('savNote').value.trim();

      var btn = document.getElementById('btnSubmitSavings');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner"></span><span>Menyimpan...</span>';

      rpcAddSavingsAction({
        date: dateVal,
        action: state.savAction,
        wallet: state.savWallet,
        amount: amount,
        note: noteVal,
        monthKey: state.monthKey || dateVal.slice(0, 7)
      })
        .then(function (res) {
          if (!res || res.ok === false) throw new Error((res && res.error) || 'Gagal menyimpan tabungan');
          state.data = res;
          state.monthKey = res.monthKey || state.monthKey;
          savAmountEl.value = '';
          document.getElementById('savNote').value = '';
          state.savFormOpen = false;
          updateSavingsFormUI();
          renderAll();
          showToast(
            state.savAction === 'withdraw'
              ? ('Tarik tabungan ' + formatRp(amount) + ' berhasil!')
              : ('Setor tabungan ' + formatRp(amount) + ' tersimpan!'),
            ''
          );
        })
        .catch(function (err) {
          showToast('Gagal menyimpan: ' + (err && err.message ? err.message : String(err)), 'error');
        })
        .finally(function () {
          btn.disabled = false;
          btn.innerHTML = '<span id="btnSubmitSavingsText"></span>';
          updateSavingsFormUI();
        });
    });

    // Quick Add: Segmented Type
    document.querySelectorAll('#txForm .seg-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.txType = btn.getAttribute('data-type');
        updateTxTypeUI();
      });
    });

    var txAmountEl = document.getElementById('txAmount');
    txAmountEl.addEventListener('input', function () {
      formatAmountInputEl(txAmountEl);
    });

    document.getElementById('quickChips').addEventListener('click', function (e) {
      var btn = e.target.closest('.chip-btn');
      if (!btn) return;
      var addVal = btn.getAttribute('data-add');
      if (addVal === 'reset') {
        txAmountEl.value = '';
        return;
      }
      var next = parseAmountInput(txAmountEl.value) + parseInt(addVal, 10);
      txAmountEl.value = formatNumber(next);
    });

    document.getElementById('txWalletPills').addEventListener('click', function (e) {
      var btn = e.target.closest('.pill-btn');
      if (!btn) return;
      state.txWallet = btn.getAttribute('data-wallet');
      renderAddSelectors();
    });

    document.getElementById('txToWalletPills').addEventListener('click', function (e) {
      var btn = e.target.closest('.pill-btn');
      if (!btn) return;
      state.txToWallet = btn.getAttribute('data-towallet');
      renderAddSelectors();
    });

    document.getElementById('txCategoryGrid').addEventListener('click', function (e) {
      var btn = e.target.closest('.cat-pill');
      if (!btn) return;
      state.txCategory = btn.getAttribute('data-cat');
      renderAddSelectors();
    });

    document.getElementById('txForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var amount = parseAmountInput(txAmountEl.value);
      if (amount <= 0) {
        showToast('Isi nominal lebih dari Rp 0 dulu ya.', 'warn');
        txAmountEl.focus();
        return;
      }
      if (state.txType === 'Transfer' && state.txWallet === state.txToWallet) {
        showToast('Dompet asal dan tujuan tidak boleh sama.', 'warn');
        return;
      }
      var dateVal = document.getElementById('txDate').value || getTodayWIB();
      var noteVal = document.getElementById('txNote').value.trim();

      var payload = {
        date: dateVal,
        type: state.txType,
        wallet: state.txWallet,
        toWallet: state.txType === 'Transfer' ? state.txToWallet : '',
        category: state.txType === 'Income' ? 'Income' : (state.txType === 'Transfer' ? 'Transfer' : state.txCategory),
        amount: amount,
        note: noteVal
      };

      var submitBtn = document.getElementById('btnSubmitTx');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner"></span><span>Menyimpan...</span>';

      rpcAddTransaction(payload)
        .then(function (res) {
          if (!res || res.ok === false) throw new Error((res && res.error) || 'Gagal menyimpan');
          state.data = res;
          state.monthKey = res.monthKey || dateVal.slice(0, 7);
          txAmountEl.value = '';
          document.getElementById('txNote').value = '';
          renderAll();
          showToast('Transaksi ' + formatRp(amount) + ' tersimpan!', '');
          switchTab('home');
        })
        .catch(function (err) {
          showToast('Gagal menyimpan: ' + (err && err.message ? err.message : String(err)), 'error');
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span id="btnSubmitTxText"></span>';
          updateTxTypeUI();
        });
    });

    // History Search & Filter Chips
    document.getElementById('historySearch').addEventListener('input', function (e) {
      state.historyQuery = e.target.value || '';
      renderHistory();
    });

    document.getElementById('historyFilters').addEventListener('click', function (e) {
      var chip = e.target.closest('.filter-chip');
      if (!chip) return;
      state.historyFilter = chip.getAttribute('data-filter');
      document.querySelectorAll('#historyFilters .filter-chip').forEach(function (c) {
        c.classList.toggle('active', c === chip);
      });
      renderHistory();
    });

    // Debt Toggle Form
    document.getElementById('btnToggleDebtForm').addEventListener('click', function () {
      state.debtFormOpen = !state.debtFormOpen;
      document.getElementById('debtFormPanel').classList.toggle('open', state.debtFormOpen);
      document.getElementById('btnToggleDebtForm').textContent = state.debtFormOpen ? 'Tutup' : '+ Tambah';
    });

    function updateDebtDirUI() {
      var pBtn = document.getElementById('dirPiutangBtn');
      var uBtn = document.getElementById('dirUtangBtn');
      pBtn.classList.toggle('active', state.debtDirection === 'Piutang');
      uBtn.classList.toggle('active', state.debtDirection === 'Utang');
    }
    document.getElementById('dirPiutangBtn').addEventListener('click', function () {
      state.debtDirection = 'Piutang';
      updateDebtDirUI();
    });
    document.getElementById('dirUtangBtn').addEventListener('click', function () {
      state.debtDirection = 'Utang';
      updateDebtDirUI();
    });

    document.getElementById('debtWalletPills').addEventListener('click', function (e) {
      var btn = e.target.closest('.pill-btn');
      if (!btn) return;
      state.debtWallet = btn.getAttribute('data-debtwallet');
      renderAddSelectors();
    });

    var debtAmountEl = document.getElementById('debtAmount');
    debtAmountEl.addEventListener('input', function () {
      formatAmountInputEl(debtAmountEl);
    });

    document.getElementById('debtForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var person = document.getElementById('debtPerson').value.trim();
      var amount = parseAmountInput(debtAmountEl.value);
      var dateVal = document.getElementById('debtDate').value || getTodayWIB();
      var noteVal = document.getElementById('debtNote').value.trim();

      if (!person) {
        showToast('Nama orang wajib diisi.', 'warn');
        document.getElementById('debtPerson').focus();
        return;
      }
      if (amount <= 0) {
        showToast('Nominal harus lebih dari Rp 0.', 'warn');
        debtAmountEl.focus();
        return;
      }

      var btn = document.getElementById('btnSubmitDebt');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner"></span><span>Menyimpan...</span>';

      rpcAddDebt({
        date: dateVal,
        direction: state.debtDirection,
        person: person,
        amount: amount,
        wallet: state.debtWallet,
        note: noteVal
      })
        .then(function (res) {
          if (!res || res.ok === false) throw new Error((res && res.error) || 'Gagal menyimpan');
          state.data = res;
          state.monthKey = res.monthKey || state.monthKey;
          document.getElementById('debtPerson').value = '';
          debtAmountEl.value = '';
          document.getElementById('debtNote').value = '';
          state.debtFormOpen = false;
          document.getElementById('debtFormPanel').classList.remove('open');
          document.getElementById('btnToggleDebtForm').textContent = '+ Tambah';
          renderAll();
          showToast('Catatan ' + state.debtDirection + ' tersimpan!', '');
        })
        .catch(function (err) {
          showToast('Gagal menyimpan: ' + (err && err.message ? err.message : String(err)), 'error');
        })
        .finally(function () {
          btn.disabled = false;
          btn.innerHTML = '<span id="btnSubmitDebtText">Simpan Catatan</span>';
        });
    });

    document.getElementById('activeDebtList').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-mark-paid]');
      if (!btn) return;
      var debtId = btn.getAttribute('data-mark-paid');
      var chk = document.getElementById('chk-cf-' + debtId);
      var recordCashflow = chk ? chk.checked : true;

      btn.disabled = true;
      btn.innerHTML = '<span class="spinner"></span><span>Memproses...</span>';

      rpcMarkDebtPaid(debtId, recordCashflow, state.monthKey)
        .then(function (res) {
          if (!res || res.ok === false) throw new Error((res && res.error) || 'Gagal melunasi');
          state.data = res;
          state.monthKey = res.monthKey || state.monthKey;
          renderAll();
          showToast(recordCashflow ? 'Ditandai lunas & masuk ke saldo!' : 'Ditandai lunas!', '');
        })
        .catch(function (err) {
          btn.disabled = false;
          btn.textContent = 'Tandai Lunas';
          showToast('Gagal memperbarui: ' + (err && err.message ? err.message : String(err)), 'error');
        });
    });

    // Budget Inputs Live Update
    ['bWeekly', 'bSavings', 'bNeeded', 'bSocial'].forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener('input', function () {
        formatAmountInputEl(el);
        updateBudgetBarsLive();
      });
    });

    document.getElementById('budgetForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var payload = {
        monthKey: state.monthKey || '2026-12',
        weeklyBudget: parseAmountInput(document.getElementById('bWeekly').value),
        targetSavings: parseAmountInput(document.getElementById('bSavings').value),
        targetNeeded: parseAmountInput(document.getElementById('bNeeded').value),
        targetSocial: parseAmountInput(document.getElementById('bSocial').value)
      };

      var btn = document.getElementById('btnSaveBudget');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner"></span><span>Menyimpan...</span>';

      rpcUpdateMonthlyBudget(payload)
        .then(function (res) {
          if (!res || res.ok === false) throw new Error((res && res.error) || 'Gagal menyimpan budget');
          state.data = res;
          state.monthKey = res.monthKey || state.monthKey;
          renderAll();
          showToast('Budget ' + formatMonthLabel(payload.monthKey) + ' tersimpan!', '');
        })
        .catch(function (err) {
          showToast('Gagal menyimpan budget: ' + (err && err.message ? err.message : String(err)), 'error');
        })
        .finally(function () {
          btn.disabled = false;
          btn.innerHTML = '<span id="btnSaveBudgetText">Simpan Budget</span>';
        });
    });

    // Global Keyboard Accessibility (Modal Focus Trap + Escape)
    document.addEventListener('keydown', handleModalKeydown);
  }

  /* =========================================================
     10. SETUP MODAL & BOOTSTRAP
     ========================================================= */
  function bindSetupEvents() {
    var btnOpenSetup = document.getElementById('btnOpenSetup');
    if (isGasEnv && btnOpenSetup) {
      btnOpenSetup.classList.add('hidden');
    } else if (btnOpenSetup) {
      btnOpenSetup.addEventListener('click', function () {
        openSetupOverlay(true, '');
      });
    }

    document.getElementById('btnTogglePin').addEventListener('click', function () {
      var pinEl = document.getElementById('setupApiPin');
      pinEl.type = pinEl.type === 'password' ? 'text' : 'password';
    });

    document.getElementById('btnCloseSetup').addEventListener('click', function () {
      closeSetupOverlay();
    });

    document.getElementById('btnUseDemo').addEventListener('click', function () {
      isDemoForced = true;
      closeSetupOverlay();
      document.getElementById('demoBanner').classList.add('visible');
      state.monthKey = '2026-12';
      document.getElementById('txDate').value = '2026-12-28';
      document.getElementById('savDate').value = '2026-12-28';
      document.getElementById('debtDate').value = '2026-12-28';
      syncDatePillLabels();
      loadMonth(state.monthKey, true);
      showToast('Menampilkan Mode Demo (offline).', 'warn');
    });

    document.getElementById('btnLogoutApi').addEventListener('click', function () {
      clearApiConfig();
      isDemoForced = false;
      state.data = null;
      document.getElementById('demoBanner').classList.remove('visible');
      openSetupOverlay(false, '');
      showToast('Koneksi diputus dari perangkat ini.', 'warn');
    });

    document.getElementById('setupForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var urlVal = document.getElementById('setupApiUrl').value.trim();
      var pinVal = document.getElementById('setupApiPin').value.trim();
      if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/i.test(urlVal)) {
        showSetupError('URL harus berupa link Google Apps Script yang diawali https://script.google.com/macros/s/ dan diakhiri /exec.');
        return;
      }
      if (!pinVal) {
        showSetupError('PIN rahasia wajib diisi.');
        return;
      }

      var btn = document.getElementById('btnSaveSetup');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner"></span><span>Memverifikasi PIN...</span>';
      showSetupError('');

      callRemoteApi('ping', {}, { url: urlVal, pin: pinVal })
        .then(function () {
          saveApiConfig(urlVal, pinVal);
          isDemoForced = false;
          document.getElementById('demoBanner').classList.remove('visible');
          closeSetupOverlay();
          var today = getTodayWIB();
          document.getElementById('txDate').value = today;
          document.getElementById('savDate').value = today;
          document.getElementById('debtDate').value = today;
          syncDatePillLabels();
          state.monthKey = '';
          loadMonth('', true);
          showToast('Berhasil terhubung ke Google Sheet!', '');
        })
        .catch(function (err) {
          showSetupError(err && err.message ? err.message : String(err));
        })
        .finally(function () {
          btn.disabled = false;
          btn.innerHTML = '<span>Hubungkan &amp; Masuk</span>';
        });
    });
  }

  function registerPwaServiceWorker() {
    if (!isGasEnv && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
  }

  function init() {
    initTheme();
    initPrivacy();

    var today = getTodayWIB();
    document.getElementById('txDate').value = today;
    document.getElementById('savDate').value = today;
    document.getElementById('debtDate').value = today;
    syncDatePillLabels();

    bindEvents();
    bindSetupEvents();
    registerPwaServiceWorker();

    if (isGasEnv || isRemoteApiMode()) {
      document.getElementById('demoBanner').classList.remove('visible');
      state.monthKey = '';
      loadMonth('', true);
    } else {
      openSetupOverlay(false, '');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
