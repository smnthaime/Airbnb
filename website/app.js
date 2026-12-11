(() => {
  // Links and buttons that the plan says "just show": clicking does nothing.
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-noop]');
    if (el) e.preventDefault();
  });

  // Heart buttons: full or empty on click, not saved after reload.
  document.querySelectorAll('[data-heart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const on = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(on));
      if (btn.dataset.card !== undefined) {
        btn.setAttribute('aria-label', on ? 'Remove from favorites' : 'Add to favorites');
      }
    });
  });

  // Stay cards: clicking navigates to listing.html (except heart buttons).
  document.querySelectorAll('.stay').forEach((card) => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-heart]')) return;
      window.location.href = 'listing.html';
    });
  });

  // Service tab icons: use the files in assets/icons when they exist, otherwise keep the built-in line icons.
  document.querySelectorAll('.tab-service[data-icon]').forEach((btn) => {
    const probe = new Image();
    probe.onload = () => {
      const old = btn.querySelector('svg');
      const img = document.createElement('img');
      img.src = btn.dataset.icon;
      img.alt = '';
      if (old) old.replaceWith(img); else btn.prepend(img);
    };
    probe.src = btn.dataset.icon;
  });

  // Tabs: the clicked tab becomes selected. Arrow keys move between tabs (roving tabindex).
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        let next;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  });

  // Chips: the clicked chip becomes the selected chip and filters stay cards by category.
  document.querySelectorAll('[data-chips]').forEach((group) => {
    const chips = Array.from(group.querySelectorAll('.chip'));
    const allCards = Array.from(document.querySelectorAll('.stay'));
    const empty = document.getElementById('no-stays');
    const applyFilter = () => {
      const active = chips.find((c) => c.getAttribute('aria-pressed') === 'true');
      const cat = active ? active.textContent.trim() : '';
      let shown = 0;
      allCards.forEach((card) => {
        const match = !cat || card.dataset.category === cat;
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (empty) empty.hidden = shown !== 0;
    };
    chips.forEach((chip) => chip.addEventListener('click', () => {
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      applyFilter();
    }));
  });

  // Search: show only the stay cards whose place has the typed word.
  const search = document.getElementById('search');
  if (search) {
    const input = document.getElementById('where');
    const cards = Array.from(document.querySelectorAll('.stay'));
    const empty = document.getElementById('no-stays');
    search.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim().toLowerCase();
      let shown = 0;
      cards.forEach((card) => {
        const hit = !q || card.dataset.place.toLowerCase().includes(q);
        card.hidden = !hit;
        if (hit) shown += 1;
      });
      empty.hidden = shown !== 0;
    });
  }

  // About section: "Show more" / "Show less" toggle.
  const aboutToggle = document.querySelector('.about-toggle');
  if (aboutToggle) {
    const extra = document.querySelector('.about-extra');
    aboutToggle.addEventListener('click', () => {
      const hidden = extra.hidden;
      extra.hidden = !hidden;
      aboutToggle.textContent = hidden ? 'Show less' : 'Show more';
    });
  }

  // Carousel for Listing Detail photos.
  const crTrack = document.querySelector('.cr-track');
  if (crTrack) {
    const panels = Array.from(document.querySelectorAll('.cr-panel'));
    const total = panels.length;
    const dots = Array.from(document.querySelectorAll('.cr-dot'));
    const counter = document.querySelector('.cr-counter');
    const prevBtn = document.querySelector('.cr-prev');
    const nextBtn = document.querySelector('.cr-next');
    const photos = document.querySelector('.photos');
    let current = 0;
    let dragging = false;
    let dragStartX = 0;
    let dragDelta = 0;

    function goTo(i) {
      current = ((i % total) + total) % total;
      crTrack.style.transform = 'translateX(-' + (current * 100) + '%)';
      dots.forEach(function (d, j) { d.classList.toggle('cr-dot--active', j === current); });
      if (counter) counter.textContent = (current + 1) + ' / ' + total;
    }

    prevBtn.addEventListener('click', function () { goTo(current - 1); });
    nextBtn.addEventListener('click', function () { goTo(current + 1); });

    photos.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
    });

    // Touch swipe
    photos.addEventListener('touchstart', function (e) {
      dragStartX = e.touches[0].clientX;
    }, { passive: true });

    photos.addEventListener('touchmove', function (e) {
      dragDelta = e.touches[0].clientX - dragStartX;
    }, { passive: true });

    photos.addEventListener('touchend', function () {
      if (Math.abs(dragDelta) > 50) {
        goTo(current + (dragDelta < 0 ? 1 : -1));
      }
      dragDelta = 0;
    });

    // Mouse drag
    photos.addEventListener('mousedown', function (e) {
      if (e.target.closest('button')) return;
      dragging = true;
      dragStartX = e.clientX;
      dragDelta = 0;
      crTrack.style.transition = 'none';
      e.preventDefault();
    });

    document.addEventListener('mousemove', function (e) {
      if (!dragging) return;
      dragDelta = e.clientX - dragStartX;
      var offset = -(current * crTrack.offsetWidth) + dragDelta;
      crTrack.style.transform = 'translateX(' + offset + 'px)';
    });

    document.addEventListener('mouseup', function () {
      if (!dragging) return;
      dragging = false;
      crTrack.style.transition = '';
      if (Math.abs(dragDelta) > 50) {
        goTo(current + (dragDelta < 0 ? 1 : -1));
      } else {
        goTo(current);
      }
    });

    // Click panel to open lightbox (only if not dragged)
    panels.forEach(function (panel, i) {
      panel.style.cursor = 'pointer';
      panel.addEventListener('click', function () {
        if (Math.abs(dragDelta) < 5) {
          var lb = document.getElementById('lightbox');
          if (lb && typeof lb._openAt === 'function') lb._openAt(i, panel);
        }
      });
    });
  }

  // Lightbox gallery for Listing Detail photos.
  const lb = document.getElementById('lightbox');
  if (lb) {
    const lbImg = lb.querySelector('.lb-img');
    const lbCounter = lb.querySelector('.lb-counter');
    const lbClose = lb.querySelector('.lb-close');
    const lbPrev = lb.querySelector('.lb-prev');
    const lbNext = lb.querySelector('.lb-next');
    const total = document.querySelectorAll('.cr-panel').length || 5;
    let idx = 0;
    let trigger = null;
    const sources = [];

    for (let i = 1; i <= total; i++) {
      const base = 'assets/images/photo-' + i;
      const exts = ['.jpg', '.jpeg', '.png', '.webp'];
      let loaded = false;
      for (let j = 0; j < exts.length; j++) {
        const img = new Image();
        img.onload = function () {
          sources[i - 1] = base + exts[j];
          if (sources.indexOf('') === -1 && sources.length === total && idx >= 0) show();
        };
        img.src = base + exts[j];
        if (!loaded) { sources[i - 1] = base + exts[j]; loaded = true; }
      }
    }

    function show() {
      lbImg.src = sources[idx] || '';
      lbCounter.textContent = (idx + 1) + ' / ' + total;
      lbPrev.style.visibility = total > 1 ? 'visible' : 'hidden';
      lbNext.style.visibility = total > 1 ? 'visible' : 'hidden';
    }

    function openAt(i, el) {
      idx = i;
      trigger = el;
      show();
      lb.hidden = false;
      lbClose.focus();
    }

    lb._openAt = openAt;

    function closeLb() {
      lb.hidden = true;
      if (trigger) { trigger.focus(); trigger = null; }
    }

    function prev() { idx = (idx - 1 + total) % total; show(); }
    function next() { idx = (idx + 1) % total; show(); }

    var allBtn = document.querySelector('.photos-all');
    if (allBtn) {
      allBtn.addEventListener('click', function () { openAt(0, allBtn); });
    }

    lbClose.addEventListener('click', closeLb);
    lbPrev.addEventListener('click', prev);
    lbNext.addEventListener('click', next);

    lb.addEventListener('click', function (e) {
      if (e.target === lb) closeLb();
    });

    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    });
  }

  // Calendar for Check-in / Check-out.
  const cal = document.getElementById('calendar');
  if (cal) {
    const fIn = document.getElementById('f-in');
    const fOut = document.getElementById('f-out');
    const vIn = fIn.querySelector('.sb-value');
    const vOut = fOut.querySelector('.sb-value');
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const first = new Date(today.getFullYear(), today.getMonth(), 1);
    let view = new Date(first);
    let start = null, end = null, target = 'in', opener = fIn;

    const fmt = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const same = (a, b) => a && b && a.getTime() === b.getTime();

    const monthHtml = (y, m, idx) => {
      const name = new Date(y, m, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      const lead = new Date(y, m, 1).getDay();
      const days = new Date(y, m + 1, 0).getDate();
      let cells = '';
      ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach((d) => { cells += `<div class="cal-dow" aria-hidden="true">${d}</div>`; });
      for (let i = 0; i < lead; i += 1) cells += '<div></div>';
      for (let d = 1; d <= days; d += 1) {
        const date = new Date(y, m, d);
        const past = date < today;
        const edge = same(date, start) || same(date, end);
        const range = start && end && date > start && date < end;
        const label = date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
        cells += `<button type="button" class="cal-day${edge ? ' is-edge' : ''}${range ? ' in-range' : ''}" data-t="${date.getTime()}" aria-label="${label}"${past ? ' disabled' : ''}${edge ? ' aria-pressed="true"' : ''}>${d}</button>`;
      }
      const prev = idx === 0
        ? `<button type="button" class="cal-nav" data-nav="-1" aria-label="Previous month"${view <= first ? ' hidden' : ''}><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 4L6 8l4 4"/></svg></button>`
        : '<span class="cal-nav" style="visibility:hidden"></span>';
      const next = idx === 1
        ? '<button type="button" class="cal-nav" data-nav="1" aria-label="Next month"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4l4 4-4 4"/></svg></button>'
        : '<span class="cal-nav" style="visibility:hidden"></span>';
      return `<div class="cal-month"><div class="cal-head">${prev}<span class="cal-title">${name}</span>${next}</div><div class="cal-grid">${cells}</div></div>`;
    };

    const render = () => {
      const a = new Date(view);
      const b = new Date(view.getFullYear(), view.getMonth() + 1, 1);
      cal.innerHTML = monthHtml(a.getFullYear(), a.getMonth(), 0) + monthHtml(b.getFullYear(), b.getMonth(), 1);
    };
    const update = () => {
      vIn.textContent = start ? fmt(start) : 'Add dates';
      vOut.textContent = end ? fmt(end) : 'Add dates';
    };
    const open = (t, from) => {
      target = (t === 'out' && !start) ? 'in' : t;
      opener = from;
      cal.hidden = false;
      fIn.setAttribute('aria-expanded', 'true');
      fOut.setAttribute('aria-expanded', 'true');
      render();
    };
    const close = (returnFocus) => {
      cal.hidden = true;
      fIn.setAttribute('aria-expanded', 'false');
      fOut.setAttribute('aria-expanded', 'false');
      if (returnFocus) opener.focus();
    };

    fIn.addEventListener('click', () => (cal.hidden ? open('in', fIn) : (target = 'in')));
    fOut.addEventListener('click', () => (cal.hidden ? open('out', fOut) : (target = start ? 'out' : 'in')));

    cal.addEventListener('click', (e) => {
      // The calendar redraws itself on click, so stop this click from reaching the "click outside" check below.
      e.stopPropagation();
      const nav = e.target.closest('[data-nav]');
      if (nav) {
        view = new Date(view.getFullYear(), view.getMonth() + Number(nav.dataset.nav), 1);
        render();
        const again = cal.querySelector(`[data-nav="${nav.dataset.nav}"]`) || cal.querySelector('[data-nav]');
        if (again) again.focus();
        return;
      }
      const day = e.target.closest('.cal-day');
      if (!day) return;
      const date = new Date(Number(day.dataset.t));
      if (target === 'in' || !start || date <= start) {
        start = date; end = null; target = 'out';
        update(); render();
        const keep = cal.querySelector(`[data-t="${date.getTime()}"]`);
        if (keep) keep.focus();
      } else {
        end = date; target = 'in';
        update(); close(true);
      }
    });

    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !cal.hidden) close(true); });
    document.addEventListener('click', (e) => {
      if (!cal.hidden && !e.target.closest('#calendar') && !e.target.closest('#f-in') && !e.target.closest('#f-out')) close(false);
    });
  }
})();
