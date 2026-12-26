(function () {
  const cfg = window.ACADEMY_CONFIG;
  let state = { currency: 'GBP', tz: 'UK', lang: 'en', siblings: 1, activeCity: '', lastBooking: null };

  const I18N = {
    en: {
      dir: 'ltr',
      navCta: 'Free Trial',
      eyebrow: 'Trusted by Muslim Families Across UK & Europe',
      heroTitle: 'Calm, 1-on-1 Online Quran Classes for Kids & Adults',
      heroCopy: 'Structured Noorani Qaida, Nazra with Tajweed, Hifz, and Islamic Studies taught in fluent English by qualified male and female tutors — scheduled around your local school and work hours.',
      ctaPrimary: 'Book 3-Day Free Trial',
      ctaSec: 'View Tuition',
      submitBtn: 'Request Free Trial Class'
    },
    ur: {
      dir: 'rtl',
      navCta: 'مفت ٹرائل',
      eyebrow: 'یوکے اور یورپ کے مسلمان خاندانوں کا بھروسہ',
      heroTitle: 'بچوں اور بڑوں کے لیے آن لائن قرآن کلاسز (ون آن ون)',
      heroCopy: 'نورانی قاعدہ، ناظرہ مع تجوید، حفظ، اور اسلامی تعلیمات کوالیفائیڈ میل اور فیمیل اساتذہ کے ساتھ — یوکے اور یورپ کے اسکول اوقات کے مطابق۔',
      ctaPrimary: '3 دن کا مفت ٹرائل بک کریں',
      ctaSec: 'فیس دیکھیں',
      submitBtn: 'مفت ٹرائل کی درخواست بھیجیں'
    },
    de: {
      dir: 'ltr',
      navCta: 'Probestunde',
      eyebrow: 'Vertraut von muslimischen Familien in Großbritannien & Europa',
      heroTitle: 'Ruhiger 1-zu-1 Online-Koranunterricht für Kinder & Erwachsene',
      heroCopy: 'Noorani Qaida, Nazra mit Tajweed, Hifz und Islamunterricht mit qualifizierten Lehrern und Lehrerinnen — abgestimmt auf Schul- und Arbeitszeiten in Europa.',
      ctaPrimary: '3 Tage kostenlos testen',
      ctaSec: 'Gebühren ansehen',
      submitBtn: 'Kostenlose Probestunde anfragen'
    },
    fr: {
      dir: 'ltr',
      navCta: 'Essai gratuit',
      eyebrow: 'La confiance des familles musulmanes au Royaume-Uni et en Europe',
      heroTitle: 'Cours de Coran en ligne 1-à-1 pour enfants et adultes',
      heroCopy: 'Qaida Noorani, lecture avec Tajwid, Hifz et études islamiques avec des enseignants qualifiés (hommes et femmes) adaptés aux horaires scolaires européens.',
      ctaPrimary: 'Réserver 3 jours d’essai gratuit',
      ctaSec: 'Voir les tarifs',
      submitBtn: 'Demander un essai gratuit'
    }
  };

  const TIMEZONES = {
    UK: { label: 'UK (London)', currency: 'GBP', offsetFromPKT: -5 },
    IE: { label: 'Ireland (Dublin)', currency: 'EUR', offsetFromPKT: -5 },
    EU: { label: 'Europe (CET)', currency: 'EUR', offsetFromPKT: -4 }
  };

  const SLOTS_PKT = [
    { h: 15, tag: 'Weekend morning' },
    { h: 19, tag: 'Early afternoon' },
    { h: 20, tag: 'After-school' },
    { h: 21, tag: 'Popular slot' },
    { h: 22, tag: 'Evening slot' },
    { h: 23, tag: 'Late evening' }
  ];

  const COURSES = [
    { tag: 'Ages 4+ · Foundation', title: 'Noorani Qaida (Beginners)', desc: 'Learn the Arabic alphabet, correct Makharij, and joining letters smoothly from day one.', points: ['Clear visual exercises', 'Calm, patient pace', 'Fast transition to Quran'] },
    { tag: 'All Ages', title: 'Quran Reading (Nazra + Tajweed)', desc: 'Build fluent recitation while applying essential Tajweed rules consistently.', points: ['Line-by-line live feedback', 'Weekly revision goals', 'Confident Salah recitation'] },
    { tag: 'Kids & Teens', title: 'Hifz (Quran Memorization)', desc: 'Balanced Sabaq, Sabqi, and Manzil plan that fits around UK and European schoolwork.', points: ['Short Surahs to full Hifz', 'Daily retention drills', 'Monthly parent summary'] },
    { tag: 'Ages 6+ & Adults', title: 'Tafseer & Islamic Studies', desc: 'Daily Duas, Seerah stories, Aqeedah basics, and understanding the meaning of verses.', points: ['Age-appropriate stories', 'Character & Adab focus', 'Interactive Q&A'] },
    { tag: 'Teens & Adults', title: 'Arabic Reading & Basics', desc: 'Master frequently repeated Quranic words and practical grammar patterns in plain English.', points: ['High-frequency vocabulary', 'Easy English explanations', 'Structured weekly notes'] },
    { tag: '18+ Private', title: 'Adults (Sisters / Brothers)', desc: 'Judgment-free Tajweed and recitation improvement before or after work hours.', points: ['Separate male/female tutors', 'Flexible rescheduling', 'Private 1-on-1 setting'] }
  ];

  const CITIES = [
    { name: 'London', country: 'United Kingdom', tz: 'UK' },
    { name: 'Birmingham', country: 'United Kingdom', tz: 'UK' },
    { name: 'Manchester', country: 'United Kingdom', tz: 'UK' },
    { name: 'Bradford', country: 'United Kingdom', tz: 'UK' },
    { name: 'Leeds', country: 'United Kingdom', tz: 'UK' },
    { name: 'Glasgow', country: 'United Kingdom', tz: 'UK' },
    { name: 'Dublin', country: 'Ireland', tz: 'IE' },
    { name: 'Berlin', country: 'Germany', tz: 'EU' },
    { name: 'Frankfurt', country: 'Germany', tz: 'EU' },
    { name: 'Paris', country: 'France', tz: 'EU' },
    { name: 'Amsterdam', country: 'Netherlands', tz: 'EU' },
    { name: 'Rotterdam', country: 'Netherlands', tz: 'EU' },
    { name: 'Brussels', country: 'Belgium', tz: 'EU' },
    { name: 'Stockholm', country: 'Sweden', tz: 'EU' },
    { name: 'Oslo', country: 'Norway', tz: 'EU' },
    { name: 'Madrid', country: 'Spain', tz: 'EU' }
  ];

  const FAQS = [
    { q: 'Are teachers fluent in English?', a: 'Yes — lessons are conducted clearly in English so students growing up in the UK and Europe feel comfortable and engaged.' },
    { q: 'Can we request a female teacher?', a: 'Yes, separate female and male teachers are available. Simply pick your preference in the free trial form.' },
    { q: 'Is any payment required for the 3-day free trial?', a: 'No card or upfront fee is required. You decide whether to continue after experiencing all three trial classes.' },
    { q: 'What if we need to reschedule due to school exams?', a: 'Message us ahead of time and we will arrange a makeup session during the same week at no extra cost.' },
    { q: 'How do sibling discounts work?', a: 'Families with 2 children automatically save 15%, and families with 3 or more children save 20% every month.' }
  ];

  const fmtHour = (h24) => {
    const h = ((h24 % 24) + 24) % 24;
    return `${h % 12 || 12}:00 ${h >= 12 ? 'PM' : 'AM'}`;
  };

  function getSlots() {
    const info = TIMEZONES[state.tz];
    return SLOTS_PKT.map(s => {
      const local = ((s.h + info.offsetFromPKT) % 24 + 24) % 24;
      return { local, label: `${fmtHour(local)} (${info.label})`, short: fmtHour(local), tag: s.tag };
    }).sort((a, b) => a.local - b.local);
  }

  function render() {
    const sym = state.currency === 'GBP' ? '£' : '€';
    const tzInfo = TIMEZONES[state.tz];
    const p = cfg.monthlyPrices[state.currency];
    const mult = state.siblings === 2 ? 0.85 : state.siblings === 3 ? 0.8 : 1;

    const t = I18N[state.lang] || I18N.en;
    document.documentElement.setAttribute('dir', t.dir);
    document.documentElement.setAttribute('lang', state.lang);
    document.getElementById('lang-select').value = state.lang;
    document.getElementById('nav-cta').textContent = t.navCta;
    document.getElementById('hero-title').textContent = t.heroTitle;
    document.getElementById('hero-copy').textContent = t.heroCopy;
    document.getElementById('hero-cta-primary').textContent = t.ctaPrimary;
    document.getElementById('hero-cta-sec').textContent = t.ctaSec;
    document.getElementById('submit-btn').textContent = t.submitBtn;

    document.getElementById('brand-name').textContent = cfg.academyName;
    document.getElementById('brand-tagline').textContent = cfg.tagline;
    document.getElementById('footer-brand').textContent = cfg.academyName;
    document.getElementById('teacher-caption').textContent = cfg.teacherName;
    document.getElementById('tz-label-inline') && (document.getElementById('tz-label-inline').textContent = tzInfo.label);
    document.getElementById('slots-tz-label').textContent = tzInfo.label;
    document.getElementById('hero-from').textContent = `from ${sym}${p.starter}/mo`;
    document.getElementById('city-eyebrow').textContent = state.activeCity
      ? `Online Quran Classes in ${state.activeCity} & Across Europe`
      : t.eyebrow;

    document.getElementById('curr-gbp').classList.toggle('active', state.currency === 'GBP');
    document.getElementById('curr-eur').classList.toggle('active', state.currency === 'EUR');
    document.getElementById('tz-select').value = state.tz;

    // Contact & Floating WA
    const waDigits = (cfg.whatsappNumber || '').replace(/\D/g, '');
    const waFloat = document.getElementById('wa-float');
    if (waDigits) {
      waFloat.href = `https://wa.me/${waDigits}?text=${encodeURIComponent(`Assalamu Alaikum! I'd like to ask about online Quran classes at ${cfg.academyName}.`)}`;
      waFloat.classList.add('show');
    } else {
      waFloat.classList.remove('show');
    }
    if (cfg.contactEmail || waDigits) {
      const parts = [];
      if (waDigits) parts.push(`WhatsApp: +${waDigits}`);
      if (cfg.contactEmail) parts.push(`Email: ${cfg.contactEmail}`);
      document.getElementById('footer-contact').textContent = parts.join(' · ');
    }

    // Slots
    const slots = getSlots();
    document.getElementById('slots-grid').innerHTML = slots.map(sl => `
      <button type="button" class="slot-btn" data-slot="${sl.label}">
        <div class="slot-time">${sl.short}</div>
        <div class="slot-label">${sl.tag}</div>
      </button>
    `).join('');
    document.querySelectorAll('.slot-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('f-slot').value = btn.dataset.slot;
        document.getElementById('book-trial').scrollIntoView({ behavior: 'smooth' });
      });
    });

    const slotSel = document.getElementById('f-slot');
    slotSel.innerHTML = slots.map(sl => `<option value="${sl.label}">${sl.label} — ${sl.tag}</option>`).join('') +
      `<option value="Weekend Flexible (${tzInfo.label})">Weekend Flexible (${tzInfo.label})</option>`;

    // Courses
    document.getElementById('courses-grid').innerHTML = COURSES.map(c => `
      <article class="card">
        <div>
          <div class="card-tag">${c.tag}</div>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
          <ul>${c.points.map(pt => `<li>${pt}</li>`).join('')}</ul>
        </div>
        <button type="button" class="btn btn-secondary course-btn" data-course="${c.title}" style="width:100%; padding:0.65rem;">Book Free Trial</button>
      </article>
    `).join('');
    document.querySelectorAll('.course-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('f-course').value = btn.dataset.course;
        document.getElementById('book-trial').scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Pricing
    const plans = [
      { name: 'Starter', days: '2 days/week', classes: '8 live classes/mo', base: p.starter, feat: false, list: ['30-minute 1-on-1 lessons', 'Male or Female tutor', 'Free makeup classes'] },
      { name: 'Regular', days: '3 days/week', classes: '12 live classes/mo', base: p.regular, feat: true, list: ['30-minute 1-on-1 lessons', 'Monthly progress reports', 'Tajweed & daily Duas'] },
      { name: 'Intensive / Hifz', days: '5 days/week', classes: '20 live classes/mo', base: p.intensive, feat: false, list: ['Fastest memorization pace', 'Daily revision schedule', 'Priority evening UK/EU slot'] }
    ];
    document.getElementById('pricing-grid').innerHTML = plans.map(pl => `
      <div class="price-card ${pl.feat ? 'featured' : ''}">
        <div>
          <div class="price-top">
            <h3 style="font-size:1.3rem;">${pl.name}</h3>
            ${pl.feat ? '<span class="badge">Most Popular</span>' : ''}
          </div>
          <div>
            <span class="price-amount">${sym}${Math.round(pl.base * mult)}</span>
            <span class="price-unit">/ month per child</span>
          </div>
          ${mult < 1 ? `<div class="price-note">Sibling discount applied (was ${sym}${pl.base})</div>` : `<div style="font-size:0.8rem; color:var(--ink-muted); margin-top:0.4rem;">${pl.days} · ${pl.classes}</div>`}
          <ul style="list-style:none; padding:1rem 0 0; margin:1rem 0 0; border-top:1px solid var(--line); display:grid; gap:0.45rem; font-size:0.84rem; color:var(--ink-muted);">
            ${pl.list.map(i => `<li><strong style="color:var(--emerald); margin-right:0.4rem;">✓</strong>${i}</li>`).join('')}
          </ul>
        </div>
        <button type="button" class="btn ${pl.feat ? 'btn-primary' : 'btn-secondary'} plan-btn" data-days="${pl.days}" style="width:100%;">Start 3-Day Free Trial</button>
      </div>
    `).join('');
    document.querySelectorAll('.plan-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('f-days').value = btn.dataset.days;
        document.getElementById('book-trial').scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Cities
    document.getElementById('cities-grid').innerHTML = CITIES.map(c =>
      `<button type="button" class="city-chip ${state.activeCity === c.name ? 'active' : ''}" data-city="${c.name}">${c.name}</button>`
    ).join('');
    document.querySelectorAll('.city-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const c = CITIES.find(x => x.name === btn.dataset.city);
        state.activeCity = c.name;
        state.tz = c.tz;
        state.currency = TIMEZONES[c.tz].currency;
        document.getElementById('f-country').value = c.country;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // FAQ
    document.getElementById('faq-list').innerHTML = FAQS.map(f =>
      `<details class="faq-item"><summary><span>${f.q}</span><span>+</span></summary><p>${f.a}</p></details>`
    ).join('');
  }

  // Controls
  document.getElementById('curr-gbp').addEventListener('click', () => { state.currency = 'GBP'; render(); });
  document.getElementById('curr-eur').addEventListener('click', () => { state.currency = 'EUR'; render(); });
  document.getElementById('tz-select').addEventListener('change', (e) => {
    state.tz = e.target.value;
    state.currency = TIMEZONES[state.tz].currency;
    render();
  });
  document.getElementById('lang-select').addEventListener('change', (e) => {
    state.lang = e.target.value;
    render();
  });
  document.querySelectorAll('.sib-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.siblings = Number(btn.dataset.sib);
      document.querySelectorAll('.sib-btn').forEach(b => b.classList.toggle('active', b === btn));
      render();
    });
  });

  // Booking form submit
  document.getElementById('trial-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const lead = {
      name: document.getElementById('f-name').value.trim(),
      email: document.getElementById('f-email').value.trim(),
      whatsapp: document.getElementById('f-whatsapp').value.trim(),
      country: document.getElementById('f-country').value,
      course: document.getElementById('f-course').value,
      slot: document.getElementById('f-slot').value,
      age: document.getElementById('f-age').value,
      teacher: document.getElementById('f-teacher').value,
      days: document.getElementById('f-days').value
    };
    state.lastBooking = lead;
    if (location.hostname.endsWith('.netlify.app')) {
      try {
        const formEl = e.target;
        fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(formEl)).toString()
        }).catch(() => {});
      } catch {}
    }

    try {
      const saved = JSON.parse(localStorage.getItem('quran_site_leads') || '[]');
      saved.unshift({ ...lead, createdAt: new Date().toISOString() });
      localStorage.setItem('quran_site_leads', JSON.stringify(saved));
    } catch {}

    document.getElementById('trial-form').style.display = 'none';
    const box = document.getElementById('confirm-box');
    box.classList.add('show');
    document.getElementById('confirm-summary').innerHTML = `
      <div><strong>Name:</strong> ${lead.name} (${lead.country})</div>
      <div><strong>Course:</strong> ${lead.course} · ${lead.days}</div>
      <div><strong>Slot:</strong> ${lead.slot}</div>
      <div><strong>Preferences:</strong> ${lead.teacher} · ${lead.age}</div>
    `;
  });

  document.getElementById('wa-confirm-btn').addEventListener('click', () => {
    const l = state.lastBooking;
    if (!l) return;
    const phone = (cfg.whatsappNumber || '').replace(/\D/g, '');
    const msg = `Assalamu Alaikum! I requested a 3-day free trial at ${cfg.academyName}.\nName: ${l.name}\nCountry: ${l.country}\nCourse: ${l.course}\nTime: ${l.slot}\nTeacher: ${l.teacher}`;
    if (phone) {
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    } else if (cfg.contactEmail) {
      window.location.href = `mailto:${cfg.contactEmail}?subject=${encodeURIComponent('Free Quran Trial Request')}&body=${encodeURIComponent(msg)}`;
    } else {
      alert('Add your WhatsApp number or email inside config.js to enable direct messaging.');
    }
  });

  document.getElementById('ics-btn').addEventListener('click', () => {
    const l = state.lastBooking;
    if (!l) return;
    const start = new Date(Date.now() + 86400000);
    start.setHours(17, 0, 0, 0);
    const end = new Date(start.getTime() + 30 * 60000);
    const fmt = d => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const ics = ['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT',`DTSTART:${fmt(start)}`,`DTEND:${fmt(end)}`,`SUMMARY:Free Quran Trial — ${cfg.academyName}`,`DESCRIPTION:${l.course} | ${l.slot}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quran-free-trial.ics';
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('reset-form-btn').addEventListener('click', () => {
    document.getElementById('trial-form').reset();
    document.getElementById('trial-form').style.display = 'block';
    document.getElementById('confirm-box').classList.remove('show');
  });

  render();

  // PWA Service Worker & Install prompt
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  let deferredPrompt = null;
  const installBtn = document.getElementById('install-app-btn');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn) installBtn.style.display = 'inline-flex';
  });
  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      installBtn.style.display = 'none';
    });
  }
  window.addEventListener('appinstalled', () => {
    if (installBtn) installBtn.style.display = 'none';
  });
})();
