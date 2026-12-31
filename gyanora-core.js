/* Gyanora Core Bridge v1.0 — Global School Profile Auto-Fill + 1-Click Backup/Restore + Favorites + PWA */
(function () {
  const PROFILE_KEY = 'gyanora_school_profile_v1';
  const FAV_KEY = 'gyanora_fav_tools_v1';

  const DEFAULT_PROFILE = {
    schoolName: 'राजकीय उच्च प्राथमिक विद्यालय, ठींगलों की ढाणी, रावनियाना',
    udise: '08151408901',
    block: 'पीपाड़ शहर',
    district: 'जोधपुर',
    pin: '342601',
    hmName: 'प्रधानाध्यापक',
    hmPost: 'प्रधानाध्यापक',
    session: '2026-27',
    mobile: '',
    savedByUser: false
  };

  function getSchoolProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return Object.assign({}, DEFAULT_PROFILE);
      const parsed = JSON.parse(raw);
      return Object.assign({}, DEFAULT_PROFILE, parsed || {});
    } catch (e) {
      return Object.assign({}, DEFAULT_PROFILE);
    }
  }

  function saveSchoolProfile(obj) {
    const clean = Object.assign({}, getSchoolProfile(), obj || {}, {
      savedByUser: true,
      updatedAt: new Date().toISOString()
    });
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(clean)); } catch (e) {}
    return clean;
  }

  function getFullAddress(p) {
    const parts = [];
    if (p.block) parts.push('ब्लॉक - ' + p.block);
    if (p.district) parts.push('जिला - ' + p.district + ' (राज.)');
    if (p.pin) parts.push('पिन - ' + p.pin);
    return parts.join(', ');
  }

  function getFavorites() {
    try {
      const arr = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function toggleFavorite(toolId) {
    let favs = getFavorites();
    if (favs.includes(toolId)) favs = favs.filter(x => x !== toolId);
    else favs.unshift(toolId);
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (e) {}
    return favs;
  }

  function exportAllBackup() {
    const dump = {};
    let count = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && (k.startsWith('gyanora_') || k.startsWith('gups_') || k.startsWith('mdm_') || k.startsWith('letterhead_'))) {
          dump[k] = localStorage.getItem(k);
          count++;
        }
      }
    } catch (e) {}
    const payload = {
      app: 'Gyanora',
      version: '2.0',
      exportedAt: new Date().toISOString(),
      keysCount: count,
      data: dump
    };
    const iso = new Date().toISOString().slice(0, 10);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'gyanora-full-backup-' + iso + '.json';
    a.click();
    return count;
  }

  function restoreAllBackup(jsonText) {
    const parsed = JSON.parse(jsonText);
    const src = (parsed && parsed.data && typeof parsed.data === 'object') ? parsed.data : parsed;
    if (!src || typeof src !== 'object') throw new Error('अमान्य बैकअप फ़ाइल');
    let restored = 0;
    Object.keys(src).forEach(k => {
      if (typeof src[k] === 'string') {
        try { localStorage.setItem(k, src[k]); restored++; } catch (e) {}
      }
    });
    return restored;
  }

  /* Auto-fill known input IDs across all Gyanora tools when user has saved Global School Profile */
  function applySchoolProfileToPage(force) {
    const p = getSchoolProfile();
    if (!p.savedByUser && !force) return false;
    const fullAddr = getFullAddress(p);
    const udiseFull = p.udise ? ('UDISE: ' + p.udise) : '';
    const addrWithUdise = [fullAddr, udiseFull].filter(Boolean).join(' • ');
    const hmFull = (p.hmName && p.hmPost && !p.hmName.includes(p.hmPost)) ? (p.hmName + ' (' + p.hmPost + ')') : (p.hmName || p.hmPost);

    const map = {
      // School Name IDs across all tools
      schName: p.schoolName, exSchool: p.schoolName, ttSchool: p.schoolName, regSchool: p.schoolName,
      mSchool: p.schoolName, wsSchool: p.schoolName, stSchool: p.schoolName, repSchool: p.schoolName,
      taOffice: p.schoolName + (p.district ? ' (' + p.district + ')' : ''),
      lvSchool: p.schoolName, certSchool: p.schoolName, attSchool: p.schoolName, csgSchool: p.schoolName,
      stkSchool: p.schoolName, brdSchool: p.schoolName,
      // UDISE
      schUdise: udiseFull, lvUdise: p.udise, certUdise: p.udise, csgUdise: p.udise, stkUdise: p.udise, attUdise: p.udise,
      // Address / Block / District
      schAddr: fullAddr, mAddr: addrWithUdise, lvAddr: fullAddr, certAddr: addrWithUdise,
      csgAddr: fullAddr, stkAddr: fullAddr, attAddr: fullAddr,
      lvBlock: p.block, lvDistrict: p.district, certBlock: p.block, certDistrict: p.district,
      // Headmaster / Principal
      hmName: hmFull, mSec: hmFull, lvHm: hmFull, certHm: hmFull, csgHm: hmFull, stkHm: hmFull, attHm: hmFull,
      // Session
      sessionTxt: p.session, regSession: p.session, certSession: p.session, csgSession: p.session, stkSession: p.session, attSession: p.session
    };

    let filled = 0;
    Object.keys(map).forEach(id => {
      const el = document.getElementById(id);
      if (el && map[id]) {
        el.value = map[id];
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
        filled++;
      }
    });
    return filled > 0;
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      const swPath = location.pathname.includes('/tools/') ? '../sw.js' : './sw.js';
      navigator.serviceWorker.register(swPath).catch(function () {});
    }
  }

  window.GyanoraCore = {
    PROFILE_KEY, FAV_KEY, DEFAULT_PROFILE,
    getSchoolProfile, saveSchoolProfile, getFullAddress,
    getFavorites, toggleFavorite,
    exportAllBackup, restoreAllBackup,
    applySchoolProfileToPage, registerServiceWorker
  };

  window.addEventListener('load', function () {
    registerServiceWorker();
    setTimeout(function () { applySchoolProfileToPage(false); }, 120);
  });
})();
