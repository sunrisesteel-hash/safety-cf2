<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#0B0D10" />
  <title>HSE Safety Pro — Integrated Safety Command Center</title>
  <link rel="manifest" href="./manifest.json" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            obsidian: '#0B0D10',
            gold: '#D8B774',
            goldHover: '#C7A35D',
            elevated: '#141820'
          },
          fontFamily: {
            serif: ['"Playfair Display"', 'serif'],
            sans: ['"Plus Jakarta Sans"', 'sans-serif']
          }
        }
      }
    };
  </script>
  <style>
    html, body {
      max-width: 100vw;
      overflow-x: hidden;
      background-color: #0B0D10;
      color: #E5E7EB;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    .bg-luxury {
      background-image: linear-gradient(to bottom, rgba(11,13,16,0.78), rgba(11,13,16,0.92)),
        url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80');
      background-size: cover;
      background-position: center;
      background-attachment: fixed;
    }
    @media (max-width: 768px) {
      .bg-luxury { background-attachment: scroll; }
      button, input, select { min-height: 40px; }
    }
    .glass {
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(255, 255, 255, 0.18);
    }
    .safe-bottom {
      padding-bottom: max(1rem, env(safe-area-inset-bottom));
    }
    .carousel-card {
      transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .table-wrap {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  </style>
</head>
<body class="bg-luxury min-h-screen flex flex-col">

  <!-- ===================================================================== -->
  <!-- HALAMAN LOGIN                                                         -->
  <!-- ===================================================================== -->
  <div id="loginScreen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury">
    <div class="glass w-full max-w-md rounded-3xl p-8 shadow-2xl">
      <div class="flex flex-col items-center text-center mb-8">
        <div class="w-16 h-16 rounded-full bg-white text-obsidian flex items-center justify-center border-2 border-gold shadow-lg mb-4">
          <i data-lucide="shield-check" class="w-8 h-8"></i>
        </div>
        <h1 class="font-serif text-3xl font-bold text-white tracking-wide">HSE SAFETY PRO</h1>
        <p class="text-[11px] uppercase tracking-[0.22em] text-gray-300 mt-1">Integrated Safety Command Center</p>
      </div>

      <form onsubmit="return handleLogin(event)" class="space-y-4">
        <div>
          <label class="block text-[11px] uppercase tracking-wider text-gray-300 mb-1.5">Username</label>
          <input id="loginUsername" type="text" required autocomplete="username" placeholder="Masukkan username"
            class="w-full rounded-xl bg-black/50 border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition" />
        </div>
        <div>
          <label class="block text-[11px] uppercase tracking-wider text-gray-300 mb-1.5">Password</label>
          <input id="loginPassword" type="password" required autocomplete="current-password" placeholder="Masukkan password"
            class="w-full rounded-xl bg-black/50 border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition" />
        </div>

        <p id="loginError" class="hidden text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3 py-2"></p>

        <button id="btnLogin" type="submit"
          class="w-full rounded-full bg-gold hover:bg-goldHover text-obsidian font-semibold py-3 text-sm flex items-center justify-center gap-2 transition shadow-lg">
          <span>MASUK DASHBOARD</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </form>
    </div>
  </div>

  <!-- ===================================================================== -->
  <!-- APLIKASI UTAMA (DASHBOARD)                                            -->
  <!-- ===================================================================== -->
  <div id="appShell" class="hidden flex-1 flex flex-col min-h-screen">

    <!-- TOP HEADER -->
    <header class="w-full max-w-7xl mx-auto px-4 pt-5 pb-3 flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <div class="w-11 h-11 rounded-full bg-white text-obsidian flex items-center justify-center border-2 border-gold shadow">
          <i data-lucide="shield-check" class="w-6 h-6"></i>
        </div>
        <div>
          <h2 class="font-serif text-lg sm:text-xl font-bold text-white leading-tight">HSE Safety Pro</h2>
          <p id="userBadge" class="text-[11px] uppercase tracking-wider text-gold">USER • ROLE</p>
        </div>
      </div>

      <!-- Ikon Menu Cepat (Desktop) -->
      <nav id="topNavIcons" class="hidden lg:flex items-center gap-1 glass rounded-full px-3 py-1.5"></nav>

      <div class="flex items-center gap-2">
        <button onclick="loadFromDatabase(); showToast('Sinkronisasi data terbaru dari TiDB Cloud...')" title="Refresh Data"
          class="w-10 h-10 rounded-full glass flex items-center justify-center hover:border-gold transition">
          <i data-lucide="refresh-cw" class="w-4 h-4 text-gold"></i>
        </button>
        <button onclick="handleLogout()"
          class="rounded-full glass px-4 py-2 text-xs font-medium text-white hover:border-rose-400 hover:text-rose-300 flex items-center gap-1.5 transition">
          <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
          <span>Keluar</span>
        </button>
      </div>
    </header>

    <!-- HERO & SEARCH -->
    <section class="w-full max-w-7xl mx-auto px-4 pt-2 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <p class="text-[11px] uppercase tracking-[0.25em] text-gold mb-1">Safety Management System</p>
        <h1 class="font-serif text-3xl sm:text-4xl font-bold text-white">Pilih Modul Operasional</h1>
      </div>
      <div class="relative w-full md:w-72">
        <i data-lucide="search" class="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
        <input id="searchInput" type="text" oninput="renderCarousel()" placeholder="Cari modul HSE..."
          class="w-full rounded-full glass pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-gold" />
      </div>
    </section>

    <!-- INTERACTIVE CENTER-FOCUSED CARD CAROUSEL (SLIDESHOW) -->
    <section class="w-full max-w-7xl mx-auto px-4 py-4">
      <div class="relative flex items-center justify-center">
        <button onclick="slideCarousel(-1)" aria-label="Sebelumnya"
          class="hidden sm:flex z-20 w-10 h-10 rounded-full glass items-center justify-center hover:border-gold hover:text-gold transition mr-3 shrink-0">
          <i data-lucide="chevron-left" class="w-5 h-5"></i>
        </button>

        <div id="carouselTrack" class="flex items-center justify-center gap-3 sm:gap-5 overflow-x-auto no-scrollbar py-4 w-full"></div>

        <button onclick="slideCarousel(1)" aria-label="Berikutnya"
          class="hidden sm:flex z-20 w-10 h-10 rounded-full glass items-center justify-center hover:border-gold hover:text-gold transition ml-3 shrink-0">
          <i data-lucide="chevron-right" class="w-5 h-5"></i>
        </button>
      </div>
    </section>

    <!-- WORKSPACE PANEL (SUBMENU, FORM INPUT, & TABEL) -->
    <main class="w-full max-w-7xl mx-auto px-4 pb-28 flex-1">
      <div class="glass rounded-3xl p-4 sm:p-6 shadow-2xl">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/15">
          <div>
            <h3 id="wsTitle" class="font-serif text-2xl font-bold text-white">APD</h3>
            <p id="wsDesc" class="text-xs text-gray-300 mt-0.5">Stock, Request & Report APD</p>
          </div>
          <div id="subMenuTabs" class="flex flex-wrap gap-2"></div>
        </div>

        <div id="workspaceContent" class="pt-5 space-y-5"></div>
      </div>
    </main>

    <!-- BOTTOM CIRCULAR PILL DOCK -->
    <div class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 safe-bottom">
      <div id="bottomDock" class="glass rounded-full px-3 py-2 flex items-center gap-1.5 sm:gap-2.5 shadow-2xl"></div>
    </div>
  </div>

  <!-- TOAST NOTIFICATION -->
  <div id="toast" class="hidden fixed top-5 right-5 z-50 glass rounded-2xl px-4 py-3 text-xs text-white border border-gold/40 shadow-2xl"></div>

  <script>
    // =========================================================================
    // KONFIGURASI API (100% TERHUBUNG KE CLOUDFLARE WORKER + TIDB CLOUD)
    // =========================================================================
    const API_URL = '/api';
    const API_KEY = 'Hafidzalfath2026'; // Samakan persis dengan APP_API_KEY di Cloudflare Variables

    let CURRENT_USER = null;
    let ACTIVE_MOD_IDX = 0;
    let ACTIVE_SUB = '';

    const MODULES = [
      {
        key: 'apd',
        title: 'APD',
        desc: 'Stock, Request & Report APD',
        icon: 'hard-hat',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
        subs: ['APD Stock', 'APD Request', 'APD List']
      },
      {
        key: 'apar',
        title: 'APAR',
        desc: 'Stock, Installed, Check & Use',
        icon: 'flame',
        image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=800&q=80',
        subs: ['APAR Stock', 'APAR Installed', 'APAR Check', 'APAR Use']
      },
      {
        key: 'p3k',
        title: 'P3K',
        desc: 'Stock, Box & Penggunaan P3K',
        icon: 'briefcase-medical',
        image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=800&q=80',
        subs: ['P3K Stock', 'P3K Box', 'P3K Use']
      },
      {
        key: 'permit',
        title: 'Safety Permit',
        desc: 'Izin Kerja & Export Laporan',
        icon: 'file-check-2',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
        subs: ['Input Permit', 'Riwayat Permit']
      },
      {
        key: 'accident',
        title: 'Accident',
        desc: 'Laporan Insiden (Maks 3 Foto)',
        icon: 'alert-triangle',
        image: 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&w=800&q=80',
        subs: ['Input Accident', 'Riwayat Accident']
      },
      {
        key: 'training',
        title: 'Training',
        desc: 'Pelatihan K3 (Maks 4 Foto)',
        icon: 'graduation-cap',
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
        subs: ['Input Training', 'Riwayat Training']
      },
      {
        key: 'reminder',
        title: 'Reminder',
        desc: 'Kalender, Pop-up & Email H-30..H-1',
        icon: 'calendar-clock',
        image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
        subs: ['Input Reminder', 'Daftar Reminder']
      }
    ];

    // STATE DATA (diisi langsung dari TiDB Cloud lewat /api/bootstrap)
    let STATE = {
      masterApd: ['Helm Safety', 'Rompi Reflektif', 'Sepatu Safety', 'Sarung Tangan'],
      masterApdRaw: [],
      apdStock: [],
      apdRequest: [],
      aparStock: [],
      aparInstalled: [],
      aparCheck: [],
      aparUse: [],
      lokasiApar: [],
      masterP3k: ['Plester', 'Perban Steril', 'Betadine'],
      p3kStock: [],
      p3kBox: [],
      p3kUse: [],
      safetyPermit: [],
      accident: [],
      training: [],
      reminders: []
    };

    // =========================================================================
    // HELPER API & UTILITAS
    // =========================================================================
    function showToast(msg, isErr = false) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.className = `fixed top-5 right-5 z-50 glass rounded-2xl px-4 py-3 text-xs shadow-2xl border ${isErr ? 'text-rose-300 border-rose-500/50' : 'text-gold border-gold/40'}`;
      el.classList.remove('hidden');
      setTimeout(() => el.classList.add('hidden'), 3500);
    }

    function fmtDate(val) {
      if (!val) return '-';
      return String(val).slice(0, 10);
    }

    async function apiFetch(endpoint, options = {}) {
      const res = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': API_KEY,
          ...(options.headers || {})
        }
      });
      const contentType = res.headers.get('content-type') || '';
      const text = await res.text();
      if (!contentType.includes('application/json')) {
        throw new Error(`Respon server bukan JSON (HTTP ${res.status}).`);
      }
      const data = JSON.parse(text);
      if (!res.ok || data.success === false) {
        throw new Error(data.error || `Request gagal (HTTP ${res.status})`);
      }
      return data;
    }

    async function loadFromDatabase() {
      try {
        const resp = await apiFetch('/bootstrap');
        const d = resp.data || {};
        if (Array.isArray(d.masterApd) && d.masterApd.length) {
          STATE.masterApdRaw = d.masterApd;
          STATE.masterApd = d.masterApd.map(x => x.nama_barang || x);
        }
        STATE.apdStock = d.apdStock || [];
        STATE.apdRequest = d.apdRequest || [];
        STATE.aparStock = d.aparStock || [];
        STATE.aparInstalled = d.aparInstalled || [];
        STATE.aparCheck = d.aparCheck || [];
        STATE.aparUse = d.aparUse || [];
        STATE.lokasiApar = d.lokasiApar || [];
        if (Array.isArray(d.masterP3k) && d.masterP3k.length) {
          STATE.masterP3k = d.masterP3k.map(x => x.nama_barang || x);
        }
        STATE.p3kStock = d.p3kStock || [];
        STATE.p3kBox = d.p3kBox || [];
        STATE.p3kUse = d.p3kUse || [];
        STATE.safetyPermit = d.safetyPermit || [];
        STATE.accident = d.accident || [];
        STATE.training = d.training || [];
        STATE.reminders = d.reminders || [];
        renderWorkspace();
      } catch (err) {
        showToast('Gagal memuat DB: ' + err.message, true);
      }
    }

    // =========================================================================
    // LOGIN & LOGOUT
    // =========================================================================
    async function handleLogin(e) {
      if (e) e.preventDefault();
      const username = document.getElementById('loginUsername').value.trim();
      const password = document.getElementById('loginPassword').value;
      const errEl = document.getElementById('loginError');
      const btn = document.getElementById('btnLogin');

      errEl.classList.add('hidden');
      btn.disabled = true;
      btn.querySelector('span').textContent = 'MEMVERIFIKASI...';

      try {
        const data = await apiFetch('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ username, password })
        });
        CURRENT_USER = data.user;
        localStorage.setItem('hse_user', JSON.stringify(data.user));
        localStorage.setItem('hse_token', data.token || '');
        showApp(data.user);
        showToast(`Selamat datang, ${data.user.full_name || data.user.username}!`);
      } catch (err) {
        errEl.textContent = err.message;
        errEl.classList.remove('hidden');
      } finally {
        btn.disabled = false;
        btn.querySelector('span').textContent = 'MASUK DASHBOARD';
      }
      return false;
    }

    function handleLogout() {
      localStorage.removeItem('hse_user');
      localStorage.removeItem('hse_token');
      CURRENT_USER = null;
      document.getElementById('appShell').classList.add('hidden');
      document.getElementById('loginScreen').classList.remove('hidden');
    }

    function showApp(user) {
      CURRENT_USER = user;
      document.getElementById('userBadge').textContent = `${user.full_name || user.username} • ${String(user.role || 'STAFF').toUpperCase()}`;
      document.getElementById('loginScreen').classList.add('hidden');
      document.getElementById('appShell').classList.remove('hidden');
      ACTIVE_SUB = MODULES[ACTIVE_MOD_IDX].subs[0];
      renderNavs();
      renderCarousel();
      renderWorkspace();
      loadFromDatabase();
    }

    // =========================================================================
    // NAVIGASI, CAROUSEL SLIDESHOW 3D & DOCK
    // =========================================================================
    function renderNavs() {
      const topNav = document.getElementById('topNavIcons');
      const dock = document.getElementById('bottomDock');

      topNav.innerHTML = MODULES.map((m, i) => `
        <button onclick="selectModule(${i})" title="${m.title}"
          class="px-3 py-1.5 rounded-full text-[11px] font-medium flex items-center gap-1.5 transition ${i === ACTIVE_MOD_IDX ? 'bg-gold text-obsidian' : 'text-gray-300 hover:text-white'}">
          <i data-lucide="${m.icon}" class="w-3.5 h-3.5"></i>
          <span>${m.title}</span>
        </button>
      `).join('');

      dock.innerHTML = MODULES.map((m, i) => `
        <button onclick="selectModule(${i})" title="${m.title}"
          class="w-10 h-10 rounded-full flex items-center justify-center transition ${i === ACTIVE_MOD_IDX ? 'bg-gold text-obsidian scale-110 shadow-lg' : 'text-gray-300 hover:bg-white/10 hover:text-white'}">
          <i data-lucide="${m.icon}" class="w-4 h-4"></i>
        </button>
      `).join('');

      if (window.lucide) lucide.createIcons();
    }

    function renderCarousel() {
      const q = (document.getElementById('searchInput')?.value || '').toLowerCase();
      const track = document.getElementById('carouselTrack');

      let items = [];
      if (q) {
        items = MODULES.map((m, idx) => ({ m, idx, rel: idx === ACTIVE_MOD_IDX ? 0 : 1 }))
          .filter(({ m }) => m.title.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q));
      } else {
        // Susun secara melingkar (berputar): kartu aktif selalu tepat di tengah (offset 0)
        const total = MODULES.length;
        const offsets = [-2, -1, 0, 1, 2];
        items = offsets.map(offset => {
          const idx = (ACTIVE_MOD_IDX + offset + total) % total;
          return { m: MODULES[idx], idx, rel: offset };
        });
      }

      track.innerHTML = items.map(({ m, idx, rel }) => {
        const isActive = rel === 0;
        const absRel = Math.abs(rel);
        const sizeClass = isActive
          ? 'w-64 sm:w-72 h-80 sm:h-96 border-gold shadow-2xl scale-100 opacity-100 z-20'
          : absRel === 1
            ? 'w-44 sm:w-52 h-64 sm:h-72 border-white/25 opacity-80 hover:opacity-100 scale-95 z-10'
            : 'hidden md:block w-36 sm:w-44 h-56 sm:h-64 border-white/15 opacity-55 hover:opacity-90 scale-90 z-0';

        return `
          <div onclick="selectModule(${idx})"
            class="carousel-card relative cursor-pointer rounded-3xl overflow-hidden shrink-0 border ${sizeClass}">
            <img src="${m.image}" alt="${m.title}" class="absolute inset-0 w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/20"></div>
            <div class="relative h-full p-5 flex flex-col justify-between">
              <div class="flex items-center justify-between">
                <div class="w-10 h-10 rounded-xl glass flex items-center justify-center text-gold">
                  <i data-lucide="${m.icon}" class="w-5 h-5"></i>
                </div>
                <span class="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/50 border border-white/20 text-gray-200">${m.subs.length} Menu</span>
              </div>
              <div>
                <h3 class="font-serif ${isActive ? 'text-2xl' : 'text-lg'} font-bold text-white">${m.title}</h3>
                <p class="text-xs text-gray-300 mt-1 line-clamp-2">${m.desc}</p>
              </div>
            </div>
          </div>
        `;
      }).join('');

      if (window.lucide) lucide.createIcons();
    }

    function slideCarousel(dir) {
      ACTIVE_MOD_IDX = (ACTIVE_MOD_IDX + dir + MODULES.length) % MODULES.length;
      ACTIVE_SUB = MODULES[ACTIVE_MOD_IDX].subs[0];
      renderNavs();
      renderCarousel();
      renderWorkspace();
    }

    function selectModule(idx) {
      ACTIVE_MOD_IDX = idx;
      ACTIVE_SUB = MODULES[idx].subs[0];
      renderNavs();
      renderCarousel();
      renderWorkspace();
    }

    function selectSub(sub) {
      ACTIVE_SUB = sub;
      renderWorkspace();
    }

    // =========================================================================
    // RENDER TABEL & RINGKASAN STOK REAL APD (ANTI MINUS)
    // =========================================================================
    function renderSimpleTable(headers, rows) {
      if (!rows.length) {
        return `<div class="rounded-2xl bg-black/20 border border-white/10 p-6 text-center text-xs text-gray-400">Belum ada data tersimpan di database.</div>`;
      }
      return `
        <div class="table-wrap rounded-2xl border border-white/10 bg-black/25">
          <table class="w-full text-left text-xs min-w-[480px]">
            <thead class="bg-white/5 text-gray-300 uppercase tracking-wider text-[10px]">
              <tr>${headers.map(h => `<th class="px-4 py-3">${h}</th>`).join('')}</tr>
            </thead>
            <tbody class="divide-y divide-white/10">
              ${rows.map(r => `<tr class="hover:bg-white/5 transition">${r.map(c => `<td class="px-4 py-3 text-gray-200">${c}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    function calcApdRealStock() {
      const map = {};
      const ensure = (name) => {
        if (!map[name]) map[name] = { nama: name, baik: 0, rusak: 0 };
        return map[name];
      };
      STATE.masterApd.forEach(n => ensure(n));
      STATE.apdStock.forEach(r => {
        const item = ensure(r.nama_barang);
        const jml = Number(r.jumlah || 0);
        if (String(r.kondisi).toLowerCase() === 'rusak') item.rusak += jml;
        else item.baik += jml;
      });
      STATE.apdRequest.forEach(r => {
        const item = ensure(r.nama_barang);
        const jml = Number(r.jumlah || 0);
        const isRusak = String(r.kondisi).toLowerCase() === 'rusak';
        const isPinjam = String(r.aksi).toLowerCase() === 'peminjaman';
        if (isRusak) item.rusak += isPinjam ? -jml : jml;
        else item.baik += isPinjam ? -jml : jml;
      });
      // Cegah nilai tampil minus
      return Object.values(map).map(it => ({
        nama: it.nama,
        baik: Math.max(0, it.baik),
        rusak: Math.max(0, it.rusak)
      }));
    }

    function getApdItemStock(namaBarang) {
      const all = calcApdRealStock();
      return all.find(it => it.nama === namaBarang) || { nama: namaBarang, baik: 0, rusak: 0 };
    }

    function renderApdRealStockCard() {
      const rows = calcApdRealStock().map(item => [
        item.nama,
        `<span class="text-emerald-400 font-semibold">${item.baik}</span>`,
        `<span class="text-rose-400 font-semibold">${item.rusak}</span>`,
        `<span class="text-gold font-bold">${item.baik + item.rusak}</span>`
      ]);
      return `
        <div class="bg-black/30 p-4 rounded-2xl border border-gold/30">
          <div class="flex items-center justify-between mb-3">
            <h4 class="text-sm font-semibold text-gold flex items-center gap-2">
              <i data-lucide="package-check" class="w-4 h-4"></i>
              Ringkasan Stok Real APD (Saat Ini)
            </h4>
            <span class="text-[10px] text-gray-400 uppercase tracking-wider">Otomatis dari TiDB Cloud</span>
          </div>
          ${renderSimpleTable(['Nama Barang', 'Stok Baik', 'Stok Rusak', 'Total Tersedia'], rows)}
        </div>
      `;
    }

    // =========================================================================
    // WORKSPACE 7 MODUL OPERASIONAL
    // =========================================================================
    function renderWorkspace() {
      const mod = MODULES[ACTIVE_MOD_IDX];
      document.getElementById('wsTitle').textContent = mod.title;
      document.getElementById('wsDesc').textContent = mod.desc;

      document.getElementById('subMenuTabs').innerHTML = mod.subs.map(s => `
        <button onclick="selectSub('${s}')"
          class="px-4 py-1.5 rounded-full text-xs font-medium transition ${s === ACTIVE_SUB ? 'bg-gold text-obsidian shadow' : 'bg-white/10 text-gray-200 hover:bg-white/20'}">
          ${s}
        </button>
      `).join('');

      const c = document.getElementById('workspaceContent');
      const today = new Date().toISOString().slice(0, 10);

      // --- MODUL 1: APD ---
      if (mod.key === 'apd' && ACTIVE_SUB === 'APD Stock') {
        c.innerHTML = `
          ${renderApdRealStockCard()}
          <form onsubmit="return saveApdStock(event)" class="grid grid-cols-1 md:grid-cols-4 gap-3 bg-black/30 p-4 rounded-2xl border border-white/10">
            <input id="apdTgl" type="date" value="${today}" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <div class="flex gap-1.5">
              <select id="apdNama" class="flex-1 rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
                ${STATE.masterApd.map(n => `<option value="${n}">${n}</option>`).join('')}
              </select>
              <button type="button" onclick="editMasterApd()" title="Edit Nama Barang" class="px-2.5 rounded-xl bg-white/10 hover:bg-gold hover:text-obsidian text-xs font-bold flex items-center justify-center">
                <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
              </button>
              <button type="button" onclick="addMasterApd()" title="Tambah Barang Baru" class="px-3 rounded-xl bg-white/10 hover:bg-gold hover:text-obsidian text-xs font-bold">+</button>
            </div>
            <input id="apdJml" type="number" min="1" placeholder="Jumlah" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <select id="apdKondisi" class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="Baik">Baik</option>
              <option value="Rusak">Rusak</option>
            </select>
            <button type="submit" class="md:col-span-4 rounded-full bg-gold hover:bg-goldHover text-obsidian font-semibold py-2.5 text-xs">Simpan Stock APD ke Database</button>
          </form>
          ${renderSimpleTable(['Tanggal', 'Nama Barang', 'Jumlah', 'Kondisi'],
            STATE.apdStock.map(r => [fmtDate(r.tanggal), r.nama_barang, r.jumlah, r.kondisi])
          )}
        `;
      } else if (mod.key === 'apd' && ACTIVE_SUB === 'APD Request') {
        c.innerHTML = `
          ${renderApdRealStockCard()}
          <form onsubmit="return saveApdReq(event)" class="grid grid-cols-1 md:grid-cols-3 gap-3 bg-black/30 p-4 rounded-2xl border border-white/10">
            <input id="reqTgl" type="date" value="${today}" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <input id="reqPeminjam" type="text" placeholder="Nama Peminjam" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <select id="reqNama" class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              ${STATE.masterApd.map(n => `<option value="${n}">${n}</option>`).join('')}
            </select>
            <input id="reqJml" type="number" min="1" placeholder="Jumlah" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <select id="reqAksi" class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="Peminjaman">Peminjaman</option>
              <option value="Pengembalian">Pengembalian</option>
            </select>
            <select id="reqKondisi" class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="Baik">Baik</option>
              <option value="Rusak">Rusak</option>
            </select>
            <button type="submit" class="md:col-span-3 rounded-full bg-gold hover:bg-goldHover text-obsidian font-semibold py-2.5 text-xs">Proses Request APD</button>
          </form>
          ${renderSimpleTable(['Tanggal', 'Peminjam', 'Barang', 'Jumlah', 'Aksi', 'Kondisi'],
            STATE.apdRequest.map(r => [fmtDate(r.tanggal), r.nama_peminjam, r.nama_barang, r.jumlah, r.aksi, r.kondisi])
          )}
        `;
      } else if (mod.key === 'apd' && ACTIVE_SUB === 'APD List') {
        c.innerHTML = `
          ${renderApdRealStockCard()}
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-black/30 p-4 rounded-2xl border border-white/10">
              <h4 class="text-sm font-semibold text-gold mb-3">Histori Input Stock APD</h4>
              ${renderSimpleTable(['Tanggal', 'Barang', 'Jumlah', 'Kondisi'],
                STATE.apdStock.map(r => [fmtDate(r.tanggal), r.nama_barang, r.jumlah, r.kondisi])
              )}
            </div>
            <div class="bg-black/30 p-4 rounded-2xl border border-white/10">
              <h4 class="text-sm font-semibold text-gold mb-3">Histori Peminjaman / Pengembalian</h4>
              ${renderSimpleTable(['Tanggal', 'Peminjam', 'Barang', 'Jml', 'Aksi'],
                STATE.apdRequest.map(r => [fmtDate(r.tanggal), r.nama_peminjam, r.nama_barang, r.jumlah, r.aksi])
              )}
            </div>
          </div>
        `;
      } else if (mod.key === 'apar' && ACTIVE_SUB === 'APAR Stock') {
        c.innerHTML = `
          <form onsubmit="return saveAparStock(event)" class="grid grid-cols-1 md:grid-cols-3 gap-3 bg-black/30 p-4 rounded-2xl border border-white/10">
            <input id="aparKode" type="text" placeholder="Kode APAR (mis. APAR-01)" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <select id="aparJenis" class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="Holder">Holder</option>
              <option value="Wheel">Wheel</option>
            </select>
            <select id="aparIsi" class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="Powder">Powder</option>
              <option value="Foam">Foam</option>
              <option value="CO2">CO2</option>
            </select>
            <input id="aparBerat" type="text" placeholder="Berat (mis. 6 kg)" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <select id="aparKondisi" class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="Baik">Baik</option>
              <option value="Perlu Isi Ulang">Perlu Isi Ulang</option>
              <option value="Rusak">Rusak</option>
            </select>
            <select id="aparKet" class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="stock">stock</option>
              <option value="terpasang">terpasang</option>
              <option value="terpakai">terpakai</option>
            </select>
            <button type="submit" class="md:col-span-3 rounded-full bg-gold hover:bg-goldHover text-obsidian font-semibold py-2.5 text-xs">Simpan Stock APAR</button>
          </form>
          ${renderSimpleTable(['Kode', 'Jenis', 'Isi', 'Berat', 'Kondisi', 'Keterangan', 'Update By'],
            STATE.aparStock.map(r => [r.kode_apar, r.jenis, r.isi, r.berat, r.kondisi, r.keterangan, r.update_by || '-'])
          )}
        `;
      } else if (mod.key === 'apar' && ACTIVE_SUB === 'APAR Installed') {
        const lokasiOpts = STATE.lokasiApar.map(l => {
          const val = l.lokasi || l.kode_lokasi || l;
          return `<option value="${val}">${val}</option>`;
        }).join('');
        const aparOpts = STATE.aparStock.map(a =>
          `<option value="${a.kode_apar}">${a.kode_apar} — ${a.jenis || ''} ${a.isi || ''} (${a.berat || ''})</option>`
        ).join('');
        c.innerHTML = `
          <form onsubmit="return saveAparInstalled(event)" class="grid grid-cols-1 md:grid-cols-3 gap-3 bg-black/30 p-4 rounded-2xl border border-white/10">
            <input id="instTgl" type="date" value="${today}" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <select id="instKode" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="">-- Pilih Kode APAR (dari Stock) --</option>
              ${aparOpts}
            </select>
            <div class="flex gap-1.5">
              <select id="instLokasi" required class="flex-1 rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
                <option value="">-- Pilih Lokasi --</option>
                ${lokasiOpts}
              </select>
              <button type="button" onclick="editMasterLokasiApar('instLokasi')" title="Edit Lokasi APAR" class="px-2.5 rounded-xl bg-white/10 hover:bg-gold hover:text-obsidian text-xs font-bold flex items-center justify-center">
                <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
              </button>
              <button type="button" onclick="addMasterLokasiApar()" title="Tambah Lokasi APAR" class="px-3 rounded-xl bg-white/10 hover:bg-gold hover:text-obsidian text-xs font-bold">+</button>
            </div>
            <select id="instKondisi" class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="Baik">Baik</option>
              <option value="Perlu Isi Ulang">Perlu Isi Ulang</option>
              <option value="Rusak">Rusak</option>
            </select>
            <input id="instKet" type="text" placeholder="Keterangan tambahan (opsional)" class="md:col-span-2 rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <button type="submit" class="md:col-span-3 rounded-full bg-gold hover:bg-goldHover text-obsidian font-semibold py-2.5 text-xs">Simpan Data APAR Terpasang</button>
          </form>
          ${renderSimpleTable(['Tanggal', 'Kode APAR', 'Lokasi', 'Kondisi', 'Keterangan', 'Update By'],
            STATE.aparInstalled.map(r => [fmtDate(r.tanggal), r.kode_apar, r.kode_lokasi || r.lokasi || '-', r.kondisi || '-', r.keterangan || '-', r.update_by || '-'])
          )}
        `;
      } else if (mod.key === 'apar' && ACTIVE_SUB === 'APAR Check') {
        const aparOpts = STATE.aparStock.map(a =>
          `<option value="${a.kode_apar}">${a.kode_apar} — ${a.jenis || ''} ${a.isi || ''} (${a.berat || ''})</option>`
        ).join('');
        c.innerHTML = `
          <form onsubmit="return saveAparCheck(event)" class="grid grid-cols-1 md:grid-cols-3 gap-3 bg-black/30 p-4 rounded-2xl border border-white/10">
            <input id="chkTgl" type="date" value="${today}" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <select id="chkKode" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="">-- Pilih Kode APAR (dari Stock) --</option>
              ${aparOpts}
            </select>
            <select id="chkTekanan" class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="Hijau (Normal)">Tekanan: Hijau (Normal)</option>
              <option value="Kuning (Rendah)">Tekanan: Kuning (Rendah)</option>
              <option value="Merah (Kosong)">Tekanan: Merah (Kosong)</option>
            </select>
            <select id="chkSegel" class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="Baik">Segel/Pin: Baik</option>
              <option value="Rusak / Hilang">Segel/Pin: Rusak / Hilang</option>
            </select>
            <select id="chkKondisi" class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="Baik">Hasil: Baik</option>
              <option value="Perlu Perbaikan">Hasil: Perlu Perbaikan</option>
              <option value="Rusak">Hasil: Rusak</option>
            </select>
            <input id="chkCatatan" type="text" placeholder="Catatan inspeksi (opsional)" class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <button type="submit" class="md:col-span-3 rounded-full bg-gold hover:bg-goldHover text-obsidian font-semibold py-2.5 text-xs">Simpan Hasil Inspeksi APAR</button>
          </form>
          ${renderSimpleTable(['Tanggal Cek', 'Kode APAR', 'Tekanan', 'Segel/Pin', 'Hasil', 'Catatan', 'Inspector'],
            STATE.aparCheck.map(r => [fmtDate(r.tanggal_cek), r.kode_apar, r.tekanan || '-', r.segel || '-', r.kondisi || '-', r.catatan || '-', r.inspector || '-'])
          )}
        `;
      } else if (mod.key === 'apar' && ACTIVE_SUB === 'APAR Use') {
        const lokasiOpts = STATE.lokasiApar.map(l => {
          const val = l.lokasi || l.kode_lokasi || l;
          return `<option value="${val}">${val}</option>`;
        }).join('');
        const aparOpts = STATE.aparStock.map(a =>
          `<option value="${a.kode_apar}">${a.kode_apar} — ${a.jenis || ''} ${a.isi || ''} (${a.berat || ''})</option>`
        ).join('');
        c.innerHTML = `
          <form onsubmit="return saveAparUse(event)" class="grid grid-cols-1 md:grid-cols-3 gap-3 bg-black/30 p-4 rounded-2xl border border-white/10">
            <input id="useTgl" type="date" value="${today}" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <select id="useKode" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
              <option value="">-- Pilih Kode APAR (dari Stock) --</option>
              ${aparOpts}
            </select>
            <div class="flex gap-1.5">
              <select id="useLokasi" required class="flex-1 rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white">
                <option value="">-- Pilih Lokasi --</option>
                ${lokasiOpts}
              </select>
              <button type="button" onclick="editMasterLokasiApar('useLokasi')" title="Edit Lokasi APAR" class="px-2.5 rounded-xl bg-white/10 hover:bg-gold hover:text-obsidian text-xs font-bold flex items-center justify-center">
                <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
              </button>
              <button type="button" onclick="addMasterLokasiApar()" title="Tambah Lokasi APAR" class="px-3 rounded-xl bg-white/10 hover:bg-gold hover:text-obsidian text-xs font-bold">+</button>
            </div>
            <input id="useUser" type="text" placeholder="Nama Pengguna" required class="rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <input id="useAlasan" type="text" placeholder="Alasan / Kejadian Penggunaan" required class="md:col-span-2 rounded-xl bg-black/50 border border-white/20 px-3 py-2 text-xs text-white" />
            <button type="submit" class="md:col-span-3 rounded-full bg-gold hover:bg-goldHover text-obsidian font-semibold py-2.5 text-xs">Simpan Riwayat Penggunaan APAR</button>
          </form>
          ${renderSimpleTable(['Tanggal', 'Kode APAR', 'Lokasi', 'Pengguna', 'Alasan / Kejadian'],
            STATE.aparUse.map(r => [fmtDate(r.tanggal), r.kode_apar, r.lokasi || '-', r.pengguna || '-', r.alasan || '-'])
          )}
        `;
      } else {
        c.innerHTML = `
          <div class="bg-black/30 p-6 rounded-2xl border border-white/10 text-center">
            <h4 class="text-sm font-semibold text-gold mb-1">${mod.title} — ${ACTIVE_SUB}</h4>
            <p class="text-xs text-gray-300">Terhubung ke backend <code>${API_URL}</code> (database <code>hse-safety-db</code>).</p>
          </div>
        `;
      }

      if (window.lucide) lucide.createIcons();
    }

    // =========================================================================
    // AKSI SIMPAN KE TIDB CLOUD + VALIDASI STOK ANTI-MINUS
    // =========================================================================
    async function addMasterApd() {
      const nama = prompt('Masukkan nama barang APD baru:');
      if (!nama || !nama.trim()) return;
      try {
        const res = await apiFetch('/table/master_apd_items', {
          method: 'POST',
          body: JSON.stringify({ nama_barang: nama.trim() })
        });
        STATE.masterApd.push(nama.trim());
        STATE.masterApdRaw.push({ id: res.id, nama_barang: nama.trim() });
        showToast('Barang APD baru ditambahkan!');
        renderWorkspace();
      } catch (err) {
        showToast(err.message, true);
      }
    }

    async function editMasterApd() {
      const sel = document.getElementById('apdNama');
      if (!sel || !sel.value) return;
      const oldName = sel.value;
      const newName = prompt(`Ubah nama barang APD "${oldName}" menjadi:`, oldName);
      if (!newName || !newName.trim() || newName.trim() === oldName) return;

      const trimmed = newName.trim();
      const rawItem = (STATE.masterApdRaw || []).find(x => (x.nama_barang || x) === oldName);
      try {
        if (rawItem && rawItem.id) {
          await apiFetch(`/table/master_apd_items/${rawItem.id}`, {
            method: 'PUT',
            body: JSON.stringify({ nama_barang: trimmed })
          });
          rawItem.nama_barang = trimmed;
        }
        const idx = STATE.masterApd.indexOf(oldName);
        if (idx !== -1) STATE.masterApd[idx] = trimmed;
        // Perbarui nama di state histori lokal agar tampilan langsung sinkron
        STATE.apdStock.forEach(r => { if (r.nama_barang === oldName) r.nama_barang = trimmed; });
        STATE.apdRequest.forEach(r => { if (r.nama_barang === oldName) r.nama_barang = trimmed; });
        showToast(`Nama barang berhasil diubah menjadi "${trimmed}"!`);
        renderWorkspace();
      } catch (err) {
        showToast('Gagal mengubah nama: ' + err.message, true);
      }
    }

    async function addMasterLokasiApar() {
      const kode = prompt('Masukkan Kode Lokasi (kode_lokasi), mis. LOK-01:');
      if (kode === null || !kode.trim()) return;

      const lokasi = prompt('Masukkan Nama Lokasi (lokasi), mis. Gudang A:');
      if (lokasi === null || !lokasi.trim()) return;

      const kodeTrim = kode.trim();
      const lokasiTrim = lokasi.trim();
      try {
        const res = await apiFetch('/table/master_lokasi_apar', {
          method: 'POST',
          body: JSON.stringify({ kode_lokasi: kodeTrim, lokasi: lokasiTrim })
        });
        STATE.lokasiApar.push({ id: res.id, kode_lokasi: kodeTrim, lokasi: lokasiTrim });
        showToast(`Lokasi APAR "${kodeTrim} - ${lokasiTrim}" ditambahkan!`);
        renderWorkspace();
      } catch (err) {
        showToast('Gagal menambah lokasi: ' + err.message, true);
      }
    }

    async function editMasterLokasiApar(selectId) {
      const sel = document.getElementById(selectId);
      if (!sel || !sel.value) {
        showToast('Pilih lokasi yang ingin diubah terlebih dahulu.', true);
        return;
      }
      const oldVal = sel.value;
      const rawItem = (STATE.lokasiApar || []).find(l => (l.lokasi || l.kode_lokasi || l) === oldVal);

      if (!rawItem || !rawItem.id) {
        showToast('ID data lokasi tidak ditemukan di state. Klik tombol Refresh dulu.', true);
        return;
      }

      const oldKode = rawItem.kode_lokasi || oldVal;
      const oldLokasi = rawItem.lokasi || oldVal;

      const newKode = prompt('Ubah Kode Lokasi (kode_lokasi):', oldKode);
      if (newKode === null || !newKode.trim()) return;

      const newLokasi = prompt('Ubah Nama Lokasi (lokasi):', oldLokasi);
      if (newLokasi === null || !newLokasi.trim()) return;

      const kodeTrim = newKode.trim();
      const lokasiTrim = newLokasi.trim();

      try {
        await apiFetch(`/table/master_lokasi_apar/${rawItem.id}`, {
          method: 'PUT',
          body: JSON.stringify({ kode_lokasi: kodeTrim, lokasi: lokasiTrim })
        });
        rawItem.kode_lokasi = kodeTrim;
        rawItem.lokasi = lokasiTrim;
        // Perbarui lokasi di state histori lokal agar tampilan langsung sinkron
        STATE.aparInstalled.forEach(r => { if (r.lokasi === oldVal) r.lokasi = lokasiTrim; });
        STATE.aparUse.forEach(r => { if (r.lokasi === oldVal) r.lokasi = lokasiTrim; });
        showToast(`Lokasi APAR berhasil diupdate ke TiDB Cloud (${kodeTrim} - ${lokasiTrim})!`);
        renderWorkspace();
      } catch (err) {
        showToast('Gagal mengubah lokasi: ' + err.message, true);
      }
    }

    async function saveApdReq(e) {
      e.preventDefault();
      const tanggal = document.getElementById('reqTgl').value;
      const nama_peminjam = document.getElementById('reqPeminjam').value.trim();
      const nama_barang = document.getElementById('reqNama').value;
      const jumlah = Number(document.getElementById('reqJml').value);
      const aksi = document.getElementById('reqAksi').value;
      let kondisi = document.getElementById('reqKondisi').value;

      if (!jumlah || jumlah <= 0) {
        showToast('Jumlah harus lebih dari 0.', true);
        return false;
      }

      if (aksi === 'Peminjaman') {
        const stock = getApdItemStock(nama_barang);
        if (kondisi === 'Baik' && stock.baik < jumlah) {
          if (stock.rusak >= jumlah) {
            const ok = confirm(`Stok Baik tidak mencukupi (tersedia ${stock.baik}).\nTersedia ${stock.rusak} stok Rusak.\nApakah Anda ingin mengambil dari Stok Rusak?`);
            if (!ok) {
              showToast('Transaksi dibatalkan. Stok Baik tidak mencukupi.', true);
              return false;
            }
            kondisi = 'Rusak';
          } else {
            showToast(`Stok kosong / tidak mencukupi! (Baik: ${stock.baik}, Rusak: ${stock.rusak})`, true);
            return false;
          }
        } else if (kondisi === 'Rusak' && stock.rusak < jumlah) {
          showToast(`Stok Rusak kosong / tidak mencukupi! (Tersedia: ${stock.rusak})`, true);
          return false;
        }
      }

      const payload = { tanggal, nama_peminjam, nama_barang, jumlah, aksi, kondisi };
      try {
        await apiFetch('/table/apd_request', { method: 'POST', body: JSON.stringify(payload) });
        STATE.apdRequest.unshift(payload);
        showToast(`Request APD (${aksi} - ${kondisi}) berhasil disimpan!`);
        renderWorkspace();
      } catch (err) {
        showToast('Gagal menyimpan: ' + err.message, true);
      }
      return false;
    }

    async function saveAparStock(e) {
      e.preventDefault();
      const payload = {
        kode_apar: document.getElementById('aparKode').value.trim(),
        jenis: document.getElementById('aparJenis').value,
        isi: document.getElementById('aparIsi').value,
        berat: document.getElementById('aparBerat').value.trim(),
        kondisi: document.getElementById('aparKondisi').value,
        keterangan: document.getElementById('aparKet').value,
        update_by: CURRENT_USER?.username || 'admin'
      };
      try {
        await apiFetch('/table/apar_stock', { method: 'POST', body: JSON.stringify(payload) });
        STATE.aparStock.unshift(payload);
        showToast('Stock APAR berhasil disimpan ke TiDB Cloud!');
        renderWorkspace();
      } catch (err) {
        showToast('Gagal menyimpan: ' + err.message, true);
      }
      return false;
    }

    async function saveAparInstalled(e) {
      e.preventDefault();
      const selectedLokasi = document.getElementById('instLokasi').value.trim();
      const matched = (STATE.lokasiApar || []).find(l => (l.lokasi || l.kode_lokasi || l) === selectedLokasi);
      const kodeLokasiVal = (matched && matched.kode_lokasi) ? matched.kode_lokasi : selectedLokasi;

      const payload = {
        tanggal: document.getElementById('instTgl').value,
        kode_apar: document.getElementById('instKode').value.trim(),
        kode_lokasi: kodeLokasiVal,
        kondisi: document.getElementById('instKondisi').value,
        keterangan: document.getElementById('instKet').value.trim(),
        update_by: CURRENT_USER?.username || 'admin'
      };
      try {
        await apiFetch('/table/apar_installed', { method: 'POST', body: JSON.stringify(payload) });
        STATE.aparInstalled.unshift(payload);
        showToast('Data APAR Terpasang berhasil disimpan ke TiDB Cloud!');
        renderWorkspace();
      } catch (err) {
        showToast('Gagal menyimpan: ' + err.message, true);
      }
      return false;
    }

    async function saveAparCheck(e) {
      e.preventDefault();
      const payload = {
        tanggal_cek: document.getElementById('chkTgl').value,
        kode_apar: document.getElementById('chkKode').value.trim(),
        tekanan: document.getElementById('chkTekanan').value,
        segel: document.getElementById('chkSegel').value,
        kondisi: document.getElementById('chkKondisi').value,
        catatan: document.getElementById('chkCatatan').value.trim(),
        inspector: CURRENT_USER?.username || 'admin'
      };
      try {
        await apiFetch('/table/apar_check', { method: 'POST', body: JSON.stringify(payload) });
        STATE.aparCheck.unshift(payload);
        showToast('Hasil Inspeksi APAR berhasil disimpan ke TiDB Cloud!');
        renderWorkspace();
      } catch (err) {
        showToast('Gagal menyimpan: ' + err.message, true);
      }
      return false;
    }

    async function saveAparUse(e) {
      e.preventDefault();
      const payload = {
        tanggal: document.getElementById('useTgl').value,
        kode_apar: document.getElementById('useKode').value.trim(),
        lokasi: document.getElementById('useLokasi').value.trim(),
        pengguna: document.getElementById('useUser').value.trim(),
        alasan: document.getElementById('useAlasan').value.trim()
      };
      try {
        await apiFetch('/table/apar_use', { method: 'POST', body: JSON.stringify(payload) });
        STATE.aparUse.unshift(payload);
        showToast('Riwayat Penggunaan APAR berhasil disimpan ke TiDB Cloud!');
        renderWorkspace();
      } catch (err) {
        showToast('Gagal menyimpan: ' + err.message, true);
      }
      return false;
    }

    // =========================================================================
    // INISIALISASI SAAT HALAMAN DIBUKA
    // =========================================================================
    window.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) lucide.createIcons();
      const saved = localStorage.getItem('hse_user');
      if (saved) {
        try {
          showApp(JSON.parse(saved));
        } catch {
          localStorage.removeItem('hse_user');
        }
      }
    });
  </script>
</body>
</html>
