(() => {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  /* ═══════════════════════════════════════════
     LOGIN
     ═══════════════════════════════════════════ */
  function initLogin() {
    const overlay = $("#loginOverlay");
    const appMain = $("#appMain");
    const userInput = $("#loginUser");
    const passInput = $("#loginPass");
    const loginForm = $("#loginForm");
    const loginBtn = $("#loginBtn");

    const USER = "operador";
    const PASS = "CELERON2026";
    let typing = true;

    function typeText(el, text, i, cb) {
      if (i < text.length) {
        el.value += text[i];
        setTimeout(() => typeText(el, text, i + 1, cb), 60 + Math.random() * 40);
      } else {
        cb();
      }
    }

    loginBtn.disabled = true;

    typeText(userInput, USER, 0, () => {
      setTimeout(() => {
        typeText(passInput, PASS, 0, () => {
          typing = false;
          loginBtn.disabled = false;
        });
      }, 300);
    });

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (typing) return;
      loginBtn.textContent = "Ingresando...";
      loginBtn.disabled = true;

      setTimeout(() => {
        overlay.classList.add("hidden");
        appMain.style.display = "";
        setTimeout(() => overlay.remove(), 500);
      }, 600);
    });

    setTimeout(() => {
      if (!loginBtn.disabled) loginForm.dispatchEvent(new Event("submit"));
    }, 200);
  }

  initLogin();

  const fmt = (n) => "Bs. " + n.toLocaleString("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtNum = (n) => n.toLocaleString("es-BO", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  function getCombColor(id) {
    const c = COMBUSTIBLES.find((x) => x.id === id);
    return c ? c.color : "#6b7280";
  }

  function getNivelClass(nivel) {
    return nivel <= 20 ? "low" : "";
  }

  function getNivelColor(nivel) {
    if (nivel <= 20) return "var(--danger)";
    if (nivel <= 40) return "var(--warning)";
    return "var(--primary)";
  }

  function statusTagClass(estado) {
    const map = { activo: "activo", mantenimiento: "mantenimiento", "fuera de servicio": "fuera-de-servicio" };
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
    $("#headerTime").textContent = now.toLocaleTimeString("es-BO", { hour12: false });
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
        <span class="kpi-value primary">${fmt(totalVentas)}</span>
        <span class="kpi-sub">${VENTAS.length} transacciones</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Litros Vendidos</span>
        <span class="kpi-value success">${fmtNum(totalLitros)} L</span>
        <span class="kpi-sub">3 tipos de combustible</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Surtidores Activos</span>
        <span class="kpi-value warning">${activos} / ${SURTIDORES.length}</span>
        <span class="kpi-sub">${SURTIDORES.length - activos} inactivos</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Alertas Críticas</span>
        <span class="kpi-value danger">${criticas}</span>
        <span class="kpi-sub">${ALERTAS.length} total</span>
      </div>
    `;

    $("#dashSurtidores").innerHTML = SURTIDORES.map((s) => {
      const diesel = s.surtidos.find((x) => x.combustibleId === 3);
      const pct = diesel ? diesel.nivel : 0;
      return `<tr>
        <td style="font-weight:600">${s.codigo}</td>
        <td style="color:var(--text-secondary)">${s.ubicacion}</td>
        <td><span class="status-tag ${statusTagClass(s.estado)}">${s.estado}</span></td>
        <td>
          <div style="display:flex;align-items:center;gap:10px">
            <div class="gauge-bar-track" style="width:100px">
              <div class="gauge-bar-fill ${getNivelClass(pct)}" style="width:${pct}%;background:${getNivelColor(pct)}"></div>
            </div>
            <span style="font-size:12px;color:var(--text-secondary);font-weight:500">${pct}%</span>
          </div>
        </td>
      </tr>`;
    }).join("");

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
        const litrosAct = fmtNum(pct * st.capacidad / 100);
        return `
          <div class="gauge-item">
            <div class="gauge-label">
              <span class="name" style="color:${c.color}">${c.nombre}</span>
              <span class="pct">${pct}% — ${litrosAct} L</span>
            </div>
            <div class="gauge-bar-track">
              <div class="gauge-bar-fill ${getNivelClass(pct)}" style="width:${pct}%;background:${getNivelColor(pct)}"></div>
            </div>
          </div>`;
      }).join("");

      return `
        <div class="surtidor-card">
          <div class="surtidor-card-top">
            <span class="code">${s.codigo}</span>
            <span class="location">${s.ubicacion}</span>
            <span class="status-tag ${statusTagClass(s.estado)}">${s.estado}</span>
          </div>
          <div class="gauge-row">${gauges}</div>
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
        <span class="kpi-value primary">${fmt(totalVentas)}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Total Litros</span>
        <span class="kpi-value success">${fmtNum(totalLitros)} L</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Ticket Promedio</span>
        <span class="kpi-value warning">${fmt(promedio)}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Transacciones</span>
        <span class="kpi-value">${VENTAS.length}</span>
      </div>
    `;

    $("#ventasCountBadge").textContent = VENTAS.length + " registros";

    $("#ventasTable").innerHTML = VENTAS.map((v, i) => `
      <tr>
        <td style="color:var(--text-tertiary)">${i + 1}</td>
        <td>${v.fecha}</td>
        <td style="font-weight:600">${v.surtidor}</td>
        <td><span style="color:${getCombColor(v.combustibleId)};font-weight:500">${v.combustible}</span></td>
        <td>${fmtNum(v.litros)} L</td>
        <td style="font-weight:600">${fmt(v.total)}</td>
      </tr>
    `).join("");

    $("#ventasFoot").innerHTML = `
      <tr class="table-total-row">
        <td colspan="4">TOTAL</td>
        <td>${fmtNum(totalLitros)} L</td>
        <td>${fmt(totalVentas)}</td>
      </tr>`;
  }

  /* ═══════════════════════════════════════════
     ALERTAS
     ═══════════════════════════════════════════ */
  let alertFilter = "todas";

  function renderAlertFilters() {
    const tipos = ["todas", "critica", "advertencia", "info"];
    const labels = { todas: "Todas", critica: "Crítica", advertencia: "Advertencia", info: "Info" };
    const counts = {};
    tipos.forEach((t) => {
      counts[t] = t === "todas" ? ALERTAS.length : ALERTAS.filter((a) => a.tipo === t).length;
    });

    $("#alertFilters").innerHTML = tipos.map((t) => `
      <button class="filter-btn ${t === alertFilter ? "active" : ""}" data-filter="${t}">
        ${labels[t]} (${counts[t]})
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
          <div class="empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></div>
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
        <div class="report-stat"><span class="label">Litros vendidos</span><span class="value">${fmtNum(c.litros)} L</span></div>
        <div class="report-stat"><span class="label">Total en ventas</span><span class="value">${fmt(c.total)}</span></div>
        <div class="report-stat"><span class="label">Transacciones</span><span class="value">${c.transacciones}</span></div>
      </div>
    `).join("");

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
          <span class="label" style="color:${c.color};font-weight:500">${c.nombre}</span>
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
          <div class="report-stat"><span class="label">Litros totales</span><span class="value">${fmtNum(s.litros)} L</span></div>
          <div class="report-stat"><span class="label">Transacciones</span><span class="value">${s.transacciones}</span></div>
          <div style="border-top:1px solid var(--border);margin:10px 0"></div>
          ${rows}
        </div>`;
    }).join("");
  }

  /* ═══════════════════════════════════════════
     CHARTS
     ═══════════════════════════════════════════ */
  const chartInstances = [];

  function destroyCharts() {
    chartInstances.forEach((c) => c.destroy());
    chartInstances.length = 0;
  }

  function chartDefaults() {
    Chart.defaults.color = "#9393a0";
    Chart.defaults.borderColor = "#2a2a36";
    Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.pointStyleWidth = 8;
    Chart.defaults.plugins.legend.labels.padding = 16;
  }

  function renderDashCharts() {
    const porComb = COMBUSTIBLES.map((c) => ({
      nombre: c.nombre,
      litros: VENTAS.filter((v) => v.combustibleId === c.id).reduce((a, v) => a + v.litros, 0),
      color: c.color,
    }));

    chartInstances.push(
      new Chart(document.getElementById("chartDashCombustible"), {
        type: "bar",
        data: {
          labels: porComb.map((c) => c.nombre),
          datasets: [
            {
              label: "Litros",
              data: porComb.map((c) => c.litros),
              backgroundColor: porComb.map((c) => c.color + "99"),
              borderColor: porComb.map((c) => c.color),
              borderWidth: 1.5,
              borderRadius: 6,
              barPercentage: 0.6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, grid: { color: "#2a2a3644" } },
            x: { grid: { display: false } },
          },
        },
      })
    );

    const porEstado = {};
    SURTIDORES.forEach((s) => {
      porEstado[s.estado] = (porEstado[s.estado] || 0) + 1;
    });
    const estadoColors = {
      activo: "#34d399",
      mantenimiento: "#fbbf24",
      "fuera de servicio": "#f87171",
    };
    const estadoLabels = Object.keys(porEstado);

    chartInstances.push(
      new Chart(document.getElementById("chartDashEstado"), {
        type: "doughnut",
        data: {
          labels: estadoLabels.map((e) => e.charAt(0).toUpperCase() + e.slice(1)),
          datasets: [
            {
              data: estadoLabels.map((e) => porEstado[e]),
              backgroundColor: estadoLabels.map((e) => estadoColors[e] || "#6b7280"),
              borderWidth: 0,
              hoverOffset: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "65%",
          plugins: {
            legend: { position: "bottom" },
          },
        },
      })
    );
  }

  function renderVentasChart() {
    const horas = {};
    VENTAS.forEach((v) => {
      const h = v.fecha.split(" ")[1]?.split(":")[0] || "00";
      horas[h] = (horas[h] || 0) + v.total;
    });
    const sorted = Object.keys(horas).sort();
    const labels = sorted.map((h) => h + ":00");
    const data = sorted.map((h) => horas[h]);

    chartInstances.push(
      new Chart(document.getElementById("chartVentasHora"), {
        type: "line",
        data: {
          labels,
          datasets: [
            {
              label: "Ventas (Bs.)",
              data,
              borderColor: "#4d7cfe",
              backgroundColor: "rgba(77,124,254,0.1)",
              fill: true,
              tension: 0.4,
              pointRadius: 4,
              pointBackgroundColor: "#4d7cfe",
              pointBorderColor: "#121218",
              pointBorderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, grid: { color: "#2a2a3644" } },
            x: { grid: { display: false } },
          },
        },
      })
    );
  }

  function renderReportCharts() {
    const porComb = COMBUSTIBLES.map((c) => ({
      nombre: c.nombre,
      litros: VENTAS.filter((v) => v.combustibleId === c.id).reduce((a, v) => a + v.litros, 0),
      color: c.color,
    }));

    chartInstances.push(
      new Chart(document.getElementById("chartReportCombustible"), {
        type: "bar",
        data: {
          labels: porComb.map((c) => c.nombre),
          datasets: [
            {
              label: "Litros",
              data: porComb.map((c) => c.litros),
              backgroundColor: porComb.map((c) => c.color + "99"),
              borderColor: porComb.map((c) => c.color),
              borderWidth: 1.5,
              borderRadius: 6,
              barPercentage: 0.5,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          indexAxis: "y",
          plugins: { legend: { display: false } },
          scales: {
            x: { beginAtZero: true, grid: { color: "#2a2a3644" } },
            y: { grid: { display: false } },
          },
        },
      })
    );

    const surts = SURTIDORES.filter((s) => s.estado !== "fuera de servicio");
    const ventasPorSurt = surts.map((s) => ({
      codigo: s.codigo,
      total: VENTAS.filter((v) => v.surtidorId === s.id).reduce((a, v) => a + v.total, 0),
    }));

    chartInstances.push(
      new Chart(document.getElementById("chartReportSurtidor"), {
        type: "bar",
        data: {
          labels: ventasPorSurt.map((s) => s.codigo),
          datasets: [
            {
              label: "Ventas (Bs.)",
              data: ventasPorSurt.map((s) => s.total),
              backgroundColor: "#4d7cfe99",
              borderColor: "#4d7cfe",
              borderWidth: 1.5,
              borderRadius: 6,
              barPercentage: 0.6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, grid: { color: "#2a2a3644" } },
            x: { grid: { display: false } },
          },
        },
      })
    );
  }

  /* ═══════════════════════════════════════════
     INIT
     ═══════════════════════════════════════════ */
  chartDefaults();
  renderDashboard();
  renderSurtidores();
  renderVentas();
  renderAlertas();
  renderReportes();
  renderDashCharts();
  renderVentasChart();
  renderReportCharts();
})();
