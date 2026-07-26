// ============================================================
// CHARTS.JS — Embedded Finance Data Visualization Portfolio
// D3.js interactive charts with scroll-triggered animations
// ============================================================

(function () {
  "use strict";

  // ─── Utility: Format currency ─────────────────────────────
  function fmt(val, unit) {
    if (unit === "T") return `$${val}T`;
    if (unit === "B") return `$${val}B`;
    if (val >= 1000) return `$${(val / 1000).toFixed(1)}T`;
    return `$${val}B`;
  }

  function fmtTrillion(val) {
    if (val >= 1) return `$${val.toFixed(1)}T`;
    if (val >= 0.1) return `$${(val * 1000).toFixed(0)}B`;
    return `$${(val * 1000).toFixed(0)}B`;
  }

  function growthPercent(a, b) {
    return Math.round(((b - a) / a) * 100);
  }

  // ─── Intersection Observer for scroll animations ──────────
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          // Trigger chart rendering if needed
          const chartFn = entry.target.dataset.chartInit;
          if (chartFn && !entry.target.dataset.rendered) {
            entry.target.dataset.rendered = "true";
            chartRenderers[chartFn]?.();
          }
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
  );

  // Observe all animate-in elements
  document.querySelectorAll(".animate-in").forEach((el) => observer.observe(el));

  // Chart renderers registry
  const chartRenderers = {};

  // ─── VIZ 1: The $7 Trillion Shift ────────────────────────
  function renderTrillionShift() {
    const d = DATA.trillionShift;
    const container = document.getElementById("trillion-shift-chart");

    // Create the proportional circles comparison
    const width = container.clientWidth;
    const height = 340;
    const svg = d3.select(container)
      .append("svg")
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", `0 0 ${width} ${height}`);

    // Calculate circle sizes proportional to values
    const maxRadius = Math.min(width * 0.18, 120);
    const scale = d3.scaleSqrt()
      .domain([0, d.total2026])
      .range([0, maxRadius]);

    const r2021 = scale(d.total2021);
    const r2026 = scale(d.total2026);

    // Positions
    const cx1 = width * 0.28;
    const cx2 = width * 0.72;
    const cy = height * 0.5;

    // 2021 Circle
    const g2021 = svg.append("g");

    // Glow filter
    const defs = svg.append("defs");
    const filter = defs.append("filter").attr("id", "glow");
    filter.append("feGaussianBlur").attr("stdDeviation", "4").attr("result", "coloredBlur");
    const feMerge = filter.append("feMerge");
    feMerge.append("feMergeNode").attr("in", "coloredBlur");
    feMerge.append("feMergeNode").attr("in", "SourceGraphic");

    // Gradient for 2021
    const grad1 = defs.append("radialGradient").attr("id", "grad-2021");
    grad1.append("stop").attr("offset", "0%").attr("stop-color", "#4361ee").attr("stop-opacity", 0.3);
    grad1.append("stop").attr("offset", "100%").attr("stop-color", "#4361ee").attr("stop-opacity", 0.08);

    // Gradient for 2026
    const grad2 = defs.append("radialGradient").attr("id", "grad-2026");
    grad2.append("stop").attr("offset", "0%").attr("stop-color", "#06d6a0").attr("stop-opacity", 0.35);
    grad2.append("stop").attr("offset", "100%").attr("stop-color", "#4361ee").attr("stop-opacity", 0.1);

    // Animated circles
    g2021.append("circle")
      .attr("cx", cx1).attr("cy", cy)
      .attr("r", 0)
      .attr("fill", "url(#grad-2021)")
      .attr("stroke", "#4361ee")
      .attr("stroke-width", 2)
      .attr("stroke-opacity", 0.5)
      .attr("filter", "url(#glow)")
      .transition().duration(1200).ease(d3.easeCubicOut)
      .attr("r", r2021);

    // Pulsing ring
    g2021.append("circle")
      .attr("cx", cx1).attr("cy", cy)
      .attr("r", r2021)
      .attr("fill", "none")
      .attr("stroke", "#4361ee")
      .attr("stroke-width", 1)
      .attr("stroke-opacity", 0.2);

    // 2021 labels
    g2021.append("text")
      .attr("x", cx1).attr("y", cy - r2021 - 28)
      .attr("text-anchor", "middle")
      .attr("fill", "#8b949e")
      .attr("font-size", "0.8rem")
      .attr("letter-spacing", "0.1em")
      .text("2021");

    g2021.append("text")
      .attr("x", cx1).attr("y", cy + 8)
      .attr("text-anchor", "middle")
      .attr("fill", "#e6edf3")
      .attr("font-size", "clamp(1.6rem, 3vw, 2.2rem)")
      .attr("font-weight", "800")
      .text("$2.6T");

    g2021.append("text")
      .attr("x", cx1).attr("y", cy + 30)
      .attr("text-anchor", "middle")
      .attr("fill", "#484f58")
      .attr("font-size", "0.75rem")
      .text(`~${d.percentOfUS2021}% of US transactions`);

    // 2026 Circle
    const g2026 = svg.append("g");

    g2026.append("circle")
      .attr("cx", cx2).attr("cy", cy)
      .attr("r", 0)
      .attr("fill", "url(#grad-2026)")
      .attr("stroke", "#06d6a0")
      .attr("stroke-width", 2)
      .attr("stroke-opacity", 0.5)
      .attr("filter", "url(#glow)")
      .transition().duration(1500).ease(d3.easeCubicOut).delay(400)
      .attr("r", r2026);

    g2026.append("circle")
      .attr("cx", cx2).attr("cy", cy)
      .attr("r", r2026)
      .attr("fill", "none")
      .attr("stroke", "#06d6a0")
      .attr("stroke-width", 1)
      .attr("stroke-opacity", 0.2);

    // 2026 labels
    g2026.append("text")
      .attr("x", cx2).attr("y", cy - r2026 - 28)
      .attr("text-anchor", "middle")
      .attr("fill", "#8b949e")
      .attr("font-size", "0.8rem")
      .attr("letter-spacing", "0.1em")
      .text("2026 FORECAST");

    g2026.append("text")
      .attr("x", cx2).attr("y", cy + 8)
      .attr("text-anchor", "middle")
      .attr("fill", "#e6edf3")
      .attr("font-size", "clamp(1.6rem, 3vw, 2.6rem)")
      .attr("font-weight", "800")
      .text("$7T+");

    g2026.append("text")
      .attr("x", cx2).attr("y", cy + 30)
      .attr("text-anchor", "middle")
      .attr("fill", "#484f58")
      .attr("font-size", "0.75rem")
      .text(`~${d.percentOfUS2026}% of US transactions`);

    // Arrow in the middle
    const arrowX = (cx1 + cx2) / 2;
    svg.append("text")
      .attr("x", arrowX).attr("y", cy - 12)
      .attr("text-anchor", "middle")
      .attr("fill", "#06d6a0")
      .attr("font-size", "0.8rem")
      .attr("font-weight", "700")
      .text("2.7×");

    svg.append("text")
      .attr("x", arrowX).attr("y", cy + 8)
      .attr("text-anchor", "middle")
      .attr("fill", "#484f58")
      .attr("font-size", "1.4rem")
      .text("→");

    svg.append("text")
      .attr("x", arrowX).attr("y", cy + 28)
      .attr("text-anchor", "middle")
      .attr("fill", "#484f58")
      .attr("font-size", "0.7rem")
      .text("growth");

    // Breakdown grid
    const grid = document.getElementById("breakdown-grid");
    d.breakdown.forEach((item, i) => {
      const growth = growthPercent(item.value2021, item.value2026);
      const div = document.createElement("div");
      div.className = "breakdown-item";
      div.style.animationDelay = `${i * 100}ms`;
      div.innerHTML = `
        <div class="breakdown-item-label">
          <span class="dot" style="background: ${item.color};"></span>
          ${item.segment}
        </div>
        <div class="breakdown-item-values">
          <span class="from">${fmtTrillion(item.value2021)}</span>
          <span class="arrow">→</span>
          <span class="to" style="color: ${item.color};">${fmtTrillion(item.value2026)}</span>
        </div>
        <div class="breakdown-item-growth">+${growth}%</div>
      `;
      grid.appendChild(div);
    });
  }

  // ─── VIZ 2: Revenue Explosion ─────────────────────────────
  function renderRevenueExplosion() {
    const d = DATA.revenueExplosion;
    const chart = document.getElementById("revenue-chart");
    const totals = document.getElementById("revenue-totals");

    // Totals
    totals.innerHTML = `
      <div class="revenue-total">
        <span class="revenue-total-value" style="color: rgba(255,255,255,0.4);">$${d.total2021}B</span>
        <span class="revenue-total-label">2021 Revenue</span>
      </div>
      <div class="revenue-total">
        <span class="revenue-total-value text-gradient">$${d.total2026}B</span>
        <span class="revenue-total-label">2026 Forecast</span>
      </div>
      <div class="revenue-total">
        <span class="revenue-total-value" style="color: var(--green);">${d.cagr}%</span>
        <span class="revenue-total-label">CAGR</span>
      </div>
    `;

    // Sort segments by 2026 revenue descending
    const sorted = [...d.segments].sort((a, b) => b.rev2026 - a.rev2026);

    // Max value for scale
    const maxRev = d3.max(sorted, (s) => s.rev2026);

    sorted.forEach((seg, i) => {
      const row = document.createElement("div");
      row.className = "revenue-bar-row";

      const width2021 = (seg.rev2021 / maxRev) * 100;
      const width2026 = (seg.rev2026 / maxRev) * 100;

      row.innerHTML = `
        <div class="revenue-bar-label">${seg.name}</div>
        <div class="revenue-bar-track">
          <div class="revenue-bar bar-2021" style="background: ${seg.color}; width: 0%;" data-width="${width2021}">
            <span class="revenue-bar-value">$${seg.rev2021}B</span>
          </div>
          <div class="revenue-bar bar-2026" style="background: ${seg.color}; width: 0%;" data-width="${width2026}">
            <span class="revenue-bar-value">$${seg.rev2026}B</span>
          </div>
        </div>
        <div class="revenue-bar-growth">+${seg.growth}%</div>
      `;

      chart.appendChild(row);

      // Animate bars after a short delay
      setTimeout(() => {
        const bars = row.querySelectorAll(".revenue-bar");
        bars.forEach((bar) => {
          bar.style.width = bar.dataset.width + "%";
        });
      }, 200 + i * 150);
    });
  }

  // ─── VIZ 3: The Value Chain ───────────────────────────────
  function renderValueChain() {
    const d = DATA.valueChain;
    const flow = document.getElementById("value-chain-flow");
    const casesGrid = document.getElementById("use-cases-grid");

    d.players.forEach((player, i) => {
      // Add arrow before (except first)
      if (i > 0) {
        const arrow = document.createElement("div");
        arrow.className = "chain-arrow";
        arrow.innerHTML = `
          <div class="chain-arrow-inner">
            <span class="chain-arrow-label">${d.flows[i - 1].label}</span>
            <span>→</span>
          </div>
        `;
        flow.appendChild(arrow);
      }

      const node = document.createElement("div");
      node.className = "chain-node";
      node.style.borderColor = `${player.color}22`;
      node.innerHTML = `
        <div class="chain-node-icon">${player.icon}</div>
        <div class="chain-node-role" style="color: ${player.color};">${player.role}</div>
        <div class="chain-node-aka">${player.aka}</div>
        <div class="chain-node-desc">${player.description}</div>
        <div class="chain-node-examples">
          ${player.examples.map((ex) => `<span>${ex}</span>`).join("")}
        </div>
      `;
      flow.appendChild(node);
    });

    // Use cases
    d.useCases.forEach((uc) => {
      const card = document.createElement("div");
      card.className = "use-case-card";
      card.innerHTML = `
        <div class="use-case-name">
          ${uc.name}
          <span class="badge">${uc.product.split(" ")[0]}</span>
        </div>
        <div class="use-case-detail">
          <span>${uc.platform}</span> → ${uc.enabler} → ${uc.provider}<br>
          ${uc.product}
        </div>
      `;
      casesGrid.appendChild(card);
    });
  }

  // ─── VIZ 4: Embedded Insurance Timeline ───────────────────
  function renderTimeline() {
    const d = DATA.insuranceTimeline;
    const track = document.getElementById("timeline-track");

    // Timeline line
    const line = document.createElement("div");
    line.className = "timeline-line";
    track.appendChild(line);

    d.milestones.forEach((ms, i) => {
      const item = document.createElement("div");
      item.className = "timeline-item";
      item.innerHTML = `
        <div class="timeline-dot" style="border-color: ${ms.color};"></div>
        <div class="timeline-decade" style="color: ${ms.color};">${ms.decade}</div>
        <div class="timeline-event">${ms.event}</div>
        <div class="timeline-detail">${ms.detail}</div>
      `;
      track.appendChild(item);

      // Staggered reveal
      setTimeout(() => {
        item.classList.add("visible");
      }, 300 + i * 200);
    });

    // Insurance Projection Area Chart
    renderInsuranceProjection();
  }

  function renderInsuranceProjection() {
    const d = DATA.insuranceTimeline.marketProjection;
    const container = document.getElementById("insurance-projection-chart");

    const margin = { top: 32, right: 32, bottom: 40, left: 56 };
    const width = container.clientWidth - margin.left - margin.right;
    const height = 220;

    const svg = d3.select(container)
      .append("svg")
      .attr("class", "insurance-chart-svg")
      .attr("viewBox", `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scaleLinear()
      .domain(d3.extent(d.range, (r) => r.year))
      .range([0, width]);

    const y = d3.scaleLinear()
      .domain([0, 550])
      .range([height, 0]);

    // Gradient fill
    const defs = svg.append("defs");
    const gradient = defs.append("linearGradient")
      .attr("id", "area-gradient")
      .attr("x1", "0%").attr("y1", "0%")
      .attr("x2", "0%").attr("y2", "100%");
    gradient.append("stop").attr("offset", "0%").attr("stop-color", "#f8961e").attr("stop-opacity", 0.3);
    gradient.append("stop").attr("offset", "100%").attr("stop-color", "#f8961e").attr("stop-opacity", 0.02);

    // Area
    const area = d3.area()
      .x((r) => x(r.year))
      .y0(height)
      .y1((r) => y(r.value))
      .curve(d3.curveMonotoneX);

    svg.append("path")
      .datum(d.range)
      .attr("fill", "url(#area-gradient)")
      .attr("d", area);

    // Line
    const line = d3.line()
      .x((r) => x(r.year))
      .y((r) => y(r.value))
      .curve(d3.curveMonotoneX);

    const path = svg.append("path")
      .datum(d.range)
      .attr("fill", "none")
      .attr("stroke", "#f8961e")
      .attr("stroke-width", 2.5)
      .attr("d", line);

    // Animate line drawing
    const totalLength = path.node().getTotalLength();
    path
      .attr("stroke-dasharray", totalLength)
      .attr("stroke-dashoffset", totalLength)
      .transition().duration(2000).ease(d3.easeCubicInOut)
      .attr("stroke-dashoffset", 0);

    // Dots
    svg.selectAll(".dot")
      .data(d.range)
      .enter().append("circle")
      .attr("cx", (r) => x(r.year))
      .attr("cy", (r) => y(r.value))
      .attr("r", 0)
      .attr("fill", "#f8961e")
      .attr("stroke", "#0a0a12")
      .attr("stroke-width", 2)
      .transition().delay((_, i) => 800 + i * 150).duration(400)
      .attr("r", 4);

    // Value labels on first, mid, and last point
    [0, 4, d.range.length - 1].forEach((idx) => {
      const pt = d.range[idx];
      svg.append("text")
        .attr("x", x(pt.year))
        .attr("y", y(pt.value) - 14)
        .attr("text-anchor", "middle")
        .attr("fill", "#e6edf3")
        .attr("font-size", "0.75rem")
        .attr("font-weight", "700")
        .text(`$${pt.value}B`);
    });

    // X axis
    svg.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).tickValues(d.range.map((r) => r.year)).tickFormat(d3.format("d")))
      .call((g) => g.select(".domain").attr("stroke", "#484f58").attr("stroke-opacity", 0.3))
      .call((g) => g.selectAll(".tick line").attr("stroke", "#484f58").attr("stroke-opacity", 0.2))
      .call((g) => g.selectAll(".tick text").attr("fill", "#8b949e").attr("font-size", "0.7rem"));

    // Y axis
    svg.append("g")
      .call(d3.axisLeft(y).ticks(5).tickFormat((v) => `$${v}B`))
      .call((g) => g.select(".domain").remove())
      .call((g) => g.selectAll(".tick line").attr("stroke", "#484f58").attr("stroke-opacity", 0.15).attr("x2", width))
      .call((g) => g.selectAll(".tick text").attr("fill", "#8b949e").attr("font-size", "0.7rem"));

    // Title
    svg.append("text")
      .attr("x", 0).attr("y", -12)
      .attr("fill", "#8b949e")
      .attr("font-size", "0.8rem")
      .text("Embedded Insurance GWP Projection (USD Billions)");
  }

  // ─── VIZ 5: SaaS Revenue Transformation ──────────────────
  function renderSaasTransformation() {
    const d = DATA.saasTransformation;
    const donutRow = document.getElementById("donut-row");
    const statsGrid = document.getElementById("market-stats");

    d.companies.forEach((company) => {
      const group = document.createElement("div");
      group.className = "donut-group";

      const svgSize = 220;
      const radius = 85;
      const thickness = 28;

      group.innerHTML = `
        <svg class="donut-svg" viewBox="0 0 ${svgSize} ${svgSize}"></svg>
        <div class="donut-company">${company.name}</div>
        <div class="donut-description">${company.description}</div>
      `;
      donutRow.appendChild(group);

      const svg = d3.select(group.querySelector("svg"));
      const g = svg.append("g")
        .attr("transform", `translate(${svgSize / 2}, ${svgSize / 2})`);

      const arc = d3.arc()
        .innerRadius(radius - thickness)
        .outerRadius(radius);

      const pie = d3.pie()
        .sort(null)
        .value((v) => v)
        .startAngle(0)
        .endAngle(2 * Math.PI);

      const data = [company.fintechRevenue, company.saasRevenue];
      const colors = [company.color, "rgba(255,255,255,0.06)"];

      const arcs = g.selectAll(".arc")
        .data(pie(data))
        .enter().append("g");

      arcs.append("path")
        .attr("d", arc)
        .attr("fill", (_, i) => colors[i])
        .attr("stroke", "#12131a")
        .attr("stroke-width", 2)
        .each(function (dd) {
          // Animate from 0
          const interpolate = d3.interpolate({ startAngle: dd.startAngle, endAngle: dd.startAngle }, dd);
          d3.select(this)
            .transition().duration(1200).ease(d3.easeCubicOut)
            .attrTween("d", () => (t) => arc(interpolate(t)));
        });

      // Center percentage
      g.append("text")
        .attr("text-anchor", "middle")
        .attr("dy", "-0.1em")
        .attr("fill", company.color)
        .attr("font-size", "2rem")
        .attr("font-weight", "800")
        .text(`${company.fintechRevenue}%`);

      g.append("text")
        .attr("text-anchor", "middle")
        .attr("dy", "1.4em")
        .attr("fill", "#8b949e")
        .attr("font-size", "0.65rem")
        .attr("letter-spacing", "0.05em")
        .text("FINTECH REVENUE");
    });

    // Market stats cards
    const stats = [
      { value: `$${d.marketSize2030}T`, label: "Market Size by 2030", color: "var(--blue)" },
      { value: `$${d.globalEmbeddedFinance2029}B`, label: "Global EF by 2029", color: "var(--green)" },
      { value: `${d.globalCAGR}%`, label: "Global CAGR", color: "var(--pink)" },
      { value: `${d.consumerVsCommercialSplit.commercial}%`, label: "Commercial Revenue Share", color: "var(--orange)" }
    ];

    stats.forEach((stat) => {
      const card = document.createElement("div");
      card.className = "market-stat-card";
      card.innerHTML = `
        <div class="market-stat-value" style="color: ${stat.color};">${stat.value}</div>
        <div class="market-stat-label">${stat.label}</div>
      `;
      statsGrid.appendChild(card);
    });
  }

  // ─── Register chart renderers ─────────────────────────────
  chartRenderers["trillionShift"] = renderTrillionShift;
  chartRenderers["revenueExplosion"] = renderRevenueExplosion;
  chartRenderers["valueChain"] = renderValueChain;
  chartRenderers["timeline"] = renderTimeline;
  chartRenderers["saasTransformation"] = renderSaasTransformation;

  // ─── Initialize: Render all charts with scroll detection ──
  function init() {
    // Set up chart containers with data-chart-init attributes
    const sections = [
      { id: "trillion-shift", fn: "trillionShift" },
      { id: "revenue", fn: "revenueExplosion" },
      { id: "value-chain", fn: "valueChain" },
      { id: "timeline", fn: "timeline" },
      { id: "saas", fn: "saasTransformation" }
    ];

    sections.forEach((sec) => {
      const el = document.querySelector(`#${sec.id} .chart-container`);
      if (el) {
        el.dataset.chartInit = sec.fn;
        observer.observe(el);
      }
    });

    // Active nav link on scroll
    const navLinks = document.querySelectorAll(".nav-links a");
    const sectionEls = document.querySelectorAll(".section");

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`
              );
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionEls.forEach((sec) => navObserver.observe(sec));
  }

  // Run on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
