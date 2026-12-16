/* =========================================================================
   SKILLS RADAR, SHARED FUNCTIONS
   Used by every page. You shouldn't normally need to edit this file.
   ========================================================================= */

const CATEGORY_LABELS = {
  "funding-rules": "Funding rules",
  "levy": "Levy",
  "t-levels": "T-Levels",
  "standard": "Standard"
};

const STATUS_LABELS = {
  "updated": "Updated",
  "upcoming": "Upcoming",
  "in-review": "In review"
};

function daysAgo(d){ return (new Date() - new Date(d)) / 86400000; }
function isFuture(d){ return new Date(d) > new Date(); }
function fmtShort(d){ return new Date(d).toLocaleDateString('en-GB', { day:'numeric', month:'short' }); }
function fmtLong(d){ return new Date(d).toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' }); }
function fmtYear(d){ return new Date(d).getFullYear(); }
function fmtMonthYear(d){ return new Date(d).toLocaleDateString('en-GB', { month:'long', year:'numeric' }); }
/* A standard with no funding band is not free, it has not had one set.
   That happens while a standard is in development, and for units and
   foundation apprenticeships before approval. Printing "£0" reads as free
   and is the more misleading of the two. */
function band(n){
  return (!n || n <= 0) ? '<span class="noband">Not yet set</span>' : money(n);
}

/* Who can actually be funded on this standard, where that is narrower than
   the register lets on.

   The register publishes a band, a level and a status. It does not publish
   eligibility, so a Level 7 record shows a band of £21,000 and says nothing
   about the fact that most of a workforce cannot be funded on it. Only two
   of the seventy Level 7 standards mention the restriction in their change
   text, because it was a policy decision taken against the level rather than
   an edit made to each record.

   A band is a ceiling for an eligible apprentice, not a figure available for
   anyone, and that distinction is worth stating wherever the band is shown.

   Returns null where nothing applies. `short` fits a table cell, `full` is
   for a page with room for it. Add future restrictions here, not at the
   places that display them. */
function fundingCaution(s){
  if(!s) return null;

  /* Called with two shapes. A register record carries the published wording
     in status. A feed item carries a semantic code there instead, such as
     "updated", and keeps the register wording in rawStatus. Read whichever
     is present rather than keeping two copies of this rule. */
  const status = String(s.rawStatus || s.status || '');

  /* A standard nobody can start is not an eligibility question. */
  if(/defunded|retired|withdrawn/i.test(status)) return null;

  /* Same split again: a record calls it changed, a feed item changeText. */
  const changeText = String(s.changed || s.changeText || '');

  if(s.level === 7 || /level 7 age restriction/i.test(changeText)){
    return {
      short: 'Ages 16 to 21',
      label: 'Age restricted',
      full: 'Government funding for new starts at Level 7 was withdrawn for anyone aged 22 or over on 1 January 2026. ' +
            'It remains available for apprentices aged 16 to 21, and for those aged 22 to 24 who are care leavers or hold an Education, Health and Care plan at the start of the apprenticeship. ' +
            'Anyone who started on or before 31 December 2025 stays funded through to completion. ' +
            'The band shown here is the ceiling for an eligible apprentice, not a figure available for everyone.'
    };
  }
  return null;
}

/* A funding band of zero almost always means the register has not published
   one, a standard in development, or a proposal in progress, rather than
   the training being free. Showing "£0" states something untrue, so an
   absent band says so instead. */
function money(n){
  const v = Number(n);
  if(!v && v !== 0) return 'Not set';
  if(v === 0) return 'Not set';
  return '£' + v.toLocaleString('en-GB');
}

/* Where a real zero is meaningful, a cost of nothing, a balance of nothing  to 
   use this instead, so those keep showing £0. */
function money0(n){ return '£' + (Number(n) || 0).toLocaleString('en-GB'); }

/* ---------- Route detection ----------
   Works out which occupational route the person means, by checking their
   words against every route's term list. Longest match wins. */

function detectRoute(query){
  if(!query) return null;
  const q = query.toLowerCase().trim();
  let best = null, bestLen = 0;

  for(const key in ROUTES){
    const r = ROUTES[key];
    const candidates = [r.label.toLowerCase()].concat(r.terms, r.tlevels.map(t => t.toLowerCase()));
    for(const term of candidates){
      const t = term.toLowerCase();
      const hit = (q.includes(t) && t.length > 2) || (t.includes(q) && q.length > 2);
      if(hit && t.length > bestLen){ best = key; bestLen = t.length; }
    }
  }
  return best;
}

function routeText(routeKey){
  if(!routeKey || !ROUTES[routeKey]) return '';
  const r = ROUTES[routeKey];
  return (r.label + ' ' + r.terms.join(' ') + ' ' + r.tlevels.join(' ')).toLowerCase();
}

function matches(item, query, routeKey){
  if(!query) return true;
  if(routeKey && item.route === routeKey) return true;

  const hay = [
    item.title, item.standard || '', item.summary || '',
    CATEGORY_LABELS[item.category] || '', STATUS_LABELS[item.status] || '',
    routeText(item.route)
  ].join(' ').toLowerCase();

  const words = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  if(words.length === 0) return hay.includes(query.toLowerCase());
  return words.some(w => hay.includes(w));
}

/* ---------- Search box with radar loader ----------
   Shows the spinning radar while the person is still typing, then runs
   the callback once they pause. */

function wireSearch(inputId, clearId, radarId, callback){
  const input = document.getElementById(inputId);
  const clear = document.getElementById(clearId);
  const radar = document.getElementById(radarId);
  if(!input) return;

  let timer;

  input.addEventListener('input', () => {
    if(radar) radar.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(() => {
      callback(input.value.trim());
      if(radar) radar.classList.remove('on');
    }, 320);
  });

  if(clear){
    clear.addEventListener('click', () => {
      input.value = '';
      if(radar) radar.classList.remove('on');
      callback('');
      input.focus();
    });
  }
}

/* ---------- Article symbols ----------
   Simple flat illustrations, one per article. Drawn rather than
   photographed so they stay legible small and never look stocky. */

const ART_ICONS = {
  "milburn-review":
    '<line x1="16" y1="7" x2="16" y2="42"/><line x1="32" y1="7" x2="32" y2="42"/>' +
    '<line x1="16" y1="14" x2="32" y2="14" class="fade"/><line x1="16" y1="23" x2="32" y2="23" class="fade"/><line x1="16" y1="33" x2="32" y2="33" class="hg"/>',
  "defunding-16":
    '<rect x="8" y="14" width="30" height="7" rx="1"/><rect x="8" y="25" width="30" height="7" rx="1"/><rect x="8" y="36" width="30" height="7" rx="1" class="fade"/>' +
    '<line x1="4" y1="45" x2="44" y2="10" class="slash"/>',
  "growth-skills-levy":
    '<path d="M14 8h20l-7 12 7 12H14l7-12z" class="hg"/><line x1="12" y1="8" x2="36" y2="8"/><line x1="12" y1="32" x2="36" y2="32"/>' +
    '<circle cx="24" cy="41" r="5" class="fade"/>',
  "level-7":
    '<path d="M24 10 42 18 24 26 6 18z" class="hg"/><path d="M13 22v9c0 3 5 5 11 5s11-2 11-5v-9" fill="none"/><line x1="9" y1="40" x2="39" y2="40" class="slash"/>',
  "english-maths":
    '<rect x="7" y="11" width="15" height="26" rx="1.5"/><rect x="26" y="11" width="15" height="26" rx="1.5" class="fade"/>' +
    '<line x1="10" y1="18" x2="19" y2="18"/><line x1="10" y1="23" x2="19" y2="23"/><line x1="29" y1="18" x2="38" y2="18"/><line x1="33.5" y1="27" x2="33.5" y2="18" class="hg"/>',
  "min-duration":
    '<circle cx="24" cy="24" r="15" fill="none"/><line x1="24" y1="24" x2="24" y2="14"/><line x1="24" y1="24" x2="31" y2="28" class="hg"/><circle cx="24" cy="24" r="2"/>',
  "sme-funding":
    '<rect x="8" y="18" width="14" height="22"/><rect x="26" y="10" width="14" height="30" class="fade"/>' +
    '<path d="M11 30l4 4 8-9" class="tick"/>',
  "units-foundation":
    '<rect x="8" y="28" width="12" height="12" rx="1"/><rect x="22" y="28" width="12" height="12" rx="1"/><rect x="15" y="14" width="12" height="12" rx="1" class="hg"/>',
  "epa-reform":
    '<rect x="12" y="9" width="24" height="32" rx="2" fill="none"/><rect x="19" y="6" width="10" height="6" rx="1"/>' +
    '<path d="M17 21l3 3 6-7" class="tick"/><line x1="17" y1="30" x2="31" y2="30"/><line x1="17" y1="35" x2="27" y2="35" class="fade"/>',
  "tlevel-placements":
    '<rect x="7" y="18" width="34" height="21" rx="2" fill="none"/><path d="M18 18v-4h12v4"/><line x1="7" y1="27" x2="41" y2="27"/><circle cx="24" cy="27" r="2.5" class="hg"/>',
  "admin-assistant":
    '<path d="M7 17h14l3 4h17v20H7z" fill="none"/><line x1="7" y1="27" x2="41" y2="27" class="fade"/><circle cx="34" cy="34" r="3" class="hg"/>',
  "low-carbon-heating":
    '<rect x="9" y="14" width="20" height="22" rx="2" fill="none"/><line x1="13" y1="20" x2="25" y2="20"/><line x1="13" y1="25" x2="25" y2="25"/><line x1="13" y1="30" x2="25" y2="30" class="fade"/>' +
    '<path d="M37 16c5 5 5 11 0 14-5-3-5-9 0-14z" class="hg"/>',
  "rules-2627":
    '<rect x="8" y="30" width="32" height="8" rx="1"/><rect x="10" y="20" width="28" height="8" rx="1" class="fade"/><rect x="12" y="10" width="24" height="8" rx="1" class="hg"/>',
  "foundation-year":
    '<line x1="24" y1="10" x2="24" y2="41"/><path d="M24 14h14l-4 5 4 5H24z" class="hg"/><path d="M24 28H10l4 4-4 4h14z" class="fade"/>',
  "apprentices-public-projects":
    '<rect x="8" y="26" width="9" height="15"/><rect x="20" y="18" width="9" height="23" class="hg"/><rect x="32" y="30" width="9" height="11" class="fade"/>' +
    '<path d="M6 12h36" /><path d="M24 7l4 5h-8z" class="hg"/>',
  "budget-2026":
    '<rect x="8" y="16" width="32" height="24" rx="2" fill="none"/><line x1="8" y1="23" x2="40" y2="23"/><path d="M18 12h12v4H18z" class="hg"/>' +
    '<line x1="15" y1="31" x2="33" y2="31" class="fade"/><line x1="15" y1="36" x2="26" y2="36" class="fade"/>',
  "v-levels":
    '<path d="M10 11l8 26 8-26" fill="none" class="hg"/><rect x="29" y="11" width="9" height="26" rx="1.5" class="fade"/>' +
    '<line x1="8" y1="42" x2="40" y2="42"/>',
  "t-level-roadmap":
    '<path d="M8 38h10l6-13h8l6-13h6" fill="none" class="hg"/><circle cx="18" cy="38" r="2.5"/><circle cx="30" cy="25" r="2.5" class="fade"/><circle cx="42" cy="12" r="2.5" class="fade"/>',
  "level-2-certificates":
    '<rect x="7" y="14" width="15" height="11" rx="1.5" class="hg"/><rect x="26" y="14" width="15" height="22" rx="1.5" fill="none"/>' +
    '<line x1="29" y1="21" x2="38" y2="21" class="fade"/><line x1="29" y1="27" x2="38" y2="27" class="fade"/><line x1="7" y1="31" x2="22" y2="31" class="fade"/>',
  "legacy-defunding":
    '<rect x="9" y="10" width="13" height="28" rx="1.5"/><rect x="26" y="10" width="13" height="28" rx="1.5" class="fade"/>' +
    '<line x1="5" y1="41" x2="27" y2="7" class="slash"/>',
  "mayoral-brokerage":
    '<circle cx="12" cy="24" r="5"/><circle cx="36" cy="24" r="5" class="fade"/><path d="M17 24h14" class="hg"/>' +
    '<path d="M24 13v-4M24 39v-4" class="fade"/>',
  "jobs-plans":
    '<circle cx="14" cy="16" r="5"/><circle cx="30" cy="16" r="5" class="fade"/><circle cx="22" cy="33" r="5" class="hg"/>' +
    '<path d="M8 41h32" /><path d="M14 21v6h16v-6" fill="none" class="fade"/>',
  "assessment-reform-slips":
    '<circle cx="22" cy="24" r="14" fill="none"/><line x1="22" y1="24" x2="22" y2="15"/><line x1="22" y1="24" x2="29" y2="28" class="hg"/>' +
    '<path d="M36 34l6 6M42 34l-6 6" class="slash"/>',
  "youth-jobs-grant":
    '<rect x="7" y="14" width="20" height="14" rx="1.5" class="hg"/><rect x="19" y="22" width="20" height="14" rx="1.5" fill="none"/>' +
    '<line x1="11" y1="21" x2="23" y2="21" class="fade"/><line x1="23" y1="29" x2="35" y2="29" class="fade"/>',
  "starts-data-2526":
    '<line x1="8" y1="40" x2="42" y2="40"/><rect x="11" y="26" width="7" height="14"/><rect x="21" y="18" width="7" height="22" class="hg"/>' +
    '<rect x="31" y="30" width="7" height="10" class="fade"/><path d="M11 14l10 6 10-10" fill="none" class="slash"/>'
};

function artIcon(id){
  const body = ART_ICONS[id] || '<circle cx="24" cy="24" r="13" fill="none"/><line x1="24" y1="17" x2="24" y2="26"/><circle cx="24" cy="31" r="1.6"/>';
  return '<svg class="sym" viewBox="0 0 48 48" aria-hidden="true">' + body + '</svg>';
}

/* =========================================================================
   DERIVED UPDATES
   Every standard carrying a recorded change is a real change, so the feed
   should show it. This turns those register entries into feed items and
   merges them with the hand-written UPDATES above.
   ========================================================================= */

function deriveUpdates(){
  return STANDARDS
    .filter(s => s.changed && s.changed.trim() !== '')
    .map(s => {
      const defunded = /Defunded/i.test(s.status);
      const dev = /development|paused|retirement|notice/i.test(s.status);

      let status = 'updated';
      /* Defunding used to force "upcoming" whatever the date, so the
         September withdrawals were still listed as coming up weeks after
         they had taken effect. Upcoming means the date is ahead of today,
         for every kind of change. */
      if(isFuture(s.since)) status = 'upcoming';
      else if(dev) status = 'in-review';

      let urgency = 'low';
      if(defunded) urgency = 'high';
      else if(/funding band|age restriction|retired|replaces/i.test(s.changed)) urgency = 'medium';

      const dur = s.months === 0 ? 'delivered as a unit' : s.months + ' months';
      const summary = s.changed + '. Level ' + s.level + ', ' + dur +
        ', maximum funding ' + money(s.funding) + '.' +
        (/pending|waiting/i.test(s.epa || '') ? ' No assessment organisation assigned yet.' : '');

      return {
        date: s.since,
        title: 'L' + s.level + ' ' + s.name,
        short: shortLine(s, defunded, dev),
        level: s.level,
        months: s.months,
        funding: s.funding,
        epa: s.epa,
        code: s.code,
        category: 'standard',
        route: s.route,
        standard: s.name + (s.code ? ', Level ' + s.level + ' (' + s.code + ')' : ', Level ' + s.level),
        article: articleForStandard(s, defunded, dev),
        status: status,
        urgency: urgency,
        pinned: false,
        derived: true,
        changeText: s.changed,
        rawStatus: s.status,
        dated: !!s.approved,     // true once an import has stamped both dates
        summary: summary,
        url: standardURL(s)
      };
    });
}

/* A very short status line for the board, one glanceable phrase, no more. */
/* One line saying what actually moved, with the number in it. "Duration
   changed" tells you nothing; "Cut from 18 to 12 months" tells you whether
   to care. Pulls the specifics out of the recorded change text. */
function shortLine(s, defunded, dev){
  const c = String(s.changed || '');

  if(defunded) return 'Funding withdrawn, no new starts after 1 September 2026';

  // Funding band, with the direction and the numbers
  const band = c.match(/funding band changed from £([\d,]+) to £([\d,]+)/i);
  if(band){
    const from = parseInt(band[1].replace(/,/g,''), 10);
    const to   = parseInt(band[2].replace(/,/g,''), 10);
    const pct  = from ? Math.round(((to - from) / from) * 100) : 0;
    return (to > from ? 'Band up ' : 'Band down ') + money(from) + ' to ' + money(to) +
           (Math.abs(pct) >= 5 ? ' (' + (pct > 0 ? '+' : '') + pct + '%)' : '');
  }
  if(/funding band/i.test(c)) return 'Funding band now ' + money(s.funding);

  // Duration
  const dur = c.match(/duration changed from (\d+) to (\d+) months/i);
  if(dur){
    const from = +dur[1], to = +dur[2];
    return (to < from ? 'Cut from ' : 'Extended from ') + from + ' to ' + to + ' months';
  }
  if(/duration changed/i.test(c)) return 'Now ' + s.months + ' months';

  // Level
  const lvl = c.match(/level changed from (\d+) to (\d+)/i);
  if(lvl) return 'Moved from Level ' + lvl[1] + ' to Level ' + lvl[2];

  if(/age restriction/i.test(c))       return 'Now restricted to ages 16 to 24';
  if(/assessment plan/i.test(c))       return 'Assessment plan revised';
  if(/ksb|knowledge, skills/i.test(c)) return 'KSBs revised';

  if(dev){
    if(/retirement/i.test(s.status))   return 'Retirement consultation open, respond while you can';
    if(/paused/i.test(s.status))       return 'Paused, no new starts until it lifts';
    if(/funding/i.test(c))             return 'Funding band under review';
    if(/notice period/i.test(s.status + c)) return 'Notice period, current version closing to new starts';
    return 'Version ' + s.version + ' in development, current one still open';
  }

  if(/replaces/i.test(c))              return 'Replaces a retired standard';
  if(/new unit/i.test(c))              return 'New unit, ' + money(s.funding) + ', no full apprenticeship needed';
  if(/new foundation/i.test(c))        return 'New foundation apprenticeship, ' + (s.months || 8) + ' months at ' + money(s.funding);
  if(/new standard|newly approved|new on the register/i.test(c)) return 'Newly approved at ' + money(s.funding);

  if(/waiting|pending/i.test(s.epa || '')) return 'Version ' + s.version + ', but no assessment organisation yet';

  // Version, with what came before it where we know
  const ver = c.match(/version ([\d.]+) retired/i);
  if(ver) return 'Version ' + ver[1] + ' to ' + s.version;
  return 'Now version ' + s.version;
}

/* =========================================================================
   PENDING SWITCHOVERS

   The register publishes the next version of a standard as its own record
   before it takes effect, and the sync job records the delta on the standard
   as "pending", with the date it applies from. Those are the only changes
   anyone gets advance warning of, so each one becomes its own dated item and
   lands in the feed ahead of time rather than on the morning it bites.

   A past date is not shown. The sync stops writing one once the date passes,
   but the file can be a week behind the calendar, so the date is checked here
   too rather than trusted.
   ========================================================================= */

function derivePending(){
  return STANDARDS
    .filter(s => s.pending && s.pendingFrom && isFuture(s.pendingFrom))
    .map(s => {
      const dur = s.months === 0 ? 'delivered as a unit' : s.months + ' months';
      const noBand = /not yet agreed/i.test(s.pending);

      /* A band nobody has agreed yet is the one to chase, because the figure
         can land after planning is done. A band moving by a fifth or more is
         next. Duration and level belong here too: duration decides how long
         the same money has to stretch, and level decides whether the age
         restriction on level 7 applies at all. A revised assessment plan on
         its own is real but it is not a planning problem, so it stays low. */
      let urgency = 'low';
      if(noBand) urgency = 'medium';
      else if(pendingSwing(s.pending) >= 20) urgency = 'medium';
      else if(/duration (rising|falling)|level moving/i.test(s.pending)) urgency = 'medium';

      return {
        date: s.pendingFrom,
        title: 'L' + s.level + ' ' + s.name,
        short: pendingShort(s),
        level: s.level,
        months: s.months,
        funding: s.funding,
        epa: s.epa,
        code: s.code,
        category: 'standard',
        route: s.route,
        standard: s.name + (s.code ? ', Level ' + s.level + ' (' + s.code + ')' : ', Level ' + s.level),
        article: s.article || (/funding band/i.test(s.pending) ? 'funding-bands' : 'standards-in-review'),
        status: 'upcoming',
        urgency: urgency,
        pinned: false,
        derived: true,
        pending: true,
        changeText: s.pending,
        rawStatus: s.status,
        summary: s.pending + ', from ' + fmtLong(s.pendingFrom) + '. Currently level ' + s.level +
          ', ' + dur + ', maximum funding ' + money(s.funding) + '. A start before that date sits on ' +
          'the current version and its assessment plan, and cannot be moved onto the new one.',
        url: standardURL(s)
      };
    });
}

/* How far a pending band move goes, as a percentage, or 0 when the pending
   note is not about money. Used only to decide whether it needs attention. */
function pendingSwing(text){
  const m = String(text || '').match(/funding band (?:rising|falling) from £([\d,]+) to £([\d,]+)/i);
  if(!m) return 0;
  const from = parseInt(m[1].replace(/,/g, ''), 10);
  const to   = parseInt(m[2].replace(/,/g, ''), 10);
  if(!from) return 0;
  return Math.abs(Math.round(((to - from) / from) * 100));
}

/* One glanceable line, same job as shortLine but for a change that has not
   happened yet, so it always carries the date it applies from. */
function pendingShort(s){
  const c = String(s.pending || '');
  const on = ' from ' + fmtShort(s.pendingFrom);

  const band = c.match(/funding band (rising|falling) from £([\d,]+) to £([\d,]+)/i);
  if(band){
    const from = parseInt(band[2].replace(/,/g, ''), 10);
    const to   = parseInt(band[3].replace(/,/g, ''), 10);
    const pct  = from ? Math.round(((to - from) / from) * 100) : 0;
    return (to > from ? 'Band up ' : 'Band down ') + money(from) + ' to ' + money(to) +
           (Math.abs(pct) >= 5 ? ' (' + (pct > 0 ? '+' : '') + pct + '%)' : '') + on;
  }

  if(/not yet agreed/i.test(c)) return 'New version' + on + ', funding band not agreed yet';

  const dur = c.match(/duration (rising|falling) from (\d+) to (\d+) months/i);
  if(dur) return (dur[1].toLowerCase() === 'falling' ? 'Cut from ' : 'Extended from ') +
                 dur[2] + ' to ' + dur[3] + ' months' + on;

  const lvl = c.match(/level moving from (\d+) to (\d+)/i);
  if(lvl) return 'Moving from Level ' + lvl[1] + ' to Level ' + lvl[2] + on;

  return 'New version for new starts' + on + ', revised assessment plan';
}

/* Trim a summary down to its first clause, for the board cards. */
function firstClause(text, max){
  max = max || 76;
  const stop = text.search(/[.;]\s/);
  let out = stop > 12 ? text.slice(0, stop) : text;
  if(out.length > max) out = out.slice(0, max).replace(/\s+\S*$/, '') + '…';
  return out;
}

/* Skills England does not publish a stable per-standard permalink, so this
   opens their register pre-filtered by the standard's name or code. */
/* The register has a page per standard, addressed by its reference:
     https://skillsengland.education.gov.uk/apprenticeships/st0070
   and a page per version:
     https://skillsengland.education.gov.uk/apprenticeships/st0070-v1-0

   This used to produce a keyword search instead, which landed people on a
   results list and made them find the standard themselves. Where we hold a
   reference we now link to the standard, and where we hold a version too we
   link to that exact version, which matters because the funding rules that
   apply to an apprentice are those of the version they started on.

   Without a reference there is nothing to address, so the search is the
   honest fallback. */
const REGISTER = 'https://skillsengland.education.gov.uk/apprenticeships/';

function standardURL(s, exact){
  if(!s) return REGISTER;

  const code = String(s.code || '').trim().toLowerCase();
  if(!/^st\d{4,}$/.test(code)){
    return REGISTER + '?keywords=' + encodeURIComponent(s.code || s.name || '');
  }

  /* A version of "1.1" addresses as "-v1-1". Only used when asked for, since
     a version page is right for an apprentice on programme and the plain
     standard page is right for someone looking it up. */
  if(exact && s.version){
    const v = String(s.version).trim().replace(/\./g, '-');
    if(/^\d+(-\d+)?$/.test(v)){
      return REGISTER + code + '-v' + (v.indexOf('-') > -1 ? v : v + '-0');
    }
  }
  return REGISTER + code;
}

/* The exact version an apprentice started on. */
function standardVersionURL(s){ return standardURL(s, true); }

/* The full feed: hand-written policy updates plus every recorded register
   change, with the curated version winning if both cover the same standard. */
/* Everything, including changes too old for the feed. The standards page
   and search use this so an older change is still findable. */
function allUpdatesUnfiltered(){
  const curated = UPDATES.slice();
  const seen = new Set(curated.map(u => (u.standard || '').split(',')[0].trim()).filter(Boolean));
  const derived = deriveUpdates().filter(d => !seen.has(d.standard.split(',')[0].trim()));
  /* Pending items go last. A hand-written update on the same standard still
     wins, and anything looking up one item per article keeps finding the same
     one it found before these existed. */
  const pending = derivePending().filter(d => !seen.has(d.standard.split(',')[0].trim()));
  return curated.concat(derived, pending);
}

/* A stored status can go stale, an item written as "upcoming" months ago
   is not upcoming once its date has passed. The date is the truth, so it is
   recomputed on read rather than trusted. */
function placeByDate(u){
  if(!u.date) return u;
  const ahead = isFuture(u.date);
  if(ahead && u.status !== 'in-review') return Object.assign({}, u, { status: 'upcoming' });
  if(!ahead && u.status === 'upcoming')  return Object.assign({}, u, { status: 'updated' });
  return u;
}

/* Anything that takes effect today. Worth surfacing on the day: a change
   that came into force this morning is the one thing a visitor most needs to
   see, and by tomorrow it is just another recent item. */
function liveToday(){
  const today = new Date().toISOString().slice(0, 10);
  return allUpdatesUnfiltered().filter(u => u.date === today);
}

/* What the feed shows: changes still current, and anything still ahead. */
function allUpdates(){
  return allUpdatesUnfiltered()
    .filter(u => u.pinned || feedPlacement(u.date) !== 'background')
    .map(placeByDate);
}

/* Everything older than the window, still real, still searchable, just not
   competing for attention in the feed. */
function backgroundUpdates(){
  return allUpdatesUnfiltered().filter(u => !u.pinned && feedPlacement(u.date) === 'background');
}

/* =========================================================================
   ARTICLE ROUTING
   Every derived feed item points at an article. Where dozens of standards
   moved for the same reason they share a grouped piece rather than each
   getting a thin one of their own.
   ========================================================================= */

const ROUTE_ARTICLES = {
  "health-science":              "route-health-science",
  "digital":                     "route-digital",
  "engineering-manufacturing":   "route-engineering",
  "construction":                "route-construction",
  "creative-design":             "route-creative",
  "legal-finance-accounting":    "route-legal-finance",
  "transport-logistics":         "route-transport",
  "education-early-years":       "route-education",
  "protective-services":         "route-protective-care",
  "care-services":               "route-protective-care",
  "agriculture":                 "route-agriculture",
  "business-administration":     "route-business-admin",
  "catering-hospitality":        "route-hospitality-retail",
  "sales-marketing-procurement": "route-hospitality-retail",
  "hair-beauty":                 "route-creative"
};

function articleFor(s, defunded, dev){
  if(s.article) return s.article;                                   // explicit wins
  if(defunded)  return 'defunding-16';
  if(/funding band/i.test(s.changed)) return 'funding-bands';
  if(/new unit|new foundation/i.test(s.changed)) return 'units-foundation';
  if(dev) return 'standards-in-review';
  if(/waiting|pending/i.test(s.epa || '')) return 'no-epa';
  return ROUTE_ARTICLES[s.route] || 'standards-in-review';
}

/* =========================================================================
   DEFUNDING, APPLIED OVER THE REGISTER

   Runs once when the page loads, before anything reads STANDARDS. The
   register CSV does not carry defunding, so an import will have reset these
   to "Approved", this puts them back, every time, without anyone having to
   remember.
   ========================================================================= */

(function applyDefunding(){
  if(typeof DEFUNDED_STANDARDS === 'undefined' || typeof STANDARDS === 'undefined') return;

  const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  let applied = 0, missing = [];

  DEFUNDED_STANDARDS.forEach(d => {
    const want = norm(d.name);

    /* Match on name at the right level. The register sometimes carries a
       qualifier the announcement does not, "Chartered Manager (degree)"  to 
       so a standard whose name starts with the announced one counts. */
    const hits = STANDARDS.filter(s =>
      s.level === d.level && (norm(s.name) === want || norm(s.name).indexOf(want) === 0));

    if(!hits.length){ missing.push('L' + d.level + ' ' + d.name); return; }

    hits.forEach(s => {
      s.status = 'Defunded from Sept 2026';
      if(!/withdrawn/i.test(s.changed || '')) s.changed = DEFUNDED_NOTE;
      s.since = DEFUNDED_FROM;
      if(!s.article) s.article = 'defunding-16';
      applied++;
    });
  });

  if(missing.length){
    console.warn('Defunded standards not found on the register: ' + missing.join(', ') +
      '. Check the names in defunded.js against the register, they may have been renamed.');
  }
})();

/* =========================================================================
   WHERE A CHANGE SITS

   One rule, applied to the date of the change itself:

     dated ahead of today   -> upcoming, and stays there until the date passes
     within the last 9 months -> recent, shown in the feed
     older than that        -> background: still on the standard, still
                               searchable, still shown when someone looks the
                               standard up. Just not in the feed.

   Nothing is ever deleted. The feed is a view of what is current; the
   register keeps everything.
   ========================================================================= */

const FEED_MONTHS = 12;
const FEED_DAYS = FEED_MONTHS * 30.44;   // mean month length, so 12 means a year

/* Where a change sits, decided only by its date against today.

   Nothing is stored about which column an item belongs in, and nothing is
   cached: daysAgo reads the clock on every call, so an item dated 1 March
   is upcoming until 1 March and recent from the moment the page is opened on
   the day. It needs no weekly job to move things along, and it cannot drift
   out of step with a stale status written months ago. */
function feedPlacement(date){
  if(!date) return 'background';
  const age = daysAgo(date);          // negative means the date is ahead of today
  if(isNaN(age)) return 'background';
  if(age < 0) return 'upcoming';
  return age <= FEED_DAYS ? 'recent' : 'background';
}

/* =========================================================================
   WHAT CHANGED, a two or three word label

   The "changed" text is a sentence. This reduces it to something you can
   read at a glance in a list, so you can scan a column of forty items and
   see which ones are money, which are paperwork, and which are fatal.
   ========================================================================= */

function changeTag(text, status){
  const t = String(text || '').toLowerCase();
  const s = String(status || '').toLowerCase();

  if(/defunded/.test(s) || /funding withdrawn/.test(t))     return { label:'Funding withdrawn', tone:'stop' };
  // "version 1.1 retired; 1.2 current" is a new version, not a retirement
  if(/version .* retired|retired.*current|now current/.test(t)) return { label:'New version', tone:'info' };
  if(/retirement consultation/.test(t + ' ' + s))           return { label:'Retirement consultation', tone:'stop' };
  if(/^retired|standard retired|retired standard/.test(t) || /^retired/.test(s))
                                                            return { label:'Retired', tone:'stop' };
  if(/paused/.test(t + ' ' + s))                            return { label:'Paused for starts', tone:'stop' };

  if(/funding band/.test(t)){
    const nums = t.match(/£([\d,]+)/g);
    if(nums && nums.length >= 2){
      const from = parseInt(nums[0].replace(/[£,]/g,''), 10);
      const to   = parseInt(nums[1].replace(/[£,]/g,''), 10);
      if(to > from) return { label:'Funding band increased', tone:'money' };
      if(to < from) return { label:'Funding band reduced',   tone:'money' };
    }
    return { label:'Funding band changed', tone:'money' };
  }

  if(/age restriction/.test(t))                             return { label:'Age restriction added', tone:'warn' };
  if(/duration changed/.test(t))                            return { label:'Duration changed', tone:'warn' };
  if(/level changed/.test(t))                               return { label:'Level changed', tone:'warn' };
  if(/assessment plan/.test(t))                             return { label:'Assessment plan revised', tone:'warn' };
  if(/ksb|knowledge, skills/.test(t))                       return { label:'KSBs revised', tone:'warn' };
  if(/replaces|replaced by/.test(t))                        return { label:'Replaced', tone:'warn' };

  if(/new standard|new unit|new foundation|newly approved|new on the register/.test(t))
                                                            return { label:'Newly approved', tone:'new' };
  if(/development|in revision|notice period/.test(t + ' ' + s))
                                                            return { label:'In revision', tone:'info' };
  if(/waiting|no assessment organisation/.test(t))          return { label:'Awaiting assessor', tone:'warn' };
  if(/version/.test(t))                                     return { label:'New version', tone:'info' };
  if(/status changed/.test(t))                              return { label:'Status changed', tone:'info' };

  return { label:'Updated', tone:'info' };
}

function changeTagHTML(text, status){
  const t = changeTag(text, status);
  return '<span class="ctag ' + t.tone + '">' + t.label + '</span>';
}

/* Hand-written updates carry their own label, because guessing from prose
   misfires, a summary mentioning assessment plans is not necessarily a
   change to one. Derived items fall back to reading the change text. */
function itemTagHTML(item){
  if(item.tag) return '<span class="ctag ' + item.tag.tone + '">' + item.tag.label + '</span>';
  if(item.derived) return changeTagHTML(item.changeText, item.rawStatus);
  return changeTagHTML(item.title + '. ' + item.summary, item.status);
}

/* =========================================================================
   SEARCH RANKING

   A boolean "does this contain the word" test returns the right set but in
   the wrong order, typing "project manager" put Level 6 Project Manager
   somewhere past forty near-misses. This scores every hit so the closest
   match is first.
   ========================================================================= */

function scoreMatch(query, fields){
  const q = String(query || '').toLowerCase().trim();
  if(!q) return 0;

  const name  = String(fields.name  || '').toLowerCase();
  const code  = String(fields.code  || '').toLowerCase();
  const extra = String(fields.extra || '').toLowerCase();

  // Options and pathways sit inside a standard, searching "mechatronics"
  // should find the standard that contains it, ranked below a standard of
  // that name but well above a loose word match in a description.
  const opts = (fields.options || []).map(o => String(o).toLowerCase());

  const words = q.split(/\s+/).filter(w => w.length > 1);
  let score = 0;

  // exact and near-exact beat everything
  if(code && code === q)            score += 1000;
  if(name === q)                    score += 900;
  if(name.replace(/[^a-z0-9]/g,'') === q.replace(/[^a-z0-9]/g,'')) score += 850;

  // the name starts with what you typed
  if(name.startsWith(q))            score += 600;

  // a word in the name starts with what you typed
  if(new RegExp('\\b' + escapeRe(q)).test(name)) score += 400;

  // the phrase appears anywhere in the name
  if(name.includes(q))              score += 250;

  // every word you typed appears in the name, in order
  if(words.length > 1){
    let pos = 0, ordered = true;
    for(const w of words){
      const at = name.indexOf(w, pos);
      if(at < 0){ ordered = false; break; }
      pos = at + w.length;
    }
    if(ordered) score += 300;
  }

  // each word present in the name
  words.forEach(w => {
    if(new RegExp('\\b' + escapeRe(w)).test(name)) score += 90;
    else if(name.includes(w)) score += 55;
  });

  // partial code match, e.g. typing "1472"
  if(code && q.length > 2 && code.includes(q)) score += 300;

  // an option or pathway within the standard
  opts.forEach(o => {
    if(o === q) score += 500;
    else if(o.startsWith(q)) score += 320;
    else if(o.includes(q)) score += 200;
    else if(words.some(w => o.includes(w))) score += 70;
  });

  // a typical job title from the occupational maps. Someone searching
  // "welder" should find the standard whose occupation lists that title,
  // ranked below a standard actually called Welder.
  (fields.jobTitles || []).forEach(t => {
    const j = String(t).toLowerCase();
    if(j === q) score += 450;
    else if(j.startsWith(q)) score += 280;
    else if(j.includes(q)) score += 180;
    else if(words.some(w => new RegExp('\\b' + escapeRe(w)).test(j))) score += 60;
  });

  // route, status and description are weak signals, not strong ones
  words.forEach(w => { if(extra.includes(w)) score += 8; });

  // shorter names win ties: "Project Manager" over "Project Manager (Degree)"
  if(score > 0) score += Math.max(0, 40 - name.length) / 4;

  return score;
}

function escapeRe(s){ return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

/* Rank a list by relevance, keeping only real hits. */
function rankBySearch(list, query, getFields){
  if(!query) return list;
  return list
    .map(item => ({ item: item, score: scoreMatch(query, getFields(item)) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(x => x.item);
}

/* =========================================================================
   COMPILED ARTICLES

   The written articles cover policy. They cannot cover every standard, but
   a defunding, a withdrawal, a funding band move or a pause is significant
   enough that it deserves its own page rather than being folded into a route
   round-up.

   These are compiled from the register, not written. Every fact in them
   comes from the standard's own record. They are labelled as compiled on the
   articles page so nobody mistakes them for analysis.
   ========================================================================= */

/* =========================================================================
   PAGE ADDRESSES FOR COMPILED STANDARDS

   A standard can sit on the register more than once. An earlier version
   stays open for starts while a newer one takes new recruits, so both have
   their own date, their own version and their own recorded change, and both
   earn an article.

   The address used to come from the code alone, so two versions of ST0229
   both produced std-ST0229 and the build wrote two pages to one filename.
   Whichever was written last survived and the other was simply gone, which
   is why the sitemap carried the same address twice and the earlier
   version's analysis could not be reached.

   Now the current version keeps the clean address, so every link already
   out in the world still lands where it did, and earlier versions carry
   their version number.
   ========================================================================= */

let STD_IDS = null, STD_IDS_FROM = null;

function stdIdBase(s){
  return 'std-' + (s.code || String(s.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'));
}

/* Sortable version number, so 1.2 beats 1.1 and 2.0 beats both. */
function versionRank(v){
  const m = String(v == null ? '' : v).match(/(\d+)(?:[.\-_](\d+))?/);
  if(!m) return -1;
  return parseInt(m[1], 10) * 1000 + parseInt(m[2] || '0', 10);
}

function buildStdIds(){
  const ids = new Map(), groups = new Map(), taken = new Set();

  /* Only standards that earn an article need an address, so the clean one
     goes to the newest version that actually has a page. */
  STANDARDS.forEach(s => {
    if(!significance(s)) return;
    const base = stdIdBase(s);
    if(!groups.has(base)) groups.set(base, []);
    groups.get(base).push(s);
  });

  groups.forEach((list, base) => {
    const ranked = list.slice().sort((a, b) => {
      const d = versionRank(b.version) - versionRank(a.version);
      if(d) return d;
      return new Date(b.since || 0) - new Date(a.since || 0);
    });

    ranked.forEach((s, n) => {
      let id = base;
      if(n > 0){
        const v = String(s.version == null ? '' : s.version)
          .trim().replace(/[^0-9]+/g, '-').replace(/^-+|-+$/g, '');
        id = base + (v ? '-v' + v : '-' + (n + 1));
      }
      /* Same code and same version twice should not happen, but if an
         import ever produces it, keep the addresses apart rather than
         losing a page all over again. */
      let unique = id, n2 = 2;
      while(taken.has(unique)) unique = id + '-' + (n2++);
      taken.add(unique);
      ids.set(s, unique);
    });
  });

  return ids;
}

/* Rebuilt whenever the register is replaced, which an import does. */
function stdArticleId(s){
  if(!s) return '';
  if(STD_IDS === null || STD_IDS_FROM !== STANDARDS){
    STD_IDS_FROM = STANDARDS;
    STD_IDS = buildStdIds();
  }
  return STD_IDS.get(s) || stdIdBase(s);
}

/* Which changes are significant enough to warrant their own article. */
function significance(s){
  if(!s.changed) return null;
  const c = s.changed.toLowerCase(), st = (s.status || '').toLowerCase();

  if(/defunded/.test(st) || /funding withdrawn/.test(c))  return 'defunded';
  if(/retirement consultation/.test(c + st))              return 'retiring';
  if(/^retired|standard retired/.test(c))                 return 'retired';
  if(/paused/.test(c + st))                               return 'paused';
  if(/funding band/.test(c))                              return 'band';
  if(/age restriction/.test(c))                           return 'age';
  if(/replaces|replaced by/.test(c))                      return 'replaced';
  if(/assessment plan/.test(c))                           return 'assessment';
  if(/waiting|no assessment organisation/.test(c + (s.epa || '').toLowerCase())) return 'noepa';
  if(/duration changed|level changed/.test(c))            return 'spec';
  /* A revision underway is worth a page: it tells you something is coming
     that you can still plan around. A version number that has simply moved
     is not. It was generating 212 near-identical pages, which is most of
     the site, and they say little more than the feed card already does.

     Those changes still appear in the feed. They just point at the route
     round-up rather than a page of their own. */
  if(/in development|notice period/.test(c + st)) return 'version';
  return null;
}

function gbp(n){ return '£' + Number(n || 0).toLocaleString('en-GB'); }

function compiledArticle(s){
  const kind  = significance(s);
  if(!kind) return null;

  const route = ROUTES[s.route];
  const level = 'Level ' + s.level;
  const dur   = s.months ? s.months + ' months' : 'delivered as a unit';
  const rname = route ? route.label : 'the same';

  /* No spec sentence. The fact box directly above the body already carries
     level, duration, funding band and version, and repeating it in the first
     paragraph was the clearest sign the page was assembled rather than
     written. */

  /* Every compiled page is built to the same three-part shape: what moved,
     why it matters, and what to do. The facts come first because they are the
     only part that is true of this standard alone, and the guidance after
     them is deliberately short.

     These pages are generated in bulk. Any sentence that is not about this
     specific standard is one the reader has already met on the last page they
     opened, so the explanation earns its place only by being brief. Where a
     figure can be worked into the guidance it is, because a number makes even
     shared advice specific.

     Each branch fills the three strings. The assembly is below in one place,
     so a new change type cannot quietly arrive in a different shape.

     Write for both sides of the table. Roughly half the people reading this
     are employers, not providers, and wording like "your MIS", "re-cost the
     programme" or "your enrolment process" quietly tells half the audience
     the page was not written for them. Say what needs checking, not which
     system it lives in or whose job it is. */
  const sources = [];
  let title, summary, standfirst, urgency, icon;
  let changed, matters, actions;

  if(kind === 'defunded'){
    urgency = 'high'; icon = 'stop';
    title = s.name + ' loses funding from September 2026';
    summary = level + ', ' + dur + ', ' + gbp(s.funding) + ' band. ' +
      'Funding closed to new starts on 1 September 2026.';
    standfirst = 'New starts on this standard can no longer be funded. Apprentices already on programme are unaffected.';
    changed = 'Government funding for new starts on ' + s.name + ' at ' + level +
      ' closed on 1 September 2026. Apprentices who started on or before 31 August 2026 remain funded through to completion, including end-point assessment, and nothing about their programme changes.';
    matters = 'One of sixteen standards withdrawn, on budget pressure and a shift towards younger apprentices. There is no funded route onto it now, whatever stage the paperwork had reached.';
    actions = 'Find an alternative in the ' + rname + ' route, or decide whether this development sits outside the levy. Anyone recruiting to it needs that answer before the next intake.';
    sources.push({ label: 'Skills England, Streamlining apprenticeships', url: 'https://help.apprenticeships.education.gov.uk/hc/en-gb/articles/34005717182226-Streamlining-apprenticeships' });
  }

  else if(kind === 'retiring'){
    urgency = 'high'; icon = 'stop';
    title = s.name + ': retirement consultation open';
    summary = 'Skills England is consulting on withdrawing this standard. Consultation is the only point at which the outcome can be influenced.';
    standfirst = 'Not yet a decision, which is exactly why it is worth responding to.';
    changed = 'Skills England has opened a retirement consultation on ' + s.name + ' at ' + level +
      '. Nothing changes today: the standard remains approved for delivery and still takes new starts while the consultation runs.';
    matters = 'A question, not a decision, and some standards emerge revised rather than withdrawn. If the outcome is retirement it closes to new starts from a date to be announced.';
    actions = 'Respond, because consultation is the only point where demand is formally counted and quiet ones are the most likely to go. Until then, avoid building anything new on it and have an alternative in the ' + rname + ' route identified.';
    sources.push({ label: 'Skills England apprenticeship register', url: 'https://skillsengland.education.gov.uk/apprenticeships/' });
  }

  else if(kind === 'retired'){
    urgency = 'high'; icon = 'stop';
    title = s.name + ' has been retired';
    summary = 'Closed to new starts. Apprentices already on programme continue to completion.';
    standfirst = 'The standard is gone for new starts, and the question is what replaces it.';
    changed = s.name + ' at ' + level + ' has been retired on the Skills England register and can no longer take new starts. Apprentices who began before the retirement date continue under the version and rules that applied on their start date, funded to completion.';
    matters = 'Retirement means one of two very different things: the occupation has a successor on the register under its own reference, or it no longer warrants an apprenticeship and there is nothing to move to.';
    actions = 'Check the register for a successor in the ' + rname + ' route before assuming either, then confirm which version anyone already on programme sits under, since their start date is what binds them.';
    sources.push({ label: 'Skills England apprenticeship register', url: 'https://skillsengland.education.gov.uk/apprenticeships/' });
  }

  else if(kind === 'paused'){
    urgency = 'high'; icon = 'stop';
    title = s.name + ' is paused for new starts';
    summary = 'You cannot enrol anyone while the pause holds, though existing apprentices continue.';
    standfirst = 'The most disruptive status on the register, because it arrives without notice.';
    changed = s.name + ' at ' + level + ' is paused for new starts. Nobody can be enrolled until the pause lifts. Apprentices already on programme are unaffected and continue to completion.';
    matters = 'A pause is not a revision. A standard in revision still takes starts; a paused one takes nobody, and no end date is normally published.';
    actions = 'Anyone with a cohort planned needs an alternative in the ' + rname + ' route now rather than a wait-and-see. Check the register weekly, since a pause can lift as suddenly as it arrived, and flag it before a vacancy is advertised that cannot be filled.';
    sources.push({ label: 'Skills England apprenticeship register', url: 'https://skillsengland.education.gov.uk/apprenticeships/' });
  }

  else if(kind === 'band'){
    const nums = String(s.changed).match(/£([\d,]+)/g) || [];
    const from = nums[0] ? parseInt(nums[0].replace(/[£,]/g,''), 10) : null;
    const to   = nums[1] ? parseInt(nums[1].replace(/[£,]/g,''), 10) : s.funding;
    const up   = from !== null && to > from;
    const pct  = from ? Math.round(((to - from) / from) * 100) : null;

    urgency = 'medium'; icon = 'coin';
    title = s.name + ': funding band ' + (up ? 'raised' : 'changed') + ' to ' + gbp(to);
    /* These lines become the page's meta description, so two standards that
       moved by the same percentage used to ship the same sentence. The
       figure it moved to, and the standard's name where there are no
       figures, make each one describe its own page. */
    summary = up
      ? 'Up' + (pct ? ' ' + pct + '%' : '') + ' from ' + gbp(from) + ' to ' + gbp(to) +
        ', which changes whether this is viable to deliver.'
      : (from !== null
          ? gbp(from) + ' down to ' + gbp(to) + ', which changes whether this is viable to deliver.'
          : 'The maximum you can draw for ' + s.name + ' is now ' + gbp(to) + '.');
    standfirst = 'Band reviews are quiet, infrequent and financially significant.';
    const diff = from !== null ? Math.abs(to - from) : null;

    changed = 'The funding band for ' + s.name + ' at ' + level + ' has moved' +
      (from !== null ? ' from ' + gbp(from) + ' to ' + gbp(to) : ' to ' + gbp(to)) +
      (pct ? ', ' + (up ? 'up' : 'down') + ' around ' + Math.abs(pct) + '%' : '') + '.';

    matters = 'The band is a maximum, not a price. It caps what can be drawn or co-invested, not what is agreed between employer and provider. The band in force at each apprentice\'s start date is the one that binds them' +
      (from !== null
        ? ', so until current cohorts finish, ' + gbp(from) + ' and ' + gbp(to) + ' can both be in play for the same standard.'
        : ', so anyone who started earlier stays on the band that applied then.');

    actions = (up
      ? 'If this was ruled out on cost, the arithmetic has moved by ' +
        (diff !== null ? gbp(diff) + ' per apprentice' : 'a material amount') + ' and is worth revisiting. It also means a larger potential draw, which matters more now funds expire after twelve months. '
      : 'Revisit the price before the next cohort, since the ceiling has dropped by ' +
        (diff !== null ? gbp(diff) + ' per apprentice' : 'a material amount') + ', and check that still leaves the ' + rname + ' route viable. ') +
      'Either way, make sure the band is applied per learner rather than the current one to everybody.';
    sources.push({ label: 'Skills England apprenticeship register', url: 'https://skillsengland.education.gov.uk/apprenticeships/' });
  }

  else if(kind === 'age'){
    urgency = 'medium'; icon = 'cap';
    title = s.name + ': new age restriction applies';
    summary = 'Eligibility now depends on the apprentice\'s age at the start of training.';
    standfirst = 'An eligibility rule rather than a funding rate, get it wrong and the whole start is unfunded.';
    changed = 'An age restriction now applies to ' + s.name + ' at ' + level +
      '. Age is assessed at the start of the apprenticeship, using the learning start date recorded in the ILR.';
    matters = 'An eligibility condition, not a co-investment rate. Someone outside the range cannot be funded on this standard at all, rather than funded at a different percentage. Age is taken at the learning start date, so turning 25 part way through does not affect it.';
    actions = 'Make sure whoever signs off a start actually tests this, rather than relying on someone remembering, because an ineligible start found at audit is a clawback and not a correction. There is now no funded route at this level in the ' + rname + ' route for adults outside the range.';
    sources.push({ label: 'GOV.UK, Apprenticeship funding rules', url: 'https://www.gov.uk/guidance/apprenticeship-funding-rules' });
  }

  else if(kind === 'version'){
    const inDev = /development|notice period/i.test(s.status);
    urgency = 'low'; icon = 'layers';
    title = s.name + ': version ' + s.version + (inDev ? ' in development' : ' now current');
    summary = inDev
      ? 'A revision is in progress. You can still start apprentices on the current version.'
      : 'Version ' + s.version + ' is the one to deliver against for new starts.';
    standfirst = 'A version change is routine, but which version an apprentice sits under is not.';
    changed = s.name + ' at ' + level + ' is at version ' + s.version + '. Recorded change: ' + s.changed + '.' +
      (inDev ? ' A revision is in progress, and the current version remains open for new starts.' : '');
    matters = inDev
      ? 'Nothing is blocked, and version ' + s.version + ' remains the one to work to. But anything built on it, curriculum, marketing, employer agreements, may need revisiting when the revision lands.'
      : 'A new version usually revises the knowledge, skills and behaviours, the assessment plan, or both. Apprentices continue under the version they started on, so version ' + s.version + ' and an earlier one can run side by side.';
    actions = 'Confirm which version each cohort is recorded against, and check whether the assessment plan moved with it, because where it did the assessment has to follow the revised plan. Versions often move in batches, so it is worth reading against the ' + rname + ' route as a whole.';
    sources.push({ label: 'Skills England apprenticeship register', url: 'https://skillsengland.education.gov.uk/apprenticeships/' });
  }

  else if(kind === 'assessment'){
    urgency = 'medium'; icon = 'check';
    title = s.name + ': assessment plan revised';
    summary = 'The assessment plan has changed, which affects gateway, grading and who does what.';
    standfirst = 'Assessment reform reaching one standard at a time, and the old rules apply until it does.';
    changed = 'The assessment plan for ' + s.name + ' at ' + level + ' has been revised. Recorded change: ' + s.changed + '.';
    matters = 'Plans are being revised in phases, and until a revised plan is available the existing rules keep applying, so two assessment regimes run side by side. Start date decides which one binds an apprentice.';
    actions = 'Check which plan the apprentices on this standard sit under, and confirm with whoever runs the assessment what changes in practice, particularly where responsibility between training and assessment has moved.';
    sources.push({ label: 'GOV.UK, Changes to apprenticeship assessment', url: 'https://www.gov.uk/government/publications/apprenticeship-funding-rules-2025-to-2026/changes-to-apprenticeship-assessment-2025-to-2026' });
  }

  else if(kind === 'noepa'){
    urgency = 'high'; icon = 'check';
    title = s.name + ': no assessment organisation appointed';
    summary = 'You can recruit and deliver, but nobody is currently appointed to assess your apprentices.';
    standfirst = 'The quietest risk on the register, because nothing about it stops you enrolling.';
    changed = s.name + ' at ' + level + ' is approved for delivery but has no assessment organisation appointed.';
    matters = 'Nothing stops a start, which is the risk. Approval and appointment used to arrive together and the volume of revisions has separated them, leaving a timing gap rather than a block. On a ' + (s.months || 24) + '-month programme one is usually in place before the first cohort reaches gateway, and the shorter the programme the thinner that margin.';
    actions = 'Check the register for an appointment before committing a cohort, and track it rather than assuming it resolves itself. Where the gap looks uncomfortable an earlier version may still be open for starts, which buys time, but check which funding rules apply to that start date first.';
    sources.push({ label: 'Skills England apprenticeship register', url: 'https://skillsengland.education.gov.uk/apprenticeships/' });
  }

  else if(kind === 'spec'){
    urgency = 'medium'; icon = 'clock';
    title = s.name + ': ' + (/duration/i.test(s.changed) ? 'duration changed' : 'level changed');
    summary = s.changed + '.';
    standfirst = 'A change to the shape of the programme, not just its paperwork.';
    changed = s.name + ' at ' + level + ' has changed specification. Recorded change: ' + s.changed + '.';
    matters = 'Duration and level are not cosmetic. Duration drives the published off-the-job minimum, the drawdown profile and when someone is realistically competent. Level affects entry requirements, funding band and progression. The version in force at each start date binds that apprentice, so the same standard runs in two shapes for a while.';
    actions = 'Re-check the published off-the-job minimum, revisit the price, and confirm the right duration is held per cohort rather than the current one for everybody. Specification changes often move together, so read it alongside anything else shifting on ' + rname + '.';
    sources.push({ label: 'Skills England apprenticeship register', url: 'https://skillsengland.education.gov.uk/apprenticeships/' });
  }

  else if(kind === 'replaced'){
    urgency = 'medium'; icon = 'signpost';
    title = s.name + ' has been restructured';
    summary = 'The occupation has been reorganised, which changes the progression ladder rather than just the content.';
    standfirst = 'A replacement is not a version change, the shape of the route moves.';
    changed = s.name + ' at ' + level + ' has been restructured on the register, which replaces one standard with another rather than revising content within the same one. Apprentices on programme continue under the standard and version they started on.';
    matters = 'A restructure can move the occupation to a different level, changing where it sits on the progression ladder. Entry requirements, duration and funding may all differ from the standard it replaces, and anything written for the old one will be wrong.';
    actions = 'Map the new structure against the current offer on ' + rname + ' before the next intake, and check whether people who would previously have gone here now belong at a different level.';
    sources.push({ label: 'Skills England apprenticeship register', url: 'https://skillsengland.education.gov.uk/apprenticeships/' });
  }

  /* A change type with no branch above would otherwise ship three headings
     and the word undefined. Dropping it is what used to happen when the body
     array simply stayed empty, and build.js skips articles without a body. */
  if(!changed) return null;

  const body = [
    '<b class="psub">What changed</b>' + changed,
    '<b class="psub">Why it matters</b>' + matters,
    '<b class="psub">What to do</b>' + actions
  ];

  return {
    id: stdArticleId(s),
    compiled: true,
    icon: icon,
    tag: 'Standard',
    urgency: urgency,
    route: s.route || '',
    date: s.since,
    title: title,
    summary: summary,
    standfirst: standfirst,
    body: body,
    sources: sources,
    standardName: s.name,
    standardCode: s.code,
    /* Carried so fundingCaution works on an article object as well as on a
       register record. The articles list has only the article, and looking
       the standard up again in every place that renders one is how two
       copies of the same rule start. */
    level: s.level,
    rawStatus: s.status
  };
}

/* Every article the site can show: written first, then compiled. */
function allArticles(){
  const compiled = STANDARDS.map(compiledArticle).filter(Boolean);

  /* Last line of defence. Every page is written to a file named after its
     id, so two articles sharing one id means one page silently replaces the
     other. Addresses are made unique upstream now, and this keeps it true
     whatever the register throws at it. */
  const seen = new Set(ARTICLES.map(a => a.id));
  const all = ARTICLES.concat(compiled.filter(a => {
    if(seen.has(a.id)) return false;
    seen.add(a.id);
    return true;
  }));

  // A route round-up is written before the data moves, so it can end up being
  // linked from a standard it never mentions. Attaching the current list of
  // changed standards on that route means a reader always finds what they
  // clicked through for, even when the prose has been overtaken.
  all.forEach(art => {
    if(!/^route-/.test(art.id)) return;
    const key = Object.keys(ROUTE_ARTICLES).find(r => ROUTE_ARTICLES[r] === art.id);
    if(!key) return;

    art.onRoute = STANDARDS
      .filter(s => s.route === key && s.changed)
      .sort((x, y) => new Date(y.since) - new Date(x.since))
      .map(s => ({
        name: s.name, level: s.level, code: s.code, changed: s.changed,
        since: s.since, status: s.status,
        article: significance(s) ? stdArticleId(s) : ''
      }));
  });

  return all;
}

/* Point a feed item at its own compiled article where one exists, and fall
   back to the route round-up where the change is routine. */
function articleForStandard(s, defunded, dev){
  if(significance(s)) return stdArticleId(s);
  return articleFor(s, defunded, dev);
}


/* =========================================================================
   HOW CURRENT THE SITE IS

   Two stamps: DATA_UPDATED in data.js covers the written content, and
   STANDARDS_UPDATED in standards.js covers the register. An import moves the
   second without touching the first, so the site reports the later of the
   two rather than whichever happens to be to hand.
   ========================================================================= */

function lastUpdated(){
  const written  = typeof DATA_UPDATED === 'string' ? DATA_UPDATED : null;
  const register = typeof STANDARDS_UPDATED === 'string' ? STANDARDS_UPDATED : null;

  if(!written && !register) return { date: null, by: null };
  if(!register) return { date: written, by: 'written content' };
  if(!written)  return { date: register, by: sourceLabel() };

  return new Date(register) >= new Date(written)
    ? { date: register, by: sourceLabel() }
    : { date: written, by: 'written content' };
}

function sourceLabel(){
  const s = typeof STANDARDS_SOURCE === 'string' ? STANDARDS_SOURCE : 'hand';
  if(s === 'import') return 'register import';
  if(s === 'sync')   return 'automatic register sync';
  return 'register';
}


/* =========================================================================
   MATCHING A MEMBER'S STANDARD TO THE REGISTER

   People write "Project Manager"; the register says "Project Manager
   (integrated degree)". An exact-name lookup fails and the page reports
   "Not tracked", which reads like the standard does not exist. It tries
   progressively looser matches instead, and says plainly when it genuinely
   cannot find one.
   ========================================================================= */

function findStandard(entry){
  if(!entry) return null;
  const name = String(entry.name || '');
  const code = String(entry.code || '');
  const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
  const n = norm(name);

  // 1. reference number, if we have one
  if(code){
    const byCode = STANDARDS.find(s => s.code && s.code.toUpperCase() === code.toUpperCase());
    if(byCode) return byCode;
  }

  // 2. exact name
  const exact = STANDARDS.find(s => norm(s.name) === n);
  if(exact) return exact;

  /* 2b. A name the register has since changed, or one the site used to carry
         as a record of its own. The old name is kept on the standard that
         replaced it, in "also", so a cohort saved years ago still resolves
         to the right standard rather than falling through to a fuzzy match
         or failing outright. Checked before the fuzzy steps on purpose: an
         exact former name beats a partial match on a current one. */
  const aliased = STANDARDS.find(s => s.also &&
    String(s.also).split('|').some(a => norm(a) === n));
  if(aliased) return aliased;

  // 3. the register name with a qualifier on the end, at the same level
  //    "Project Manager" -> "Project Manager (integrated degree)"
  const prefixed = STANDARDS.filter(s => norm(s.name).startsWith(n));
  if(prefixed.length){
    return prefixed.find(s => s.level === entry.level) || prefixed[0];
  }

  // 4. contained in a longer register name, but only at the same level, so
  //    "Engineering Technician" does not silently become "Rail Engineering
  //    Technician"
  const within = STANDARDS.filter(s => norm(s.name).includes(n) && s.level === entry.level);
  if(within.length === 1) return within[0];

  /* 5. The other direction. A cohort saved before a register import can hold
        a name the register has since changed, usually by adding or dropping
        a bracketed qualifier, as in "Project Manager (integrated degree)".
        Compare with those stripped from both sides. */
  const bare = s => norm(String(s).replace(/\s*\([^)]*\)\s*/g, ' '));
  const nb = bare(name);
  if(nb && nb !== n){
    const loose = STANDARDS.filter(s => bare(s.name) === nb);
    if(loose.length === 1) return loose[0];
    const atLevel = loose.filter(s => s.level === entry.level);
    if(atLevel.length === 1) return atLevel[0];
  }

  return null;
}

/* The closest register entries to an unmatched cohort name, best first, so
   a member can correct it rather than being told it is wrong. */
function suggestStandards(entry, limit){
  if(typeof STANDARDS === 'undefined') return [];
  const q = String(entry.name || '');
  if(!q) return [];

  return STANDARDS
    .map(s => {
      let score = scoreMatch(q, { name: s.name, code: s.code, extra: String(s.also || '').replace(/\|/g, ' ') });
      if(entry.level && s.level === entry.level) score += 120;
      return { s: s, score: score };
    })
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit || 3)
    .map(x => x.s);
}

/* What to show when a cohort entry cannot be matched. */
function unmatchedNote(entry){
  const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
  const near = STANDARDS
    .filter(s => norm(s.name).includes(norm(entry.name)) || norm(entry.name).includes(norm(s.name)) ||
      (s.also && String(s.also).split('|').some(a => norm(a) === norm(entry.name))))
    .slice(0, 2);
  return near.length
    ? 'Not matched, did you mean ' + near.map(s => 'L' + s.level + ' ' + s.name).join(' or ') + '?'
    : 'Not on the register under this name';
}

/* =========================================================================
   OFF-THE-JOB TRAINING

   The rules changed fundamentally for starts from 1 August 2025. The old
   "6 hours a week" calculation applies only to apprentices who started
   before that date. Since then each standard carries its own published
   minimum number of hours, and from 1 August 2026 that figure appears on
   the front of the standard on the Skills England website.

   Two things follow that catch providers out:

     1. You cannot infer the requirement from duration any more. The figure
        is per standard and per version, and must be read from the register.
     2. Prior learning reduces the requirement, but never below 187 hours.
        A programme under 187 hours is non-compliant, full stop.

   Where a published figure has not been entered, this estimates one using
   the method DWP documented for setting them: 20% of 75% of the typical
   duration, at the historical off-the-job equivalent. That reproduces the
   worked example in the guidance (ST1398, 24 months, 418 hours) to within
   a few hours, but it is an estimate, and the site says so everywhere it
   is shown.
   ========================================================================= */

const OTJ_FLOOR = 187;   // below this, the programme is non-compliant

/* An earlier version of this file estimated the minimum from the typical
   duration. The published figures show why that was a bad idea: across the
   713 standards with a published minimum, the hours per month of typical
   duration range from under 8 to over 77. There is no reliable relationship
   to estimate from, so where a figure has not been published we say so
   rather than guess.

   Looks the standard up by reference number first, then by name. */
function otjMinimum(entry){
  if(typeof OTJ_MINIMUMS === 'undefined') return null;
  const reg = findStandard(entry);

  const code = (reg && reg.code) || entry.code || '';
  if(code && OTJ_MINIMUMS[code.toUpperCase()]) return OTJ_MINIMUMS[code.toUpperCase()][0];

  const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
  const want = norm((reg && reg.name) || entry.name);
  for(const k in OTJ_MINIMUMS){
    const row = OTJ_MINIMUMS[k];
    if(norm(row[1]) === want && row[2] === entry.level) return row[0];
  }
  for(const k in OTJ_MINIMUMS){
    if(norm(OTJ_MINIMUMS[k][1]) === want) return OTJ_MINIMUMS[k][0];
  }
  return null;
}

/* Work out where a cohort stands.
     published, the figure from the standard, or null to use the estimate
     rpl      , hours of recognised prior learning
     planned  , hours you actually plan to deliver  */
function otjPosition(entry, opts){
  opts = opts || {};
  const reg = findStandard(entry);
  const months = (reg && reg.months) || entry.months || 0;

  const official = otjMinimum(entry);                    // from the annex
  const entered  = opts.published != null && opts.published > 0 ? opts.published : null;
  const base = entered != null ? entered : official;

  if(base == null){
    return { name: entry.name, level: entry.level, count: entry.count || 0,
             months: months, official: null, entered: null,
             unknown: true, state: 'unknown' };
  }

  const rpl = Math.max(0, opts.rpl || 0);
  const afterRpl = base - rpl;

  // Prior learning cannot take the requirement below the floor
  const required = Math.max(OTJ_FLOOR, afterRpl);
  const rplCapped = afterRpl < OTJ_FLOOR && rpl > 0;

  const planned = opts.planned != null && opts.planned > 0 ? opts.planned : null;
  const variance = planned != null ? planned - required : null;

  let state = 'unset';
  if(planned != null){
    if(planned < OTJ_FLOOR)      state = 'illegal';   // under the floor outright
    else if(variance < 0)        state = 'short';
    else if(variance < required * 0.05) state = 'tight';
    else                         state = 'ok';
  }

  return {
    name: entry.name, level: entry.level, count: entry.count || 0,
    months: months, official: official, entered: entered,
    base: base, rpl: rpl, rplCapped: rplCapped,
    required: required, planned: planned, variance: variance,
    state: state,
    overridden: entered != null && official != null && entered !== official,
    // how many hours a week this works out at over the typical duration,
    // which is a sense check rather than a requirement
    weekly: planned ? (planned / ((months || 12) * 4.33)) : null
  };
}


/* The label on a feed item's article link. A dedicated page and a route
   round-up are different things, and calling both "read the full analysis"
   sets the wrong expectation for one of them. */
function articleLinkLabel(item){
  const id = item.article || '';
  if(!id) return '';
  if(/^std-/.test(id))    return 'Full analysis';
  if(/^route-/.test(id))  return 'Route round-up';
  if(id === 'standards-in-review') return 'What in review means';
  if(id === 'no-epa')     return 'Why this matters';
  if(id === 'funding-bands') return 'About band changes';
  return 'Read the analysis';
}

/* =========================================================================
   OCCUPATIONAL MAPS ENRICHMENT

   occupations.js is written by the scheduled sync. It may not be there  to 
   the site works without it, search is just less good. Everything below
   degrades quietly rather than failing.
   ========================================================================= */

function haveOccupations(){
  return typeof OCCUPATIONS !== 'undefined' && OCCUPATIONS && Object.keys(OCCUPATIONS).length > 0;
}

/* Match a standard to its occupation. The register and the maps use
   different identifiers, so this goes on name within route. */
let _occIndex = null;

function occIndex(){
  if(_occIndex) return _occIndex;
  _occIndex = {};
  if(!haveOccupations()) return _occIndex;
  const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
  for(const code in OCCUPATIONS){
    const o = OCCUPATIONS[code];
    _occIndex[norm(o.name)] = o;
  }
  return _occIndex;
}

function occupationFor(standard){
  if(!standard || !haveOccupations()) return null;
  const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
  const idx = occIndex();
  const n = norm(standard.name);

  if(idx[n]) return idx[n];

  // register names carry qualifiers the maps do not, e.g. "(integrated degree)"
  const stripped = norm(standard.name.replace(/\s*\([^)]*\)\s*/g, ''));
  if(idx[stripped]) return idx[stripped];

  return null;
}

/* Everything extra worth searching on: pathway, cluster, job titles,
   keywords and the technical education on the same occupation. */
function occupationSearchText(standard){
  const o = occupationFor(standard);
  if(!o) return '';
  return [
    o.pathway || '', o.cluster || '',
    (o.jobTitles || []).join(' '),
    (o.keywords || []).join(' '),
    (o.products || []).map(p => p.name).join(' ')
  ].join(' ');
}

/* Pathways for display: the real ones from the maps if we have them,
   otherwise whatever the register import picked up. */
function pathwaysFor(standard){
  const o = occupationFor(standard);
  if(o && o.pathway) return [o.pathway].concat(o.cluster && o.cluster !== o.pathway ? [o.cluster] : []);
  return standard.options || [];
}

function jobTitlesFor(standard){
  const o = occupationFor(standard);
  return (o && o.jobTitles) || [];
}

/* =========================================================================
   LEVY FORECASTING

   Built around the gaps the DfE research session identified in their own
   prototype:

     - Their "levy in" figure is based on what was paid in the 12 months
       prior. The session flagged that as a weak forecast. This uses an
       average monthly contribution the employer sets, so it reflects what
       is actually going in rather than what went in last year.
     - An alert when co-investment is approaching, stating the month it
       starts, their prototype has this and it is the most useful thing
       in it.
     - Summary graphs of the levy trend, on their nice-to-have list.
     - The ability to add forecast learners and see the effect on balance,
       committed spend and expiry, also on their list, and the reason this
       exists at all.

   Everything here works from figures the employer enters. Nothing is
   inferred from national averages, because a forecast built on someone
   else's numbers is worse than no forecast.
   ========================================================================= */

/* Funds expire 12 months after they enter the account. The forecast tracks
   each month's contribution separately so expiry can be shown month by
   month rather than as a single balance. */

function forecastLevy(opts){
  const months      = opts.months || 24;
  const monthlyIn   = opts.monthlyIn || 0;        // average contribution, employer's own figure
  const opening     = opts.opening || 0;          // balance in the account today
  const openingAge  = opts.openingAge || {};      // optional: month index -> amount expiring
  const cohorts     = opts.cohorts || [];         // live and forecast learners
  const levyPayer   = opts.levyPayer !== false;
  const expiry      = LEVY_MODEL.expiryMonths || 12;

  const start = opts.start ? new Date(opts.start) : new Date();
  start.setDate(1);

  // Money going in, tracked by the month it arrived so it can expire
  const pots = [];
  if(opening > 0){
    // Spread the opening balance across the expiry window unless told
    // otherwise, since funds already in the account are part-aged
    const perMonth = opening / expiry;
    for(let i = -expiry + 1; i <= 0; i++){
      pots.push({ month: i, amount: openingAge[i] != null ? openingAge[i] : perMonth, spent: 0 });
    }
  }

  const rows = [];
  let expiredTotal = 0, coInvestTotal = 0, govTotal = 0;
  let coInvestFrom = null;

  for(let m = 0; m < months; m++){
    const when = new Date(start.getFullYear(), start.getMonth() + m, 1);

    if(monthlyIn > 0) pots.push({ month: m, amount: monthlyIn, spent: 0 });

    // What this month's cohorts draw down
    let draw = 0, drawUnder25 = 0;
    cohorts.forEach(c => {
      const begin = c.startMonth || 0;
      const dur   = c.months || 12;
      if(m < begin || m >= begin + dur) return;
      const perMonth = (c.funding * c.count) / dur;
      draw += perMonth;
      if(c.under25) drawUnder25 += perMonth;
    });

    // Spend the oldest money first, which is what the account does
    let need = draw, fromLevy = 0;
    pots.sort((a, b) => a.month - b.month);
    for(const p of pots){
      if(need <= 0) break;
      const available = p.amount - p.spent;
      if(available <= 0) continue;
      const take = Math.min(available, need);
      p.spent += take; need -= take; fromLevy += take;
    }

    // Anything left is co-invested, at the rate for the apprentice's age
    const shortfall = need;
    let youPay = 0;
    if(shortfall > 0){
      const shareUnder = draw > 0 ? drawUnder25 / draw : 0;
      const rates = levyPayer ? LEVY_MODEL.levyExhausted : LEVY_MODEL.nonLevy;
      youPay = (shortfall * shareUnder * rates.under25) + (shortfall * (1 - shareUnder) * rates.over25);
      if(coInvestFrom === null) coInvestFrom = { index: m, date: new Date(when) };
    }
    coInvestTotal += youPay;
    govTotal += shortfall - youPay;

    // Funds that reach their expiry month unspent are lost
    let expiredThisMonth = 0;
    pots.forEach(p => {
      if(p.month + expiry === m + 1){
        const left = p.amount - p.spent;
        if(left > 0){ expiredThisMonth += left; p.spent = p.amount; }
      }
    });
    expiredTotal += expiredThisMonth;

    const balance = pots.reduce((t, p) => t + (p.amount - p.spent), 0);

    rows.push({
      index: m,
      date: when,
      label: when.toLocaleDateString('en-GB', { month: 'short', year: '2-digit' }),
      in: monthlyIn,
      draw: draw,
      fromLevy: fromLevy,
      shortfall: shortfall,
      youPay: youPay,
      expired: expiredThisMonth,
      balance: balance
    });
  }

  return {
    rows: rows,
    coInvestFrom: coInvestFrom,
    coInvestTotal: coInvestTotal,
    govTotal: govTotal,
    expiredTotal: expiredTotal,
    totalIn: monthlyIn * months + opening,
    totalDraw: rows.reduce((t, r) => t + r.draw, 0),
    closing: rows.length ? rows[rows.length - 1].balance : opening,
    peak: rows.reduce((mx, r) => Math.max(mx, r.balance), 0)
  };
}

/* A cohort the employer has not started yet, "what if we put twelve people
   on Business Administrator in January". */
function forecastCohort(standard, count, startMonth, under25){
  return {
    name: standard.name,
    level: standard.level,
    funding: standard.funding,
    months: standard.months || 12,
    count: count,
    startMonth: startMonth,
    under25: !!under25,
    hypothetical: true
  };
}

/* ---------- Search, collapsed to an icon on a phone ----------

   The filter tabs and the search box share one row. On a 390px screen the
   box wins and shoves the tabs off the edge, which hides the control people
   reach for first. Collapsed to a button, the row belongs to the tabs again
   and the box is one tap away.

   The button is in the markup at every width and CSS decides whether it
   shows, so there is no resize listener to get wrong and no state to
   rebuild when a phone is turned sideways.

   Written once because all four pages that carry a search box share this
   markup: the feed, standards, the rules and the articles list. */
function wireSearchExpand(){
  const grid  = document.querySelector('.controlgrid');
  const box   = grid && grid.querySelector('.searchbox');
  const input = box && box.querySelector('input[type="search"]');
  if(!grid || !box || !input) return;

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'searchtoggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', input.id || 'search');
  toggle.setAttribute('aria-label', 'Search');
  toggle.innerHTML =
    '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">' +
      '<circle cx="8.6" cy="8.6" r="5.6" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
      '<path d="M12.8 12.8 L17.3 17.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
    '</svg>';

  grid.insertBefore(toggle, box);

  const open = () => {
    grid.classList.add('searchopen');
    toggle.setAttribute('aria-expanded', 'true');
    input.focus();
  };
  const close = () => {
    grid.classList.remove('searchopen');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    grid.classList.contains('searchopen') ? close() : open();
  });

  /* Closing on blur has to allow for the clear button, which lives inside
     the box: tapping it moves focus and would otherwise collapse the box
     before the tap lands. focusout carries where focus went, so a move
     inside the box is not a close.

     It also stays open while there is a search in it. Collapsing then would
     hide the reason the list underneath looks short. */
  box.addEventListener('focusout', e => {
    if(box.contains(e.relatedTarget)) return;
    if(!input.value.trim()) close();
  });

  /* Escape clears and closes, which is what a keyboard expects of anything
     that opened over the top of something else. The input event is fired by
     hand because setting value in script does not raise one, and the page's
     own filter listens for it. */
  input.addEventListener('keydown', e => {
    if(e.key !== 'Escape') return;
    if(input.value){
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    close();
    toggle.focus();
  });
}

/* Guarded because build.js runs this file with no DOM to read the data
   helpers out of it. */
if(typeof document !== 'undefined'){
  document.addEventListener('DOMContentLoaded', wireSearchExpand);
}
