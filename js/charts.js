/* Интерактивные HiDPI-графики без внешних библиотек (100% оффлайн) */
(function () {
  function fmtNum(n) {
    return Math.round(n).toLocaleString('ru-RU');
  }

  function niceMax(val) {
    if (val <= 0) return 100;
    const exp = Math.floor(Math.log10(val));
    const base = Math.pow(10, exp);
    const frac = val / base;
    if (frac <= 1.2) return 1.2 * base;
    if (frac <= 1.5) return 1.5 * base;
    if (frac <= 2) return 2 * base;
    if (frac <= 3) return 3 * base;
    if (frac <= 5) return 5 * base;
    if (frac <= 7.5) return 7.5 * base;
    return 10 * base;
  }

  function roundRectTop(ctx, x, y, w, h, r) {
    if (h <= 0) return;
    const rad = Math.min(r, w / 2, h);
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
  }

  /**
   * options: {
   *   labels: string[],
   *   values: number[],
   *   tooltips?: string[],
   *   limit?: number,
   *   limitLabel?: string,
   *   mode: 'maxLimit' | 'goal', // maxLimit: red when > limit; goal: mint when >= limit
   *   colorStart: string,
   *   colorEnd: string,
   *   unit: string
   * }
   */
  function drawBarChart(canvas, tooltipEl, options) {
    if (!canvas) return;
    const parent = canvas.parentElement;
    const rect = parent.getBoundingClientRect();
    const width = Math.max(240, Math.floor(rect.width));
    const height = Math.max(180, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const {
      labels = [],
      values = [],
      tooltips = [],
      limit = 0,
      limitLabel = '',
      mode = 'maxLimit',
      colorStart = '#38bdf8',
      colorEnd = '#5eead4',
      unit = ''
    } = options;

    const padL = 48;
    const padR = 14;
    const padT = 22;
    const padB = 30;
    const chartW = width - padL - padR;
    const chartH = height - padT - padB;

    const rawMax = Math.max(...values, limit > 0 ? limit * 1.12 : 0, 10);
    const maxVal = niceMax(rawMax);

    const yFor = (v) => padT + chartH - (Math.max(0, v) / maxVal) * chartH;

    function render(hoverIdx) {
      ctx.clearRect(0, 0, width, height);

      // Theme-aware grid / label colors (works on both dark and light themes!)
      const isLight = document.documentElement.getAttribute('data-mode') === 'light';
      const gridZero = isLight ? 'rgba(15,23,42,0.18)' : 'rgba(255,255,255,0.16)';
      const gridLine = isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.065)';
      const axisText = isLight ? 'rgba(15,23,42,0.58)' : 'rgba(203, 216, 240, 0.50)';
      const axisTextActive = isLight ? '#0f172a' : '#f3f7ff';
      const hoverBg = isLight ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.065)';
      const emptyDot = isLight ? 'rgba(15,23,42,0.14)' : 'rgba(255,255,255,0.12)';
      const badgeBg = isLight ? 'rgba(255,255,255,0.92)' : 'rgba(11, 16, 28, 0.88)';
      const limStrokeMax = isLight ? 'rgba(225, 29, 72, 0.85)' : 'rgba(255, 118, 130, 0.85)';
      const limStrokeGoal = isLight ? 'rgba(5, 150, 105, 0.85)' : 'rgba(110, 231, 183, 0.85)';
      const limTextMax = isLight ? '#be123c' : '#ffb3ba';
      const limTextGoal = isLight ? '#047857' : '#a7f3d0';

      // Horizontal grid lines & Y axis labels
      const steps = 4;
      ctx.font = '500 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';

      for (let i = 0; i <= steps; i++) {
        const v = (maxVal / steps) * i;
        const y = yFor(v);
        ctx.strokeStyle = i === 0 ? gridZero : gridLine;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(width - padR, y);
        ctx.stroke();

        ctx.fillStyle = axisText;
        const lbl = v >= 1000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : Math.round(v);
        ctx.fillText(String(lbl), padL - 8, y);
      }

      // Bars
      const count = Math.max(values.length, 1);
      const slotW = chartW / count;
      const barW = Math.max(4, Math.min(34, slotW * (count > 20 ? 0.68 : 0.56)));
      const labelStep = count > 18 ? Math.ceil(count / 8) : (count > 12 ? 2 : 1);

      for (let i = 0; i < values.length; i++) {
        const v = values[i] || 0;
        const cx = padL + slotW * i + slotW / 2;
        const x = cx - barW / 2;
        const y = yFor(v);
        const h = padT + chartH - y;

        // Subtle hover highlight column
        if (i === hoverIdx) {
          ctx.fillStyle = hoverBg;
          ctx.beginPath();
          ctx.roundRect(padL + slotW * i + 2, padT, slotW - 4, chartH, 8);
          ctx.fill();
        }

        if (v > 0) {
          let gStart = colorStart;
          let gEnd = colorEnd;
          if (mode === 'maxLimit' && limit > 0 && v > limit) {
            gStart = '#f43f5e';
            gEnd = '#ff808b';
          } else if (mode === 'goal' && limit > 0 && v >= limit) {
            gStart = '#10b981';
            gEnd = '#6ee7b7';
          }
          const grad = ctx.createLinearGradient(0, y, 0, padT + chartH);
          grad.addColorStop(0, gEnd);
          grad.addColorStop(1, gStart + 'b8');
          ctx.fillStyle = grad;
          roundRectTop(ctx, x, y, barW, h, Math.min(8, barW / 2));
          ctx.fill();

          // Gloss top cap
          ctx.fillStyle = 'rgba(255,255,255,0.32)';
          ctx.fillRect(x + 1, y + 1, Math.max(0, barW - 2), Math.min(2, h));
        } else {
          // Tiny baseline dot for empty slot
          ctx.fillStyle = emptyDot;
          ctx.beginPath();
          ctx.roundRect(x, padT + chartH - 3, barW, 3, 2);
          ctx.fill();
        }

        // X-axis labels
        if (i % labelStep === 0 || i === values.length - 1) {
          ctx.fillStyle = i === hoverIdx ? axisTextActive : axisText;
          ctx.font = '500 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillText(labels[i] || '', cx, padT + chartH + 8);
        }
      }

      // Limit dashed line
      if (limit > 0 && limit <= maxVal * 1.02) {
        const ly = yFor(limit);
        ctx.save();
        ctx.strokeStyle = mode === 'maxLimit' ? limStrokeMax : limStrokeGoal;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(padL, ly);
        ctx.lineTo(width - padR, ly);
        ctx.stroke();
        ctx.restore();

        if (limitLabel) {
          ctx.font = '600 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
          const tw = ctx.measureText(limitLabel).width;
          const bx = Math.max(padL + 4, width - padR - tw - 12);
          const by = Math.max(2, ly - 20);
          ctx.fillStyle = badgeBg;
          ctx.beginPath();
          ctx.roundRect(bx, by, tw + 10, 17, 6);
          ctx.fill();
          ctx.strokeStyle = mode === 'maxLimit' ? limStrokeMax : limStrokeGoal;
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.fillStyle = mode === 'maxLimit' ? limTextMax : limTextGoal;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(limitLabel, bx + 5, by + 8.5);
        }
      }
    }

    render(-1);

    function handleMove(clientX) {
      const bounds = canvas.getBoundingClientRect();
      const x = clientX - bounds.left;
      if (x < padL || x > width - padR || values.length === 0) {
        render(-1);
        if (tooltipEl) tooltipEl.classList.add('hidden');
        return;
      }
      const slotW = chartW / values.length;
      const idx = Math.min(values.length - 1, Math.max(0, Math.floor((x - padL) / slotW)));
      render(idx);
      if (tooltipEl) {
        const cx = padL + slotW * idx + slotW / 2;
        const y = Math.max(padT + 8, yFor(values[idx] || 0));
        const text = tooltips[idx] || `${labels[idx]}: ${fmtNum(values[idx] || 0)} ${unit}`;
        tooltipEl.textContent = text;
        tooltipEl.style.left = `${Math.min(width - 70, Math.max(70, cx))}px`;
        tooltipEl.style.top = `${Math.max(36, y)}px`;
        tooltipEl.classList.remove('hidden');
      }
    }

    canvas.onmousemove = (e) => handleMove(e.clientX);
    canvas.onmouseleave = () => {
      render(-1);
      if (tooltipEl) tooltipEl.classList.add('hidden');
    };
    canvas.ontouchstart = (e) => {
      if (e.touches[0]) handleMove(e.touches[0].clientX);
    };
    canvas.ontouchmove = (e) => {
      if (e.touches[0]) handleMove(e.touches[0].clientX);
    };
  }

  function drawStackedMacrosChart(canvas, tooltipEl, options) {
    if (!canvas) return;
    const parent = canvas.parentElement;
    const rect = parent.getBoundingClientRect();
    const width = Math.max(240, Math.floor(rect.width));
    const height = Math.max(180, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const { labels = [], p = [], f = [], c = [], tooltips = [] } = options;
    const totals = labels.map((_, i) => (p[i] || 0) + (f[i] || 0) + (c[i] || 0));
    const maxVal = niceMax(Math.max(...totals, 100));

    const padL = 44;
    const padR = 14;
    const padT = 22;
    const padB = 30;
    const chartW = width - padL - padR;
    const chartH = height - padT - padB;
    const yFor = (v) => padT + chartH - (v / maxVal) * chartH;

    function render(hoverIdx) {
      const isLight = document.documentElement.getAttribute('data-mode') === 'light';
      const gridZero = isLight ? 'rgba(15,23,42,0.18)' : 'rgba(255,255,255,0.16)';
      const gridLine = isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.065)';
      const axisText = isLight ? 'rgba(15,23,42,0.58)' : 'rgba(203, 216, 240, 0.50)';
      const axisTextActive = isLight ? '#0f172a' : '#f3f7ff';
      const hoverBg = isLight ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.065)';

      ctx.clearRect(0, 0, width, height);
      ctx.font = '500 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';

      for (let i = 0; i <= 4; i++) {
        const v = (maxVal / 4) * i;
        const y = yFor(v);
        ctx.strokeStyle = i === 0 ? gridZero : gridLine;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(width - padR, y);
        ctx.stroke();
        ctx.fillStyle = axisText;
        ctx.fillText(`${Math.round(v)}г`, padL - 6, y);
      }

      const count = Math.max(labels.length, 1);
      const slotW = chartW / count;
      const barW = Math.max(4, Math.min(34, slotW * (count > 20 ? 0.68 : 0.56)));
      const labelStep = count > 18 ? Math.ceil(count / 8) : (count > 12 ? 2 : 1);

      for (let i = 0; i < labels.length; i++) {
        const cx = padL + slotW * i + slotW / 2;
        const x = cx - barW / 2;
        let curTop = padT + chartH;

        if (i === hoverIdx) {
          ctx.fillStyle = hoverBg;
          ctx.beginPath();
          ctx.roundRect(padL + slotW * i + 2, padT, slotW - 4, chartH, 8);
          ctx.fill();
        }

        const segs = [
          { v: p[i] || 0, color: '#56ccf2' },
          { v: f[i] || 0, color: '#f5b041' },
          { v: c[i] || 0, color: '#4cd997' }
        ];
        segs.forEach((seg, si) => {
          if (seg.v <= 0) return;
          const h = (seg.v / maxVal) * chartH;
          curTop -= h;
          ctx.fillStyle = seg.color;
          if (si === segs.length - 1 || segs.slice(si + 1).every((s) => s.v <= 0)) {
            roundRectTop(ctx, x, curTop, barW, h, Math.min(6, barW / 2));
            ctx.fill();
          } else {
            ctx.fillRect(x, curTop, barW, h);
          }
        });

        if (i % labelStep === 0 || i === labels.length - 1) {
          ctx.fillStyle = i === hoverIdx ? axisTextActive : axisText;
          ctx.font = '500 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillText(labels[i] || '', cx, padT + chartH + 8);
        }
      }
    }

    render(-1);

    function handleMove(clientX) {
      const bounds = canvas.getBoundingClientRect();
      const x = clientX - bounds.left;
      if (x < padL || x > width - padR || labels.length === 0) {
        render(-1);
        if (tooltipEl) tooltipEl.classList.add('hidden');
        return;
      }
      const slotW = chartW / labels.length;
      const idx = Math.min(labels.length - 1, Math.max(0, Math.floor((x - padL) / slotW)));
      render(idx);
      if (tooltipEl) {
        const cx = padL + slotW * idx + slotW / 2;
        tooltipEl.textContent = tooltips[idx] || `${labels[idx]}: Б ${Math.round(p[idx] || 0)} · Ж ${Math.round(f[idx] || 0)} · У ${Math.round(c[idx] || 0)}`;
        tooltipEl.style.left = `${Math.min(width - 95, Math.max(95, cx))}px`;
        tooltipEl.style.top = `${Math.max(40, yFor(totals[idx] || 0))}px`;
        tooltipEl.classList.remove('hidden');
      }
    }

    canvas.onmousemove = (e) => handleMove(e.clientX);
    canvas.onmouseleave = () => {
      render(-1);
      if (tooltipEl) tooltipEl.classList.add('hidden');
    };
    canvas.ontouchstart = (e) => {
      if (e.touches[0]) handleMove(e.touches[0].clientX);
    };
  }

  function renderMacroDonutSvg(p, f, c) {
    const pCal = p * 4;
    const fCal = f * 9;
    const cCal = c * 4;
    const total = pCal + fCal + cCal;
    const r = 44;
    const circ = 2 * Math.PI * r;

    const isLight = document.documentElement.getAttribute('data-mode') === 'light';
    const trackCol = isLight ? 'rgba(15,23,42,0.10)' : 'rgba(255,255,255,0.08)';
    const txtMain = isLight ? '#0f172a' : '#f3f7ff';
    const txtSub = isLight ? 'rgba(15,23,42,0.58)' : 'rgba(203,216,240,0.55)';

    if (total <= 0) {
      return `
        <svg viewBox="0 0 120 120" width="120" height="120" aria-label="Распределение БЖУ">
          <circle cx="60" cy="60" r="${r}" fill="none" stroke="${trackCol}" stroke-width="14"/>
          <text x="60" y="64" text-anchor="middle" fill="${txtSub}" font-size="13" font-weight="600">0%</text>
        </svg>`;
    }

    const pLen = (pCal / total) * circ;
    const fLen = (fCal / total) * circ;
    const cLen = (cCal / total) * circ;

    return `
      <svg viewBox="0 0 120 120" width="120" height="120" aria-label="Распределение БЖУ">
        <circle cx="60" cy="60" r="${r}" fill="none" stroke="${trackCol}" stroke-width="14"/>
        <circle cx="60" cy="60" r="${r}" fill="none" stroke="#56ccf2" stroke-width="14"
          stroke-dasharray="${pLen} ${circ}" stroke-dashoffset="0" transform="rotate(-90 60 60)"/>
        <circle cx="60" cy="60" r="${r}" fill="none" stroke="#f5b041" stroke-width="14"
          stroke-dasharray="${fLen} ${circ}" stroke-dashoffset="${-pLen}" transform="rotate(-90 60 60)"/>
        <circle cx="60" cy="60" r="${r}" fill="none" stroke="#4cd997" stroke-width="14"
          stroke-dasharray="${cLen} ${circ}" stroke-dashoffset="${-(pLen + fLen)}" transform="rotate(-90 60 60)"/>
        <text x="60" y="57" text-anchor="middle" fill="${txtMain}" font-size="15" font-weight="700">${Math.round(total)}</text>
        <text x="60" y="72" text-anchor="middle" fill="${txtSub}" font-size="10">ккал/день</text>
      </svg>`;
  }

  window.LIMIT_CHARTS = {
    drawBarChart,
    drawStackedMacrosChart,
    renderMacroDonutSvg
  };
})();
