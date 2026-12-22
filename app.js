'use strict';
/* كورة لايف — متابعة ماتشات مباشرة. بيانات ESPN المجانية (بدون مفتاح API). */
(function () {
  var API = 'https://site.api.espn.com/apis/site/v2/sports/soccer';
  var CORE = 'https://sports.core.api.espn.com/v2/sports/soccer';
  var API2 = 'https://site.api.espn.com/apis/v2/sports/soccer';
  var TZ = 'Africa/Cairo';
  var LOGO = 'https://a.espncdn.com/i/teamlogos/soccer/500/';

  var LEAGUES = [
    ['eng.1', 'الدوري الإنجليزي'],
    ['esp.1', 'الدوري الإسباني'],
    ['ita.1', 'الدوري الإيطالي'],
    ['ger.1', 'الدوري الألماني'],
    ['fra.1', 'الدوري الفرنسي'],
    ['uefa.champions', 'دوري أبطال أوروبا'],
    ['uefa.europa', 'الدوري الأوروبي'],
    ['uefa.europa.conf', 'دوري المؤتمر'],
    ['ksa.1', 'الدوري السعودي'],
    ['caf.champions', 'أبطال أفريقيا'],
    ['caf.confed', 'كأس الكونفدرالية'],
    ['afc.champions', 'أبطال آسيا'],
    ['por.1', 'الدوري البرتغالي'],
    ['ned.1', 'الدوري الهولندي'],
    ['tur.1', 'الدوري التركي'],
    ['sco.1', 'الدوري الاسكتلندي'],
    ['mex.1', 'الدوري المكسيكي'],
    ['usa.1', 'الدوري الأمريكي'],
    ['bra.1', 'الدوري البرازيلي'],
    ['arg.1', 'الدوري الأرجنتيني'],
    ['rsa.1', 'الدوري الجنوب أفريقي'],
    ['ind.1', 'الدوري الهندي'],
    ['eng.league_cup', 'كأس الرابطة الإنجليزية'],
    ['eng.fa', 'كأس إنجلترا'],
    ['esp.copa_del_rey', 'كأس ملك إسبانيا'],
    ['ita.coppa_italia', 'كأس إيطاليا'],
    ['ger.dfb_pokal', 'كأس ألمانيا'],
    ['fra.coupe_de_france', 'كأس فرنسا'],
    ['ksa.kings.cup', 'كأس الملك'],
    ['fifa.world', 'كأس العالم']
  ].map(function (x) { return { slug: x[0], ar: x[1] }; });

  var LEAGUE_AR = {};
  LEAGUES.forEach(function (l) { LEAGUE_AR[l.slug] = l.ar; });

  var DEFAULT_LEAGUES = ['eng.1', 'esp.1', 'ita.1', 'ger.1', 'fra.1', 'uefa.champions', 'uefa.europa',
    'ksa.1', 'caf.champions', 'por.1', 'tur.1', 'mex.1', 'eng.fa', 'eng.league_cup'];

  var TEAM_AR = {
    '349':'بورنموث','359':'أرسنال','362':'أستون فيلا','337':'برينتفورد','331':'برايتون','363':'تشيلسي',
    '388':'كوفنتري','384':'كريستال بالاس','368':'إيفرتون','370':'فولهام','306':'هال سيتي','373':'إبسويتش',
    '357':'ليدز','364':'ليفربول','382':'مانشستر سيتي','360':'مانشستر يونايتد','361':'نيوكاسل',
    '393':'نوتنغهام فورست','366':'سندرلاند','367':'توتنهام',
    '96':'ألافيس','93':'أتلتيك بيلباو','1068':'أتلتيكو مدريد','83':'برشلونة','85':'سيلتا فيغو','90':'ديبورتيفو',
    '3751':'إلتشي','88':'إسبانيول','2922':'خيتافي','1538':'ليفانتي','99':'مالقا','97':'أوساسونا',
    '87':'راسينغ سانتاندير','101':'رايو فايكانو','244':'ريال بيتيس','86':'ريال مدريد','89':'ريال سوسييداد',
    '243':'إشبيلية','94':'فالنسيا','102':'فياريال',
    '103':'ميلان','104':'روما','105':'أتالانتا','107':'بولونيا','2925':'كالياري','2572':'كومو','109':'فيورنتينا',
    '4057':'فروزينوني','3263':'جنوى','110':'إنتر ميلان','111':'يوفنتوس','112':'لاتسيو','113':'ليتشي',
    '4007':'مونزا','114':'نابولي','115':'بارما','3997':'ساسولو','239':'تورينو','118':'أودينيزي','17530':'فينيسيا',
    '598':'أونيون برلين','131':'باير ليفركوزن','132':'بايرن ميونخ','124':'بوروسيا دورتموند',
    '268':'مونشنغلادباخ','125':'آينتراخت فرانكفورت','3841':'أوغسبورغ','122':'كولن','127':'هامبورغ','2950':'ماينز',
    '11420':'لايبزيغ','126':'فرايبورغ','3307':'بادربورن','10388':'إلفرسبيرغ','133':'شالكه','7911':'هوفنهايم',
    '134':'شتوتغارت','137':'فيردر بريمن',
    '172':'أوكسير','174':'موناكو','7868':'أنجيه','6997':'بريست','3236':'لوهافر','2697':'لومان','175':'لانس',
    '166':'ليل','273':'لوريان','167':'ليون','176':'مارسيليا','2502':'نيس','6851':'باريس إف سي',
    '160':'باريس سان جيرمان','169':'رين','180':'ستراسبورغ','179':'تولوز','170':'تروا',
    '21833':'أبها','8346':'الأهلي','131746':'الدرعية','8363':'الاتفاق','21446':'الفيصلي','13033':'الفتح',
    '21827':'الفيحاء','21964':'الحزم','929':'الهلال','2276':'الاتحاد','21829':'الخليج','22028':'الخلود',
    '817':'النصر','22022':'القادسية','21965':'الرياض','793':'الشباب','18459':'التعاون','130899':'نيوم'
  };

  var STORE_KEY = 'kora_';
  var S = {
    get: function (k, d) {
      try { var v = localStorage.getItem(STORE_KEY + k); return v ? JSON.parse(v) : d; } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem(STORE_KEY + k, JSON.stringify(v)); } catch (e) {}
    }
  };

  var state = {
    route: { name: 'matches' },
    date: null,
    leagues: S.get('leagues', DEFAULT_LEAGUES),
    favs: S.get('favs', []),
    alerts: S.get('alerts', false),
    seen: S.get('seen', {}),
    tab: 'summary',
    standingsLeague: S.get('standingsLeague', 'eng.1'),
    scorersLeague: S.get('scorersLeague', 'eng.1'),
    day: null,
    detail: null,
    detailAt: 0,
    stale: false,
    error: null
  };

  var $app = document.getElementById('app');
  var $strip = document.getElementById('dateStrip');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function ymd(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()); }
  var cairoDayFmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
  function todayYmd() { try { return cairoDayFmt.format(new Date()).replace(/-/g, ''); } catch (e) { return ymd(new Date()); } }
  function ymdDate(s) { return new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8), 12); }
  function shiftYmd(s, n) { var d = ymdDate(s); d.setDate(d.getDate() + n); return ymd(d); }
  function teamName(id, fallback) { return TEAM_AR[String(id)] || fallback || 'فريق'; }
  function safeSlug(v) { return /^[a-z0-9._-]{1,40}$/.test(String(v || '')) ? String(v) : ''; }
  function safeId(v) { return /^[0-9]{1,12}$/.test(String(v || '')) ? String(v) : ''; }
  function logoUrl(id) { return LOGO + safeId(id) + '.png'; }
  function imgTag(id, cls) {
    if (!safeId(id)) return '';
    return '<img class="' + esc(cls || '') + '" src="' + logoUrl(id) + '" alt="" loading="lazy" ' +
      'onerror="this.style.visibility=\'hidden\'">';
  }
  var timeFmt = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { hour: '2-digit', minute: '2-digit', timeZone: TZ });
  var fullFmt = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', timeZone: TZ });
  var shortFmt = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'short' });
  function kickoffTime(iso) { try { return timeFmt.format(new Date(iso)); } catch (e) { return ''; } }
  function dayLabel(s) {
    var t = todayYmd();
    if (s === t) return 'النهاردة';
    if (s === shiftYmd(t, 1)) return 'بكرة';
    if (s === shiftYmd(t, -1)) return 'امبارح';
    return shortFmt.format(ymdDate(s));
  }
  function fullDateLabel(s) {
    var t = todayYmd();
    if (s === t) return 'النهاردة · ' + fullFmt.format(ymdDate(s));
    return fullFmt.format(ymdDate(s));
  }

  /* ---------- طبقة البيانات ---------- */
  var mem = new Map();
  function jget(url, ttl) {
    ttl = ttl || 20000;
    var now = Date.now(), c = mem.get(url);
    if (c && now - c.t < ttl) return Promise.resolve(c.d);
    return fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) { mem.set(url, { t: Date.now(), d: d }); return d; })
      .catch(function (e) { if (c) { c.stale = true; state.stale = true; return c.d; } throw e; });
  }

  function normEvent(ev, slug) {
    var comp = (ev.competitions && ev.competitions[0]) || {};
    var cs = comp.competitors || [];
    var home = cs.filter(function (c) { return c.homeAway === 'home'; })[0] || cs[0] || {};
    var away = cs.filter(function (c) { return c.homeAway === 'away'; })[0] || cs[1] || {};
    var st = (ev.status && ev.status.type) || {};
    function side(c) {
      var t = c.team || {};
      return {
        id: String(t.id || ''), name: teamName(t.id, t.displayName || t.name || t.shortDisplayName),
        raw: t.displayName || t.name || '', score: c.score, winner: !!c.winner
      };
    }
    return {
      id: String(ev.id), slug: slug, league: LEAGUE_AR[slug] || slug,
      date: ev.date, state: st.state || 'pre', completed: !!st.completed,
      detail: (ev.status && (st.shortDetail || st.detail)) || '',
      clock: (ev.status && ev.status.displayClock) || '',
      venue: comp.venue ? comp.venue.fullName : '',
      home: side(home), away: side(away)
    };
  }

  function mapLimit(items, limit, fn) {
    var out = new Array(items.length), i = 0, running = 0, done = 0;
    return new Promise(function (resolve) {
      if (!items.length) return resolve(out);
      function next() {
        while (running < limit && i < items.length) {
          (function (idx) {
            running++;
            Promise.resolve().then(function () { return fn(items[idx], idx); })
              .then(function (v) { out[idx] = v; }, function () { out[idx] = null; })
              .then(function () { running--; done++; if (done === items.length) resolve(out); else next(); });
          })(i);
          i++;
        }
      }
      next();
    });
  }

  function loadDay(date, slugs) {
    var list = (slugs && slugs.length) ? slugs.slice() : state.leagues.slice();
    return mapLimit(list, 5, function (slug) {
      return jget(API + '/' + slug + '/scoreboard?dates=' + date, 15000)
        .then(function (d) { return (d.events || []).map(function (e) { return normEvent(e, slug); }); });
    }).then(function (groups) {
      groups = groups.filter(Boolean);
      var all = [];
      groups.forEach(function (g) { all = all.concat(g); });
      all.sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
      return all;
    });
  }

  /* ---------- واجهة صغيرة ---------- */
  var STATUS_AR = {
    'FT': 'انتهت', 'AET': 'انتهت و.إ', 'PEN': 'ركلات ترجيح', 'HT': 'بين الشوطين',
    'Postponed': 'مؤجلة', 'Canceled': 'ملغية', 'Suspended': 'متوقفة', 'Abandoned': 'ملغية', 'Delay': 'متأخرة'
  };

  function statusPill(m) {
    if (m.state === 'in') {
      var t = m.detail && m.detail !== 'In Progress' ? m.detail : (m.clock ? m.clock + "'" : 'مباشر');
      return '<span class="pill live">' + esc(STATUS_AR[t] || t) + '</span>';
    }
    if (m.state === 'post') {
      var d = m.detail || 'FT';
      return '<span class="pill ft">' + esc(STATUS_AR[d] || (d === 'FT' ? 'انتهت' : d)) + '</span>';
    }
    return '<span class="pill soon">' + kickoffTime(m.date) + '</span>';
  }

  function isFav(m) {
    return state.favs.some(function (f) { return f.id === m.home.id || f.id === m.away.id; });
  }

  function matchCard(m, hideLeague) {
    var cls = 'match' + (m.state === 'in' ? ' live' : '') + (isFav(m) ? ' fav' : '');
    function row(s, other) {
      var w = '';
      if (m.state === 'post' && m.completed) w = s.winner ? ' win' : (other.winner ? ' lose' : '');
      return '<div class="trow' + w + '">' + imgTag(s.id) +
        '<span class="nm">' + esc(s.name) + '</span>' +
        '<span class="sc">' + (m.state === 'pre' ? '' : esc(s.score)) + '</span></div>';
    }
    return '<a class="' + cls + '" href="#/m/' + esc(safeSlug(m.slug)) + '/' + esc(safeId(m.id)) + '">' +
      '<div class="m-top"><span class="m-league">' + (hideLeague ? '' : esc(m.league)) + '</span>' + statusPill(m) + '</div>' +
      row(m.home, m.away) + row(m.away, m.home) + '</a>';
  }

  function emptyHTML(big, small, icon) {
    return '<div class="empty"><span class="big">' + (icon || '⚽') + '</span>' + esc(big) +
      (small ? '<div style="margin-top:6px;font-size:12.5px">' + esc(small) + '</div>' : '') + '</div>';
  }
  function loadingHTML() {
    return '<div class="loading"><div class="spinner"></div><p>بيحمّل الماتشات…</p></div>';
  }
  function adSlot(label) {
    return '<div class="ad-slot">مساحة إعلان' + (label ? ' · ' + esc(label) : '') + '</div>';
  }
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('show'); }, 4200);
  }

  /* ---------- الماتشات ---------- */
  var pollTimer = null;
  function stopPolling() { if (pollTimer) { clearInterval(pollTimer); pollTimer = null; } }

  function matchesHTML(matches) {
    if (!matches.length) {
      return emptyHTML('مفيش ماتشات في اليوم ده', 'في البطولات اللي متابعها. جرّب يوم تاني أو ضيف بطولات من «متابعاتي»', '🗓️') +
        '<div id="nearest" style="text-align:center;margin-top:6px">' +
        '<a class="chip" href="#/follow">اختار بطولات أكتر</a></div>';
    }
    var out = '';
    if (state.day && state.day.at) {
      out += '<div class="updated">آخر تحديث ' + kickoffTime(new Date(state.day.at).toISOString()) +
        (state.stale ? ' · بيانات محفوظة (النت ضعيف)' : '') + '</div>';
    }
    var favs = matches.filter(isFav);
    if (favs.length) {
      out += '<div class="section"><div class="sec-head"><span class="lg">⭐ فرقك</span>' +
        '<span class="count">' + favs.length + '</span></div>' + favs.map(matchCard).join('') + '</div>';
    }
    var live = matches.filter(function (m) { return m.state === 'in'; });
    if (live.length) {
      out += '<div class="section"><div class="sec-head"><span class="live-dot"></span><span class="lg">مباشر الآن</span>' +
        '<span class="count">' + live.length + '</span></div>' + live.map(matchCard).join('') + '</div>';
    }
    var by = {};
    matches.forEach(function (m) { (by[m.slug] = by[m.slug] || []).push(m); });
    state.leagues.forEach(function (slug) {
      var arr = by[slug];
      if (!arr || !arr.length) return;
      out += '<div class="section"><div class="sec-head"><span class="lg">' + esc(LEAGUE_AR[slug] || slug) + '</span>' +
        '<span class="count">' + arr.length + '</span></div>' +
        arr.map(function (m) { return matchCard(m, true); }).join('') + '</div>';
    });
    out += adSlot();
    return out;
  }

  function suggestNearest() {
    var y = shiftYmd(state.date, -1), t = shiftYmd(state.date, 1);
    var few = state.leagues.slice(0, 6);
    Promise.all([loadDay(y, few), loadDay(t, few)]).then(function (r) {
      var box = document.getElementById('nearest');
      if (!box) return;
      var html = '';
      if (r[0].length) html += '<button class="chip on" data-date="' + y + '">ماتشات ' + dayLabel(y) + ' (' + r[0].length + ')</button> ';
      if (r[1].length) html += '<button class="chip on" data-date="' + t + '">ماتشات ' + dayLabel(t) + ' (' + r[1].length + ')</button>';
      if (html) box.innerHTML = html;
    }).catch(function () {});
  }

  function showMatches() {
    stopPolling();
    if (state.day && state.day.date === state.date) {
      $app.innerHTML = matchesHTML(state.day.matches);
      startPolling(state.day.matches);
      return;
    }
    $app.innerHTML = loadingHTML();
    loadDay(state.date).then(function (matches) {
      state.day = { date: state.date, matches: matches, at: Date.now() };
      if (state.route.name !== 'matches') return;
      $app.innerHTML = matchesHTML(matches);
      if (!matches.length) suggestNearest();
      startPolling(matches);
    }).catch(function (e) {
      $app.innerHTML = emptyHTML('مش قادر أجيب الماتشات', 'اتأكد من النت وجرّب تاني', '📡') +
        '<div style="text-align:center"><button class="chip on" id="retryBtn">جرّب تاني</button></div>';
      var rb = document.getElementById('retryBtn');
      if (rb) rb.addEventListener('click', function () { mem.clear(); state.day = null; render(); });
    });
  }

  function scoreKey(m) { return m.home.score + '-' + m.away.score + ':' + m.state + ':' + (m.detail || '') + ':' + (m.clock || ''); }

  function checkAlerts(matches) {
    var changed = [];
    matches.forEach(function (m) {
      if (!isFav(m)) return;
      var prev = state.seen[m.id];
      var cur = scoreKey(m);
      if (prev && prev !== cur && m.state === 'in' && prev.split(':')[0] !== cur.split(':')[0]) {
        changed.push(m);
      }
      state.seen[m.id] = cur;
    });
    if (changed.length) {
      S.set('seen', state.seen);
      var m = changed[0];
      var txt = m.home.name + ' ' + m.home.score + ' - ' + m.away.score + ' ' + m.away.name;
      toast('⚽ هدف! ' + txt);
      notify('هدف — ' + m.home.name + ' ضد ' + m.away.name, txt + ' · ' + m.detail);
    }
  }

  function notify(title, body) {
    if (!state.alerts || !('Notification' in window) || Notification.permission !== 'granted') return;
    try { new Notification(title, { body: body, icon: './icon.svg', tag: 'kora' }); } catch (e) {}
  }

  function startPolling(matches) {
    stopPolling();
    var anyLive = matches.some(function (m) { return m.state === 'in'; });
    var soon = matches.some(function (m) {
      return m.state === 'pre' && Math.abs(new Date(m.date) - Date.now()) < 4 * 3600e3;
    });
    if (!anyLive && !soon) return;
    pollTimer = setInterval(function () {
      if (document.hidden) return;
      var old = state.day ? state.day.matches : [];
      var slugs = [];
      old.forEach(function (m) {
        var soon = m.state === 'pre' && Math.abs(new Date(m.date) - Date.now()) < 4 * 3600e3;
        if ((m.state === 'in' || soon) && slugs.indexOf(m.slug) === -1) slugs.push(m.slug);
      });
      if (!slugs.length) return;
      loadDay(state.date, slugs).then(function (fresh) {
        var merged = old.filter(function (m) { return slugs.indexOf(m.slug) === -1; }).concat(fresh);
        merged.sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
        checkAlerts(merged);
        if (state.route.name !== 'matches') return;
        var a = JSON.stringify(old.map(scoreKey)), b = JSON.stringify(merged.map(scoreKey));
        state.day = { date: state.date, matches: merged, at: Date.now() };
        if (a !== b) {
          var y = window.scrollY;
          $app.innerHTML = matchesHTML(merged);
          window.scrollTo(0, y);
        }
      }).catch(function () {});
    }, 30000);
  }

  /* ---------- صفحة الماتش ---------- */
  var STAT_DEFS = [
    ['possessionPct', 'الاستحواذ', '%'],
    ['totalShots', 'التسديدات', ''],
    ['shotsOnTarget', 'تسديدات على المرمى', ''],
    ['wonCorners', 'الركنيات', ''],
    ['offsides', 'التسلل', ''],
    ['foulsCommitted', 'الأخطاء', ''],
    ['yellowCards', 'كروت صفراء', ''],
    ['redCards', 'كروت حمراء', ''],
    ['saves', 'تصديات', ''],
    ['totalPasses', 'التمريرات', ''],
    ['passPct', 'دقة التمرير', '%'],
    ['totalTackles', 'التدخلات', ''],
    ['interceptions', 'اعتراضات', ''],
    ['effectiveClearance', 'إبعاد الكرة', '']
  ];

  function statMap(team) {
    var o = {};
    if (!team || !team.statistics) return o;
    team.statistics.forEach(function (s) { o[s.name] = s; });
    return o;
  }
  function statNum(o, name) {
    var s = o[name];
    if (!s) return null;
    var n = typeof s.value === 'number' ? s.value : parseFloat(s.displayValue);
    if (isNaN(n)) return null;
    if (name === 'passPct' && n <= 1) n = n * 100;
    if (name === 'possessionPct' && n <= 1) n = n * 100;
    return n;
  }
  function fmtNum(n) {
    if (n == null) return '-';
    return (Math.round(n * 10) / 10).toString().replace(/\.0$/, '');
  }

  function buildDetail(slug, id, sum) {
    var comp = (sum.header && sum.header.competitions && sum.header.competitions[0]) || {};
    var cs = comp.competitors || [];
    var home = cs.filter(function (c) { return c.homeAway === 'home'; })[0] || cs[0] || {};
    var away = cs.filter(function (c) { return c.homeAway === 'away'; })[0] || cs[1] || {};
    var st = (comp.status && comp.status.type) || {};
    var bs = (sum.boxscore && sum.boxscore.teams) || [];
    function side(c, box) {
      var t = c.team || {};
      return {
        id: String(t.id || (box && box.team && box.team.id) || ''),
        name: teamName(t.id, t.displayName || (box && box.team && box.team.displayName) || ''),
        score: c.score, winner: !!c.winner, stats: statMap(box)
      };
    }
    var hb = bs.filter(function (b) { return String(b.team && b.team.id) === String(home.team && home.team.id); })[0] || bs[0];
    var ab = bs.filter(function (b) { return String(b.team && b.team.id) === String(away.team && away.team.id); })[0] || bs[1];
    return {
      slug: slug, id: id,
      league: (sum.header && sum.header.league && sum.header.league.name) || LEAGUE_AR[slug] || '',
      leagueAr: LEAGUE_AR[slug] || '',
      date: comp.date || '',
      state: st.state || 'pre', detail: st.shortDetail || st.detail || '',
      venue: (sum.gameInfo && sum.gameInfo.venue && sum.gameInfo.venue.fullName) || '',
      home: side(home, hb), away: side(away, ab),
      keyEvents: sum.keyEvents || [], rosters: sum.rosters || [], commentary: sum.commentary || []
    };
  }

  function detailHeader(m) {
    var st = statusPill({ state: m.state, detail: m.detail, date: m.date, clock: '' });
    var when = m.date ? (fullDateLabel(ymd(new Date(m.date))) + ' · ' + kickoffTime(m.date)) : '';
    function col(t) {
      return '<div class="teamcol">' + imgTag(t.id) + '<div class="nm">' + esc(t.name) + '</div></div>';
    }
    var mid = (m.state === 'pre')
      ? '<div class="bigscore" style="font-size:16px;color:#93a4bf">' + kickoffTime(m.date) + '</div>'
      : '<div class="bigscore">' + esc(m.home.score) + ' - ' + esc(m.away.score) + '</div>';
    return '<div class="mhead">' +
      '<div class="lg">' + esc(m.leagueAr || m.league) + '</div>' +
      '<div class="scoreline">' + col(m.home) + mid + col(m.away) + '</div>' +
      '<div class="mstatus">' + st + '<div style="margin-top:7px">' + esc(when) + '</div>' +
      (m.venue ? '<div style="margin-top:3px;font-size:11.5px">' + esc(m.venue) + '</div>' : '') +
      '</div></div>';
  }

  function statsHTML(m) {
    var rows = STAT_DEFS.map(function (d) {
      var h = statNum(m.home.stats, d[0]), a = statNum(m.away.stats, d[0]);
      if (h == null && a == null) return '';
      h = h || 0; a = a || 0;
      var isPct = (d[0] === 'possessionPct' || d[0] === 'passPct');
      var tot = h + a;
      var hp = isPct ? Math.min(100, Math.max(0, h)) : (tot > 0 ? (h / tot) * 100 : 50);
      var suffix = d[2];
      return '<div class="stat"><div class="lbl"><b>' + fmtNum(h) + suffix + '</b><span>' + esc(d[1]) + '</span><b>' + fmtNum(a) + suffix + '</b></div>' +
        '<div class="bar"><i class="h" style="width:' + hp.toFixed(1) + '%"></i><i class="a" style="width:' + (100 - hp).toFixed(1) + '%"></i></div></div>';
    }).join('');
    if (!rows.trim()) {
      return '<div class="card"><h3>إحصائيات الماتش</h3><p class="note">الإحصائيات بتظهر بعد بداية الماتش.</p></div>';
    }
    return '<div class="card"><h3>إحصائيات الماتش</h3>' +
      '<div class="legend"><span><i class="dot" style="background:var(--green)"></i>' + esc(m.home.name) + '</span>' +
      '<span><i class="dot" style="background:#3b82f6"></i>' + esc(m.away.name) + '</span></div>' + rows + '</div>';
  }

  function goalsOf(m, side) {
    var out = [];
    (m.keyEvents || []).forEach(function (ev) {
      var t = (ev.type && (ev.type.text || ev.type.id)) || '';
      if (!/goal/i.test(t) || /own goal|penalty - missed/i.test(t)) return;
      var team = ev.team && (ev.team.displayName || ev.team.name);
      var isHome = team && m.home.raw && team === m.home.raw;
      var isAway = team && m.away.raw && team === m.away.raw;
      if ((side === 'home' && !isHome) || (side === 'away' && !isAway)) return;
      var who = (ev.participants && ev.participants[0] && ev.participants[0].athlete && ev.participants[0].athlete.displayName) || '';
      out.push({ min: (ev.clock && ev.clock.displayValue) || '', who: who });
    });
    return out;
  }

  function analysisText(m) {
    if (m.state === 'pre') return 'الماتش لسه ما بدأش. أول ما يبدأ هتلاقي هنا تحليل سريع من أرقام الماتش.';
    var h = m.home, a = m.away, hs = h.stats, as = a.stats;
    var parts = [];
    var hp = statNum(hs, 'possessionPct'), ap = statNum(as, 'possessionPct');
    if (hp != null && ap != null) {
      var dom = hp > ap ? h : a, domP = Math.max(hp, ap);
      parts.push('الكرة كانت في ملعب ' + dom.name + ' بنسبة ' + fmtNum(domP) + '%.');
    }
    var hsh = statNum(hs, 'totalShots'), ash = statNum(as, 'totalShots');
    var hot = statNum(hs, 'shotsOnTarget'), aot = statNum(as, 'shotsOnTarget');
    if (hsh != null && ash != null) {
      var lead = hsh > ash ? h : (ash > hsh ? a : null);
      parts.push((lead ? lead.name + ' الأكثر تسديدًا: ' : 'التسديدات متساوية: ') +
        fmtNum(hsh) + ' مقابل ' + fmtNum(ash) +
        ((hot != null && aot != null) ? ' (على المرمى ' + fmtNum(hot) + ' - ' + fmtNum(aot) + ')' : '') + '.');
    }
    var hr = statNum(hs, 'redCards'), ar = statNum(as, 'redCards');
    if ((hr || 0) > 0 || (ar || 0) > 0) {
      if ((hr || 0) > 0) parts.push(h.name + ' لعب بعشرة لاعبين بعد طرد.');
      if ((ar || 0) > 0) parts.push(a.name + ' لعب بعشرة لاعبين بعد طرد.');
    }
    var hg = goalsOf(m, 'home'), ag = goalsOf(m, 'away');
    if (hg.length || ag.length) {
      var all = hg.map(function (g) { return { t: h.name, g: g }; })
        .concat(ag.map(function (g) { return { t: a.name, g: g }; }));
      var last = all[all.length - 1];
      if (last) parts.push('آخر هدف كان لـ' + last.t + (last.g.min ? ' في الدقيقة ' + last.g.min : '') + '.');
    }
    var hPass = statNum(hs, 'passPct'), aPass = statNum(as, 'passPct');
    if (hPass != null && aPass != null && Math.abs(hPass - aPass) >= 5) {
      var bp = hPass > aPass ? h : a;
      parts.push(bp.name + ' أدق في التمرير (' + fmtNum(Math.max(hPass, aPass)) + '% مقابل ' + fmtNum(Math.min(hPass, aPass)) + '%).');
    }
    if (m.state === 'post' && m.detail && m.detail !== 'FT') parts.push('النتيجة النهائية: ' + m.detail + '.');
    return parts.join(' ');
  }

  function evIcon(t) {
    if (/goal/i.test(t)) return '⚽';
    if (/yellow/i.test(t)) return '🟨';
    if (/red/i.test(t)) return '🟥';
    if (/sub/i.test(t)) return '🔁';
    if (/penalty/i.test(t)) return '🎯';
    return '⏱';
  }
  function evArabic(ev, m) {
    var t = (ev.type && (ev.type.text || ev.type.id)) || '';
    var team = ev.team && (ev.team.displayName || ev.team.name);
    var teamAr = team ? team : '';
    if (team && m.home.raw === team) teamAr = m.home.name;
    if (team && m.away.raw === team) teamAr = m.away.name;
    var names = (ev.participants || []).map(function (p) {
      return p.athlete && p.athlete.displayName;
    }).filter(Boolean);
    if (/goal/i.test(t) && !/missed/i.test(t)) {
      return 'هدف' + (names[0] ? ' — ' + names[0] : '') + (teamAr ? ' (' + teamAr + ')' : '');
    }
    if (/yellow/i.test(t)) return 'كارت أصفر' + (names[0] ? ' — ' + names[0] : '') + (teamAr ? ' (' + teamAr + ')' : '');
    if (/red/i.test(t)) return 'كارت أحمر' + (names[0] ? ' — ' + names[0] : '') + (teamAr ? ' (' + teamAr + ')' : '');
    if (/sub/i.test(t)) return 'تبديل' + (teamAr ? ' (' + teamAr + ')' : '') + (names.length ? ': ' + names.join(' / ') : '');
    if (/halftime|half time/i.test(t)) return 'نهاية الشوط الأول';
    if (/start 2nd half/i.test(t)) return 'بداية الشوط التاني';
    if (/kickoff|first half begins/i.test(t)) return 'بداية الماتش';
    if (/end regular time|full time/i.test(t)) return 'نهاية الماتش';
    if (/penalty/i.test(t)) return 'ركلة جزاء' + (names[0] ? ' — ' + names[0] : '');
    return t + (names.length ? ' — ' + names.join(', ') : '');
  }

  function eventsHTML(m) {
    var evs = (m.keyEvents || []).filter(function (ev) {
      var t = (ev.type && (ev.type.text || ev.type.id)) || '';
      return /goal|card|sub|penalty|half|kickoff|full time|end regular/i.test(t);
    });
    if (!evs.length) return '<div class="card"><h3>أحداث الماتش</h3><p class="note">مفيش أحداث لسه.</p></div>';
    var rows = evs.map(function (ev) {
      var t = (ev.type && (ev.type.text || ev.type.id)) || '';
      var min = (ev.clock && ev.clock.displayValue) || '';
      return '<div class="ev"><span class="min">' + esc(min) + '</span><span class="ic">' + evIcon(t) + '</span>' +
        '<span class="tx">' + esc(evArabic(ev, m)) + '</span></div>';
    }).join('');
    return '<div class="card"><h3>أحداث الماتش</h3>' + rows + '</div>';
  }

  function parseFormation(f) {
    var parts = String(f || '').split(/[^0-9]+/).filter(Boolean).map(Number);
    if (parts.length >= 2 && parts.reduce(function (a, b) { return a + b; }, 0) === 10) return parts;
    return null;
  }
  function surname(n) {
    var parts = String(n || '').trim().split(/\s+/);
    return parts.length > 1 ? parts[parts.length - 1] : (parts[0] || '');
  }
  function linesOf(players, formation) {
    var starters = players.filter(function (p) { return p.starter; });
    starters.sort(function (a, b) { return (+a.formationPlace || 99) - (+b.formationPlace || 99); });
    var rows = [starters.slice(0, 1)];
    var rest = starters.slice(1);
    var f = parseFormation(formation);
    if (f) {
      var i = 0;
      f.forEach(function (n) { rows.push(rest.slice(i, i + n)); i += n; });
      if (i < rest.length) rows.push(rest.slice(i));
    } else {
      while (rest.length) rows.push(rest.splice(0, 5));
    }
    return rows.filter(function (r) { return r.length; });
  }
  function playerToken(p, color) {
    var a = p.athlete || {};
    return '<div class="pl"><span class="dot" style="background:' + color + '">' + esc(p.jersey || '') + '</span>' +
      '<span class="pn" style="direction:ltr;unicode-bidi:isolate">' + esc(surname(a.displayName || a.shortName || '')) + '</span></div>';
  }
  function rowHTML(row, color) {
    return '<div class="prow">' + row.map(function (p) { return playerToken(p, color); }).join('') + '</div>';
  }
  function subsHTML(r, color) {
    var subs = (r.roster || []).filter(function (p) { return !p.starter; });
    if (!subs.length) return '';
    var t = r.team || {};
    return '<div class="card"><h3><i class="dot" style="background:' + color + '"></i> ' +
      esc(teamName(t.id, t.displayName)) + ' — البدلاء</h3><div class="subs">' +
      subs.map(function (p) {
        var a = p.athlete || {};
        return '<span class="sub">' + esc(p.jersey || '') + ' · ' + esc(surname(a.displayName || '')) + '</span>';
      }).join('') + '</div></div>';
  }
  function lineupHTML(m) {
    if (!m.rosters || m.rosters.length < 2) {
      return '<div class="card"><h3>التشكيل</h3><p class="note">التشكيل بيتعلن قبل الماتش بنحو ساعة.</p></div>';
    }
    var home = null, away = null;
    m.rosters.forEach(function (r) {
      var tid = String((r.team || {}).id || '');
      if (tid === m.home.id) home = r;
      else if (tid === m.away.id) away = r;
    });
    if (!home) home = m.rosters[0];
    if (!away) away = m.rosters[1];
    if (!home || !away) return '<div class="card"><h3>التشكيل</h3><p class="note">مفيش تشكيل متاح.</p></div>';
    var HC = '#22c55e', AC = '#3b82f6';
    var top = linesOf(away.roster || [], away.formation).map(function (r) { return rowHTML(r, AC); }).join('');
    var bottom = linesOf(home.roster || [], home.formation).slice().reverse().map(function (r) { return rowHTML(r, HC); }).join('');
    return '<div class="card"><h3>التشكيل على الملعب</h3>' +
      '<div class="legend2"><span><i class="dot" style="background:' + HC + '"></i>' + esc(m.home.name) +
      (home.formation ? ' · <span dir="ltr">' + esc(home.formation) + '</span>' : '') + '</span>' +
      '<span><i class="dot" style="background:' + AC + '"></i>' + esc(m.away.name) +
      (away.formation ? ' · <span dir="ltr">' + esc(away.formation) + '</span>' : '') + '</span></div>' +
      '<div class="pitch">' +
      '<div class="pline"></div><div class="pbox pbox-top"></div><div class="pbox pbox-bottom"></div><div class="pcircle"></div>' +
      '<div class="phalf away">' + top + '</div>' +
      '<div class="phalf home">' + bottom + '</div>' +
      '</div>' +
      '<div class="note" style="margin-top:8px">الفرقتين من فوق لتحت: حارس الخصم عند الحد الأعلى، وحارس ' +
      esc(m.home.name) + ' عند الحد الأسفل.</div></div>' +
      subsHTML(home, HC) + subsHTML(away, AC);
  }

  function commentaryHTML(m) {
    var list = (m.commentary || []).slice().reverse().slice(0, 60);
    if (!list.length) return '<div class="card"><h3>التعليق المباشر</h3><p class="note">التعليق بيبدأ مع الماتش.</p></div>';
    var rows = list.map(function (c) {
      var min = (c.time && c.time.displayValue) || '';
      return '<div class="ev"><span class="min">' + esc(min) + '</span><span class="tx">' + esc(c.text || '') + '</span></div>';
    }).join('');
    return '<div class="card"><h3>التعليق المباشر</h3>' +
      '<p class="note" style="margin-top:-4px;margin-bottom:8px">التعليق بالإنجليزي من المصدر.</p>' + rows + '</div>';
  }

  function summaryTabHTML(m) {
    return '<div class="card"><h3>تحليل سريع</h3><p class="note" style="color:#cfdaea;font-size:13px">' +
      esc(analysisText(m)) + '</p></div>' + statsHTML(m) + eventsHTML(m);
  }

  function shareMatch(m) {
    var url = location.href;
    var text = m.home.name + ' ضد ' + m.away.name + ' — كورة لايف';
    if (navigator.share) {
      navigator.share({ title: text, text: text, url: url }).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () { toast('اتنسخ اللينك ✅'); }).catch(function () { toast(url); });
    } else {
      toast(url);
    }
  }

  function detailBodyHTML(m) {
    var tabs = [['summary', 'ملخص'], ['events', 'أحداث'], ['lineup', 'تشكيل'], ['commentary', 'تعليق']];
    var tabbar = '<div class="tabs">' + tabs.map(function (t) {
      return '<button data-mtab="' + t[0] + '" class="' + (state.tab === t[0] ? 'on' : '') + '">' + t[1] + '</button>';
    }).join('') + '</div>';
    var body = '';
    if (state.tab === 'events') body = eventsHTML(m);
    else if (state.tab === 'lineup') body = lineupHTML(m);
    else if (state.tab === 'commentary') body = commentaryHTML(m);
    else body = summaryTabHTML(m);
    var favd = state.favs.some(function (f) { return f.id === m.home.id; });
    return tabbar + body +
      '<div class="card"><div style="display:flex;gap:8px">' +
      '<button class="chip on" id="shareBtn" style="flex:1;padding:9px">📤 شارك الماتش</button>' +
      '<button class="chip' + (favd ? ' on' : '') + '" id="favMatchBtn" style="flex:1;padding:9px">' +
      (favd ? '⭐ متابَع' : '⭐ تابع الفريقين') + '</button></div></div>' +
      adSlot();
  }

  var detailTimer = null;
  function stopDetailPoll() { if (detailTimer) { clearInterval(detailTimer); detailTimer = null; } }

  function loadMatch(slug, id, quiet) {
    if (!quiet) $app.innerHTML = loadingHTML();
    return jget(API + '/' + slug + '/summary?event=' + id, 20000).then(function (sum) {
      var m = buildDetail(slug, id, sum);
      state.detail = m;
      state.detailAt = Date.now();
      if (state.route.name !== 'match') return;
      $app.innerHTML = detailHTML(m);
      stopDetailPoll();
      if (m.state === 'in') {
        detailTimer = setInterval(function () {
          if (document.hidden || state.route.name !== 'match') return;
          loadMatch(slug, id, true).catch(function () {});
        }, 30000);
      }
    });
  }

  function showMatch(slug, id) {
    stopPolling();
    stopDetailPoll();
    if (state.detail && state.detail.id === id && state.detail.slug === slug && Date.now() - state.detailAt < 15000) {
      $app.innerHTML = detailHTML(state.detail);
      return;
    }
    loadMatch(slug, id, false).catch(function () {
      $app.innerHTML = emptyHTML('مش قادر أجيب تفاصيل الماتش', 'جرّب تاني بعد شوية', '📡') +
        '<div style="text-align:center"><a class="chip" href="#/matches">رجوع للماتشات</a></div>';
    });
  }

  function detailHTML(m) {
    return '<a class="back" href="#/matches">→ رجوع للماتشات</a>' + detailHeader(m) + detailBodyHTML(m) +
      '<footer class="about">البيانات من ESPN · كورة لايف</footer>';
  }

  /* ---------- الجداول ---------- */
  function leagueChips(current, attr) {
    return '<div class="chips">' + state.leagues.map(function (slug) {
      return '<button class="chip' + (slug === current ? ' on' : '') + '" ' + attr + '="' + esc(safeSlug(slug)) + '">' +
        esc(LEAGUE_AR[slug] || slug) + '</button>';
    }).join('') + '</div>';
  }

  function getStat(entry, names) {
    var stats = entry.stats || [];
    for (var i = 0; i < names.length; i++) {
      for (var j = 0; j < stats.length; j++) {
        if (stats[j].name === names[i]) {
          var v = stats[j].value != null ? stats[j].value : parseFloat(stats[j].displayValue);
          return isNaN(v) ? null : v;
        }
      }
    }
    return null;
  }

  function standingsTable(entries) {
    var rows = entries.map(function (e, i) {
      var t = e.team || {};
      var rank = getStat(e, ['rank']) || (i + 1);
      var played = getStat(e, ['gamesPlayed']);
      var w = getStat(e, ['wins']);
      var d = getStat(e, ['ties', 'draws']);
      var l = getStat(e, ['losses']);
      var gf = getStat(e, ['pointsFor', 'goalsFor']);
      var ga = getStat(e, ['pointsAgainst', 'goalsAgainst']);
      var gd = getStat(e, ['pointDifferential', 'goalDifference']);
      var pts = getStat(e, ['points']);
      function n(v) { return v == null ? '-' : Math.round(v); }
      return '<tr><td class="pos">' + n(rank) + '</td>' +
        '<td class="team">' + imgTag(String(t.id || '')) + esc(teamName(t.id, t.displayName || t.name)) + '</td>' +
        '<td>' + n(played) + '</td><td>' + n(w) + '</td><td>' + n(d) + '</td><td>' + n(l) + '</td>' +
        '<td>' + n(gf) + '</td><td>' + n(ga) + '</td>' +
        '<td>' + (gd == null ? '-' : (gd > 0 ? '+' + Math.round(gd) : Math.round(gd))) + '</td>' +
        '<td style="font-weight:800">' + n(pts) + '</td></tr>';
    }).join('');
    return '<div class="tblwrap"><table class="tbl"><thead><tr>' +
      '<th>#</th><th style="text-align:right">الفريق</th><th>لعب</th><th>ف</th><th>ت</th><th>خ</th>' +
      '<th>له</th><th>عليه</th><th>+/-</th><th>نقط</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function showTables() {
    stopPolling();
    var slug = state.standingsLeague;
    if (state.leagues.indexOf(slug) === -1) slug = state.leagues[0] || 'eng.1';
    $app.innerHTML = leagueChips(slug, 'data-stleague') + loadingHTML();
    jget(API2 + '/' + slug + '/standings', 300000).then(function (d) {
      if (state.route.name !== 'tables') return;
      var groups = [];
      if (d.children && d.children.length) {
        d.children.forEach(function (ch) {
          if (ch.standings && ch.standings.entries && ch.standings.entries.length) {
            groups.push({ name: ch.name || ch.abbreviation || '', entries: ch.standings.entries });
          }
        });
      } else if (d.standings && d.standings.entries) {
        groups.push({ name: '', entries: d.standings.entries });
      }
      var html = leagueChips(slug, 'data-stleague');
      if (!groups.length) {
        html += emptyHTML('مفيش جدول للبطولة دي', 'البطولات الإقصائية مالهاش جدول نقاط', '📊');
      } else {
        groups.forEach(function (g) {
          var label = groups.length > 1 ? g.name : '';
          html += '<div class="section">' + (label ? '<div class="sec-head"><span class="lg">' + esc(label) + '</span></div>' : '') +
            standingsTable(g.entries) + '</div>';
        });
        html += '<p class="note" style="text-align:center">الجدول من ESPN · بيتحدث كل كام دقيقة</p>' + adSlot();
      }
      $app.innerHTML = html;
    }).catch(function () {
      if (state.route.name !== 'tables') return;
      $app.innerHTML = leagueChips(slug, 'data-stleague') + emptyHTML('مفيش جدول متاح للبطولة دي', 'جرّب بطولة تانية', '📊');
    });
  }

  /* ---------- الهدافين ---------- */
  function fetchLeaderNames(cat, slug) {
    var items = (cat.leaders || []).slice(0, 10);
    return mapLimit(items, 4, function (it) {
      var aRef = it.athlete && it.athlete.$ref ? it.athlete.$ref.replace('http://', 'https://') : null;
      var tRef = it.team && it.team.$ref ? it.team.$ref.replace('http://', 'https://') : null;
      var nameP = aRef ? jget(aRef, 3600000).then(function (a) { return a.displayName || a.fullName || ''; }).catch(function () { return ''; }) : Promise.resolve('');
      var teamP = tRef ? jget(tRef, 3600000).then(function (t) { return { id: String(t.id || ''), name: t.displayName || t.name || '' }; }).catch(function () { return null; }) : Promise.resolve(null);
      return Promise.all([nameP, teamP]).then(function (r) {
        return { name: r[0], team: r[1], value: it.value, dv: it.displayValue };
      });
    });
  }

  function showScorers() {
    stopPolling();
    var slug = state.scorersLeague;
    if (state.leagues.indexOf(slug) === -1) slug = state.leagues[0] || 'eng.1';
    $app.innerHTML = leagueChips(slug, 'data-scleague') + loadingHTML();
    jget(API + '/' + slug + '/scoreboard', 600000).then(function (sb) {
      var year = (sb.season && sb.season.year) ||
        (sb.leagues && sb.leagues[0] && sb.leagues[0].season && sb.leagues[0].season.year) || new Date().getFullYear();
      return jget(CORE + '/leagues/' + slug + '/seasons/' + year + '/types/1/leaders?limit=10', 1800000)
        .then(function (d) {
          var cats = d.categories || [];
          var cat = cats.filter(function (c) { return c.name === 'goalsLeaders'; })[0] ||
            cats.filter(function (c) { return c.name === 'goals'; })[0];
          if (!cat) throw new Error('no goals category');
          return fetchLeaderNames(cat, slug);
        });
    }).then(function (rows) {
      if (state.route.name !== 'scorers') return;
      var html = leagueChips(slug, 'data-scleague');
      rows = rows.filter(function (r) { return r.name; });
      if (!rows.length) {
        html += emptyHTML('مفيش هدافين متاحين للبطولة دي', 'جرّب بطولة دوري تانية', '🎯');
      } else {
        html += '<div class="card"><h3>هدافين ' + esc(LEAGUE_AR[slug] || slug) + '</h3>' +
          rows.map(function (r, i) {
            return '<div class="scorer"><span class="rk">' + (i + 1) + '</span>' +
              '<span class="who">' + esc(r.name) +
              (r.team ? '<small>' + esc(teamName(r.team.id, r.team.name)) + '</small>' : '') + '</span>' +
              '<span class="val">' + Math.round(r.value) + '</span></div>';
          }).join('') + '</div>' +
          '<p class="note" style="text-align:center">ترتيب الهدافين من ESPN · الموسم الحالي</p>' + adSlot();
      }
      $app.innerHTML = html;
    }).catch(function () {
      if (state.route.name !== 'scorers') return;
      $app.innerHTML = leagueChips(slug, 'data-scleague') + emptyHTML('مفيش هدافين متاحين للبطولة دي', 'البطولات الإقصائية أو الموسم الجديد ممكن ميكونش فيه بيانات', '🎯');
    });
  }

  /* ---------- متابعاتي ---------- */
  function showFollow() {
    stopPolling();
    var favs = state.favs;
    var html = '<div class="card"><h3>تنبيهات الأهداف</h3>' +
      '<div class="toggle"><div><div style="font-size:13.5px">نبّهني لما فريق من فرقك يسجل</div>' +
      '<div class="note">التنبيه بيشتغل والتطبيق مفتوح في المتصفح. لو قفلت الصفحة مش هيوصلك.</div></div>' +
      '<button class="switch' + (state.alerts ? ' on' : '') + '" id="alertsToggle"><i></i></button></div></div>';

    html += '<div class="card"><h3>فرقك</h3>';
    if (!favs.length) {
      html += '<p class="note">لسه مضفتش فرق. افتح أي ماتش واضغط «تابع الفريقين»، أو ضيف من هنا بالأسماء اللي في الماتشات.</p>';
    } else {
      html += favs.map(function (f) {
        return '<div class="favteam">' + imgTag(f.id) + '<span class="nm">' + esc(f.name) + '</span>' +
          '<button class="del" data-favdel="' + esc(safeId(f.id)) + '">شيل</button></div>';
      }).join('');
    }
    html += '</div>';

    html += '<div class="card"><h3>البطولات اللي تتابعها</h3>' +
      '<p class="note" style="margin-top:-4px;margin-bottom:6px">اختار البطولات اللي تظهر في الماتشات والجداول.</p>' +
      LEAGUES.map(function (l) {
        var on = state.leagues.indexOf(l.slug) !== -1;
        return '<div class="leagueRow"><span>' + esc(l.ar) + '</span>' +
          '<button class="sw' + (on ? ' on' : '') + '" data-lg="' + esc(safeSlug(l.slug)) + '" aria-pressed="' + (on ? 'true' : 'false') + '">✓</button></div>';
      }).join('') + '</div>';

    html += '<div class="card"><h3>عن التطبيق</h3><p class="note">' +
      'كورة لايف بيعرض مباريات اليوم لحظة بلحظة من بيانات ESPN المجانية: النتيجة، الدقيقة، الأحداث، التشكيل، ' +
      'إحصائيات الماتش (استحواذ، تسديدات، ركنيات، كروت، تمرير، تدخلات)، جداول الدوريات، وترتيب الهدافين.' +
      '<br><br>اللي مش متاح في المصدر المجاني: xG (الأهداف المتوقعة)، التمريرات الحاسمة لكل لاعب، التغطية بالعربي، ' +
      'وتنبيهات وانت مش فاتح التطبيق (دي محتاجة سيرفر مدفوع).' +
      '<br><br>الإعلانات: التطبيق مجهّز بمساحات إعلانات. أول ما تربط حساب إعلانات (زي AdSense) هتظهر لوحدها.' +
      '</p></div>';

    html += '<footer class="about">البيانات من ESPN · كورة لايف · مجاني بالكامل<br>التطبيق مش تابع لأي جهة بث</footer>';
    $app.innerHTML = html;
  }

  function toggleFavTeam(id, name) {
    var i = -1;
    state.favs.forEach(function (f, idx) { if (f.id === id) i = idx; });
    if (i >= 0) state.favs.splice(i, 1);
    else state.favs.push({ id: id, name: name });
    S.set('favs', state.favs);
  }

  function toggleLeague(slug) {
    var i = state.leagues.indexOf(slug);
    if (i >= 0) {
      if (state.leagues.length === 1) { toast('لازم تختار بطولة واحدة على الأقل'); return; }
      state.leagues.splice(i, 1);
    } else {
      state.leagues.push(slug);
    }
    S.set('leagues', state.leagues);
    state.day = null;
    render();
  }

  /* ---------- التشغيل ---------- */
  function renderStrip() {
    var t = todayYmd();
    var days = [shiftYmd(t, -2), shiftYmd(t, -1), t, shiftYmd(t, 1), shiftYmd(t, 2)];
    var html = days.map(function (d) {
      return '<button class="dchip' + (d === state.date ? ' on' : '') + '" data-date="' + d + '">' + dayLabel(d) + '</button>';
    }).join('');
    var val = state.date.slice(0, 4) + '-' + state.date.slice(4, 6) + '-' + state.date.slice(6, 8);
    html += '<label class="dchip' + (days.indexOf(state.date) === -1 ? ' on' : '') + '" style="position:relative">📅' +
      '<input type="date" id="datePick" value="' + val + '"></label>';
    $strip.innerHTML = html;
  }

  function parseHash() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var p = h.split('/');
    if (p[0] === 'm' && p[1] && p[2]) return { name: 'match', slug: p[1], id: p[2] };
    if (p[0] === 'tables') return { name: 'tables' };
    if (p[0] === 'scorers') return { name: 'scorers' };
    if (p[0] === 'follow') return { name: 'follow' };
    return { name: 'matches' };
  }

  function setNav() {
    var name = state.route.name === 'match' ? 'matches' : state.route.name;
    var links = document.querySelectorAll('#tabs a');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle('on', links[i].getAttribute('data-tab') === name);
    }
  }

  function render() {
    state.route = parseHash();
    if (state.route.name !== 'match') stopDetailPoll();
    setNav();
    renderStrip();
    var r = state.route;
    if (r.name === 'matches') showMatches();
    else if (r.name === 'match') showMatch(r.slug, r.id);
    else if (r.name === 'tables') showTables();
    else if (r.name === 'scorers') showScorers();
    else showFollow();
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-date],[data-mtab],#shareBtn,#favMatchBtn,[data-stleague],[data-scleague],[data-favdel],[data-lg],#alertsToggle') : null;
    if (!el) return;
    if (el.hasAttribute('data-date')) {
      state.date = el.getAttribute('data-date');
      state.day = null;
      if (state.route.name !== 'matches') location.hash = '#/matches';
      else render();
      return;
    }
    if (el.hasAttribute('data-mtab')) {
      state.tab = el.getAttribute('data-mtab');
      if (state.detail) $app.innerHTML = detailHTML(state.detail);
      return;
    }
    if (el.id === 'shareBtn') { if (state.detail) shareMatch(state.detail); return; }
    if (el.id === 'favMatchBtn') {
      if (!state.detail) return;
      var hm = state.detail.home, aw = state.detail.away;
      var hasH = state.favs.some(function (f) { return f.id === hm.id; });
      var hasA = state.favs.some(function (f) { return f.id === aw.id; });
      if (hasH && hasA) {
        state.favs = state.favs.filter(function (f) { return f.id !== hm.id && f.id !== aw.id; });
        toast('شلت الفريقين من متابعاتي');
      } else {
        if (!hasH) state.favs.push({ id: hm.id, name: hm.name });
        if (!hasA) state.favs.push({ id: aw.id, name: aw.name });
        toast('اتحفظوا في متابعاتي ⭐');
      }
      S.set('favs', state.favs);
      $app.innerHTML = detailHTML(state.detail);
      return;
    }
    if (el.hasAttribute('data-stleague')) {
      state.standingsLeague = el.getAttribute('data-stleague');
      S.set('standingsLeague', state.standingsLeague);
      showTables();
      return;
    }
    if (el.hasAttribute('data-scleague')) {
      state.scorersLeague = el.getAttribute('data-scleague');
      S.set('scorersLeague', state.scorersLeague);
      showScorers();
      return;
    }
    if (el.hasAttribute('data-favdel')) {
      toggleFavTeam(el.getAttribute('data-favdel'), '');
      showFollow();
      return;
    }
    if (el.hasAttribute('data-lg')) {
      toggleLeague(el.getAttribute('data-lg'));
      return;
    }
    if (el.id === 'alertsToggle') {
      if (!state.alerts) {
        if ('Notification' in window) {
          Notification.requestPermission().then(function (p) {
            state.alerts = true;
            S.set('alerts', true);
            showFollow();
            if (p !== 'granted') toast('التنبيهات جوه التطبيق بس (المتصفح رفض الإذن)');
            else toast('التنبيهات اتفعّلت 🔔');
          });
        } else {
          state.alerts = true; S.set('alerts', true); showFollow();
          toast('التنبيهات جوه التطبيق بس (المتصفح مش بيدعم)');
        }
      } else {
        state.alerts = false;
        S.set('alerts', false);
        showFollow();
      }
      return;
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'datePick' && e.target.value) {
      state.date = e.target.value.replace(/-/g, '');
      state.day = null;
      if (state.route.name !== 'matches') location.hash = '#/matches';
      else render();
    }
  });

  document.getElementById('refreshBtn').addEventListener('click', function () {
    mem.clear();
    state.day = null;
    state.detail = null;
    render();
    toast('بيحدّث…');
  });

  window.addEventListener('hashchange', function () {
    var nr = parseHash();
    if (!(nr.name === 'match' && state.detail && state.detail.id === nr.id)) state.detail = null;
    render();
    window.scrollTo(0, 0);
  });

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && state.route.name === 'matches') {
      if (state.day) state.day = null;
      showMatches();
    }
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  state.date = todayYmd();
  if (!location.hash) location.hash = '#/matches';
  render();
})();
