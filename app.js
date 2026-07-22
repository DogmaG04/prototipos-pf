(() => {
  "use strict";

  /* ── HELPERS ── */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);
  const fmt = (n) => n.toLocaleString("es-MX", { style: "currency", currency: "MXN" });
  const fmtNum = (n) => n.toLocaleString("es-MX", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  function getCombName(id) {
    const c = COMBUSTIBLES.find((x) => x.id === id);
    return c ? c.nombre : "—";
  }
  function getCombColor(id) {
    const c = COMBUSTIBLES.find((x) => x.id === id);
    return c ? c.color : "#6c7086";
  }
  function getCombPrecio(id) {
    const c = COMBUSTIBLES.find((x) => x.id === id);
    return c ? c.precioLitro : 0;
  }

  function getNivelClass(nivel) {
    return nivel <= 20 ? "low" : "";
  }
  function getNivelColor(nivel) {
    if (nivel <= 20) return "var(--red)";
    if (nivel <= 40) return "var(--amber)";
    return "var(--cyan)";
  }

  function statusTagClass(estado) {
    const map = {
      activo: "activo",
      mantenimiento: "mantenimiento",
      "fuera de servicio": "fuera-de-servicio",
    };
    return map[estado] || "";
  }

  /* ── NAV ── */
  const navItems = $$(".nav-item");
  const screens = $$(".screen");
  const titles = {
    dashboard: "Dashboard",
    surtidores: "Surtidores",
    ventas: "Ventas",
    alertas: "Alertas",
    reportes: "Reportes",
  };

  function switchScreen(name) {
    navItems.forEach((n) => n.classList.toggle("active", n.dataset.screen === name));
    screens.forEach((s) => s.classList.toggle("active", s.id === "screen-" + name));
    $("#headerTitle").textContent = titles[name] || name;
  }

  navItems.forEach((n) =>
    n.addEventListener("click", () => switchScreen(n.dataset.screen))
  );

  /* ── CLOCK ── */
  function updateClock() {
    const now = new Date();
    $("#headerTime").textContent = now.toLocaleTimeString("es-MX", { hour12: false });
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ═══════════════════════════════════════════
     DASHBOARD
     ═══════════════════════════════════════════ */
  function renderDashboard() {
    const totalLitros = VENTAS.reduce((a, v) => a + v.litros, 0);
    const totalVentas = VENTAS.reduce((a, v) => a + v.total, 0);
    const activos = SURTIDORES.filter((s) => s.estado === "activo").length;
    const criticas = ALERTAS.filter((a) => a.tipo === "critica").length;

    $("#kpiGrid").innerHTML = `
      <div class="kpi-card">
        <span class="kpi-label">Ventas Hoy</span>
        <span class="kpi-value cyan">${fmt(totalVentas)}</span>
        <span class="kpi-sub">${VENTAS.length} transacciones</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Litros Vendidos</span>
        <span class="kpi-value mint">${fmtNum(totalLitros)}</span>
        <span class="kpi-sub">3 combustibles</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Surtidores Activos</span>
        <span class="kpi-value amber">${activos} / ${SURTIDORES.length}</span>
        <span class="kpi-sub">${SURTIDORES.length - activos} inactivos</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Alertas Críticas</span>
        <span class="kpi-value red">${criticas}</span>
        <span class="kpi-sub">${ALERTAS.length} total</span>
      </div>
    `;

    /* tabla surtidores */
    $("#dashSurtidores").innerHTML = SURTIDORES.map((s) => {
      const diesel = s.surtidos.find((x) => x.combustibleId === 3);
      const pct = diesel ? diesel.nivel : 0;
      return `<tr>
        <td style="color:var(--text-bright);font-weight:600">${s.codigo}</td>
        <td>${s.ubicacion}</td>
        <td><span class="status-tag ${statusTagClass(s.estado)}">${s.estado}</span></td>
        <td>
          <div style="display:flex;align-items:center;gap:8px">
            <div class="gauge-bar-track" style="width:80px">
              <div class="gauge-bar-fill ${getNivelClass(pct)}" style="width:${pct}%;background:${getNivelColor(pct)}"></div>
            </div>
            <span style="font-size:11px;color:var(--text-dim)">${pct}%</span>
          </div>
        </td>
      </tr>`;
    }).join("");

    /* alertas recientes (últimas 5) */
    const recentAlerts = ALERTAS.slice(0, 5);
    $("#alertCountBadge").textContent = ALERTAS.length + " total";
    $("#dashAlertas").innerHTML = recentAlerts.map((a) => `
      <div class="alert-card ${a.tipo}">
        <div class="alert-body">
          <span class="alert-msg">${a.mensaje}</span>
          <div class="alert-meta">
            <span>${a.surtidor}</span>
            <span>${a.timestamp}</span>
          </div>
        </div>
        <span class="alert-tipo ${a.tipo}">${a.tipo}</span>
      </div>
    `).join("");
  }

  /* ═══════════════════════════════════════════
     SURTIDORES
     ═══════════════════════════════════════════ */
  function renderSurtidores() {
    $("#surtidorGrid").innerHTML = SURTIDORES.map((s) => {
      const gauges = s.surtidos.map((st) => {
        const c = COMBUSTIBLES.find((x) => x.id === st.combustibleId);
        if (!c) return "";
        const pct = st.nivel;
        return `
          <div class="gauge-item">
            <div class="gauge-label">
              <span class="name" style="color:${c.color}">${c.nombre}</span>
              <span class="pct">${pct}% · ${fmtNum(pct * st.capacidad / 100)} L</span>
            </div>
            <div class="gauge-bar-track">
              <div class="gauge-bar-fill ${getNivelClass(pct)}" style="width:${pct}%;background:${getNivelColor(pct)}"></div>
            </div>
          </div>`;
      }).join("");

      return `
        <div class="surtidor-card">
          <div class="surtidor-card-header">
            <span class="code">${s.codigo}</span>
            <span class="status-tag ${statusTagClass(s.estado)}">${s.estado}</span>
          </div>
          <div class="location" style="font-size:10px;color:var(--text-dim);margin-bottom:14px">${s.ubicacion}</div>
          <div class="gauge-list">${gauges}</div>
        </div>`;
    }).join("");
  }

  /* ═══════════════════════════════════════════
     VENTAS
     ═══════════════════════════════════════════ */
  function renderVentas() {
    const totalVentas = VENTAS.reduce((a, v) => a + v.total, 0);
    const totalLitros = VENTAS.reduce((a, v) => a + v.litros, 0);
    const promedio = VENTAS.length ? totalVentas / VENTAS.length : 0;

    $("#ventasKpi").innerHTML = `
      <div class="kpi-card">
        <span class="kpi-label">Total Ventas</span>
        <span class="kpi-value cyan">${fmt(totalVentas)}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Total Litros</span>
        <span class="kpi-value mint">${fmtNum(totalLitros)}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Ticket Promedio</span>
        <span class="kpi-value amber">${fmt(promedio)}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Transacciones</span>
        <span class="kpi-value" style="color:var(--text-bright)">${VENTAS.length}</span>
      </div>
    `;

    $("#ventasCountBadge").textContent = VENTAS.length + " registros";

    $("#ventasTable").innerHTML = VENTAS.map((v, i) => `
      <tr>
        <td style="color:var(--text-dim)">${i + 1}</td>
        <td>${v.fecha}</td>
        <td style="font-weight:600">${v.surtidor}</td>
        <td><span style="color:${getCombColor(v.combustibleId)}">${v.combustible}</span></td>
        <td>${fmtNum(v.litros)}</td>
        <td style="color:var(--text-bright);font-weight:500">${fmt(v.total)}</td>
      </tr>
    `).join("");

    $("#ventasFoot").innerHTML = `
      <tr class="table-total-row">
        <td colspan="4">TOTAL</td>
        <td>${fmtNum(totalLitros)}</td>
        <td>${fmt(totalVentas)}</td>
      </tr>`;
  }

  /* ═══════════════════════════════════════════
     ALERTAS
     ═══════════════════════════════════════════ */
  let alertFilter = "todas";

  function renderAlertFilters() {
    const tipos = ["todas", "critica", "advertencia", "info"];
    const counts = {};
    tipos.forEach((t) => {
      counts[t] = t === "todas" ? ALERTAS.length : ALERTAS.filter((a) => a.tipo === t).length;
    });

    $("#alertFilters").innerHTML = tipos.map((t) => `
      <button class="filter-btn ${t === alertFilter ? "active" : ""}" data-filter="${t}">
        ${t === "todas" ? "Todas" : t.charAt(0).toUpperCase() + t.slice(1)} (${counts[t]})
      </button>
    `).join("");

    $$("#alertFilters .filter-btn").forEach((btn) =>
      btn.addEventListener("click", () => {
        alertFilter = btn.dataset.filter;
        renderAlertFilters();
        renderAlertList();
      })
    );
  }

  function renderAlertList() {
    const filtered = alertFilter === "todas" ? ALERTAS : ALERTAS.filter((a) => a.tipo === alertFilter);

    if (filtered.length === 0) {
      $("#alertFullList").innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">⬥</div>
          <p>No hay alertas de este tipo</p>
        </div>`;
      return;
    }

    $("#alertFullList").innerHTML = filtered.map((a) => `
      <div class="alert-card ${a.tipo}">
        <div class="alert-body">
          <span class="alert-msg">${a.mensaje}</span>
          <div class="alert-meta">
            <span>${a.surtidor}</span>
            <span>${a.timestamp}</span>
          </div>
        </div>
        <span class="alert-tipo ${a.tipo}">${a.tipo}</span>
      </div>
    `).join("");
  }

  function renderAlertas() {
    renderAlertFilters();
    renderAlertList();
  }

  /* ═══════════════════════════════════════════
     REPORTES
     ═══════════════════════════════════════════ */
  function renderReportes() {
    /* por combustible */
    const porComb = COMBUSTIBLES.map((c) => {
      const ventasC = VENTAS.filter((v) => v.combustibleId === c.id);
      const litros = ventasC.reduce((a, v) => a + v.litros, 0);
      const total = ventasC.reduce((a, v) => a + v.total, 0);
      return { ...c, litros, total, transacciones: ventasC.length };
    });

    $("#reportCombustible").innerHTML = porComb.map((c) => `
      <div class="report-card">
        <div class="rc-header">
          <span class="dot" style="background:${c.color}"></span>
          <span style="color:${c.color}">${c.nombre}</span>
        </div>
        <div class="report-stat"><span class="label">Precio / litro</span><span class="value">${fmt(c.precioLitro)}</span></div>
        <div class="report-stat"><span class="label">Litros vendidos</span><span class="value">${fmtNum(c.litros)}</span></div>
        <div class="report-stat"><span class="label">Total en ventas</span><span class="value">${fmt(c.total)}</span></div>
        <div class="report-stat"><span class="label">Transacciones</span><span class="value">${c.transacciones}</span></div>
      </div>
    `).join("");

    /* por surtidor */
    const porSurt = SURTIDORES.filter((s) => s.estado !== "fuera de servicio").map((s) => {
      const ventasS = VENTAS.filter((v) => v.surtidorId === s.id);
      const litros = ventasS.reduce((a, v) => a + v.litros, 0);
      const total = ventasS.reduce((a, v) => a + v.total, 0);
      const porCombS = COMBUSTIBLES.map((c) => {
        const v = ventasS.filter((x) => x.combustibleId === c.id);
        return {
          nombre: c.nombre,
          color: c.color,
          litros: v.reduce((a, x) => a + x.litros, 0),
          total: v.reduce((a, x) => a + x.total, 0),
        };
      });
      return { ...s, litros, total, transacciones: ventasS.length, porComb: porCombS };
    });

    $("#reportSurtidor").innerHTML = porSurt.map((s) => {
      const rows = s.porComb.map((c) => `
        <div class="report-stat">
          <span class="label" style="color:${c.color}">${c.nombre}</span>
          <span class="value">${fmtNum(c.litros)} L — ${fmt(c.total)}</span>
        </div>
      `).join("");

      return `
        <div class="panel-box">
          <div class="panel-title" style="display:flex;align-items:center;justify-content:space-between">
            <span>${s.codigo} — ${s.ubicacion}</span>
            <span class="status-tag ${statusTagClass(s.estado)}">${s.estado}</span>
          </div>
          <div class="report-stat"><span class="label">Ventas totales</span><span class="value">${fmt(s.total)}</span></div>
          <div class="report-stat"><span class="label">Litros totales</span><span class="value">${fmtNum(s.litros)}</span></div>
          <div class="report-stat"><span class="label">Transacciones</span><span class="value">${s.transacciones}</span></div>
          <div style="border-top:1px solid var(--border);margin:8px 0"></div>
          ${rows}
        </div>`;
    }).join("");
  }

  /* ═══════════════════════════════════════════
     INIT
     ═══════════════════════════════════════════ */
  renderDashboard();
  renderSurtidores();
  renderVentas();
  renderAlertas();
  renderReportes();
})();
