/* App de clientes de hostelería: carta, reserva de mesa y/o pedido para recoger. */
(() => {
  const { toMin, fromMin, dKey, fromKey, addDays, fmtLong, fmtShort, esc, euros, waLink } = UT;
  const D = H.D, $ = (s) => document.querySelector(s);
  const RES = !!D.reservas, PED = !!D.pedidos;
  const LS = "hcliente-" + D.slug;
  let local = { nombre: "", tel: "", tokens: [], carrito: {} };
  try { local = { ...local, ...JSON.parse(localStorage.getItem(LS) || "{}") }; } catch (e) {}
  const saveLocal = () => { try { localStorage.setItem(LS, JSON.stringify(local)); } catch (e) {} };
  const DOW = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"], DOW_L = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

  const I = {
    inicio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
    carta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 3h11l3 3v15H5z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>',
    reservar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    pedido: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 7h16l-1.5 13h-13z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
    mis: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>',
  };
  const TABS = [["inicio", "Inicio"], ["carta", "Carta"], ...(RES ? [["reservar", "Reservar"]] : []), ...(PED ? [["pedido", "Pedir"]] : []), ["mis", RES ? "Mis reservas" : "Mis pedidos"]];

  const db = () => H.db();
  const A = () => db().ajustes;
  const carta = () => db().carta.filter((x) => x.disponible);
  const nCarrito = () => Object.values(local.carrito).reduce((a, n) => a + n, 0);
  const totalCarrito = () => Object.entries(local.carrito).reduce((a, [id, n]) => { const p = db().carta.find((x) => x.id === id); return a + (p ? p.precio * n : 0); }, 0);

  let view = "inicio";
  function go(v) {
    view = v;
    document.querySelectorAll(".view").forEach((el) => el.classList.toggle("on", el.dataset.v === v));
    document.querySelectorAll(".tabbar button").forEach((b) => b.classList.toggle("on", b.dataset.go === v));
    R[v](); const cur = $(`.view[data-v="${v}"]`); if (cur) cur.scrollTop = 0;
  }
  let toastT;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2400); }
  function tabbar() { $("#tabbar").innerHTML = TABS.map(([v, l]) => `<button data-go="${v}" class="${v === view ? "on" : ""}">${I[v]}${l}${v === "pedido" && nCarrito() ? ` <span class="badge" style="margin:0">${nCarrito()}</span>` : ""}</button>`).join(""); }

  const plato = (p, conBotones) => `<div class="svc" style="cursor:default"><div><b>${esc(p.nombre)}${p.top ? '<span class="badge">TOP</span>' : ""}</b>${p.descr ? `<div class="desc">${esc(p.descr)}</div>` : ""}${p.resenas ? `<div class="meta">★ Sale en ${p.resenas} reseñas de Google</div>` : ""}</div>
    <div style="display:grid;gap:6px;justify-items:end"><span class="price">${euros(p.precio)}</span>${conBotones ? (local.carrito[p.id] ? `<div class="qty"><button data-menos="${p.id}" aria-label="Quitar uno">−</button><b>${local.carrito[p.id]}</b><button data-mas="${p.id}" aria-label="Añadir uno">+</button></div>` : `<button class="btn small" data-mas="${p.id}">Añadir</button>`) : ""}</div></div>`;

  const R = {};
  R.inicio = () => {
    const a = A(), open = H.abiertoAhora(), today = new Date().getDay();
    const top = carta().filter((x) => x.top).slice(0, 4);
    $("#vInicio").innerHTML = `
      <div class="hero">${D.heroSvg || ""}
        <span class="tag">${esc(a.ciudad)} · ${esc(a.tipo)}</span>
        <h1>${esc(a.lema)}</h1>
        <div class="sub"><span class="stars">★★★★★</span> ${String(a.valoracion).replace(".", ",")} · ${a.num_resenas} reseñas</div>
      </div>
      ${RES ? `<button class="btn" data-go="reservar">Reservar mesa</button>` : ""}
      ${PED ? `<button class="btn" data-go="carta">Hacer pedido para recoger</button>` : ""}
      <div class="row">
        <div class="stat"><b><span class="dot" style="background:${open ? "var(--ok)" : "var(--bad)"}"></span>${open ? "Abierto" : "Cerrado"}</b><span>${open ? "Hasta las " + open : "Mira el horario abajo"}</span></div>
        <div class="stat"><b>${RES ? "Sin llamar" : `${D.pedidos.prepMin} min`}</b><span>${RES ? "Reserva en un minuto" : "Tiempo de preparación"}</span></div>
      </div>
      <div class="sec"><h3>Lo más pedido</h3><button class="link" data-go="carta">Ver la carta</button></div>
      <div class="stack">${top.map((p) => plato(p, false)).join("")}</div>
      <div class="sec"><h3>Lo que dicen</h3></div>
      <div class="reels hscroll">${D.resenas.map((r) => `<div class="review"><span class="stars">${"★".repeat(r.estrellas)}</span><p>${esc(r.texto)}</p><b>${esc(r.nombre)}</b></div>`).join("")}</div>
      <div class="info">
        <div class="sec"><h3>${esc(a.direccion)}</h3><span class="sub">${esc(a.ciudad)}</span></div>
        <div class="hours">${[1, 2, 3, 4, 5, 6, 0].map((d) => { const r = D.horario[d]; return `<div class="${d === today ? "today" : ""}"><span>${DOW_L[d]}</span><span>${r ? r.map((x) => x.join("–")).join(" · ") : "Cerrado"}</span></div>`; }).join("")}</div>
        <div class="row"><a class="btn ghost small" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.direccion + ", " + a.ciudad)}" target="_blank" rel="noopener">Cómo llegar</a>
        <a class="btn ghost small" href="${waLink(a.whatsapp, "Hola, tengo una pregunta:")}" target="_blank" rel="noopener">${I.wa} WhatsApp</a></div>
      </div>`;
  };

  let cat = "Todo";
  R.carta = () => {
    const cats = ["Todo", ...new Set(carta().map((x) => x.cat))];
    let last = "", body = "";
    carta().filter((x) => cat === "Todo" || x.cat === cat).forEach((p) => { if (p.cat !== last) { body += `<div class="label cat-title">${esc(p.cat)}</div>`; last = p.cat; } body += plato(p, PED); });
    $("#vCarta").innerHTML = `
      <div><h2 class="h-page">Carta</h2><p class="sub">${PED ? "Añade lo que quieras y recógelo sin esperar." : "Precios con IVA incluido."}</p></div>
      <div class="chips wrap">${cats.map((c) => `<button class="chip ${c === cat ? "on" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      <div class="stack">${body}</div>
      ${PED && nCarrito() ? `<button class="btn sticky-cta" data-go="pedido">Ver pedido · ${nCarrito()} ${nCarrito() === 1 ? "producto" : "productos"} · ${euros(totalCarrito())}</button>` : ""}`;
  };

  // ---------- Reservar mesa ----------
  const bk = { fecha: null, m: null, personas: 2, done: null, err: "" };
  const diasReserva = () => Array.from({ length: 21 }, (_, i) => dKey(addDays(new Date(), i)));
  R.reservar = () => {
    const el = $("#vReservar");
    if (bk.done) {
      const b = bk.done, a = A();
      el.innerHTML = `<div class="done"><div class="check">${I.check}</div><h2 class="h-page">¡Mesa reservada!</h2>
        <p class="sub">${b.personas} ${b.personas === 1 ? "persona" : "personas"}<br><b style="color:var(--ink)">${fmtLong(b.fecha)} · ${b.hora}</b></p>
        <p class="sub">Tu reserva ya está en la agenda de ${esc(a.nombre)}.</p></div>
        <a class="btn wa" href="${waLink(a.whatsapp, `Hola, soy ${local.nombre}. Acabo de reservar mesa para ${b.personas} el ${fmtLong(b.fecha).toLowerCase()} a las ${b.hora}.`)}" target="_blank" rel="noopener">${I.wa} Avisar por WhatsApp</a>
        <button class="btn ghost" data-go="mis">Ver mis reservas</button><button class="btn ghost" id="otra">Hacer otra reserva</button>`;
      return;
    }
    const dias = diasReserva().filter((k) => (D.reservas.turnos[fromKey(k).getDay()] || []).length);
    if (!bk.fecha || !dias.includes(bk.fecha)) bk.fecha = dias.find((k) => H.huecosReserva(k).some((h) => h.libres >= bk.personas)) || dias[0];
    const huecos = H.huecosReserva(bk.fecha);
    el.innerHTML = `
      <div><h2 class="h-page">Reservar mesa</h2><p class="sub">Elige cuántos sois, el día y la hora.</p></div>
      <div class="label">1 · Personas</div>
      <div class="chips wrap">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<button class="chip ${n === bk.personas ? "on" : ""}" data-pers="${n}">${n}</button>`).join("")}<button class="chip" data-pers="mas">Más de 8</button></div>
      <div class="label">2 · Día</div>
      <div class="days">${diasReserva().map((k) => { const d = fromKey(k), cerrado = !(D.reservas.turnos[d.getDay()] || []).length; return `<button class="day ${k === bk.fecha ? "on" : ""}" data-fecha="${k}" ${cerrado ? "disabled" : ""}>${k === UT.today() ? "Hoy" : DOW[d.getDay()]}<b>${d.getDate()}</b></button>`; }).join("")}</div>
      <div class="label">3 · Hora · ${fmtLong(bk.fecha)}</div>
      ${huecos.length ? `<div class="slots">${huecos.map((h) => `<button class="slot ${bk.m === h.m ? "on" : ""}" data-m="${h.m}" ${h.libres >= bk.personas ? "" : "disabled"}>${fromMin(h.m)}</button>`).join("")}</div>` : `<div class="empty">Ese día ya no quedan horas. Prueba otro día.</div>`}
      ${bk.m !== null ? `
        <div class="summary"><div><span>Mesa para</span><b>${bk.personas} ${bk.personas === 1 ? "persona" : "personas"}</b></div><div><span>Cuándo</span><b>${fmtShort(bk.fecha)} · ${fromMin(bk.m)}</b></div></div>
        <div class="field"><label class="label" for="fNombre">Tu nombre</label><input id="fNombre" autocomplete="name" value="${esc(local.nombre)}" placeholder="Nombre y apellido"></div>
        <div class="field"><label class="label" for="fTel">Teléfono (WhatsApp)</label><input id="fTel" type="tel" inputmode="tel" value="${esc(local.tel)}" placeholder="600 123 456"></div>
        <div class="field"><label class="label" for="fNotas">¿Algo que debamos saber? (opcional)</label><input id="fNotas" placeholder="Alergias, trona, celebración…"></div>
        ${bk.err ? `<div class="err">${esc(bk.err)}</div>` : ""}
        <button class="btn" id="confReserva">Confirmar reserva</button>` : `<p class="sub" style="text-align:center">Elige una hora para continuar.</p>`}`;
  };
  function confirmarReserva() {
    const nombre = $("#fNombre").value.trim(), tel = $("#fTel").value.trim(), notas = $("#fNotas").value.trim();
    local.nombre = nombre; local.tel = tel; saveLocal();
    if (nombre.length < 2) { bk.err = "Escribe tu nombre."; return R.reservar(); }
    if (tel.replace(/\D/g, "").length < 9) { bk.err = "El teléfono debe tener 9 cifras."; return R.reservar(); }
    const h = H.huecosReserva(bk.fecha).find((x) => x.m === bk.m);
    if (!h || h.libres < bk.personas) { bk.err = "Esa hora se acaba de llenar. Elige otra."; bk.m = null; return R.reservar(); }
    const r = { id: H.uid(), fecha: bk.fecha, hora: fromMin(bk.m), personas: bk.personas, nombre, tel, notas, estado: "confirmada", origen: "app", creado: new Date().toISOString(), token: H.uid() };
    H.guardar((d) => d.reservas.push(r));
    local.tokens.push(r.token); saveLocal();
    bk.done = { fecha: r.fecha, hora: r.hora, personas: r.personas }; bk.m = null; bk.err = "";
    R.reservar();
  }

  // ---------- Pedido para recoger ----------
  const pd = { m: null, done: null, err: "" };
  R.pedido = () => {
    const el = $("#vPedido");
    if (pd.done) { el.innerHTML = estadoPedido(db().pedidos.find((p) => p.id === pd.done)); return; }
    const items = Object.entries(local.carrito).map(([id, n]) => ({ p: db().carta.find((x) => x.id === id), n })).filter((x) => x.p);
    if (!items.length) { el.innerHTML = `<div><h2 class="h-page">Tu pedido</h2></div><div class="empty">Todavía no has añadido nada.<br><br><button class="btn small" data-go="carta" style="width:auto;display:inline-flex">Ver la carta</button></div>`; return; }
    const rec = H.horasRecogida();
    if (pd.m !== null && !rec.horas.includes(pd.m)) pd.m = null;
    el.innerHTML = `
      <div><h2 class="h-page">Tu pedido</h2><p class="sub">Lo pagas al recogerlo en el local.</p></div>
      <div class="stack">${items.map(({ p }) => plato(p, true)).join("")}</div>
      <div class="summary"><div><span>Total</span><b style="color:var(--gold)">${euros(totalCarrito())}</b></div></div>
      <div class="label">Hora de recogida · ${rec.fecha === UT.today() ? "hoy" : fmtLong(rec.fecha)}</div>
      ${rec.horas.length ? `<div class="slots">${rec.horas.map((m) => `<button class="slot ${pd.m === m ? "on" : ""}" data-rec="${m}">${fromMin(m)}</button>`).join("")}</div>` : `<div class="empty">Ahora mismo no aceptamos pedidos.</div>`}
      <div class="field"><label class="label" for="fNombre">Tu nombre</label><input id="fNombre" autocomplete="name" value="${esc(local.nombre)}" placeholder="Nombre y apellido"></div>
      <div class="field"><label class="label" for="fTel">Teléfono (WhatsApp)</label><input id="fTel" type="tel" inputmode="tel" value="${esc(local.tel)}" placeholder="600 123 456"></div>
      <div class="field"><label class="label" for="fNotas">Indicaciones (opcional)</label><input id="fNotas" placeholder="Sin cebolla, bien hecha…"></div>
      ${pd.err ? `<div class="err">${esc(pd.err)}</div>` : ""}
      <button class="btn" id="confPedido">Enviar pedido · ${euros(totalCarrito())}</button>`;
  };
  const PASOS = [["nuevo", "Recibido"], ["preparando", "En el horno"], ["listo", "Listo para recoger"], ["entregado", "Recogido"]];
  function estadoPedido(p) {
    if (!p) return `<div class="empty">No encontramos el pedido.</div>`;
    const idx = PASOS.findIndex(([k]) => k === p.estado);
    return `<div class="done"><div class="check">${I.check}</div><h2 class="h-page">${p.estado === "cancelado" ? "Pedido cancelado" : "¡Pedido enviado!"}</h2>
      <p class="sub">Recógelo ${p.fecha === UT.today() ? "hoy" : fmtLong(p.fecha).toLowerCase()} a las <b style="color:var(--ink)">${p.hora}</b> en ${esc(A().direccion)}.</p></div>
      <div class="track">${PASOS.map(([k, l], i) => `<div class="${i <= idx ? "on" : ""}"><span>${i + 1}</span>${l}</div>`).join("")}</div>
      <p class="sub" style="text-align:center">Esta pantalla se actualiza sola cuando el local cambia el estado.</p>
      <div class="summary">${p.items.map((x) => `<div><span>${x.cant} × ${esc(x.nombre)}</span><b>${euros(x.precio * x.cant)}</b></div>`).join("")}<div><span>Total (pagas al recoger)</span><b style="color:var(--gold)">${euros(p.total)}</b></div></div>
      <button class="btn ghost" id="nuevoPedido">Hacer otro pedido</button>`;
  }
  function confirmarPedido() {
    const nombre = $("#fNombre").value.trim(), tel = $("#fTel").value.trim(), notas = $("#fNotas").value.trim();
    local.nombre = nombre; local.tel = tel; saveLocal();
    if (pd.m === null) { pd.err = "Elige la hora de recogida."; return R.pedido(); }
    if (nombre.length < 2) { pd.err = "Escribe tu nombre."; return R.pedido(); }
    if (tel.replace(/\D/g, "").length < 9) { pd.err = "El teléfono debe tener 9 cifras."; return R.pedido(); }
    const items = Object.entries(local.carrito).map(([id, n]) => { const p = db().carta.find((x) => x.id === id); return p && { id, nombre: p.nombre, precio: p.precio, cant: n }; }).filter(Boolean);
    const rec = H.horasRecogida();
    const p = { id: H.uid(), fecha: rec.fecha, hora: fromMin(pd.m), items, total: items.reduce((a, x) => a + x.precio * x.cant, 0), nombre, tel, notas, estado: "nuevo", origen: "app", creado: new Date().toISOString(), token: H.uid() };
    H.guardar((d) => d.pedidos.push(p));
    local.tokens.push(p.token); local.carrito = {}; saveLocal();
    pd.done = p.id; pd.m = null; pd.err = ""; tabbar(); R.pedido();
  }

  // ---------- Mis reservas / pedidos ----------
  R.mis = () => {
    const tk = new Set(local.tokens), hoy = UT.today();
    const res = RES ? db().reservas.filter((r) => tk.has(r.token)).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora)) : [];
    const ped = PED ? db().pedidos.filter((p) => tk.has(p.token)).sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora)) : [];
    const prox = res.filter((r) => r.fecha >= hoy && r.estado === "confirmada");
    const ESTP = { nuevo: "Recibido", preparando: "Preparando", listo: "Listo", entregado: "Recogido", cancelado: "Cancelado" };
    $("#vMis").innerHTML = `
      <div><h2 class="h-page">${RES ? "Mis reservas" : "Mis pedidos"}</h2><p class="sub">${local.nombre ? "Hola, " + esc(local.nombre.split(" ")[0]) : "Lo que has hecho desde este móvil."}</p></div>
      ${RES ? (prox.length ? prox.map((r) => `<div class="appt"><span class="label" style="color:var(--gold)">Próxima reserva</span><div class="when">${DOW[fromKey(r.fecha).getDay()]} ${fmtShort(r.fecha)} · ${r.hora}</div><div>Mesa para ${r.personas}${r.notas ? ` · ${esc(r.notas)}` : ""}</div><div class="row"><button class="btn danger small" data-cancelar="${r.id}">Cancelar reserva</button></div></div>`).join("")
        : `<div class="empty">No tienes reservas pendientes.<br><br><button class="btn small" data-go="reservar" style="width:auto;display:inline-flex">Reservar mesa</button></div>`) : ""}
      ${PED ? (ped.length ? ped.map((p) => `<div class="appt"><span class="label" style="color:var(--gold)">${ESTP[p.estado]}</span><div class="when">${fmtShort(p.fecha)} · ${p.hora}</div><div>${p.items.map((x) => `${x.cant} × ${esc(x.nombre)}`).join(", ")}</div><div><b>${euros(p.total)}</b></div>${["nuevo", "preparando", "listo"].includes(p.estado) ? `<div class="row"><button class="btn ghost small" data-ver="${p.id}">Seguir pedido</button></div>` : ""}</div>`).join("")
        : `<div class="empty">Todavía no has hecho ningún pedido.<br><br><button class="btn small" data-go="carta" style="width:auto;display:inline-flex">Ver la carta</button></div>`) : ""}
      <div class="owner"><a class="link" href="panel.html">¿Eres del negocio? Entra en tu panel →</a></div>`;
  };

  // ---------- Eventos ----------
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.go) { if (d.go === "reservar") bk.done = null; return go(d.go); }
    if (t.id === "brand") return go("inicio");
    if (d.cat) { cat = d.cat; return R.carta(); }
    if (d.mas) { local.carrito[d.mas] = (local.carrito[d.mas] || 0) + 1; saveLocal(); tabbar(); toast("Añadido al pedido"); return R[view](); }
    if (d.menos) { local.carrito[d.menos]--; if (local.carrito[d.menos] <= 0) delete local.carrito[d.menos]; saveLocal(); tabbar(); return R[view](); }
    if (d.pers) { if (d.pers === "mas") { toast("Para grupos grandes, escríbenos por WhatsApp"); return; } bk.personas = +d.pers; bk.m = null; return R.reservar(); }
    if (d.fecha) { bk.fecha = d.fecha; bk.m = null; return R.reservar(); }
    if (d.m) { bk.m = +d.m; R.reservar(); const s = $(".summary"); if (s) s.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (t.id === "confReserva") return confirmarReserva();
    if (t.id === "otra") { bk.done = null; return R.reservar(); }
    if (d.rec) { pd.m = +d.rec; return R.pedido(); }
    if (t.id === "confPedido") return confirmarPedido();
    if (t.id === "nuevoPedido") { pd.done = null; return go("carta"); }
    if (d.ver) { pd.done = d.ver; return go("pedido"); }
    if (d.cancelar) { H.guardar((x) => { const r = x.reservas.find((y) => y.id === d.cancelar); if (r) r.estado = "cancelada"; }); toast("Reserva cancelada"); return R.mis(); }
  });
  H.alCambiar(() => { if (view === "pedido" || view === "mis") R[view](); });
  setInterval(() => { if (view === "pedido" && pd.done) R.pedido(); }, 5000);

  // ---------- Arranque ----------
  const a = A();
  document.title = a.nombre; $("#brandName").textContent = a.nombre; $("#igBtn").hidden = true; $("#logo").textContent = a.nombre.trim()[0].toUpperCase();
  tabbar();
  const h = location.hash.slice(1);
  go(TABS.some(([v]) => v === h) ? h : "inicio");
})();
