// Demo de hostelería (restaurante / pizzería): datos guardados solo en este navegador.
// La app de clientes y el panel comparten los mismos datos. Los datos de partida
// vienen de negocio.js (window.DEMO) más unas semanas de reservas o pedidos de ejemplo.
(() => {
  const D = window.DEMO;
  const pad = (n) => String(n).padStart(2, "0");
  const UT = (window.UT = {
    pad,
    toMin(t) { const [h, m] = String(t).split(":").map(Number); return h * 60 + m; },
    fromMin(m) { return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`; },
    dKey(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; },
    fromKey(k) { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); },
    addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; },
    cap: (t) => t.charAt(0).toUpperCase() + t.slice(1),
    fmtLong(k) { return UT.cap(UT.fromKey(k).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })); },
    fmtShort(k) { return UT.fromKey(k).toLocaleDateString("es-ES", { day: "numeric", month: "short" }); },
    esc: (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])),
    waNum(t) { const d = String(t || "").replace(/\D/g, ""); return d.length === 9 ? "34" + d : d; },
    waLink(t, msg) { return `https://wa.me/${UT.waNum(t)}?text=${encodeURIComponent(msg)}`; },
    euros: (n) => `${Number(n).toLocaleString("es-ES", { minimumFractionDigits: Number(n) % 1 ? 2 : 0, maximumFractionDigits: 2, useGrouping: "always" })} €`,
    today: () => UT.dKey(new Date()),
    nowMin: () => { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); },
  });

  // Colores del negocio
  const t = D.tema || {}, st = document.documentElement.style;
  Object.entries({ gold: "--gold", goldInk: "--gold-ink", glow: "--glow", hero1: "--hero1", hero2: "--hero2", lineAcc: "--line-acc" }).forEach(([k, v]) => { if (t[k]) st.setProperty(v, t[k]); });

  const KEY = "hdemo-v2-" + D.slug;
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function semilla() {
    let s = 7; for (const ch of D.slug) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    const pick = (a) => a[Math.floor(rnd() * a.length)];
    const db = {
      ajustes: { ...D.ajustes },
      carta: D.carta.flatMap((c) => c.items.map((x, i) => ({ disponible: true, top: false, descr: "", ...x, cat: c.cat, orden: i }))),
      reservas: [], pedidos: [],
    };
    const NOM = D.nombres;
    const AP = ["G.", "M.", "R.", "S.", "L.", "F.", "D.", "P.", "J.", "C.", "B.", "V."];
    // Unos 110 clientes: pocos muy habituales, bastantes ocasionales
    const clientes = Array.from({ length: 110 }, (_, i) => ({ nombre: `${NOM[i % NOM.length]} ${AP[(i + Math.floor(i / NOM.length) * 5) % AP.length]}`, tel: `600 000 ${String(200 + i).padStart(3, "0")}`,
      peso: i < 8 ? 2 : i < 38 ? 1 : 0.4, perdido: i >= 8 && i < 12 }));
    const total = clientes.reduce((a, c) => a + c.peso, 0);
    const cliente = (dia) => { for (;;) { let r = rnd() * total, c = clientes[0]; for (const x of clientes) { r -= x.peso; if (r <= 0) { c = x; break; } } if (!(c.perdido && dia > -40)) return c; } };
    const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    const ahora = UT.nowMin();
    for (let i = -60; i <= 10; i++) {
      const f = UT.addDays(hoy, i), fecha = UT.dKey(f), dow = f.getDay();
      const finde = dow === 5 || dow === 6 || dow === 0;
      // Reservas de mesa
      (D.reservas && D.reservas.turnos[dow] || []).forEach(([a, b]) => {
        for (let m = UT.toMin(a); m <= UT.toMin(b); m += 30) {
          const n = Math.floor(rnd() * (finde ? 4 : 2.2)) - (i > 0 ? Math.floor(i / 3) : 0);
          for (let k = 0; k < n; k++) {
            const c = cliente(i), pasada = i < 0 || (i === 0 && m < ahora);
            let estado = pasada ? "sentada" : "confirmada"; const r = rnd();
            if (pasada && r < 0.05) estado = "no_vino"; else if (r < 0.08) estado = "cancelada";
            db.reservas.push({ id: uid() + db.reservas.length, fecha, hora: UT.fromMin(m), personas: pick([2, 2, 2, 3, 4, 4, 5, 6, 8]), nombre: c.nombre, tel: c.tel,
              notas: rnd() < 0.15 ? pick(["Trona para bebé", "Celíaco", "Cumpleaños", "Mesa en terraza si puede ser", "Alergia al marisco"]) : "",
              estado, origen: rnd() < 0.55 ? "app" : "telefono", creado: new Date(Math.min(Date.now() - 36e5, f.getTime() - rnd() * 5 * 864e5)).toISOString(), token: uid() });
          }
        }
      });
      // Pedidos para recoger
      (D.pedidos && D.pedidos.horario[dow] || []).forEach(([a, b]) => {
        const n = Math.floor(rnd() * (finde ? 8 : 5)) + (finde ? 5 : 2);
        for (let k = 0; k < n; k++) {
          const m = UT.toMin(a) + 15 + Math.floor(rnd() * ((UT.toMin(b) - UT.toMin(a) - 15) / 15)) * 15;
          if (i > 0 || (i === 0 && m > ahora + 60)) continue;
          const c = cliente(i), items = [], nItems = 1 + Math.floor(rnd() * 3);
          for (let j = 0; j < nItems; j++) {
            const p = rnd() < 0.6 ? pick(db.carta.filter((x) => x.top)) : pick(db.carta);
            const ex = items.find((x) => x.id === p.id);
            if (ex) ex.cant++; else items.push({ id: p.id, nombre: p.nombre, precio: p.precio, cant: 1 + (rnd() < 0.25 ? 1 : 0) });
          }
          const pasado = i < 0 || m < ahora - 30;
          const estado = pasado ? (rnd() < 0.03 ? "cancelado" : "entregado") : m < ahora ? "listo" : m < ahora + 30 ? "preparando" : "nuevo";
          db.pedidos.push({ id: uid() + db.pedidos.length, fecha, hora: UT.fromMin(m), items, total: items.reduce((s2, x) => s2 + x.precio * x.cant, 0),
            nombre: c.nombre, tel: c.tel, notas: rnd() < 0.12 ? pick(["Sin cebolla", "Bien hecha", "Cortada en 8", "Salsa aparte"]) : "",
            estado, origen: rnd() < 0.6 ? "app" : "telefono", creado: new Date(f.getTime() + (m - 25) * 6e4).toISOString(), token: uid() });
        }
      });
    }
    return db;
  }

  let DB;
  const load = () => { try { DB = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { DB = null; } if (!DB) { DB = semilla(); save(); } return DB; };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { console.warn(e); } };
  load();

  const oyentes = [];
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY || !e.newValue) return;
    let prev = {}; try { prev = JSON.parse(e.oldValue || "{}"); } catch (err) {}
    load();
    const ids = (arr) => new Set((arr || []).map((x) => x.id));
    const oldR = ids(prev.reservas), oldP = ids(prev.pedidos);
    const nuevos = { reservas: DB.reservas.filter((x) => !oldR.has(x.id)), pedidos: DB.pedidos.filter((x) => !oldP.has(x.id)) };
    oyentes.forEach((fn) => fn(nuevos));
  });

  window.H = {
    D, db: () => load(),
    guardar(fn) { load(); fn(DB); save(); },
    reset() { localStorage.removeItem(KEY); location.reload(); },
    alCambiar(fn) { oyentes.push(fn); },
    uid,
    // Huecos para reservar: comensales que caben en cada media hora
    huecosReserva(fecha) {
      const tr = (D.reservas.turnos[UT.fromKey(fecha).getDay()] || []), out = [];
      const ocup = (m) => DB.reservas.filter((r) => r.fecha === fecha && ["confirmada", "sentada"].includes(r.estado) && Math.abs(UT.toMin(r.hora) - m) < 60).reduce((a, r) => a + r.personas, 0);
      const esHoy = fecha === UT.today();
      tr.forEach(([a, b]) => { for (let m = UT.toMin(a); m <= UT.toMin(b); m += 30) { if (esHoy && m < UT.nowMin() + 30) continue; out.push({ m, libres: Math.max(0, D.reservas.aforo - ocup(m)) }); } });
      return out;
    },
    // Horas de recogida de hoy (o el próximo día que abra)
    horasRecogida() {
      const prep = D.pedidos.prepMin || 20;
      for (let i = 0; i < 7; i++) {
        const f = UT.addDays(new Date(), i), fecha = UT.dKey(f), out = [];
        (D.pedidos.horario[f.getDay()] || []).forEach(([a, b]) => {
          for (let m = UT.toMin(a) + 15; m <= UT.toMin(b); m += 15) { if (i === 0 && m < UT.nowMin() + prep) continue; out.push(m); }
        });
        if (out.length) return { fecha, horas: out };
      }
      return { fecha: UT.today(), horas: [] };
    },
    abiertoAhora() {
      const r = D.horario[new Date().getDay()], m = UT.nowMin();
      const cur = r && r.find(([a, b]) => m >= UT.toMin(a) && m < (UT.toMin(b) || 1440));
      return cur ? cur[1] : null;
    },
  };
})();
