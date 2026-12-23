/* Kieli Kitap — Reusable Design Preview Kit JS Helpers */
(function (global) {
  'use strict';

  const icons = {
    chevronLeft: (size = 22) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    chevronRight: (size = 18) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    chevronDown: (size = 16) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
    openBook: (size = 18) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a3 3 0 0 1 2 1 3 3 0 0 1 2-1h5.5A2.5 2.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 0 0-2 2 2 2 0 0 0-2-2H3.5A1.5 1.5 0 0 1 2 18.5z"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`,
    speaker: (size = 21) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`,
    check: (size = 18) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    sliders: (size = 15) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/></svg>`
  };

  function initEmbed(previewId, headerId = 'standalone-header') {
    const params = new URLSearchParams(window.location.search);
    const isEmbed = params.get('embed') === '1';
    if (isEmbed) {
      document.body.classList.add('is-embed');
      const header = document.getElementById(headerId);
      if (header) header.style.display = 'none';
    }

    function notifyHeight() {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(
          {
            type: 'kk-preview:resize',
            id: previewId,
            height: document.documentElement.scrollHeight
          },
          '*'
        );
      }
    }

    window.addEventListener('resize', notifyHeight);
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => notifyHeight());
      ro.observe(document.body);
    }

    return { params, isEmbed, notifyHeight };
  }

  function copyShareLink(btn, paramMap) {
    const url = new URL(window.location.href);
    Object.entries(paramMap || {}).forEach(([k, v]) => {
      if (v === null || v === undefined) url.searchParams.delete(k);
      else url.searchParams.set(k, String(v));
    });

    const prev = btn ? btn.textContent : '';
    const markCopied = () => {
      if (!btn) return;
      btn.textContent = 'Link Copied!';
      setTimeout(() => {
        btn.textContent = prev;
      }, 1600);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url.href).then(markCopied).catch(() => fallbackCopy(url.href, markCopied));
    } else {
      fallbackCopy(url.href, markCopied);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      onDone();
    } catch (_) {}
    document.body.removeChild(ta);
  }

  function renderStatusBar(timeStr = '9:41') {
    return `
      <div style="height:34px; padding:0 18px; display:flex; align-items:center; justify-content:space-between; font-size:12px; font-weight:600; color:var(--app-text); flex-shrink:0;">
        <span>${timeStr}</span>
        <div style="display:flex; align-items:center; gap:6px;">
          <span>5G</span>
          <span style="display:inline-block; width:22px; height:11px; border:1.5px solid currentColor; border-radius:3px; padding:1.5px;">
            <span style="display:block; width:100%; height:100%; background:currentColor; border-radius:1px;"></span>
          </span>
        </div>
      </div>
    `;
  }

  function renderPlanAppBar({ planName, dayBadge, rightActionsHTML = '' }) {
    return `
      <div style="height:54px; padding:0 8px 0 4px; display:flex; align-items:center; gap:6px; flex-shrink:0; background:var(--app-surface);">
        <div style="width:38px; height:38px; display:flex; align-items:center; justify-content:center; color:var(--app-text); flex-shrink:0;">
          ${icons.chevronLeft(21)}
        </div>
        <div style="flex:1; min-width:0; display:flex; align-items:center; gap:8px;">
          <div style="flex:1; min-width:0; font-size:15px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color:var(--app-text);">${planName}</div>
          <div style="flex-shrink:0; padding:4px 10px; border-radius:20px; background:var(--app-day-badge-bg); color:var(--app-primary); font-size:12px; font-weight:700; white-space:nowrap;">${dayBadge}</div>
        </div>
        ${rightActionsHTML ? `<div style="display:flex; align-items:center; gap:2px; flex-shrink:0;">${rightActionsHTML}</div>` : '<div style="width:4px;"></div>'}
      </div>
    `;
  }

  function renderTimeline({ slot, stepsCount, activeIdx }) {
    return `
      <div class="timeline-rail">
        ${Array.from({ length: stepsCount })
          .map((_, idx) => {
            const isActive = idx === activeIdx;
            const isDone = idx < activeIdx;
            const prevDone = idx > 0 && idx - 1 < activeIdx;
            const size = isActive ? 32 : 28;
            const borderW = isActive ? 2 : 1;
            const bg = isActive ? 'var(--app-card)' : isDone ? 'var(--app-primary)' : 'var(--app-card)';
            const borderColor = isActive || isDone ? 'var(--app-primary)' : 'var(--app-border)';
            const glow = isActive ? 'box-shadow: 0 0 0 4px var(--app-timeline-glow);' : '';
            const content = isDone
              ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--app-on-primary)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
              : `<span style="font-size:${isActive ? 14 : 12}px; font-weight:700; color:${isActive ? 'var(--app-primary)' : 'var(--app-text-sec)'};">${idx + 1}</span>`;
            return `
              <div class="timeline-node">
                ${idx > 0 ? `<div class="timeline-connector" style="background:${prevDone ? 'var(--app-primary)' : 'var(--app-border)'};"></div>` : ''}
                <div class="timeline-bubble" data-action="step" data-slot="${slot}" data-step-idx="${idx}"
                  style="width:${size}px; height:${size}px; background:${bg}; border:${borderW}px solid ${borderColor}; ${glow}">
                  ${content}
                </div>
                ${idx < stepsCount - 1 ? `<div class="timeline-connector" style="background:${isDone ? 'var(--app-primary)' : 'var(--app-border)'};"></div>` : ''}
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function renderBottomCTA({ slot, label, action = 'next-step' }) {
    return `
      <div style="background:var(--app-card); border-top:1px solid var(--app-border); padding:10px 14px 12px; flex-shrink:0;">
        <button data-action="${action}" data-slot="${slot}" type="button"
          style="width:100%; height:46px; border-radius:14px; border:none; background:var(--app-primary); color:var(--app-on-primary); font-size:15px; font-weight:700; display:flex; align-items:center; justify-content:center; gap:8px; cursor:pointer;">
          ${icons.check(18)}
          <span>${label}</span>
        </button>
      </div>
    `;
  }

  global.KKPreviewKit = {
    icons,
    initEmbed,
    copyShareLink,
    renderStatusBar,
    renderPlanAppBar,
    renderTimeline,
    renderBottomCTA
  };
})(window);
