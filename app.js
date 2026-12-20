(() => {
  'use strict';

  const STORAGE_KEYS = {
    limits: 'vorion_gcs_limits_v1',
    location: 'vorion_gcs_location_v1',
    band: 'vorion_gcs_band_v1',
    favorites: 'vorion_gcs_favorites_v1'
  };

  /* ============================================================
   * Türkiye Havacılık Tesisleri & İHA / Model Uçak Pistleri
   * ============================================================ */
  const AVIATION_FACILITIES = [
    {
      id: 'manisa-havacilik',
      short: 'Manisa Havacılık',
      name: 'Manisa Havacılık Sporları Tesisi',
      city: 'Şehzadeler / Manisa',
      desc: 'Güzelköy Mah. · Sportif havacılık, İHA ve model uçuş alanı',
      lat: 38.6630,
      lon: 27.4450
    },
    {
      id: 'manisa-spil',
      short: 'Manisa Spil / Kırtık',
      name: 'Manisa Spil Kırtık Uçuş Pisti',
      city: 'Şehzadeler / Manisa',
      desc: 'Spil Dağı etekleri · 300m sportif havacılık ve uçuş sahası',
      lat: 38.6060,
      lon: 27.4620
    },
    {
      id: 'hezarfen',
      short: 'Hezarfen',
      name: 'İstanbul Hezarfen Havalimanı',
      city: 'Çatalca / İstanbul',
      desc: '05/23 asfalt pist (535m) · Genel & sportif havacılık merkezi',
      lat: 41.1033,
      lon: 28.5475
    },
    {
      id: 'thk-inonu',
      short: 'THK İnönü',
      name: 'THK İnönü Havacılık Eğitim Merkezi',
      city: 'İnönü / Eskişehir',
      desc: '1200m & 900m çim pistler · Model uçak, planör ve İHA merkezi',
      lat: 39.8211,
      lon: 30.1180
    },
    {
      id: 'sivrihisar',
      short: 'Sivrihisar',
      name: 'Sivrihisar Havacılık Merkezi (SHM)',
      city: 'Sivrihisar / Eskişehir',
      desc: 'Necati Artan Tesisleri · 1810m asfalt pist & hava parkı',
      lat: 39.2997,
      lon: 31.4939
    },
    {
      id: 'selcuk-efes',
      short: 'Selçuk Efes',
      name: 'THK Selçuk Efes Havaalanı',
      city: 'Selçuk / İzmir',
      desc: '09/27 pisti · Ege bölgesi sportif havacılık ve uçuş meydanı',
      lat: 37.9511,
      lon: 27.3328
    },
    {
      id: 'bursa-yunuseli',
      short: 'Bursa Yunuseli',
      name: 'Bursa Yunuseli Hava Kampüsü',
      city: 'Osmangazi / Bursa',
      desc: '09/27 pisti · Hava kampüsü ve model/İHA uçuş bölgesi',
      lat: 40.2325,
      lon: 29.0094
    },
    {
      id: 'antalya-karain',
      short: 'Antalya Karain',
      name: 'THK Karain Havacılık Merkezi',
      city: 'Döşemealtı / Antalya',
      desc: '1000m çift asfalt pist · Akdeniz İHA & sportif havacılık',
      lat: 37.0985,
      lon: 30.6480
    },
    {
      id: 'orhanli',
      short: 'İstanbul Orhanlı',
      name: 'Orhanlı Model Uçak Sahası',
      city: 'Tuzla / İstanbul',
      desc: 'Anadolu Yakası model uçak ve serbest uçuş bölgesi',
      lat: 40.8920,
      lon: 29.3650
    },
    {
      id: 'ankara-golbasi',
      short: 'Ankara Gölbaşı',
      name: 'Ankara Gölbaşı Uçuş Sahası',
      city: 'Gölbaşı / Ankara',
      desc: 'Haymana yolu çevresi · Açık arazi İHA & model uçuş alanı',
      lat: 39.7910,
      lon: 32.8050
    },
    {
      id: 'thk-turkkusu',
      short: 'THK Türkkuşu',
      name: 'THK Etimesgut / Türkkuşu Meydanı',
      city: 'Etimesgut / Ankara',
      desc: 'THK Genel Havacılık ve eğitim uçuş tesisleri',
      lat: 39.9498,
      lon: 32.6886
    },
    {
      id: 'tekirdag-corlu',
      short: 'Tekirdağ Çorlu',
      name: 'Çorlu Havacılık & İHA Bölgesi',
      city: 'Çorlu / Tekirdağ',
      desc: 'Trakya açık hava test ve havacılık eğitim sahası',
      lat: 41.1382,
      lon: 27.9191
    }
  ];

  const DEFAULT_LOCATION = {
    name: AVIATION_FACILITIES[0].name,
    lat: AVIATION_FACILITIES[0].lat,
    lon: AVIATION_FACILITIES[0].lon
  };

  const PRESETS = {
    mini: {
      maxWind: 7.5,
      maxGust: 10.5,
      minTemp: 0.0,
      maxTemp: 38.0,
      minVis: 3000,
      maxPrecip: 20,
      maxKp: 4.5,
      minSat: 10
    },
    standard: {
      maxWind: 10.0,
      maxGust: 14.0,
      minTemp: -5.0,
      maxTemp: 40.0,
      minVis: 3000,
      maxPrecip: 30,
      maxKp: 5.0,
      minSat: 8
    },
    fixed: {
      maxWind: 14.0,
      maxGust: 18.0,
      minTemp: -10.0,
      maxTemp: 45.0,
      minVis: 2500,
      maxPrecip: 40,
      maxKp: 5.5,
      minSat: 8
    }
  };

  // App state
  const state = {
    location: loadJSON(STORAGE_KEYS.location, DEFAULT_LOCATION),
    band: loadJSON(STORAGE_KEYS.band, 80),
    limits: loadJSON(STORAGE_KEYS.limits, { ...PRESETS.standard }),
    favorites: loadJSON(STORAGE_KEYS.favorites, []),
    filter: 'all',
    rangeMode: '48h', // '48h' | '7d' | 'day:YYYY-MM-DD'
    hourly: [],       // up to 168 hours (7 days)
    kpSource: 'NOAA SWPC',
    loading: false,
    deferredInstallPrompt: null
  };

  const $ = (id) => document.getElementById(id);

  const dom = {
    btnInstallPwa: $('btnInstallPwa'),
    btnRefresh: $('btnRefresh'),
    refreshIcon: $('refreshIcon'),
    citySearch: $('citySearch'),
    searchResults: $('searchResults'),
    btnGps: $('btnGps'),
    facilitiesChips: $('facilitiesChips'),
    btnSaveFav: $('btnSaveFav'),
    btnAllFacilities: $('btnAllFacilities'),
    locationName: $('locationName'),
    locationCoords: $('locationCoords'),
    lastUpdated: $('lastUpdated'),
    verdictBox: $('verdictBox'),
    verdictPill: $('verdictPill'),
    verdictLabel: $('verdictLabel'),
    selectedBandText: $('selectedBandText'),
    verdictSummary: $('verdictSummary'),
    violationList: $('violationList'),

    // Metric cards
    cardWind10: $('cardWind10'),
    cardWind80: $('cardWind80'),
    cardWind120: $('cardWind120'),
    tagWind10: $('tagWind10'),
    tagWind80: $('tagWind80'),
    tagWind120: $('tagWind120'),
    valWind10: $('valWind10'),
    subWind10: $('subWind10'),
    valWind80: $('valWind80'),
    subWind80: $('subWind80'),
    valWind120: $('valWind120'),
    subWind120: $('subWind120'),

    cardGust: $('cardGust'),
    stGust: $('stGust'),
    valGust: $('valGust'),
    subGust: $('subGust'),

    cardTemp: $('cardTemp'),
    stTemp: $('stTemp'),
    valTemp: $('valTemp'),
    subTemp: $('subTemp'),

    cardVis: $('cardVis'),
    stVis: $('stVis'),
    valVis: $('valVis'),
    subVis: $('subVis'),

    cardPrecip: $('cardPrecip'),
    stPrecip: $('stPrecip'),
    valPrecip: $('valPrecip'),
    subPrecip: $('subPrecip'),

    cardKp: $('cardKp'),
    stKp: $('stKp'),
    valKp: $('valKp'),
    subKp: $('subKp'),

    cardSat: $('cardSat'),
    stSat: $('stSat'),
    valSat: $('valSat'),
    subSat: $('subSat'),

    // 7-day strip
    dailyStrip: $('dailyStrip'),

    // Limits
    btnToggleLimits: $('btnToggleLimits'),
    limitsChevron: $('limitsChevron'),
    limitsBody: $('limitsBody'),
    btnResetLimits: $('btnResetLimits'),
    limMaxWind: $('limMaxWind'),
    limMaxGust: $('limMaxGust'),
    limMinTemp: $('limMinTemp'),
    limMaxTemp: $('limMaxTemp'),
    limMinVis: $('limMinVis'),
    limMaxPrecip: $('limMaxPrecip'),
    limMaxKp: $('limMaxKp'),
    limMinSat: $('limMinSat'),

    // Forecast
    forecastTitle: $('forecastTitle'),
    forecastSummary: $('forecastSummary'),
    thWind: $('thWind'),
    forecastTbody: $('forecastTbody'),

    // Modals
    hourModal: $('hourModal'),
    modalTitle: $('modalTitle'),
    modalContent: $('modalContent'),
    btnCloseModal: $('btnCloseModal'),

    facilitiesModal: $('facilitiesModal'),
    btnCloseFacModal: $('btnCloseFacModal'),
    facFilterInput: $('facFilterInput'),
    facModalList: $('facModalList'),

    installModal: $('installModal'),
    btnCloseInstModal: $('btnCloseInstModal')
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (Array.isArray(fallback)) return Array.isArray(parsed) ? parsed : fallback;
      return parsed && typeof parsed === 'object' ? { ...fallback, ...parsed } : parsed;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  }

  function degToCompass(deg) {
    if (deg == null || Number.isNaN(deg)) return '--';
    const dirs = ['K', 'KKD', 'KD', 'DKD', 'D', 'DGD', 'GD', 'GGD', 'G', 'GGB', 'GB', 'BGB', 'B', 'BKB', 'KB', 'KKB'];
    return `${dirs[Math.round(deg / 22.5) % 16]} (${Math.round(deg)}°)`;
  }

  function formatCoords(lat, lon) {
    const ns = lat >= 0 ? 'N' : 'S';
    const ew = lon >= 0 ? 'E' : 'W';
    return `${Math.abs(lat).toFixed(4)}°${ns}, ${Math.abs(lon).toFixed(4)}°${ew}`;
  }

  function kpDescription(kp) {
    if (kp < 3) return 'Sakin';
    if (kp < 4) return 'Düşük aktivite';
    if (kp < 5) return 'Aktif';
    if (kp < 6) return 'G1 Küçük fırtına';
    if (kp < 7) return 'G2 Orta fırtına';
    return 'G3+ Güçlü fırtına';
  }

  function formatDayName(dateObj, idx) {
    if (idx === 0) return 'Bugün';
    if (idx === 1) return 'Yarın';
    const days = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
    return days[dateObj.getDay()];
  }

  function formatShortDate(dateObj) {
    const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    return `${dateObj.getDate()} ${months[dateObj.getMonth()]}`;
  }

  /* ============================================================
   * Walker Constellation GNSS Visible Satellite Calculator
   * ============================================================ */
  const CONSTELLATIONS = [
    { name: 'gps', planes: 6, satsPerPlane: 5, incDeg: 55.0, periodMin: 717.97, altKm: 20200, phaseShift: 12 },
    { name: 'glo', planes: 3, satsPerPlane: 8, incDeg: 64.8, periodMin: 675.73, altKm: 19130, phaseShift: 40 },
    { name: 'gal', planes: 3, satsPerPlane: 9, incDeg: 56.0, periodMin: 844.7, altKm: 23222, phaseShift: 75 },
    { name: 'bds', planes: 3, satsPerPlane: 9, incDeg: 55.0, periodMin: 773.4, altKm: 21528, phaseShift: 110 }
  ];

  function computeVisibleGnss(latDeg, lonDeg, dateObj, maskDeg = 10) {
    const R_EARTH = 6371.0;
    const deg2rad = Math.PI / 180;
    const lat = latDeg * deg2rad;
    const lon = lonDeg * deg2rad;

    const cosLat = Math.cos(lat);
    const sinLat = Math.sin(lat);
    const cosLon = Math.cos(lon);
    const sinLon = Math.sin(lon);
    const obsX = R_EARTH * cosLat * cosLon;
    const obsY = R_EARTH * cosLat * sinLon;
    const obsZ = R_EARTH * sinLat;

    const tMin = (dateObj.getTime() - Date.UTC(2000, 0, 1, 12, 0, 0)) / 60000;
    const gmst = ((280.46061837 + 360.98564736629 * (tMin / 1440)) % 360) * deg2rad;
    const cosG = Math.cos(gmst);
    const sinG = Math.sin(gmst);

    const sinMask = Math.sin(maskDeg * deg2rad);
    const counts = { gps: 0, glo: 0, gal: 0, bds: 0, total: 0 };

    for (const c of CONSTELLATIONS) {
      const r = R_EARTH + c.altKm;
      const inc = c.incDeg * deg2rad;
      const cosI = Math.cos(inc);
      const sinI = Math.sin(inc);
      const omega = (2 * Math.PI) / c.periodMin;

      for (let p = 0; p < c.planes; p++) {
        const raan = ((p * (360 / c.planes) + c.phaseShift) % 360) * deg2rad;
        const cosO = Math.cos(raan);
        const sinO = Math.sin(raan);

        for (let s = 0; s < c.satsPerPlane; s++) {
          const u0 = ((s * (360 / c.satsPerPlane) + p * 17) % 360) * deg2rad;
          const u = u0 + omega * tMin;
          const cosU = Math.cos(u);
          const sinU = Math.sin(u);

          const xEci = r * (cosO * cosU - sinO * sinU * cosI);
          const yEci = r * (sinO * cosU + cosO * sinU * cosI);
          const zEci = r * (sinU * sinI);

          const xEcef = xEci * cosG + yEci * sinG;
          const yEcef = -xEci * sinG + yEci * cosG;
          const zEcef = zEci;

          const dx = xEcef - obsX;
          const dy = yEcef - obsY;
          const dz = zEcef - obsZ;
          const dist = Math.hypot(dx, dy, dz);

          const up = dx * cosLat * cosLon + dy * cosLat * sinLon + dz * sinLat;
          if (up / dist >= sinMask) {
            counts[c.name]++;
            counts.total++;
          }
        }
      }
    }
    return counts;
  }

  /* ============================================================
   * API Fetchers (Open-Meteo 7-Day Weather & NOAA SWPC Kp)
   * ============================================================ */
  async function fetchWeather(lat, lon) {
    const params = new URLSearchParams({
      latitude: lat.toFixed(4),
      longitude: lon.toFixed(4),
      hourly: [
        'temperature_2m',
        'wind_speed_10m',
        'wind_speed_80m',
        'wind_speed_120m',
        'wind_direction_10m',
        'wind_direction_80m',
        'wind_direction_120m',
        'wind_gusts_10m',
        'precipitation_probability',
        'precipitation',
        'visibility',
        'cloud_cover'
      ].join(','),
      wind_speed_unit: 'ms',
      forecast_days: '8',
      timezone: 'auto'
    });

    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
    if (!res.ok) throw new Error(`Meteoroloji verisi alınamadı (${res.status})`);
    return res.json();
  }

  async function fetchNoaaKp() {
    try {
      const res = await fetch('https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json');
      if (!res.ok) throw new Error(`NOAA HTTP ${res.status}`);
      const rows = await res.json();
      const entries = [];
      for (let i = 0; i < rows.length; i++) {
        const item = rows[i];
        let timeTag, kpVal, observed;
        if (Array.isArray(item)) {
          if (i === 0 && item[0] === 'time_tag') continue;
          [timeTag, kpVal, observed] = item;
        } else if (item && typeof item === 'object') {
          timeTag = item.time_tag;
          kpVal = item.kp ?? item.kp_index;
          observed = item.observed;
        }
        if (!timeTag) continue;
        const iso = String(timeTag).includes('T') ? String(timeTag) : String(timeTag).replace(' ', 'T') + 'Z';
        const ts = Date.parse(iso.endsWith('Z') ? iso : iso + 'Z');
        const kp = parseFloat(kpVal);
        if (!Number.isNaN(ts) && !Number.isNaN(kp)) {
          entries.push({ ts, kp, observed });
        }
      }
      if (!entries.length) throw new Error('Empty NOAA Kp feed');
      state.kpSource = 'NOAA SWPC';
      return entries;
    } catch {
      state.kpSource = 'Tahmini (çevrimdışı)';
      return [];
    }
  }

  function lookupKpForTime(kpEntries, dateObj) {
    if (!kpEntries.length) return 2.0;
    const target = dateObj.getTime();
    let best = kpEntries[0];
    let minDiff = Math.abs(target - best.ts);
    for (let i = 1; i < kpEntries.length; i++) {
      const diff = Math.abs(target - kpEntries[i].ts);
      if (diff < minDiff) {
        minDiff = diff;
        best = kpEntries[i];
      }
    }
    return best.kp;
  }

  /* ============================================================
   * Flight Suitability Evaluation Engine
   * ============================================================ */
  function getBandWind(row, band) {
    if (band === 10) return { speed: row.wind10, dir: row.dir10 };
    if (band === 120) return { speed: row.wind120, dir: row.dir120 };
    return { speed: row.wind80, dir: row.dir80 };
  }

  function evaluateRow(row) {
    const lim = state.limits;
    const bandWind = getBandWind(row, state.band);
    const violations = [];
    const checks = {
      wind: bandWind.speed <= lim.maxWind,
      gust: row.gust <= lim.maxGust,
      temp: row.temp >= lim.minTemp && row.temp <= lim.maxTemp,
      vis: row.vis >= lim.minVis,
      precip: row.precipProb <= lim.maxPrecip,
      kp: row.kp <= lim.maxKp,
      sat: row.gnss.total >= lim.minSat
    };

    if (!checks.wind) violations.push(`Rüzgâr ${state.band}m: ${bandWind.speed.toFixed(1)} > ${lim.maxWind.toFixed(1)} m/s`);
    if (!checks.gust) violations.push(`Hamle: ${row.gust.toFixed(1)} > ${lim.maxGust.toFixed(1)} m/s`);
    if (row.temp < lim.minTemp) violations.push(`Sıcaklık: ${row.temp.toFixed(1)} < ${lim.minTemp.toFixed(1)} °C`);
    if (row.temp > lim.maxTemp) violations.push(`Sıcaklık: ${row.temp.toFixed(1)} > ${lim.maxTemp.toFixed(1)} °C`);
    if (!checks.vis) violations.push(`Görüş: ${Math.round(row.vis)} < ${Math.round(lim.minVis)} m`);
    if (!checks.precip) violations.push(`Yağış: %${row.precipProb} > %${lim.maxPrecip}`);
    if (!checks.kp) violations.push(`Kp: ${row.kp.toFixed(1)} > ${lim.maxKp.toFixed(1)}`);
    if (!checks.sat) violations.push(`Uydu: ${row.gnss.total} < ${lim.minSat}`);

    return {
      isGo: violations.length === 0,
      violations,
      checks,
      bandWind
    };
  }

  /* ============================================================
   * Facilities Rendering
   * ============================================================ */
  function isCurrentLocation(lat, lon) {
    return Math.abs(state.location.lat - lat) < 0.002 && Math.abs(state.location.lon - lon) < 0.002;
  }

  function renderFacilitiesChips() {
    const allChips = [
      ...state.favorites.map((f) => ({ ...f, isFav: true })),
      ...AVIATION_FACILITIES.slice(0, 8)
    ];

    dom.facilitiesChips.innerHTML = allChips
      .map((fac) => {
        const active = isCurrentLocation(fac.lat, fac.lon) ? 'active' : '';
        const favCls = fac.isFav ? 'fac-chip-fav' : '';
        const icon = fac.isFav ? '★' : '✈';
        return `<button type="button" class="fac-chip ${active} ${favCls}" data-lat="${fac.lat}" data-lon="${fac.lon}" data-name="${fac.name.replace(/"/g, '&quot;')}">${icon} ${fac.short || fac.name}</button>`;
      })
      .join('');
  }

  function renderFacilitiesModalList(filterText = '') {
    const q = filterText.trim().toLowerCase();
    const combined = [
      ...state.favorites.map((f) => ({ ...f, city: 'Kayıtlı Konumum', desc: 'Özel kaydedilen uçuş noktası', isFav: true })),
      ...AVIATION_FACILITIES
    ];

    const filtered = combined.filter(
      (f) => !q || f.name.toLowerCase().includes(q) || f.city.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q)
    );

    if (!filtered.length) {
      dom.facModalList.innerHTML = `<div class="table-empty">Eşleşen havacılık tesisi bulunamadı.</div>`;
      return;
    }

    dom.facModalList.innerHTML = filtered
      .map(
        (fac) => `
        <button type="button" class="fac-item" data-lat="${fac.lat}" data-lon="${fac.lon}" data-name="${fac.name.replace(/"/g, '&quot;')}">
          <div>
            <div class="fac-item-title">${fac.isFav ? '★ ' : '✈ '}${fac.name}</div>
            <div class="fac-item-desc">${fac.city} · ${fac.desc}</div>
          </div>
          <span class="fac-item-coords">${fac.lat.toFixed(3)}, ${fac.lon.toFixed(3)}</span>
        </button>
      `
      )
      .join('');
  }

  /* ============================================================
   * Rendering
   * ============================================================ */
  function renderLocationHeader() {
    dom.locationName.textContent = state.location.name;
    dom.locationCoords.textContent = formatCoords(state.location.lat, state.location.lon);
    dom.selectedBandText.textContent = `${state.band} m`;
    dom.thWind.textContent = `Rüzgâr (${state.band}m)`;

    document.querySelectorAll('.band-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.band) === state.band);
    });

    [10, 80, 120].forEach((b) => {
      const card = dom[`cardWind${b}`];
      const tag = dom[`tagWind${b}`];
      const isSelected = b === state.band;
      card.classList.toggle('active-band', isSelected);
      tag.textContent = isSelected ? 'Seçili' : b === 10 ? 'Yüzey' : 'İrtifa';
    });

    renderFacilitiesChips();
  }

  function renderDailyStrip() {
    const dayMap = new Map();
    for (const row of state.hourly) {
      if (!dayMap.has(row.dateKey)) dayMap.set(row.dateKey, []);
      dayMap.get(row.dateKey).push(row);
    }

    const days = Array.from(dayMap.entries()).slice(0, 7);
    dom.dailyStrip.innerHTML = days
      .map(([dateKey, rows], idx) => {
        let goHours = 0;
        let maxWind = 0;
        let maxGust = 0;
        let minTemp = Infinity;
        let maxTemp = -Infinity;
        let maxPrecip = 0;

        for (const r of rows) {
          const ev = evaluateRow(r);
          if (ev.isGo) goHours++;
          if (ev.bandWind.speed > maxWind) maxWind = ev.bandWind.speed;
          if (r.gust > maxGust) maxGust = r.gust;
          if (r.temp < minTemp) minTemp = r.temp;
          if (r.temp > maxTemp) maxTemp = r.temp;
          if (r.precipProb > maxPrecip) maxPrecip = r.precipProb;
        }

        const ratio = goHours / rows.length;
        const badgeCls = ratio >= 0.6 ? 'go' : ratio > 0 ? 'partial' : 'nogo';
        const isActive = state.rangeMode === `day:${dateKey}` ? 'active' : '';

        return `
          <button type="button" class="day-card ${isActive}" data-day="${dateKey}">
            <div class="day-top">
              <span class="day-name">${formatDayName(rows[0].dt, idx)}</span>
              <span class="day-date">${formatShortDate(rows[0].dt)}</span>
            </div>
            <span class="day-badge ${badgeCls}">● ${goHours}/${rows.length} sa uygun</span>
            <div class="day-metrics">
              <span>Rüzgâr: ≤${maxWind.toFixed(1)} m/s</span>
              <span>Sıc: ${Math.round(minTemp)}° / ${Math.round(maxTemp)}°</span>
              <span>Yağış: %${maxPrecip}</span>
            </div>
          </button>
        `;
      })
      .join('');
  }

  function renderAll() {
    renderLocationHeader();
    if (!state.hourly.length) return;

    const current = state.hourly[0];
    const evalNow = evaluateRow(current);

    // 1. Verdict Banner
    dom.verdictBox.classList.remove('is-go', 'is-nogo');
    dom.verdictPill.classList.remove('loading', 'go', 'nogo');

    if (evalNow.isGo) {
      dom.verdictBox.classList.add('is-go');
      dom.verdictPill.classList.add('go');
      dom.verdictLabel.textContent = 'Uçuşa uygun';
      dom.verdictSummary.textContent = 'Değerlendirilen tüm ölçütler belirlenen aralık içinde.';
      dom.violationList.classList.add('hidden');
      dom.violationList.innerHTML = '';
    } else {
      dom.verdictBox.classList.add('is-nogo');
      dom.verdictPill.classList.add('nogo');
      dom.verdictLabel.textContent = 'Uçuşa uygun değil';
      dom.verdictSummary.textContent = `${evalNow.violations.length} ölçüt belirlediğin uçuş limitlerinin dışında:`;
      dom.violationList.innerHTML = evalNow.violations
        .map((v) => `<li class="violation-item">✗ ${v}</li>`)
        .join('');
      dom.violationList.classList.remove('hidden');
    }

    // 2. Metric Cards
    dom.valWind10.textContent = `${current.wind10.toFixed(1)} m/s`;
    dom.subWind10.textContent = `Yön: ${degToCompass(current.dir10)}`;

    dom.valWind80.textContent = `${current.wind80.toFixed(1)} m/s`;
    dom.subWind80.textContent = `Yön: ${degToCompass(current.dir80)}`;

    dom.valWind120.textContent = `${current.wind120.toFixed(1)} m/s`;
    dom.subWind120.textContent = `Yön: ${degToCompass(current.dir120)}`;

    [10, 80, 120].forEach((b) => {
      const card = dom[`cardWind${b}`];
      const w = b === 10 ? current.wind10 : b === 80 ? current.wind80 : current.wind120;
      card.classList.toggle('is-bad', b === state.band && w > state.limits.maxWind);
    });

    setCardStatus(dom.cardGust, dom.stGust, evalNow.checks.gust);
    dom.valGust.textContent = `${current.gust.toFixed(1)} m/s`;
    dom.subGust.textContent = `Limit: ≤ ${state.limits.maxGust.toFixed(1)} m/s`;

    setCardStatus(dom.cardTemp, dom.stTemp, evalNow.checks.temp);
    dom.valTemp.textContent = `${current.temp.toFixed(1)} °C`;
    dom.subTemp.textContent = `Aralık: ${state.limits.minTemp} .. ${state.limits.maxTemp} °C`;

    setCardStatus(dom.cardVis, dom.stVis, evalNow.checks.vis);
    dom.valVis.textContent = `${(current.vis / 1000).toFixed(1)} km`;
    dom.subVis.textContent = `Min: ${state.limits.minVis} m`;

    setCardStatus(dom.cardPrecip, dom.stPrecip, evalNow.checks.precip);
    dom.valPrecip.textContent = `${current.precipProb}%`;
    dom.subPrecip.textContent = `${current.precipMm.toFixed(1)} mm · Bulut: ${current.cloud}%`;

    setCardStatus(dom.cardKp, dom.stKp, evalNow.checks.kp);
    dom.valKp.textContent = current.kp.toFixed(1);
    dom.subKp.textContent = `${kpDescription(current.kp)} · ${state.kpSource}`;

    setCardStatus(dom.cardSat, dom.stSat, evalNow.checks.sat);
    dom.valSat.textContent = `${current.gnss.total}`;
    dom.subSat.textContent = `GPS ${current.gnss.gps} · GLO ${current.gnss.glo} · GAL ${current.gnss.gal} · BDS ${current.gnss.bds}`;

    // 3. 7-Day Daily Overview + Hourly Table
    renderDailyStrip();
    renderForecastTable();
  }

  function setCardStatus(cardEl, dotEl, isOk) {
    cardEl.classList.toggle('is-bad', !isOk);
    cardEl.classList.toggle('is-ok', isOk);
    dotEl.className = `metric-status ${isOk ? 'ok' : 'bad'}`;
  }

  function getActiveRangeRows() {
    if (state.rangeMode === '48h') {
      dom.forecastTitle.textContent = 'Saatlik tahmin (48 sa)';
      return state.hourly.slice(0, 48).map((row, idx) => ({ row, idx }));
    }
    if (state.rangeMode === '7d') {
      dom.forecastTitle.textContent = 'Saatlik tahmin (7 gün · 168 sa)';
      return state.hourly.map((row, idx) => ({ row, idx }));
    }
    if (state.rangeMode.startsWith('day:')) {
      const targetKey = state.rangeMode.slice(4);
      const matched = [];
      state.hourly.forEach((row, idx) => {
        if (row.dateKey === targetKey) matched.push({ row, idx });
      });
      if (matched.length) {
        dom.forecastTitle.textContent = `Saatlik tahmin (${formatShortDate(matched[0].row.dt)})`;
      }
      return matched;
    }
    return state.hourly.slice(0, 48).map((row, idx) => ({ row, idx }));
  }

  function renderForecastTable() {
    document.querySelectorAll('.range-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.range === state.rangeMode);
    });

    const slice = getActiveRangeRows();
    let goCount = 0;
    const evaluated = slice.map(({ row, idx }) => {
      const ev = evaluateRow(row);
      if (ev.isGo) goCount++;
      return { row, ev, idx };
    });

    dom.forecastSummary.textContent = `Seçili aralıkta ${slice.length} saatten ${goCount} saat uçuşa uygun · Satıra dokunarak detay gör`;

    const filtered = evaluated.filter(({ ev }) => {
      if (state.filter === 'go') return ev.isGo;
      if (state.filter === 'nogo') return !ev.isGo;
      return true;
    });

    if (!filtered.length) {
      dom.forecastTbody.innerHTML = `<tr><td colspan="9" class="table-empty">Bu filtreye uyan saat bulunamadı.</td></tr>`;
      return;
    }

    dom.forecastTbody.innerHTML = filtered
      .map(({ row, ev, idx }) => {
        const pill = ev.isGo
          ? `<span class="row-pill go">● Uçuşa uygun</span>`
          : `<span class="row-pill nogo">● Uygun değil</span>`;

        return `
          <tr data-row-idx="${idx}">
            <td class="sticky-col">${row.label}</td>
            <td>${pill}</td>
            <td class="${ev.checks.wind ? '' : 'cell-bad'}">${ev.bandWind.speed.toFixed(1)} m/s</td>
            <td class="${ev.checks.gust ? '' : 'cell-bad'}">${row.gust.toFixed(1)} m/s</td>
            <td class="${ev.checks.temp ? '' : 'cell-bad'}">${row.temp.toFixed(1)} °C</td>
            <td class="${ev.checks.precip ? '' : 'cell-bad'}">${row.precipProb}%</td>
            <td class="${ev.checks.vis ? '' : 'cell-bad'}">${(row.vis / 1000).toFixed(1)} km</td>
            <td class="${ev.checks.kp ? '' : 'cell-bad'}">${row.kp.toFixed(1)}</td>
            <td class="${ev.checks.sat ? '' : 'cell-bad'}">${row.gnss.total}</td>
          </tr>
        `;
      })
      .join('');
  }

  function openHourModal(idx) {
    const row = state.hourly[idx];
    if (!row) return;
    const ev = evaluateRow(row);
    dom.modalTitle.textContent = `${row.fullLabel} — Uçuş Özeti`;

    const statusBanner = ev.isGo
      ? `<div class="verdict-pill go" style="width:100%;justify-content:center;"><span class="pill-dot"></span> Uçuşa uygun</div>`
      : `<div class="verdict-pill nogo" style="width:100%;justify-content:center;"><span class="pill-dot"></span> Uçuşa uygun değil</div>
         <ul class="violation-list">${ev.violations.map((v) => `<li class="violation-item">✗ ${v}</li>`).join('')}</ul>`;

    dom.modalContent.innerHTML = `
      ${statusBanner}
      <div class="modal-grid">
        <div class="modal-stat"><div class="modal-stat-label">Rüzgâr 10 m</div><div class="modal-stat-val">${row.wind10.toFixed(1)} m/s</div></div>
        <div class="modal-stat"><div class="modal-stat-label">Rüzgâr 80 m</div><div class="modal-stat-val">${row.wind80.toFixed(1)} m/s</div></div>
        <div class="modal-stat"><div class="modal-stat-label">Rüzgâr 120 m</div><div class="modal-stat-val">${row.wind120.toFixed(1)} m/s</div></div>
        <div class="modal-stat"><div class="modal-stat-label">Hamle (Gust)</div><div class="modal-stat-val">${row.gust.toFixed(1)} m/s</div></div>
        <div class="modal-stat"><div class="modal-stat-label">Sıcaklık</div><div class="modal-stat-val">${row.temp.toFixed(1)} °C</div></div>
        <div class="modal-stat"><div class="modal-stat-label">Görüş</div><div class="modal-stat-val">${(row.vis / 1000).toFixed(1)} km</div></div>
        <div class="modal-stat"><div class="modal-stat-label">Yağış / Bulut</div><div class="modal-stat-val">${row.precipProb}% · ${row.cloud}%</div></div>
        <div class="modal-stat"><div class="modal-stat-label">Kp İndeksi</div><div class="modal-stat-val">${row.kp.toFixed(1)} (${kpDescription(row.kp)})</div></div>
      </div>
      <div class="modal-stat">
        <div class="modal-stat-label">Görünür GNSS Uyduları (≥10°)</div>
        <div class="modal-stat-val">${row.gnss.total} uydu <span style="font-size:12px;font-weight:400;color:var(--text-muted);">(GPS ${row.gnss.gps} · GLO ${row.gnss.glo} · GAL ${row.gnss.gal} · BDS ${row.gnss.bds})</span></div>
      </div>
    `;
    dom.hourModal.classList.remove('hidden');
  }

  /* ============================================================
   * Data Loading Pipeline (168 Hours / 7 Days)
   * ============================================================ */
  async function loadAllData() {
    if (state.loading) return;
    state.loading = true;
    dom.refreshIcon.classList.add('spin');
    dom.lastUpdated.textContent = 'Güncelleniyor...';

    try {
      const [weather, kpEntries] = await Promise.all([
        fetchWeather(state.location.lat, state.location.lon),
        fetchNoaaKp()
      ]);

      const h = weather.hourly;
      const now = new Date();
      let startIdx = 0;
      for (let i = 0; i < h.time.length; i++) {
        const dt = new Date(h.time[i]);
        if (dt.getTime() >= now.getTime() - 3600 * 1000) {
          startIdx = i;
          break;
        }
      }

      const rows = [];
      const endIdx = Math.min(startIdx + 168, h.time.length);
      for (let i = startIdx; i < endIdx; i++) {
        const iso = h.time[i];
        const dt = new Date(iso);
        const yyyy = dt.getFullYear();
        const mm = String(dt.getMonth() + 1).padStart(2, '0');
        const dd = String(dt.getDate()).padStart(2, '0');
        const hh = String(dt.getHours()).padStart(2, '0');
        const dateKey = `${yyyy}-${mm}-${dd}`;
        const isFirstOfDay = i === startIdx || dt.getHours() === 0;
        const label = isFirstOfDay ? `${mm}-${dd} ${hh}:00` : `${hh}:00`;
        const fullLabel = `${dd}.${mm}.${yyyy} ${hh}:00`;

        rows.push({
          iso,
          dt,
          dateKey,
          label,
          fullLabel,
          temp: h.temperature_2m[i] ?? 0,
          wind10: h.wind_speed_10m[i] ?? 0,
          wind80: h.wind_speed_80m[i] ?? 0,
          wind120: h.wind_speed_120m[i] ?? 0,
          dir10: h.wind_direction_10m[i] ?? 0,
          dir80: h.wind_direction_80m[i] ?? 0,
          dir120: h.wind_direction_120m[i] ?? 0,
          gust: h.wind_gusts_10m[i] ?? 0,
          precipProb: h.precipitation_probability[i] ?? 0,
          precipMm: h.precipitation[i] ?? 0,
          vis: h.visibility[i] ?? 10000,
          cloud: h.cloud_cover[i] ?? 0,
          kp: lookupKpForTime(kpEntries, dt),
          gnss: computeVisibleGnss(state.location.lat, state.location.lon, dt)
        });
      }

      state.hourly = rows;
      const timeStr = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
      dom.lastUpdated.textContent = `Güncel · ${timeStr}`;
      renderAll();
    } catch (err) {
      dom.verdictLabel.textContent = 'Bağlantı hatası';
      dom.verdictSummary.textContent = `Veriler alınamadı: ${err.message}. İnternet bağlantını kontrol edip yenile.`;
      dom.lastUpdated.textContent = 'Hata';
    } finally {
      state.loading = false;
      dom.refreshIcon.classList.remove('spin');
    }
  }

  function selectLocation(name, lat, lon) {
    state.location = { name, lat, lon };
    saveJSON(STORAGE_KEYS.location, state.location);
    loadAllData();
  }

  /* ============================================================
   * Location & Facility Search + GPS
   * ============================================================ */
  let searchTimer = null;

  async function searchCity(query) {
    const q = query.trim();
    if (q.length < 2) {
      dom.searchResults.classList.add('hidden');
      return;
    }

    const coordMatch = q.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
    if (coordMatch) {
      const lat = parseFloat(coordMatch[1]);
      const lon = parseFloat(coordMatch[2]);
      if (lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180) {
        dom.searchResults.innerHTML = `
          <button type="button" class="search-item" data-lat="${lat}" data-lon="${lon}" data-name="Özel Konum">
            <span>📍 Özel Koordinat</span>
            <span class="search-item-sub">${formatCoords(lat, lon)}</span>
          </button>
        `;
        dom.searchResults.classList.remove('hidden');
        return;
      }
    }

    // Match built-in Turkish aviation facilities first
    const ql = q.toLowerCase();
    const facMatches = AVIATION_FACILITIES.filter(
      (f) => f.name.toLowerCase().includes(ql) || f.city.toLowerCase().includes(ql)
    ).slice(0, 4);

    let html = facMatches
      .map(
        (f) => `
        <button type="button" class="search-item" data-lat="${f.lat}" data-lon="${f.lon}" data-name="${f.name.replace(/"/g, '&quot;')}">
          <span>✈ ${f.name}</span>
          <span class="search-item-sub">${f.city}</span>
        </button>
      `
      )
      .join('');

    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=tr&format=json`
      );
      if (res.ok) {
        const data = await res.json();
        const list = data.results || [];
        html += list
          .map((item) => {
            const region = [item.admin1, item.country_code].filter(Boolean).join(', ');
            const label = region ? `${item.name}, ${region}` : item.name;
            return `
              <button type="button" class="search-item" data-lat="${item.latitude}" data-lon="${item.longitude}" data-name="${label.replace(/"/g, '&quot;')}">
                <span>${label}</span>
                <span class="search-item-sub">${item.latitude.toFixed(2)}, ${item.longitude.toFixed(2)}</span>
              </button>
            `;
          })
          .join('');
      }
    } catch {
      // Keep facility matches if geocoding fails
    }

    dom.searchResults.innerHTML =
      html || `<div class="search-item" style="color:var(--text-muted);cursor:default;">Sonuç bulunamadı</div>`;
    dom.searchResults.classList.remove('hidden');
  }

  function useGpsLocation() {
    if (!navigator.geolocation) {
      alert('Tarayıcınız GPS konumunu desteklemiyor.');
      return;
    }
    dom.btnGps.disabled = true;
    dom.btnGps.querySelector('span').textContent = 'Alınıyor...';

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        dom.btnGps.disabled = false;
        dom.btnGps.querySelector('span').textContent = 'Konumum';
        selectLocation('GPS Konumum', pos.coords.latitude, pos.coords.longitude);
      },
      (err) => {
        dom.btnGps.disabled = false;
        dom.btnGps.querySelector('span').textContent = 'Konumum';
        alert(`Konum alınamadı (${err.message}). Tesis listesinden veya arama kutusundan seçim yapabilirsiniz.`);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  function saveCurrentAsFavorite() {
    const label = prompt('Bu uçuş noktasına kısa bir isim ver:', state.location.name);
    if (!label || !label.trim()) return;
    const clean = label.trim();
    state.favorites = [
      { short: clean.slice(0, 22), name: clean, lat: state.location.lat, lon: state.location.lon },
      ...state.favorites.filter((f) => f.name !== clean)
    ].slice(0, 8);
    saveJSON(STORAGE_KEYS.favorites, state.favorites);
    renderFacilitiesChips();
  }

  /* ============================================================
   * Limits Binding & Event Listeners
   * ============================================================ */
  function syncLimitsToInputs() {
    dom.limMaxWind.value = state.limits.maxWind;
    dom.limMaxGust.value = state.limits.maxGust;
    dom.limMinTemp.value = state.limits.minTemp;
    dom.limMaxTemp.value = state.limits.maxTemp;
    dom.limMinVis.value = state.limits.minVis;
    dom.limMaxPrecip.value = state.limits.maxPrecip;
    dom.limMaxKp.value = state.limits.maxKp;
    dom.limMinSat.value = state.limits.minSat;
  }

  function readLimitsFromInputs() {
    state.limits = {
      maxWind: parseFloat(dom.limMaxWind.value) || 10,
      maxGust: parseFloat(dom.limMaxGust.value) || 14,
      minTemp: parseFloat(dom.limMinTemp.value) ?? -5,
      maxTemp: parseFloat(dom.limMaxTemp.value) || 40,
      minVis: parseFloat(dom.limMinVis.value) || 3000,
      maxPrecip: parseFloat(dom.limMaxPrecip.value) ?? 30,
      maxKp: parseFloat(dom.limMaxKp.value) || 5,
      minSat: parseInt(dom.limMinSat.value, 10) || 8
    };
    saveJSON(STORAGE_KEYS.limits, state.limits);
    document.querySelectorAll('.preset-chip[data-preset]').forEach((c) => c.classList.remove('active'));
    renderAll();
  }

  function bindEvents() {
    dom.btnRefresh.addEventListener('click', loadAllData);
    dom.btnGps.addEventListener('click', useGpsLocation);
    dom.btnSaveFav.addEventListener('click', saveCurrentAsFavorite);

    // Search
    dom.citySearch.addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => searchCity(e.target.value), 240);
    });

    dom.searchResults.addEventListener('click', (e) => {
      const btn = e.target.closest('.search-item[data-lat]');
      if (!btn) return;
      dom.citySearch.value = '';
      dom.searchResults.classList.add('hidden');
      selectLocation(btn.dataset.name, parseFloat(btn.dataset.lat), parseFloat(btn.dataset.lon));
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-wrap')) {
        dom.searchResults.classList.add('hidden');
      }
    });

    // Facility chips
    dom.facilitiesChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.fac-chip[data-lat]');
      if (!chip) return;
      selectLocation(chip.dataset.name, parseFloat(chip.dataset.lat), parseFloat(chip.dataset.lon));
    });

    // All facilities modal
    dom.btnAllFacilities.addEventListener('click', () => {
      dom.facFilterInput.value = '';
      renderFacilitiesModalList('');
      dom.facilitiesModal.classList.remove('hidden');
    });

    dom.facFilterInput.addEventListener('input', (e) => renderFacilitiesModalList(e.target.value));
    dom.facModalList.addEventListener('click', (e) => {
      const item = e.target.closest('.fac-item[data-lat]');
      if (!item) return;
      dom.facilitiesModal.classList.add('hidden');
      selectLocation(item.dataset.name, parseFloat(item.dataset.lat), parseFloat(item.dataset.lon));
    });
    dom.btnCloseFacModal.addEventListener('click', () => dom.facilitiesModal.classList.add('hidden'));
    dom.facilitiesModal.addEventListener('click', (e) => {
      if (e.target === dom.facilitiesModal) dom.facilitiesModal.classList.add('hidden');
    });

    // Wind band selector
    document.querySelectorAll('.band-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.band = Number(btn.dataset.band);
        saveJSON(STORAGE_KEYS.band, state.band);
        renderAll();
      });
    });

    // 7-day range buttons & daily cards
    document.querySelectorAll('.range-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.rangeMode = btn.dataset.range;
        renderDailyStrip();
        renderForecastTable();
      });
    });

    dom.dailyStrip.addEventListener('click', (e) => {
      const card = e.target.closest('.day-card[data-day]');
      if (!card) return;
      const targetMode = `day:${card.dataset.day}`;
      state.rangeMode = state.rangeMode === targetMode ? '48h' : targetMode;
      renderDailyStrip();
      renderForecastTable();
    });

    // Limits collapsible
    dom.btnToggleLimits.addEventListener('click', () => {
      const isHidden = dom.limitsBody.classList.toggle('hidden');
      dom.limitsChevron.classList.toggle('collapsed', isHidden);
      dom.btnToggleLimits.setAttribute('aria-expanded', String(!isHidden));
    });

    // Limit inputs
    [
      dom.limMaxWind,
      dom.limMaxGust,
      dom.limMinTemp,
      dom.limMaxTemp,
      dom.limMinVis,
      dom.limMaxPrecip,
      dom.limMaxKp,
      dom.limMinSat
    ].forEach((input) => {
      input.addEventListener('input', readLimitsFromInputs);
    });

    // Presets
    document.querySelectorAll('.preset-chip[data-preset]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const key = chip.dataset.preset;
        state.limits = { ...PRESETS[key] };
        saveJSON(STORAGE_KEYS.limits, state.limits);
        syncLimitsToInputs();
        document.querySelectorAll('.preset-chip[data-preset]').forEach((c) => {
          c.classList.toggle('active', c === chip);
        });
        renderAll();
      });
    });

    dom.btnResetLimits.addEventListener('click', () => {
      state.limits = { ...PRESETS.standard };
      saveJSON(STORAGE_KEYS.limits, state.limits);
      syncLimitsToInputs();
      document.querySelectorAll('.preset-chip[data-preset]').forEach((c) => {
        c.classList.toggle('active', c.dataset.preset === 'standard');
      });
      renderAll();
    });

    // Forecast filter pills
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderForecastTable();
      });
    });

    // Row click -> modal
    dom.forecastTbody.addEventListener('click', (e) => {
      const tr = e.target.closest('tr[data-row-idx]');
      if (!tr) return;
      openHourModal(Number(tr.dataset.rowIdx));
    });

    dom.btnCloseModal.addEventListener('click', () => dom.hourModal.classList.add('hidden'));
    dom.hourModal.addEventListener('click', (e) => {
      if (e.target === dom.hourModal) dom.hourModal.classList.add('hidden');
    });

    // PWA Install prompt + fallback guide modal
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
    });

    dom.btnInstallPwa.addEventListener('click', async () => {
      if (state.deferredInstallPrompt) {
        state.deferredInstallPrompt.prompt();
        await state.deferredInstallPrompt.userChoice;
        state.deferredInstallPrompt = null;
      } else {
        dom.installModal.classList.remove('hidden');
      }
    });

    dom.btnCloseInstModal.addEventListener('click', () => dom.installModal.classList.add('hidden'));
    dom.installModal.addEventListener('click', (e) => {
      if (e.target === dom.installModal) dom.installModal.classList.add('hidden');
    });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  // Init
  syncLimitsToInputs();
  renderLocationHeader();
  bindEvents();
  registerServiceWorker();
  loadAllData();
})();
