/* Panel del local (hostelería): reservas, pedidos, carta, facturación/resumen y clientes. */
(() => {
  const { toMin, fromMin, dKey, fromKey, addDays, fmtLong, fmtShort, esc, euros, waLink } = UT;
  const D = H.D, $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const RES = !!D.reservas, PED = !!D.pedidos;
  const SES = "hsesion-" + D.slug;
  const db = () => H.db(), A = () => db().ajustes;
  const SECTIONS = [...(PED ? [["pedidos", "Pedidos"]] : []), ...(RES ? [["reservas", "Reservas"]] : []), [PED ? "caja" : "resumen", PED ? "Facturación" : "Resumen"], ["carta", "Carta y precios"], ["clientes", "Clientes"]];
  const ER = { confirmada: "Confirmada", sentada: "Han venido", no_vino: "No vino", cancelada: "Cancelada" };
  const EP = { nuevo: "Nuevo", preparando: "Preparando", listo: "Listo", entregado: "Recogido", cancelado: "Cancelado" };
  let view = SECTIONS[0][0], day = UT.today();

  let toastT;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 3000); }
  function modal(html) { $("#modal").innerHTML = html; $("#modal").hidden = false; $("#modalBg").hidden = false; }
  function closeModal() { $("#modal").hidden = true; $("#modalBg").hidden = true; $("#modal").innerHTML = ""; }
  function beep() { try { const c = new AudioContext(), o = c.createOscillator(), g = c.createGain(); o.connect(g); g.connect(c.destination); o.frequency.value = 880; g.gain.setValueAtTime(0.15, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.5); o.start(); o.stop(c.currentTime + 0.5); } catch (e) {} }

  // ---------- Acceso ----------
  const logged = () => { try { return !!sessionStorage.getItem(SES); } catch (e) { return false; } };
  function boot() {
    if (!logged()) { $("#login").hidden = false; $("#panel").hidden = true; return; }
    $("#login").hidden = true; $("#panel").hidden = false;
    $("#pName").textContent = A().nombre; $("#pLogo").textContent = A().nombre.trim()[0].toUpperCase();
    document.title = "Panel · " + A().nombre;
    $("#nav").innerHTML = SECTIONS.map(([v, l]) => `<button data-nav="${v}" class="${v === view ? "on" : ""}">${l}${v === "pedidos" ? ' <span class="pill" id="pillNew" hidden></span>' : ""}</button>`).join("");
    const h = location.hash.slice(1); go(SECTIONS.some(([v]) => v === h) ? h : view);
  }
  $("#loginForm").addEventListener("submit", (e) => { e.preventDefault(); try { sessionStorage.setItem(SES, "1"); } catch (er) {} boot(); });
  $("#logout").addEventListener("click", () => { try { sessionStorage.removeItem(SES); } catch (e) {} location.reload(); });

  function go(v) { view = v; history.replaceState(null, "", "#" + v); $$("#nav button").forEach((b) => b.classList.toggle("on", b.dataset.nav === v)); R[v](); window.scrollTo(0, 0); }
  const R = {};
  const head = (label, title, tools = "") => `<div class="head"><div><span class="label">${label}</span><h2>${title}</h2></div><div class="tools">${tools}</div></div>`;
  const dayTools = () => `<button class="btn ghost small" data-day="-1" aria-label="Día anterior">←</button><input type="date" id="dayPick" value="${day}"><button class="btn ghost small" data-day="1" aria-label="Día siguiente">→</button><button class="btn ghost small" data-day="0">Hoy</button>`;

  // ---------- PEDIDOS (cocina) ----------
  R.pedidos = () => {
    const ps = db().pedidos.filter((p) => p.fecha === day && p.estado !== "cancelado").sort((a, b) => a.hora.localeCompare(b.hora));
    const col = (est, titulo, sig, label) => {
      const l = ps.filter((p) => p.estado === est);
      return `<div class="col"><div class="col-head"><div><b>${titulo}</b><div class="sub">${l.length} ${l.length === 1 ? "pedido" : "pedidos"}</div></div></div>
        ${l.length ? l.map((p) => `<div class="ped ${est}"><div class="ped-top"><b>${p.hora} · ${esc(p.nombre)}</b>${p.origen === "app" ? '<span class="chip app">App</span>' : ""}</div>
          <ul>${p.items.map((x) => `<li><b>${x.cant}×</b> ${esc(x.nombre)}</li>`).join("")}</ul>${p.notas ? `<div class="sub">📝 ${esc(p.notas)}</div>` : ""}
          <div class="ped-foot"><span>${euros(p.total)}</span><div class="acts" style="opacity:1">${sig ? `<button class="btn small" data-ped="${p.id}|${sig}">${label}</button>` : ""}${est === "listo" ? `<a class="btn wa small" target="_blank" rel="noopener" href="${waLink(p.tel, `Hola ${p.nombre.split(" ")[0]}, tu pedido de ${A().nombre} ya está listo. ¡Te esperamos!`)}">Avisar</a>` : ""}</div></div></div>`).join("") : `<div class="empty">Nada por aquí</div>`}</div>`;
    };
    const hechos = ps.filter((p) => p.estado === "entregado");
    $("#main").innerHTML = `${head("Pedidos", fmtLong(day), dayTools())}
      <div class="kpis"><div class="kpi"><b>${ps.length}</b><span>Pedidos del día</span></div><div class="kpi"><b>${euros(ps.reduce((a, p) => a + p.total, 0))}</b><span>Total del día</span></div>
      <div class="kpi"><b>${ps.filter((p) => ["nuevo", "preparando", "listo"].includes(p.estado)).length}</b><span>Pendientes</span></div><div class="kpi"><b>${hechos.length}</b><span>Recogidos</span></div></div>
      <div class="cols">${col("nuevo", "Nuevos", "preparando", "Empezar")}${col("preparando", "En preparación", "listo", "Está listo")}${col("listo", "Listos para recoger", "entregado", "Recogido")}</div>
      ${hechos.length ? `<div class="card"><h3>Recogidos hoy</h3><div class="list">${hechos.map((p) => `<div class="item"><div><b>${p.hora} · ${esc(p.nombre)}</b><div class="sub">${p.items.map((x) => `${x.cant}× ${esc(x.nombre)}`).join(", ")}</div></div><div><b>${euros(p.total)}</b></div></div>`).join("")}</div></div>` : ""}`;
  };

  // ---------- RESERVAS ----------
  R.reservas = () => {
    const rs = db().reservas.filter((r) => r.fecha === day).sort((a, b) => a.hora.localeCompare(b.hora));
    const act = rs.filter((r) => r.estado !== "cancelada");
    const turnos = D.reservas.turnos[fromKey(day).getDay()] || [];
    const grupo = {}; act.forEach((r) => (grupo[r.hora] = grupo[r.hora] || []).push(r));
    $("#main").innerHTML = `${head("Reservas", fmtLong(day), dayTools() + '<button class="btn small" id="nuevaRes">+ Nueva reserva</button>')}
      <div class="kpis"><div class="kpi"><b>${act.length}</b><span>Reservas</span></div><div class="kpi"><b>${act.filter((r) => r.estado !== "no_vino").reduce((a, r) => a + r.personas, 0)}</b><span>Comensales</span></div>
      <div class="kpi"><b>${act.filter((r) => r.origen === "app").length}</b><span>Hechas desde la app</span></div><div class="kpi"><b>${act.filter((r) => r.notas).length}</b><span>Con avisos (alergias, trona…)</span></div></div>
      ${!turnos.length ? `<div class="empty">Este día no hay servicio de mesas.</div>` : Object.keys(grupo).length ? Object.keys(grupo).sort().map((h) => `<div class="card"><h3>${h} · ${grupo[h].reduce((a, r) => a + r.personas, 0)} comensales</h3><div class="list">${grupo[h].map((r) => `
        <div class="item"><div><b>${esc(r.nombre)}</b> · ${r.personas} pers. <span class="chip ${r.estado === "sentada" ? "completada" : r.estado}">${ER[r.estado]}</span>${r.origen === "app" ? ' <span class="chip app">App</span>' : ""}${r.notas ? `<div class="sub">📝 ${esc(r.notas)}</div>` : ""}</div>
        <div class="acts">${r.estado === "confirmada" ? `<button class="btn okb small" data-res="${r.id}|sentada">Han venido</button><button class="btn ghost small" data-res="${r.id}|no_vino">No vino</button><a class="btn wa small" target="_blank" rel="noopener" href="${waLink(r.tel, `Hola ${r.nombre.split(" ")[0]}, te recordamos tu reserva en ${A().nombre} el ${fmtLong(r.fecha).toLowerCase()} a las ${r.hora} para ${r.personas}. Si no puedes venir, avísanos. ¡Gracias!`)}">Recordar</a>` : `<button class="btn ghost small" data-res="${r.id}|confirmada">Deshacer</button>`}</div></div>`).join("")}</div></div>`).join("")
        : `<div class="empty">Todavía no hay reservas este día.</div>`}
      ${rs.some((r) => r.estado === "cancelada") ? `<div class="card"><h3>Canceladas</h3><div class="list">${rs.filter((r) => r.estado === "cancelada").map((r) => `<div class="item"><div><b>${r.hora} · ${esc(r.nombre)}</b><div class="sub">${r.personas} personas</div></div></div>`).join("")}</div></div>` : ""}`;
  };
  function nuevaReserva() {
    const horas = (D.reservas.turnos[fromKey(day).getDay()] || []).flatMap(([a, b]) => { const o = []; for (let m = toMin(a); m <= toMin(b); m += 30) o.push(fromMin(m)); return o; });
    modal(`<h3>Nueva reserva · ${fmtLong(day)}</h3><p class="sub">Para las que te llegan por teléfono o en persona.</p>
      <div class="form-grid"><label class="field"><span>Nombre</span><input id="nrNombre"></label><label class="field"><span>Teléfono</span><input id="nrTel" type="tel"></label>
      <label class="field"><span>Hora</span><select id="nrHora">${horas.map((h) => `<option>${h}</option>`).join("")}</select></label><label class="field"><span>Personas</span><input id="nrPers" type="number" min="1" max="30" value="2"></label>
      <label class="field" style="grid-column:1/-1"><span>Notas</span><input id="nrNotas" placeholder="Alergias, trona…"></label></div>
      <div class="row"><button class="btn" id="nrSave">Guardar reserva</button><button class="btn ghost" data-close>Cancelar</button></div>`);
  }

  // ---------- CARTA ----------
  R.carta = () => {
    const c = db().carta;
    $("#main").innerHTML = `${head("Carta y precios", "Tu carta", '<button class="btn small" id="addPlato">+ Añadir plato</button>')}
      <p class="sub">Los cambios se ven al momento en la app. Desmarca «Disponible» si se acaba algo y desaparece de la carta.</p>
      <div class="tbl"><table><thead><tr><th>Nombre</th><th>Categoría</th><th>Descripción</th><th>Precio €</th><th>Top</th><th>Disponible</th><th></th></tr></thead><tbody>
      ${c.map((p) => `<tr data-row="${p.id}" class="${p.disponible ? "" : "off"}"><td><input data-f="nombre" value="${esc(p.nombre)}"></td><td><input data-f="cat" value="${esc(p.cat)}" style="width:120px"></td><td><input data-f="descr" value="${esc(p.descr)}"></td>
        <td><input data-f="precio" type="number" step="0.5" min="0" value="${p.precio}" style="width:90px"></td><td><input data-f="top" type="checkbox" ${p.top ? "checked" : ""}></td><td><input data-f="disponible" type="checkbox" ${p.disponible ? "checked" : ""}></td>
        <td><button class="btn small" data-save="${p.id}">Guardar</button></td></tr>`).join("")}</tbody></table></div>`;
  };

  // ---------- FACTURACIÓN (pedidos) / RESUMEN (reservas) ----------
  const barras = (dias, valor, fmt) => { const v = dias.map(valor), max = Math.max(1, ...v); return `<div class="bars">${dias.map((k, i) => `<div class="bar-wrap" title="${fmtShort(k)}: ${fmt(v[i])}"><div class="bar ${k === UT.today() ? "today" : ""}" style="height:${v[i] ? Math.max(3, (v[i] / max) * 100) : 0}%"></div></div>`).join("")}</div><div class="bars-axis"><span>${fmtShort(dias[0])}</span><span>${fmtShort(dias[14])}</span><span>Hoy</span></div>`; };
  function periodos() {
    const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    return { hk: UT.today(), lunes: dKey(addDays(hoy, -((hoy.getDay() + 6) % 7))), iniMes: dKey(new Date(hoy.getFullYear(), hoy.getMonth(), 1)), iniPas: dKey(new Date(hoy.getFullYear(), hoy.getMonth() - 1, 1)), finPas: dKey(new Date(hoy.getFullYear(), hoy.getMonth(), 0)),
      dias: Array.from({ length: 30 }, (_, i) => dKey(addDays(hoy, i - 29))), mesPas: UT.cap(new Date(hoy.getFullYear(), hoy.getMonth() - 1, 1).toLocaleDateString("es-ES", { month: "long" })), mes: UT.cap(hoy.toLocaleDateString("es-ES", { month: "long" })) };
  }
  R.caja = () => {
    const P = periodos(), ok = db().pedidos.filter((p) => p.estado !== "cancelado");
    const sum = (a, b) => ok.filter((p) => p.fecha >= a && p.fecha <= b).reduce((s, p) => s + p.total, 0);
    const mes = ok.filter((p) => p.fecha >= P.iniMes && p.fecha <= P.hk);
    const ticket = mes.length ? sum(P.iniMes, P.hk) / mes.length : 0;
    const top = new Map(); mes.forEach((p) => p.items.forEach((x) => { const m = top.get(x.nombre) || { n: 0, v: 0 }; m.n += x.cant; m.v += x.cant * x.precio; top.set(x.nombre, m); }));
    const tops = [...top.entries()].sort((a, b) => b[1].v - a[1].v).slice(0, 8), maxT = Math.max(1, ...tops.map(([, m]) => m.v));
    const app = mes.filter((p) => p.origen === "app").length, pct = mes.length ? Math.round((app / mes.length) * 100) : 0;
    const dow = [1, 2, 3, 4, 5, 6, 0].map((d) => ({ d, v: ok.filter((p) => p.fecha >= P.dias[0] && fromKey(p.fecha).getDay() === d).reduce((s, p) => s + p.total, 0) }));
    const maxD = Math.max(1, ...dow.map((x) => x.v));
    $("#main").innerHTML = `${head("Facturación", `${P.mes}: ${euros(sum(P.iniMes, P.hk))}`, '<span class="sub">Cuenta los pedidos no cancelados.</span>')}
      <div class="kpis k3"><div class="kpi"><b>${euros(sum(P.hk, P.hk))}</b><span>Hoy</span></div><div class="kpi"><b>${euros(sum(P.lunes, P.hk))}</b><span>Esta semana</span></div><div class="kpi"><b>${euros(sum(P.iniMes, P.hk))}</b><span>Este mes (${mes.length} pedidos)</span></div>
      <div class="kpi"><b>${euros(sum(P.iniPas, P.finPas))}</b><span>${P.mesPas} (mes completo)</span></div><div class="kpi"><b>${euros(Math.round(ticket * 100) / 100)}</b><span>Ticket medio</span></div><div class="kpi"><b>${pct} %</b><span>Pedidos hechos por la app</span></div></div>
      <div class="card"><h3>Facturación de los últimos 30 días</h3>${barras(P.dias, (k) => ok.filter((p) => p.fecha === k).reduce((s, p) => s + p.total, 0), euros)}<p class="sub">Pasa el ratón por una barra para ver el día.</p></div>
      <div class="two"><div class="card"><h3>Lo que más vendes este mes</h3><div class="hbars">${tops.map(([n, m]) => `<div class="hb"><div class="hb-top"><span>${esc(n)} <small class="sub">× ${m.n}</small></span><b>${euros(m.v)}</b></div><div class="hb-track"><div style="width:${(m.v / maxT) * 100}%"></div></div></div>`).join("")}</div></div>
      <div class="card"><h3>Qué días vendes más (últimos 30 días)</h3><div class="hbars">${dow.map((x) => `<div class="hb"><div class="hb-top"><span>${["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"][x.d]}</span><b>${euros(x.v)}</b></div><div class="hb-track"><div style="width:${(x.v / maxD) * 100}%"></div></div></div>`).join("")}</div>
      <p class="sub">Cada pedido por la app es una llamada menos con el horno lleno, y sin pagar comisión a Glovo o Just Eat.</p></div></div>`;
  };
  R.resumen = () => {
    const P = periodos(), rs = db().reservas.filter((r) => r.estado !== "cancelada");
    const com = (a, b) => rs.filter((r) => r.fecha >= a && r.fecha <= b && r.estado !== "no_vino").reduce((s, r) => s + r.personas, 0);
    const mes = rs.filter((r) => r.fecha >= P.iniMes && r.fecha <= P.hk);
    const noVino = mes.filter((r) => r.estado === "no_vino");
    const app = mes.filter((r) => r.origen === "app").length, pct = mes.length ? Math.round((app / mes.length) * 100) : 0;
    const prox = rs.filter((r) => r.fecha > P.hk && r.estado === "confirmada");
    const dow = [1, 2, 3, 4, 5, 6, 0].map((d) => ({ d, v: rs.filter((r) => r.fecha >= P.dias[0] && r.fecha <= P.hk && fromKey(r.fecha).getDay() === d && r.estado !== "no_vino").reduce((s, r) => s + r.personas, 0) }));
    const maxD = Math.max(1, ...dow.map((x) => x.v));
    $("#main").innerHTML = `${head("Resumen", `${P.mes}: ${com(P.iniMes, P.hk)} comensales con reserva`)}
      <div class="kpis k3"><div class="kpi"><b>${com(P.hk, P.hk)}</b><span>Comensales hoy</span></div><div class="kpi"><b>${com(P.lunes, P.hk)}</b><span>Esta semana</span></div><div class="kpi"><b>${com(P.iniPas, P.finPas)}</b><span>${P.mesPas} (mes completo)</span></div>
      <div class="kpi"><b>${prox.reduce((s, r) => s + r.personas, 0)}</b><span>Ya reservados para los próximos días</span></div><div class="kpi"><b>${pct} %</b><span>Reservas hechas por la app</span></div><div class="kpi"><b>${noVino.length}</b><span>Mesas que no vinieron este mes</span></div></div>
      <div class="card"><h3>Comensales con reserva, últimos 30 días</h3>${barras(P.dias, (k) => rs.filter((r) => r.fecha === k && r.estado !== "no_vino").reduce((s, r) => s + r.personas, 0), (v) => v + " comensales")}
        <p class="sub">El botón «Recordar» de cada reserva manda un WhatsApp el día antes y ayuda a que no se queden mesas vacías.</p></div>
      <div class="two"><div class="card"><h3>Qué días se llena más</h3><div class="hbars">${dow.map((x) => `<div class="hb"><div class="hb-top"><span>${["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"][x.d]}</span><b>${x.v} comensales</b></div><div class="hb-track"><div style="width:${(x.v / maxD) * 100}%"></div></div></div>`).join("")}</div></div>
      <div class="card"><h3>Por qué reservar por la app</h3><p class="sub">Cada reserva que entra por la app es una llamada menos en plena hora de comidas. Quedan apuntadas con nombre, teléfono y avisos (alergias, trona…), y desde aquí ves cuántos comensales esperas cada día.</p></div></div>`;
  };

  // ---------- CLIENTES ----------
  let qCli = "";
  R.clientes = () => {
    const rows = [...(RES ? db().reservas.map((r) => ({ ...r, gasto: 0, visita: r.estado === "sentada", falta: r.estado === "no_vino", fut: r.estado === "confirmada" })) : []),
      ...(PED ? db().pedidos.map((p) => ({ ...p, gasto: p.estado === "cancelado" ? 0 : p.total, visita: p.estado === "entregado", falta: false, fut: ["nuevo", "preparando", "listo"].includes(p.estado) })) : [])];
    const map = new Map();
    rows.forEach((r) => { const k = r.tel || r.nombre; const m = map.get(k) || { nombre: r.nombre, tel: r.tel, n: 0, gasto: 0, ultima: null, prox: null, faltas: 0 };
      if (r.visita) { m.n++; m.gasto += r.gasto; if (!m.ultima || r.fecha > m.ultima) m.ultima = r.fecha; } if (r.falta) m.faltas++; if (r.fut && (!m.prox || r.fecha < m.prox)) m.prox = r.fecha; map.set(k, m); });
    const todos = [...map.values()], hoy = UT.today(), lim = dKey(addDays(new Date(), -35));
    const frec = todos.filter((m) => m.n >= 4).sort((a, b) => b.n - a.n).slice(0, 6);
    const perd = todos.filter((m) => m.n >= 2 && m.ultima && m.ultima < lim && !m.prox).sort((a, b) => b.n - a.n).slice(0, 6);
    const dias = (k) => Math.round((fromKey(hoy) - fromKey(k)) / 864e5);
    const list = todos.filter((m) => !qCli || (m.nombre + " " + m.tel).toLowerCase().includes(qCli.toLowerCase())).sort((a, b) => b.n - a.n);
    const verbo = PED ? "pedidos" : "visitas";
    $("#main").innerHTML = `${head("Clientes", `${map.size} clientes`, `<input id="qCli" placeholder="Buscar por nombre o teléfono" value="${esc(qCli)}" autocomplete="off">`)}
      ${qCli ? "" : `<div class="two"><div class="card"><h3>Clientes frecuentes</h3><div class="list">${frec.map((m) => `<div class="item"><div><b>${esc(m.nombre)}</b> <span class="chip completada">${m.n} ${verbo}</span><div class="sub">${PED ? `Ha gastado ${euros(m.gasto)} · ` : ""}última vez ${m.ultima ? fmtShort(m.ultima) : "—"}</div></div><div class="acts"><a class="btn wa small" target="_blank" rel="noopener" href="${waLink(m.tel, `Hola ${m.nombre.split(" ")[0]}, gracias por confiar siempre en ${A().nombre}. `)}">WhatsApp</a></div></div>`).join("") || '<div class="empty">Aún no hay clientes habituales.</div>'}</div></div>
      <div class="card"><h3>Hace tiempo que no vienen</h3><div class="list">${perd.map((m) => `<div class="item"><div><b>${esc(m.nombre)}</b> <span class="chip no_vino">${dias(m.ultima)} días</span><div class="sub">${m.n} ${verbo} antes</div></div><div class="acts"><a class="btn wa small" target="_blank" rel="noopener" href="${waLink(m.tel, `Hola ${m.nombre.split(" ")[0]}, ¡hace mucho que no te vemos por ${A().nombre}! ${PED ? "Esta semana tienes tu pizza favorita esperándote." : "¿Te guardamos mesa este fin de semana?"}`)}">Recuperar</a></div></div>`).join("") || '<div class="empty">Ningún cliente habitual lleva más de 5 semanas sin venir.</div>'}</div></div></div>`}
      <div class="tbl"><table><thead><tr><th>Cliente</th><th>Teléfono</th><th>${UT.cap(verbo)}</th>${PED ? "<th>Gastado</th>" : "<th>No vino</th>"}<th>Última vez</th><th>Próxima</th></tr></thead><tbody>
      ${list.map((m) => `<tr><td><b>${esc(m.nombre)}</b></td><td class="num">${esc(m.tel)}</td><td class="num">${m.n}</td><td class="num">${PED ? euros(m.gasto) : m.faltas}</td><td>${m.ultima ? fmtShort(m.ultima) : "—"}</td><td>${m.prox ? fmtShort(m.prox) : "—"}</td></tr>`).join("")}</tbody></table></div>`;
    const q = $("#qCli"); q.addEventListener("input", () => { qCli = q.value; clearTimeout(q._t); q._t = setTimeout(() => { R.clientes(); const n = $("#qCli"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); });
  };

  // ---------- Eventos ----------
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) { if (e.target.id === "modalBg") closeModal(); return; }
    const d = t.dataset;
    if (d.nav) return go(d.nav);
    if (d.close !== undefined) return closeModal();
    if (d.day !== undefined) { day = d.day === "0" ? UT.today() : dKey(addDays(fromKey(day), +d.day)); return R[view](); }
    if (d.ped) { const [id, est] = d.ped.split("|"); H.guardar((x) => { const p = x.pedidos.find((y) => y.id === id); if (p) p.estado = est; }); toast(est === "listo" ? "Pedido listo: avisa al cliente por WhatsApp" : "Pedido actualizado"); return R.pedidos(); }
    if (d.res) { const [id, est] = d.res.split("|"); H.guardar((x) => { const r = x.reservas.find((y) => y.id === id); if (r) r.estado = est; }); return R.reservas(); }
    if (t.id === "nuevaRes") return nuevaReserva();
    if (t.id === "nrSave") {
      const nombre = $("#nrNombre").value.trim(); if (!nombre) return toast("Pon un nombre.");
      H.guardar((x) => x.reservas.push({ id: H.uid(), fecha: day, hora: $("#nrHora").value, personas: Math.max(1, +$("#nrPers").value || 2), nombre, tel: $("#nrTel").value.trim(), notas: $("#nrNotas").value.trim(), estado: "confirmada", origen: "telefono", creado: new Date().toISOString(), token: H.uid() }));
      closeModal(); toast("Reserva guardada"); return R.reservas();
    }
    if (d.save) {
      const tr = t.closest("tr"), o = {}; tr.querySelectorAll("[data-f]").forEach((i) => { o[i.dataset.f] = i.type === "checkbox" ? i.checked : i.type === "number" ? Number(i.value) : i.value.trim(); });
      H.guardar((x) => { const p = x.carta.find((y) => y.id === d.save); if (p) Object.assign(p, o); }); toast("Guardado. Ya se ve en la app."); return R.carta();
    }
    if (t.id === "addPlato") { H.guardar((x) => x.carta.push({ id: H.uid(), nombre: "Nuevo plato", cat: x.carta[0] ? x.carta[0].cat : "Carta", descr: "", precio: 10, top: false, disponible: true })); return R.carta(); }
  });
  document.addEventListener("change", (e) => { if (e.target.id === "dayPick" && e.target.value) { day = e.target.value; R[view](); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // Avisos en tiempo real (otra pestaña o la app en este mismo navegador)
  H.alCambiar((n) => {
    if (!logged()) return;
    n.pedidos.filter((p) => p.origen === "app").forEach((p) => { beep(); toast(`Nuevo pedido: ${p.nombre} · ${euros(p.total)} · recoge a las ${p.hora}`); });
    n.reservas.filter((r) => r.origen === "app").forEach((r) => { beep(); toast(`Nueva reserva: ${r.nombre} · ${r.personas} pers. · ${fmtShort(r.fecha)} ${r.hora}`); });
    if (["pedidos", "reservas"].includes(view)) R[view]();
  });
  boot();
})();
