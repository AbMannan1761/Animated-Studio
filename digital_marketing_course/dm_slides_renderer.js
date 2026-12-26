/**
 * Digital Marketing Masterclass (SDM 2510) — Animated Slide Visual Renderer
 * Works seamlessly inside ABM Academy Live Motion Studio (Dark & Light Themes)
 * Supports 7 rich pedagogical layout types:
 *   1. 'hero'       - Title, hook, big concept + key takeaway pill & icon visual
 *   2. 'compare'    - Side-by-side comparison (Left vs Right cards with VS badge)
 *   3. 'flow'       - Sequential step-by-step animated reveal (.seq-box + arrows)
 *   4. 'grid'       - 3 or 4 pillar cards with icons, titles, and concise points
 *   5. 'funnel'     - Stacked funnel / pyramid / hierarchy diagram
 *   6. 'code'       - Practical formula, code snippet, or template showcase
 *   7. 'checklist'  - Actionable summary, pro-tips & homework / practice task
 */

window.DM_COURSE_CLASSES = window.DM_COURSE_CLASSES || [];

window.renderDMSlide = function (slide, idx, total, classMeta) {
  const stepNum = String(idx + 1).padStart(2, '0');
  const totNum = String(total).padStart(2, '0');
  const accent = slide.accent || '#00F0FF';
  const badge = slide.badge || `ক্লাস ${String(classMeta.num).padStart(2, '0')} • স্লাইড ${stepNum}/${totNum}`;
  const layout = slide.layout || 'hero';

  const badgeHtml = `
    <div style="display:flex; align-items:center; justify-content:space-between; width:100%; margin-bottom:10px;">
      <span style="padding:5px 14px; border-radius:20px; background:rgba(0,240,255,0.12); border:1px solid ${accent}; color:${accent}; font-size:13px; font-weight:700; letter-spacing:0.3px;">
        ${slide.icon || '🎯'} ${badge}
      </span>
      <span style="font-size:12px; color:var(--text-muted); font-weight:700; font-family:'Fira Code', monospace;">
        SDM 2510 • CLASS ${String(classMeta.num).padStart(2, '0')}
      </span>
    </div>
  `;

  if (layout === 'thumbnail') {
    const bnDigits = (n) => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
    const classNumBn = bnDigits(String(classMeta.num).padStart(2, '0'));
    const agendaHtml = (slide.agenda || []).map((topic, i) => `
      <div class="seq-box" style="animation-delay:${0.18 + i * 0.18}s; display:flex; align-items:center; gap:10px; background:var(--bg-card); border:1px solid var(--border-color); border-left:3px solid ${accent}; border-radius:10px; padding:8px 12px;">
        <span style="width:24px; height:24px; border-radius:50%; background:rgba(0,240,255,0.16); color:${accent}; font-weight:800; font-size:12px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">${bnDigits(i + 1)}</span>
        <span style="color:var(--text-main); font-size:13.5px; font-weight:700; line-height:1.3;">${topic}</span>
      </div>
    `).join('');

    return `
      <div style="width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; padding:10px 14px; position:relative;">
        <!-- Top Thumbnail Ribbon -->
        <div style="display:flex; align-items:center; justify-content:space-between; width:100%; margin-bottom:14px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="padding:6px 16px; border-radius:8px; background:linear-gradient(135deg, #00F0FF, #38bdf8); color:#060810; font-size:14px; font-weight:900; letter-spacing:0.4px; box-shadow:0 4px 16px rgba(0,240,255,0.35);">
              🎬 ক্লাস ${classNumBn} • ${slide.ordinalBn || ''} ক্লাস
            </span>
            <span style="padding:5px 12px; border-radius:20px; background:rgba(192,132,252,0.14); border:1px solid #c084fc; color:#c084fc; font-size:12.5px; font-weight:700;">
              ${classMeta.module}
            </span>
          </div>
          <span style="padding:4px 12px; border-radius:20px; background:rgba(16,185,129,0.15); border:1px solid #10b981; color:#10b981; font-size:12px; font-weight:800;">
            ABM Academy • SDM 2510
          </span>
        </div>

        <!-- Main Thumbnail Split -->
        <div style="display:flex; align-items:center; gap:24px; flex:1;">
          <!-- Left: Big Poster Headline -->
          <div style="flex:1.1; display:flex; flex-direction:column; gap:14px;">
            <div style="display:inline-flex; align-items:center; gap:10px;">
              <span class="bob" style="font-size:46px; line-height:1;">${slide.heroEmoji || '🚀'}</span>
              <span style="font-size:13px; font-weight:800; color:#f59e0b; text-transform:uppercase; letter-spacing:1px;">Digital Marketing Masterclass</span>
            </div>
            <h1 style="font-size:33px; font-weight:800; line-height:1.22; color:#FFF; margin:0; text-shadow:0 2px 18px rgba(0,240,255,0.18);">
              ${slide.heading}
            </h1>
            <p style="font-size:14.5px; color:var(--text-secondary); line-height:1.5; margin:0;">
              ${slide.subtitle || ''}
            </p>
            <div style="display:flex; align-items:center; gap:10px; margin-top:4px;">
              <span style="padding:7px 16px; border-radius:10px; background:linear-gradient(135deg, rgba(16,185,129,0.22), rgba(0,240,255,0.18)); border:1.5px solid #10b981; color:#10b981; font-size:13.5px; font-weight:800;">
                ▶ চলুন ধাপে ধাপে শিখি (${bnDigits(total)}টি স্লাইড)
              </span>
            </div>
          </div>

          <!-- Right: What We Will Learn Today Box -->
          <div style="flex:1; background:rgba(14,19,34,0.65); border:1.5px solid var(--border-color); border-radius:16px; padding:14px 16px; display:flex; flex-direction:column; gap:8px;">
            <div style="font-size:14.5px; font-weight:800; color:#f59e0b; display:flex; align-items:center; gap:8px; padding-bottom:6px; border-bottom:1px solid var(--border-color);">
              <span>📋</span>
              <span>আজকের ক্লাসে আমরা কী কী শিখবো:</span>
            </div>
            <div style="display:flex; flex-direction:column; gap:7px;">
              ${agendaHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (layout === 'hero') {
    const highlights = (slide.points || []).map((pt, i) => `
      <div class="seq-box" style="animation-delay:${0.2 + i * 0.28}s; display:flex; align-items:flex-start; gap:10px; background:var(--bg-card); border:1px solid var(--border-color); border-left:3px solid ${accent}; border-radius:10px; padding:10px 14px;">
        <span style="color:${accent}; font-weight:800; font-size:15px;">✦</span>
        <span style="color:var(--text-main); font-size:14.5px; line-height:1.4; font-weight:600;">${pt}</span>
      </div>
    `).join('');

    return `
      <div style="width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; padding:8px 10px;">
        ${badgeHtml}
        <div style="display:flex; align-items:center; gap:28px; flex:1;">
          <div style="flex:1.35; display:flex; flex-direction:column; gap:12px;">
            <h1 style="font-size:32px; font-weight:800; line-height:1.22; color:#FFF; margin:0;">${slide.heading || slide.title}</h1>
            <p style="font-size:15.5px; color:var(--text-secondary); line-height:1.5; margin:0;">${slide.subtitle || ''}</p>
            <div style="display:flex; flex-direction:column; gap:8px; margin-top:4px;">
              ${highlights}
            </div>
          </div>
          <div style="flex:0.85; display:flex; flex-direction:column; align-items:center; justify-content:center;">
            <div class="bob" style="width:230px; min-height:220px; border-radius:22px; background:linear-gradient(145deg, rgba(0,240,255,0.12), rgba(192,132,252,0.12)); border:2px solid ${accent}; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:20px; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.28);">
              <div style="font-size:62px; margin-bottom:10px;">${slide.heroEmoji || '🚀'}</div>
              <div style="font-size:16px; font-weight:800; color:${accent}; line-height:1.3;">${slide.heroLabel || ''}</div>
              ${slide.heroStat ? `<div style="margin-top:8px; padding:5px 12px; border-radius:12px; background:rgba(16,185,129,0.16); color:#10b981; font-size:12.5px; font-weight:700;">${slide.heroStat}</div>` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (layout === 'compare') {
    const leftItems = (slide.left?.items || []).map(it => `<li style="margin-bottom:6px; color:var(--text-main); font-size:14px; line-height:1.4;">${it}</li>`).join('');
    const rightItems = (slide.right?.items || []).map(it => `<li style="margin-bottom:6px; color:var(--text-main); font-size:14px; line-height:1.4;">${it}</li>`).join('');
    return `
      <div style="width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; padding:8px 10px;">
        ${badgeHtml}
        <h1 style="font-size:28px; font-weight:800; color:#FFF; text-align:center; margin:0 0 16px 0;">${slide.heading || slide.title}</h1>
        <div style="display:flex; align-items:stretch; justify-content:center; gap:18px; width:100%;">
          <div class="seq-box" style="animation-delay:0.2s; flex:1; background:var(--bg-card); border:1.5px solid ${slide.left?.color || '#ef4444'}; border-radius:16px; padding:18px 20px;">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <span style="font-size:26px;">${slide.left?.icon || '❌'}</span>
              <span style="font-size:18px; font-weight:800; color:${slide.left?.color || '#ef4444'};">${slide.left?.title || ''}</span>
            </div>
            <ul style="padding-left:18px; margin:0;">${leftItems}</ul>
          </div>
          <div style="display:flex; align-items:center; justify-content:center;">
            <div style="width:44px; height:44px; border-radius:50%; background:linear-gradient(135deg,#00F0FF,#c084fc); color:#060810; font-weight:900; font-size:15px; display:flex; align-items:center; justify-content:center; box-shadow:0 0 18px rgba(0,240,255,0.4);">VS</div>
          </div>
          <div class="seq-box" style="animation-delay:0.55s; flex:1; background:var(--bg-card); border:1.5px solid ${slide.right?.color || '#10b981'}; border-radius:16px; padding:18px 20px;">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <span style="font-size:26px;">${slide.right?.icon || '✅'}</span>
              <span style="font-size:18px; font-weight:800; color:${slide.right?.color || '#10b981'};">${slide.right?.title || ''}</span>
            </div>
            <ul style="padding-left:18px; margin:0;">${rightItems}</ul>
          </div>
        </div>
        ${slide.footerNote ? `<div style="margin-top:14px; text-align:center; padding:8px 16px; border-radius:10px; background:rgba(0,240,255,0.08); border:1px dashed ${accent}; color:${accent}; font-size:13.5px; font-weight:700;">💡 ${slide.footerNote}</div>` : ''}
      </div>
    `;
  }

  if (layout === 'flow') {
    const steps = slide.steps || [];
    const colors = ['#00F0FF', '#c084fc', '#10b981', '#f59e0b', '#ec4899'];
    const flowHtml = steps.map((st, i) => {
      const col = st.color || colors[i % colors.length];
      const arrow = i < steps.length - 1
        ? `<div class="seq-box" style="animation-delay:${0.35 + i * 0.4}s; font-size:24px; color:${accent}; font-weight:900; flex-shrink:0;">➔</div>`
        : '';
      return `
        <div class="seq-box step-badge-card" style="animation-delay:${0.15 + i * 0.4}s; flex:1; min-width:130px; background:var(--bg-card); border:1.5px solid ${col}; border-radius:14px; padding:14px 12px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:6px;">
          <div style="font-size:11px; font-weight:800; color:${col}; font-family:'Fira Code', monospace;">STEP 0${i + 1}</div>
          <div style="font-size:28px;">${st.icon || '🔹'}</div>
          <div style="font-size:14.5px; font-weight:800; color:#FFF; line-height:1.25;">${st.title}</div>
          <div style="font-size:12.5px; color:var(--text-secondary); line-height:1.35;">${st.desc}</div>
        </div>
        ${arrow}
      `;
    }).join('');

    return `
      <div style="width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; padding:8px 10px;">
        ${badgeHtml}
        <h1 style="font-size:28px; font-weight:800; color:#FFF; text-align:center; margin:0 0 6px 0;">${slide.heading || slide.title}</h1>
        ${slide.subtitle ? `<p style="font-size:14.5px; color:var(--text-secondary); text-align:center; margin:0 0 18px 0;">${slide.subtitle}</p>` : '<div style="height:12px;"></div>'}
        <div style="display:flex; align-items:center; justify-content:center; gap:10px; width:100%;">
          ${flowHtml}
        </div>
        ${slide.footerNote ? `<div style="margin-top:16px; text-align:center; padding:8px 16px; border-radius:10px; background:rgba(16,185,129,0.1); border:1px solid #10b981; color:#10b981; font-size:13.5px; font-weight:700;">⚡ ${slide.footerNote}</div>` : ''}
      </div>
    `;
  }

  if (layout === 'grid') {
    const cards = slide.cards || [];
    const colors = ['#00F0FF', '#10b981', '#f59e0b', '#c084fc'];
    const cols = cards.length === 4 ? 'repeat(2, 1fr)' : `repeat(${Math.min(cards.length, 3)}, 1fr)`;
    const cardsHtml = cards.map((c, i) => {
      const col = c.color || colors[i % colors.length];
      return `
        <div class="seq-box" style="animation-delay:${0.18 + i * 0.25}s; background:var(--bg-card); border:1.5px solid ${col}; border-radius:14px; padding:14px 16px; display:flex; flex-direction:column; gap:6px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:24px;">${c.icon || '📌'}</span>
            <span style="font-size:16px; font-weight:800; color:${col};">${c.title}</span>
          </div>
          <div style="font-size:13.5px; color:var(--text-secondary); line-height:1.45;">${c.desc}</div>
        </div>
      `;
    }).join('');

    return `
      <div style="width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; padding:8px 10px;">
        ${badgeHtml}
        <h1 style="font-size:27px; font-weight:800; color:#FFF; text-align:center; margin:0 0 14px 0;">${slide.heading || slide.title}</h1>
        <div style="display:grid; grid-template-columns:${cols}; gap:14px; width:100%;">
          ${cardsHtml}
        </div>
        ${slide.footerNote ? `<div style="margin-top:12px; text-align:center; font-size:13px; color:var(--accent); font-weight:700;">💡 ${slide.footerNote}</div>` : ''}
      </div>
    `;
  }

  if (layout === 'funnel') {
    const layers = slide.layers || [];
    const colors = ['#00F0FF', '#38bdf8', '#c084fc', '#10b981', '#f59e0b'];
    const layersHtml = layers.map((ly, i) => {
      const col = ly.color || colors[i % colors.length];
      const widthPct = Math.max(54, 96 - i * 11);
      return `
        <div class="seq-box" style="animation-delay:${0.2 + i * 0.3}s; width:${widthPct}%; margin:0 auto; background:var(--bg-card); border:1.5px solid ${col}; border-left:5px solid ${col}; border-radius:12px; padding:10px 18px; display:flex; align-items:center; justify-content:space-between; gap:14px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:22px;">${ly.icon || '🔻'}</span>
            <span style="font-size:15.5px; font-weight:800; color:${col};">${ly.title}</span>
          </div>
          <span style="font-size:13.5px; color:var(--text-main); text-align:right;">${ly.desc}</span>
        </div>
      `;
    }).join('');

    return `
      <div style="width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; padding:8px 10px;">
        ${badgeHtml}
        <h1 style="font-size:27px; font-weight:800; color:#FFF; text-align:center; margin:0 0 14px 0;">${slide.heading || slide.title}</h1>
        <div style="display:flex; flex-direction:column; gap:10px; width:100%;">
          ${layersHtml}
        </div>
      </div>
    `;
  }

  if (layout === 'code') {
    const escapedCode = (slide.code || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    const tips = (slide.tips || []).map((t, i) => `
      <div class="seq-box" style="animation-delay:${0.25 + i * 0.25}s; padding:8px 12px; border-radius:10px; background:var(--bg-card); border-left:3px solid #10b981; font-size:13.5px; color:var(--text-main);">
        ✅ ${t}
      </div>
    `).join('');

    return `
      <div style="width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; padding:8px 10px;">
        ${badgeHtml}
        <h1 style="font-size:26px; font-weight:800; color:#FFF; margin:0 0 10px 0;">${slide.heading || slide.title}</h1>
        <div style="background:#0a0f1d; border:1.5px solid ${accent}; border-radius:14px; padding:14px 18px; font-family:'Fira Code', monospace; font-size:13px; color:#38bdf8; line-height:1.5; white-space:pre-wrap; overflow:hidden; box-shadow:inset 0 0 20px rgba(0,240,255,0.06);">${escapedCode}</div>
        ${tips ? `<div style="display:grid; grid-template-columns:repeat(2,1fr); gap:10px; margin-top:12px;">${tips}</div>` : ''}
      </div>
    `;
  }

  // Default: 'checklist' (Actionable Summary + Pro-Tips + Practice Task)
  const items = (slide.items || []).map((it, i) => `
    <div class="seq-box" style="animation-delay:${0.18 + i * 0.22}s; display:flex; align-items:center; gap:10px; background:var(--bg-card); border:1px solid var(--border-color); border-radius:10px; padding:9px 14px;">
      <span style="width:22px; height:22px; border-radius:6px; background:rgba(16,185,129,0.2); color:#10b981; font-weight:800; font-size:13px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">✓</span>
      <span style="font-size:14px; color:var(--text-main); font-weight:600;">${it}</span>
    </div>
  `).join('');

  return `
    <div style="width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; padding:8px 10px;">
      ${badgeHtml}
      <h1 style="font-size:27px; font-weight:800; color:#FFF; margin:0 0 12px 0;">${slide.heading || slide.title}</h1>
      <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:10px; width:100%;">
        ${items}
      </div>
      ${slide.homework ? `
        <div class="seq-box" style="animation-delay:0.9s; margin-top:14px; padding:12px 16px; border-radius:12px; background:linear-gradient(135deg, rgba(245,158,11,0.16), rgba(0,240,255,0.12)); border:1.5px solid #f59e0b; display:flex; align-items:center; gap:12px;">
          <span style="font-size:26px;">🛠️</span>
          <div>
            <div style="font-size:12px; font-weight:800; color:#f59e0b; text-transform:uppercase;">প্র্যাকটিস ও ক্লাস অ্যাসাইনমেন্ট</div>
            <div style="font-size:14px; color:#FFF; font-weight:700; margin-top:2px;">${slide.homework}</div>
          </div>
        </div>
      ` : ''}
    </div>
  `;
};

// Helper: Bengali ordinal label for Class 1..35
window.getBnOrdinal = function (num) {
  const map = {
    1: '১ম', 2: '২য়', 3: '৩য়', 4: '৪র্থ', 5: '৫ম',
    6: '৬ষ্ঠ', 7: '৭ম', 8: '৮ম', 9: '৯ম', 10: '১০ম'
  };
  if (map[num]) return map[num];
  const bn = String(num).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  return bn + 'তম';
};

// Automatically builds full scenes array with a YouTube-style Intro Thumbnail Slide as Slide 01
window.buildDMClassScenes = function (cls) {
  const cleanTitle = (cls.title || '').replace(/^Class\s*\d+:\s*/i, '').trim();
  const ordinalBn = window.getBnOrdinal(cls.num);
  const firstHero = (cls.slides && cls.slides[0]) || {};
  const agenda = (cls.slides || []).map(s => s.title || s.heading || '');
  const bnDigits = (n) => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);

  const agendaSpoken = agenda.map((t, i) => `${bnDigits(i + 1)}) ${t}`).join('। ');

  const introSlide = {
    layout: 'thumbnail',
    title: `ক্লাস ${bnDigits(String(cls.num).padStart(2, '0'))} পরিচিতি ও থাম্বনেইল`,
    ordinalBn: ordinalBn,
    heading: cleanTitle,
    subtitle: firstHero.subtitle || `${cls.module} — ধাপে ধাপে সহজ বাংলায় সম্পূর্ণ প্র্যাকটিক্যাল আলোচনা।`,
    heroEmoji: firstHero.heroEmoji || '🎯',
    accent: '#00F0FF',
    agenda: agenda,
    script: `আসসালামু আলাইকুম বন্ধুরা! স্বাগতম আমাদের ডিজিটাল মার্কেটিং মাস্টারক্লাসের ${ordinalBn} ক্লাসে। আজকের ক্লাসের মূল বিষয় হলো— "${cleanTitle}"। আজকের এই ক্লাসে আমরা ধাপে ধাপে যে বিষয়গুলো শিখবো তা হলো: ${agendaSpoken}। প্রতিটি বিষয় আমরা সহজ বাংলায় এবং বাস্তব উদাহরণ দিয়ে বুঝবো, যাতে আপনি নিজে শিখে অন্যদেরও শেখাতে পারেন। তাহলে আর দেরি না করে চলুন শুরু করা যাক!`
  };

  const allSlides = [introSlide, ...(cls.slides || [])];
  const total = allSlides.length;

  return allSlides.map((sl, idx) => ({
    title: sl.title,
    script: sl.script,
    renderVisual: () => window.renderDMSlide(sl, idx, total, cls)
  }));
};
