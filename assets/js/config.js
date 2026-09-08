'use strict';

var CONFIG_KEY = 'wedding_config_v1';

var DEFAULTS = {
  groom: 'İlkin',
  bride: 'Anaxanım',
  subtitle: 'Sizi ömrümüzün ən özəl gününə dəvət edirik!',
  eventISO: '2026-10-11T18:00:00+04:00',
  dateDisplay: '11 Oktyabr 2026 (Bazar günü), 18:00',
  dateShort: '11 Oktyabr 2026 (Bazar) | 18:00',
  venueName: 'Everest Hall',
  venueCity: 'Bakı',
  mapsUrl: 'https://maps.app.goo.gl/Aq1HP8HFptSGdnU56',
  musicUrl: 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/Heartwarming.mp3',
  musicTitle: 'Heartwarming — Kevin MacLeod (CC-BY)',
  photoUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
  carPhotoUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
  curtainPhotoUrl: 'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80'
};

function getQueryParam(name) {
  return new URLSearchParams(location.search).get(name);
}

function b64EncodeUTF8(str) {
  return btoa(unescape(encodeURIComponent(str)));
}

function b64DecodeUTF8(str) {
  return decodeURIComponent(escape(atob(str)));
}

function encodeConfigToHash(cfg) {
  var clean = {};
  Object.keys(DEFAULTS).forEach(function (k) {
    if (cfg[k] !== undefined && cfg[k] !== DEFAULTS[k]) clean[k] = cfg[k];
  });
  return '#c=' + encodeURIComponent(b64EncodeUTF8(JSON.stringify(clean)));
}

function decodeConfigFromHash() {
  try {
    if (!location.hash || location.hash.indexOf('#c=') !== 0) return null;
    var raw = decodeURIComponent(location.hash.slice(3));
    var obj = JSON.parse(b64DecodeUTF8(raw));
    if (!obj || typeof obj !== 'object') return null;
    return obj;
  } catch (e) {
    return null;
  }
}

function readLocalConfig() {
  try {
    var raw = localStorage.getItem(CONFIG_KEY);
    if (!raw) return null;
    var obj = JSON.parse(raw);
    return obj && typeof obj === 'object' ? obj : null;
  } catch (e) {
    return null;
  }
}

function writeLocalConfig(cfg) {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
    return true;
  } catch (e) {
    return false;
  }
}

function clearLocalConfig() {
  try { localStorage.removeItem(CONFIG_KEY); } catch (e) {}
}

function mergeConfig() {
  var local = readLocalConfig() || {};
  var hash = decodeConfigFromHash() || {};
  return Object.assign({}, DEFAULTS, local, hash);
}

function buildShareLinks(cfg) {
  var base = location.origin + location.pathname.replace(/config\.html$/, 'index.html');
  var h = encodeConfigToHash(cfg);
  return {
    envelope: base + '?template=envelope' + h,
    car: base + '?template=car' + h,
    curtain: base + '?template=curtain' + h,
    plain: base
  };
}

window.WeddingConfig = {
  DEFAULTS: DEFAULTS,
  load: mergeConfig,
  save: writeLocalConfig,
  clear: clearLocalConfig,
  encodeHash: encodeConfigToHash,
  decodeHash: decodeConfigFromHash,
  shareLinks: buildShareLinks,
  queryParam: getQueryParam
};
