/* Coast & Beyond — site behaviour
   Vanilla JS, no dependencies.

   SITE_ARTICLES is the single source for search, topic counts, the
   "Latest guides" list and the auto-filled "Related" grid at the foot of
   every article. To publish a new guide: add its HTML file under
   articles/ and add one entry here. Older articles pick it up
   automatically — no need to edit their related sections. */

(function () {
  'use strict';

  var SITE_ARTICLES = [
    {
      slug: 'suwon-hwaseong-fortress-guide.html',
      category: 'culture',
      categoryLabel: 'Culture & Food',
      kicker: 'Suwon · Hwaseong Fortress & wanggalbi',
      title: 'Suwon Hwaseong Fortress Guide: Ramparts, Hwaseong Haenggung, Flying Suwon, Wanggalbi & Chicken Street from Seoul',
      shortTitle: 'Suwon Hwaseong: fortress, palace & chicken street',
      excerpt: 'A 2027 guide to Suwon Hwaseong Fortress from Seoul — Line 1, ITX and KTX fares and times, Hwaseong Haenggung tickets and hours, the 5.74 km wall walk, Hwahongmun and Banghwasuryujeong, the Hwaseong Trolley, archery and Flying Suwon, Suwon wanggalbi and the chicken street.',
      image: 'images/suwon-hwaseong-yongyeon.webp',
      imageAlt: 'View from the Banghwasuryujeong pavilion over Yongyeon pond and the rooftops of Suwon, with the fortress wall and city beyond',
      date: '2027-01-02T13:00:00+09:00',
      displayDate: '2 January 2027',
      readTime: '26 min read'
    },
    {
      slug: 'tongyeong-geoje-south-coast-guide.html',
      category: 'coast',
      categoryLabel: 'Coast & Islands',
      kicker: 'Tongyeong & Geoje · South coast',
      title: 'Tongyeong & Geoje South Coast Guide: Cable Car, Dongpirang, Windy Hill, Haegeumgang, Oedo & Buses from Seoul',
      shortTitle: 'Tongyeong & Geoje: cable car, Windy Hill & Oedo',
      excerpt: 'A 2027 guide to Tongyeong and Geoje on Korea\u2019s south coast — express bus times and fares from Seoul and Busan, buses 141 and 55, the Tongyeong cable car and Dpirang, Dongpirang village, Jungang market, chungmu gimbap and winter oysters, and Geoje\u2019s Windy Hill, Haegeumgang and Oedo Botania.',
      image: 'images/tongyeong-cable-car-hallyeo.webp',
      imageAlt: 'Gondola cabins of the Tongyeong cable car gliding over a densely wooded hillside on the way up Mireuksan',
      date: '2027-01-01T13:00:00+09:00',
      displayDate: '1 January 2027',
      readTime: '27 min read'
    },
    {
      slug: 'korail-pass-korea-train-booking-guide.html',
      category: 'transport',
      categoryLabel: 'Getting Around',
      kicker: 'Korea by train · Korail Pass 2026–27',
      title: 'Korail Pass & Korea Train Booking Guide (2026–2027): Is the Rail Pass Worth It, KTX vs SRT Rules, Reservations & Luggage',
      shortTitle: 'Korail Pass & Korea train booking guide',
      excerpt: 'A 2026–27 guide to Korea\u2019s trains and the KORAIL Pass — the four select passes and their prices, a route-by-route break-even against current KTX fares, how to reserve seats, the KTX\u2013SRT merger rules, booking from abroad, refund and change fees, luggage, and the fines for riding without a ticket.',
      image: 'images/ktx-sancheon-120000-cover.webp',
      imageAlt: 'A white and purple KTX-Sancheon high-speed train curving along tracks beside a platform under overhead catenary wires',
      date: '2026-12-31T13:00:00+09:00',
      displayDate: '31 December 2026',
      readTime: '26 min read'
    },
    {
      slug: 'sokcho-seoraksan-2-day-itinerary.html',
      category: 'itineraries',
      categoryLabel: 'Itineraries',
      kicker: 'Sokcho · Seoraksan 2-day route',
      title: 'Sokcho & Seoraksan 2-Day Itinerary: Cable Car, Ulsanbawi, Abai Village, Jungang Market & Express Bus from Seoul',
      shortTitle: 'Sokcho & Seoraksan: 2-day itinerary',
      excerpt: 'A 2026 two-day Sokcho and Seoraksan itinerary — express bus times and fares from Seoul\u2019s Express Bus Terminal and Dong Seoul, city buses 7 and 7-1, free park entry and the entry-time rules, the Gwongeumseong cable car (16,000 won), the Ulsanbawi hike, Biseondae, Abai Village\u2019s gaetbae ferry, Sokcho Jungang Market, the beach and Cheoksan hot springs.',
      image: 'images/ulsanbawi-rock.webp',
      imageAlt: 'The pale granite pinnacles of Ulsanbawi in Seoraksan rising above dark green pine trees under a clear blue sky',
      date: '2026-12-30T13:00:00+09:00',
      displayDate: '30 December 2026',
      readTime: '24 min read'
    },
    {
      slug: 'andong-hahoe-folk-village-guide.html',
      category: 'culture',
      categoryLabel: 'Culture & Food',
      kicker: 'Andong · Hahoe & seowon country',
      title: 'Andong Guide: Hahoe Folk Village, Byeongsan Seowon, Mask Dance & Jjimdak (KTX-Eum from Seoul)',
      shortTitle: 'Andong: Hahoe village, mask dance & jjimdak',
      excerpt: 'A 2026 guide to Andong — KTX-Eum times and fares from Cheongnyangni and Seoul Station, the 210 bus to Hahoe Folk Village and Byeongsan Seowon, Hahoe mask dance and Seon-yu-jul-bul-nori schedules, Dosan Seowon, Wolyeonggyo Bridge at night, and where to eat jjimdak, salted mackerel and heotjesatbap.',
      image: 'images/hahoe-village-buyongdae.webp',
      imageAlt: 'Hahoe Folk Village seen from the cliff of Buyongdae, tiled and thatched roofs clustered inside the S-shaped bend of the Nakdong River with mountains behind',
      date: '2026-12-29T13:00:00+09:00',
      displayDate: '29 December 2026',
      readTime: '21 min read'
    },
    {
      slug: 'yeosu-south-coast-guide.html',
      category: 'coast',
      categoryLabel: 'Coast & Islands',
      kicker: 'Yeosu · South coast',
      title: 'Yeosu & the South Coast Guide: Odongdo Island, Maritime Cable Car, Hyangiram Hermitage & KTX from Seoul',
      shortTitle: 'Yeosu & the south coast: Odongdo, cable car, Hyangiram',
      excerpt: 'A 2026 guide to Yeosu — KTX times and fares from Yongsan to Yeosu Expo, Odongdo Island and the camellia train, the maritime cable car, Dolsan and Geobukseon Bridge at night, Hyangiram Hermitage by city bus, what to eat from gat kimchi to gejang, and a Suncheon Bay day trip.',
      image: 'images/yeosu-night-harbour.webp',
      imageAlt: 'Yeosu’s harbour and Dolsan Bridge lit up at night, reflected in the dark water with hills behind the city',
      date: '2026-12-28T13:00:00+09:00',
      displayDate: '28 December 2026',
      readTime: '16 min read'
    },
    {
      slug: 'seoul-to-busan-ktx-srt-bus-flight-guide.html',
      category: 'transport',
      categoryLabel: 'Getting Around',
      kicker: 'Seoul → Busan · KTX, bus or flight',
      title: 'Seoul to Busan Transport Guide: KTX vs SRT vs Express Bus vs Flights (2026 Fares & Which to Pick)',
      shortTitle: 'Seoul to Busan: KTX, SRT, bus or flight',
      excerpt: 'A 2026 comparison of the four ways from Seoul to Busan — KTX fares and times from Seoul Station and Suseo (the former SRT), express bus classes and overnight departures to Nopo, Gimpo–Gimhae flights with baggage rules, door-to-door times and the KORAIL PASS break-even.',
      image: 'images/ktx-cheongryong-seoul-station.webp',
      imageAlt: 'A blue KTX-Cheongryong high-speed train standing at a platform under the glass roof of Seoul Station',
      date: '2026-12-27T13:00:00+09:00',
      displayDate: '27 December 2026',
      readTime: '24 min read'
    },
    {
      slug: 'jeonju-hanok-village-2-day-itinerary.html',
      category: 'itineraries',
      categoryLabel: 'Itineraries',
      kicker: 'Jeonju · 2-day hanok route',
      title: 'Jeonju 2-Day Itinerary: Hanok Village, Bibimbap, Gyeonggijeon, Makgeolli Alleys & KTX from Seoul',
      shortTitle: 'Jeonju 2-day hanok village itinerary',
      excerpt: 'A two-day Jeonju route in 2026 — KTX fares and times from Yongsan, the bus from Jeonju Station to the Hanok Village, hours and fees for Gyeonggijeon, Jeondong Cathedral, Omokdae and Jeonju Hyanggyo, Nambu Market and its night market, and where to eat bibimbap, kongnamul gukbap and choco pie.',
      image: 'images/jeonju-hanok-village-rooftops.webp',
      imageAlt: 'A dense panorama of grey tiled hanok roofs in Jeonju Hanok Village with modern city buildings on the skyline behind them',
      date: '2026-12-26T13:00:00+09:00',
      displayDate: '26 December 2026',
      readTime: '25 min read'
    },
    {
      slug: 'gyeongju-ancient-capital-guide.html',
      category: 'culture',
      categoryLabel: 'Culture & Food',
      kicker: 'Gyeongju · Silla capital',
      title: 'Gyeongju Guide: Bulguksa, Seokguram, Donggung & Wolji and Hwangnidan-gil',
      shortTitle: 'Gyeongju: Bulguksa, Wolji and Hwangnidan-gil',
      excerpt: 'A 2026 guide to Gyeongju — KTX fares and stations from Seoul and Busan, the city buses to Bulguksa and Seokguram, hours and fees for Daereungwon, Cheomseongdae and Donggung & Wolji, and a day-trip versus one-night plan.',
      image: 'images/bulguksa-temple-gate.webp',
      imageAlt: 'The stone stairway and painted gate of Bulguksa Temple beneath a clear blue sky in Gyeongju',
      date: '2026-12-25T13:00:00+09:00',
      displayDate: '25 December 2026',
      readTime: '15 min read'
    },
    {
      slug: 'gangneung-east-coast-guide.html',
      category: 'coast',
      categoryLabel: 'Coast & Islands',
      kicker: 'Gangneung · East coast',
      title: 'Gangneung & the East Coast from Seoul: KTX-Eum, Beaches, Anmok Coffee Street & Jeongdongjin',
      shortTitle: 'Gangneung & the east coast from Seoul',
      excerpt: 'A 2026 guide to Gangneung and Korea’s east coast — KTX-Eum fares and times, the city buses to Gyeongpo, Anmok, Jumunjin and Jeongdongjin, sunrise tips and a day-trip versus one-night plan with costs.',
      image: 'images/gyeongpo-beach-gangneung.webp',
      imageAlt: 'Gyeongpo Beach in Gangneung with shallow waves over dark rocks under a clear blue sky',
      date: '2026-12-24T13:00:00+09:00',
      displayDate: '24 December 2026',
      readTime: '16 min read'
    },
    {
      slug: 'busan-3-day-first-timer-itinerary.html',
      category: 'itineraries',
      categoryLabel: 'Itineraries',
      kicker: 'Busan · 3-day route',
      title: 'Busan 3-Day First-Timer Itinerary: Haeundae, Gwangalli, Gamcheon, Jagalchi & How to Get Around',
      shortTitle: 'Busan 3-day first-timer itinerary',
      excerpt: 'A three-day first-timer route through Busan — Haeundae and the east coast, Gamcheon and the old harbour markets, Gwangalli and the sea-cliff temples — with 2026 KTX, metro and bus details that make it work.',
      image: 'images/haeundae-beach-lct.webp',
      imageAlt: 'Haeundae Beach with the tall LCT The Sharp towers behind it under a clear blue sky',
      date: '2026-12-24T09:00:00+09:00',
      displayDate: '24 December 2026',
      readTime: '13 min read'
    },
    {
      slug: 'jeju-island-without-car-vs-rental-car.html',
      category: 'transport',
      categoryLabel: 'Getting Around',
      kicker: 'Jeju · Car or no car',
      title: 'Jeju Island Without a Car vs a Rental Car: Buses, Taxis, Tours and the IDP Rules That Decide It',
      shortTitle: 'Jeju without a car vs a rental car',
      excerpt: 'A practical 2026 comparison for Jeju — rental car costs and licence rules, the island bus network and fares, taxi estimates and a car-free three-day plan that actually works.',
      image: 'images/seongsan-ilchulbong-aerial.webp',
      imageAlt: 'Aerial view of Seongsan Ilchulbong tuff cone rising from the sea in Jeju',
      date: '2026-12-24T11:00:00+09:00',
      displayDate: '24 December 2026',
      readTime: '14 min read'
    }
  ];

  var PAGES = [
    { title: 'About Coast & Beyond and our editorial policy', categoryLabel: 'About', url: 'about.html', excerpt: 'Who writes this, how we choose places, what we will not do.' },
    { title: 'Editorial policy: how we research and correct guides', categoryLabel: 'Editorial', url: 'editorial-policy.html', excerpt: 'Our sourcing, verification, corrections and independence rules.' },
    { title: 'Contact the editors', categoryLabel: 'Contact', url: 'contact.html', excerpt: 'Corrections, questions, press and partnerships.' },
    { title: 'Privacy policy, cookies and advertising', categoryLabel: 'Legal', url: 'privacy.html', excerpt: 'How we handle data and advertising cookies.' }
  ];

  var root = document.body.getAttribute('data-root') || '';

  /* ---------- Seoul clock ---------- */
  var clocks = document.querySelectorAll('[data-clock]');
  function tickClock() {
    if (!clocks.length) return;
    var now = new Date();
    var time;
    try {
      time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Seoul',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now);
    } catch (e) {
      time = now.toTimeString().slice(0, 5);
    }
    clocks.forEach(function (el) {
      var isFooter = el.classList.contains('foot__clock');
      el.textContent = (isFooter ? 'Busan ' : '') + time + ' KST';
    });
  }
  tickClock();
  setInterval(tickClock, 30000);

  /* ---------- Sticky header ---------- */
  var head = document.getElementById('siteHead');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-stuck', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Helpers ---------- */
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function articleUrl(item) {
    return root + 'articles/' + item.slug;
  }

  function byNewest(a, b) {
    return new Date(b.date) - new Date(a.date);
  }

  /* ---------- Topic counts & guide counts ---------- */
  document.querySelectorAll('[data-topic-count]').forEach(function (el) {
    var cat = el.getAttribute('data-topic-count');
    var n = SITE_ARTICLES.filter(function (a) { return a.category === cat; }).length;
    el.textContent = n < 10 ? '0' + n : String(n);
  });
  document.querySelectorAll('[data-guide-count]').forEach(function (el) {
    var n = SITE_ARTICLES.length;
    var words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen'];
    el.textContent = n < words.length ? words[n] : String(n);
  });

  /* ---------- "Latest guides" lists (data-latest-list) ---------- */
  document.querySelectorAll('[data-latest-list]').forEach(function (list) {
    var limit = parseInt(list.getAttribute('data-limit') || '3', 10);
    var current = (window.location.pathname.split('/').pop() || '').toLowerCase();
    var items = SITE_ARTICLES.slice().sort(byNewest).filter(function (a) {
      return a.slug.toLowerCase() !== current;
    });
    if (!items.length) items = SITE_ARTICLES.slice().sort(byNewest);
    items = items.slice(0, limit);
    list.innerHTML = items.map(function (item, i) {
      var num = (i + 1) < 10 ? '0' + (i + 1) : String(i + 1);
      return '<li><span>' + num + '</span><a href="' + articleUrl(item) + '">' +
        escapeHtml(item.shortTitle || item.title) + '</a></li>';
    }).join('');
  });

  /* ---------- Auto-filled related grid (data-related-auto) ----------
     Same-category guides come first, then the newest remaining guides,
     never the article being read, up to data-limit (default 3). */
  document.querySelectorAll('[data-related-auto]').forEach(function (grid) {
    var limit = parseInt(grid.getAttribute('data-limit') || '3', 10);
    var current = (grid.getAttribute('data-current') || window.location.pathname.split('/').pop() || '').toLowerCase();
    var cat = (grid.getAttribute('data-category') || '').toLowerCase();

    var pool = SITE_ARTICLES.slice().filter(function (a) {
      return a.slug.toLowerCase() !== current;
    });
    var same = pool.filter(function (a) { return a.category === cat; }).sort(byNewest);
    var rest = pool.filter(function (a) { return a.category !== cat; }).sort(byNewest);
    var picked = same.concat(rest).slice(0, limit);

    if (!picked.length) {
      grid.innerHTML = '<p class="related__empty">New guides are on the way — browse every topic from the <a href="' + root + 'index.html#notes">index</a>.</p>';
      return;
    }
    grid.innerHTML = picked.map(function (item) {
      return '<article class="note-card">' +
        '<a href="' + articleUrl(item) + '">' +
          '<div class="note-card__media">' +
            '<img src="' + root + escapeHtml(item.image) + '" alt="' + escapeHtml(item.imageAlt) + '" width="1600" height="1067" loading="lazy">' +
            '<span class="note-card__tag">' + escapeHtml(item.categoryLabel) + '</span>' +
          '</div>' +
          '<div class="note-card__body">' +
            '<span class="meta">' + escapeHtml(item.displayDate) + ' · ' + escapeHtml(item.readTime) + '</span>' +
            '<h3>' + escapeHtml(item.title) + '</h3>' +
          '</div>' +
        '</a>' +
      '</article>';
    }).join('');
  });

  /* ---------- Overlay, search and menu ---------- */
  var overlay = document.querySelector('[data-overlay]');
  var searchPanel = document.getElementById('searchPanel');
  var menuPanel = document.getElementById('menuPanel');
  var searchInput = document.getElementById('searchInput');
  var searchResults = document.getElementById('searchResults');

  var searchIndex = SITE_ARTICLES.map(function (a) {
    return {
      title: a.title,
      category: a.categoryLabel,
      url: articleUrl(a),
      excerpt: a.excerpt
    };
  }).concat(PAGES.map(function (p) {
    return { title: p.title, category: p.categoryLabel, url: root + p.url, excerpt: p.excerpt };
  }));

  function lockBody(locked) {
    document.body.classList.toggle('is-locked', locked);
  }

  function closeAll() {
    if (searchPanel) {
      searchPanel.classList.remove('is-open');
      searchPanel.setAttribute('aria-hidden', 'true');
    }
    if (menuPanel) {
      menuPanel.classList.remove('is-open');
      menuPanel.setAttribute('aria-hidden', 'true');
    }
    if (overlay) overlay.classList.remove('is-open');
    var menuBtn = document.querySelector('[data-menu-open]');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    lockBody(false);
  }

  function openSearch() {
    if (!searchPanel) return;
    closeAll();
    searchPanel.classList.add('is-open');
    searchPanel.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    lockBody(true);
    renderResults('');
    window.setTimeout(function () { if (searchInput) searchInput.focus(); }, 260);
  }

  function openMenu() {
    if (!menuPanel) return;
    closeAll();
    menuPanel.classList.add('is-open');
    menuPanel.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    lockBody(true);
    var menuBtn = document.querySelector('[data-menu-open]');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  }

  function renderResults(query) {
    if (!searchResults) return;
    var q = (query || '').trim().toLowerCase();
    var matches = searchIndex.filter(function (item) {
      if (!q) return true;
      return (item.title + ' ' + item.category + ' ' + item.excerpt).toLowerCase().indexOf(q) !== -1;
    });
    if (!matches.length) {
      searchResults.innerHTML = '<p class="search-empty">Nothing for “' + escapeHtml(query) + '” yet. Try “Busan”, “KTX”, “Gyeongju”, “Wolji” or “Hallasan”.</p>';
      return;
    }
    searchResults.innerHTML = matches.map(function (item) {
      return '<div class="search-result"><a href="' + item.url + '">' +
        '<h4>' + escapeHtml(item.title) + '</h4>' +
        '<p>' + escapeHtml(item.excerpt) + '</p>' +
        '<span>' + escapeHtml(item.category) + '</span>' +
        '</a></div>';
    }).join('');
  }

  document.querySelectorAll('[data-search-open]').forEach(function (btn) {
    btn.addEventListener('click', openSearch);
  });
  document.querySelectorAll('[data-search-close]').forEach(function (btn) {
    btn.addEventListener('click', closeAll);
  });
  document.querySelectorAll('[data-menu-open]').forEach(function (btn) {
    btn.addEventListener('click', openMenu);
  });
  document.querySelectorAll('[data-menu-close]').forEach(function (btn) {
    btn.addEventListener('click', closeAll);
  });
  if (overlay) overlay.addEventListener('click', closeAll);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      openSearch();
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () { renderResults(this.value); });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = searchResults && searchResults.querySelector('a');
        if (first) window.location.href = first.getAttribute('href');
      }
    });
    renderResults('');
  }

  /* ---------- Category filter: tabs, ?cat= links and the header menu ---------- */
  var FILTERS = ['all', 'itineraries', 'transport', 'coast', 'culture'];
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab[data-filter]'));
  var notesGrid = document.getElementById('notesGrid');
  var noteCards = Array.prototype.slice.call(document.querySelectorAll('#notesGrid [data-category]'));
  var notesSection = document.getElementById('notes');

  function samePage(pathname) {
    var norm = function (p) {
      p = String(p || '').replace(/\/index\.html$/, '/');
      return p === '' ? '/' : p;
    };
    return norm(pathname) === norm(window.location.pathname);
  }

  function setFilter(filter, updateUrl) {
    if (FILTERS.indexOf(filter) === -1) filter = 'all';
    if (!tabs.length) return;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-filter') === filter;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var shown = 0;
    noteCards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.hidden = !match;
      if (match) shown++;
    });
    if (notesGrid) {
      var empty = notesGrid.querySelector('.empty-state');
      if (!shown) {
        if (!empty) {
          empty = document.createElement('p');
          empty.className = 'empty-state';
          empty.textContent = 'New guides in this section are on the way — the editors are out mapping them now.';
          notesGrid.appendChild(empty);
        }
      } else if (empty && empty.parentNode) {
        empty.parentNode.removeChild(empty);
      }
    }
    if (updateUrl && window.history && history.replaceState) {
      var url = window.location.pathname +
        (filter === 'all' ? '' : '?cat=' + filter) + (window.location.hash || '');
      try { history.replaceState(null, '', url); } catch (e) {}
    }
  }

  function scrollToNotes() {
    if (!notesSection) return;
    var offset = notesSection.getBoundingClientRect().top + window.pageYOffset -
      (head ? head.offsetHeight : 0) - 10;
    window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
  }

  if (tabs.length) {
    var initialCat = '';
    try {
      initialCat = (new URLSearchParams(window.location.search).get('cat') || '').toLowerCase();
    } catch (e) {
      initialCat = '';
    }
    if (initialCat) setFilter(initialCat, false);

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setFilter(tab.getAttribute('data-filter'), true);
      });
    });

    /* Header and mobile-menu topic links point at index.html?cat=…#notes.
       On the homepage, switch the filter in place instead of reloading. */
    document.addEventListener('click', function (e) {
      var node = e.target;
      while (node && node !== document && node.tagName !== 'A') node = node.parentNode;
      if (!node || node.tagName !== 'A') return;
      var href = node.getAttribute('href') || '';
      if (href.indexOf('cat=') === -1) return;
      var url;
      try {
        url = new URL(href, window.location.href);
      } catch (err) {
        return;
      }
      if (!samePage(url.pathname)) return;
      var cat = (url.searchParams.get('cat') || '').toLowerCase();
      if (!cat) return;
      e.preventDefault();
      closeAll();
      setFilter(cat, false);
      if (url.hash === '#notes' || !url.hash) scrollToNotes();
      if (window.history && history.replaceState) {
        try {
          history.replaceState(null, '', window.location.pathname + '?cat=' + cat + '#notes');
        } catch (err2) {}
      }
    });
  }

  /* ---------- Reading progress ---------- */
  var progress = document.querySelector('.progress');
  if (progress) {
    var updateProgress = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
  }

  /* ---------- Table of contents highlight ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length) {
    var targets = tocLinks.map(function (link) {
      return document.getElementById(link.getAttribute('href').slice(1));
    }).filter(Boolean);

    if (targets.length && 'IntersectionObserver' in window) {
      var tocObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          tocLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
          });
        });
      }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
      targets.forEach(function (t) { tocObserver.observe(t); });
    }
  }

  /* ---------- Share buttons ---------- */
  document.querySelectorAll('[data-share]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var type = btn.getAttribute('data-share');
      var url = window.location.href;
      var title = document.title;
      if (type === 'copy') {
        var done = function () {
          var original = btn.getAttribute('aria-label');
          btn.setAttribute('aria-label', 'Link copied');
          btn.classList.add('is-copied');
          window.setTimeout(function () {
            btn.setAttribute('aria-label', original);
            btn.classList.remove('is-copied');
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, done);
        } else {
          var tmp = document.createElement('textarea');
          tmp.value = url;
          document.body.appendChild(tmp);
          tmp.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(tmp);
          done();
        }
      } else if (type === 'x') {
        window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(url), '_blank', 'noopener');
      } else if (type === 'facebook') {
        window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank', 'noopener');
      } else if (type === 'email') {
        window.location.href = 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(url);
      }
    });
  });

  /* ---------- Contact form (composes an email) ---------- */
  var contactForm = document.querySelector('[data-contact]');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = contactForm.querySelector('.form-status');
      var name = (contactForm.querySelector('[name="name"]') || {}).value || '';
      var email = (contactForm.querySelector('[name="email"]') || {}).value || '';
      var topic = (contactForm.querySelector('[name="topic"]') || {}).value || 'General';
      var message = (contactForm.querySelector('[name="message"]') || {}).value || '';
      if (!name.trim() || !message.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
        if (status) {
          status.textContent = 'Please add your name, a valid email and a message.';
          status.classList.add('is-error');
        }
        return;
      }
      var body = 'Name: ' + name + '\nEmail: ' + email + '\nTopic: ' + topic + '\n\n' + message;
      window.location.href = 'mailto:hello@coastandbeyondedit.com?subject=' +
        encodeURIComponent('[Coast & Beyond] ' + topic) + '&body=' + encodeURIComponent(body);
      if (status) {
        status.classList.remove('is-error');
        status.textContent = 'Your email app should open with the message ready — press send and it reaches us.';
      }
    });
  }
})();
