// Modo demo: hace de base de datos (Supabase) sin conexión.
// La app de clientes y el panel del profesional comparten los mismos datos,
// guardados solo en este navegador. Los datos de partida vienen de negocio.js
// (window.DEMO) más dos meses de citas de ejemplo generadas aquí.
// Cuando el negocio contrate, se cambia este archivo por js/supabase.js de la app real.

window.UT = {
  pad: (n) => String(n).padStart(2, "0"),
  toMin(t) { const [h, m] = String(t).split(":").map(Number); return h * 60 + m; },
  fromMin(m) { return `${UT.pad(Math.floor(m / 60))}:${UT.pad(m % 60)}`; },
  dKey(d) { return `${d.getFullYear()}-${UT.pad(d.getMonth() + 1)}-${UT.pad(d.getDate())}`; },
  fromKey(k) { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); },
  addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; },
  cap: (t) => t.charAt(0).toUpperCase() + t.slice(1),
  fmtLong(k) { return UT.cap(UT.fromKey(k).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })); },
  fmtShort(k) { return UT.fromKey(k).toLocaleDateString("es-ES", { day: "numeric", month: "short" }); },
  esc: (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])),
  waNum(t) { const d = String(t || "").replace(/\D/g, ""); return d.length === 9 ? "34" + d : d; },
  waLink(t, msg) { return `https://wa.me/${UT.waNum(t)}?text=${encodeURIComponent(msg)}`; },
  euros: (n) => `${Number(n).toLocaleString("es-ES", { maximumFractionDigits: 2, useGrouping: "always" })} €`,
  async cargarNegocio() {
    const [a, e, s, h, t] = await Promise.all([
      SB.from("ajustes").select("*").eq("id", 1).single(),
      SB.from("equipo").select("*").order("orden"),
      SB.from("servicios").select("*").order("orden"),
      SB.from("horario").select("*"),
      SB.from("trabajos").select("*").order("orden"),
    ]);
    const horario = {};
    for (let d = 0; d < 7; d++) horario[d] = null;
    h.data.forEach((r) => { horario[r.dia] = r.tramos && r.tramos.length ? r.tramos : null; });
    return { ajustes: a.data, equipo: e.data, servicios: s.data.map((x) => ({ ...x, precio: Number(x.precio) })), horario, trabajos: t.data };
  },
};

window.CONFIG = { resenas: window.DEMO.resenas || [] };

// Colores del negocio
(() => {
  const t = window.DEMO.tema || {}, r = document.documentElement.style;
  const map = { gold: "--gold", goldInk: "--gold-ink", glow: "--glow", hero1: "--hero1", hero2: "--hero2", lineAcc: "--line-acc" };
  Object.entries(map).forEach(([k, v]) => { if (t[k]) r.setProperty(v, t[k]); });
})();

(() => {
  const D = window.DEMO, KEY = "demo-db-v2-" + D.slug;
  const { toMin, fromMin, dKey, addDays } = UT;
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  // ---------- Datos de partida ----------
  function semilla() {
    let s = 0; for (const ch of D.slug) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
    const db = {
      ajustes: [{ id: 1, ...D.ajustes }],
      equipo: D.equipo.map((p, i) => ({ activo: true, orden: i, ...p })),
      servicios: D.servicios.map((x, i) => ({ activo: true, orden: i, descr: "", top: false, ...x })),
      horario: Array.from({ length: 7 }, (_, d) => ({ dia: d, tramos: D.horario[d] || [] })),
      trabajos: D.trabajos.map((t, i) => ({ id: "t" + i, tipo: "foto", url: "", orden: i, ...t })),
      citas: [], bloqueos: [],
    };
    // Clientes de ejemplo: los primeros vienen mucho más (clientes frecuentes)
    const NOM = D.nombres || ["Lucía", "María", "Carmen", "Laura", "Ana", "Marta", "Elena", "Paula", "Sara", "Cristina", "Raquel", "Rocío", "Isabel", "Pilar", "Silvia", "Nuria", "Irene", "Alba", "Beatriz", "Noelia", "Sonia", "Patricia", "Andrea", "Julia", "Lorena", "Inés", "Teresa", "Mónica"];
    const AP = ["G.", "M.", "R.", "S.", "L.", "F.", "D.", "P.", "J.", "C."];
    // Unos 120 clientes: pocos muy habituales, bastantes ocasionales
    const clientes = Array.from({ length: 120 }, (_, i) => ({ nombre: `${NOM[i % NOM.length]} ${AP[(i + Math.floor(i / NOM.length) * 3) % AP.length]}`, tel: `600 000 ${String(100 + i).padStart(3, "0")}`,
      peso: i < 8 ? 3 : i < 40 ? 1 : 0.35, perdida: i >= 8 && i < 12 }));
    const pesoTotal = clientes.reduce((a, c) => a + c.peso, 0);
    // Unas pocas clientas habituales dejan de venir hace más de un mes (para «Hace tiempo que no vienen»)
    const cliente = (dia) => { for (;;) { let r = rnd() * pesoTotal, c = clientes[0]; for (const x of clientes) { r -= x.peso; if (r <= 0) { c = x; break; } } if (!(c.perdida && dia > -40)) return c; } };
    const svcs = db.servicios, svc = () => (rnd() < 0.55 ? pick(svcs.filter((x) => x.top)) : pick(svcs)) || svcs[0];
    const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    const ahora = new Date().getHours() * 60 + new Date().getMinutes();
    for (let i = -62; i <= 14; i++) {
      const f = addDays(hoy, i), fecha = dKey(f), tramos = D.horario[f.getDay()];
      if (!tramos) continue;
      const ocup = i < 0 ? 0.62 : i === 0 ? 0.7 : Math.max(0.12, 0.55 - i * 0.03);
      D.equipo.forEach((p) => tramos.forEach(([a, b]) => {
        for (let t = toMin(a); t < toMin(b);) {
          const x = svc();
          if (t + x.min > toMin(b)) break;
          if (rnd() < ocup) {
            const c = cliente(i);
            const pasada = i < 0 || (i === 0 && t + x.min <= ahora);
            let estado = pasada ? "completada" : "confirmada";
            const r = rnd();
            if (pasada && r < 0.04) estado = "no_vino"; else if (r < 0.07) estado = "cancelada";
            const creado = new Date(f.getTime() - (2 + Math.floor(rnd() * 10)) * 864e5);
            db.citas.push({ id: uid() + db.citas.length, fecha, hora: fromMin(t), min: x.min, servicio_id: x.id, servicio_nombre: x.nombre, precio: x.precio,
              profesional_id: p.id, cliente_nombre: c.nombre, cliente_tel: c.tel, origen: rnd() < 0.6 ? "app" : "panel", notas: D.notaEjemplo ? D.notaEjemplo(clientes.indexOf(c)) : "", estado,
              creado: (creado > new Date() ? new Date(Date.now() - rnd() * 2 * 864e5) : creado).toISOString(), token: uid() });
            t += x.min;
          } else t += 30;
        }
      }));
    }
    return db;
  }
  let DB;
  const load = () => { try { DB = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { DB = null; } if (!DB) { DB = semilla(); save(); } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { console.warn("No se ha podido guardar la demo", e); } };
  load();
  window.DEMO_RESET = () => { localStorage.removeItem(KEY); location.reload(); };

  // ---------- Consultas tipo Supabase ----------
  const same = (a, b) => String(a) === String(b);
  class Q {
    constructor(t) { this.t = t; this.f = []; this.o = []; this.op = "select"; }
    select() { return this; }
    eq(c, v) { this.f.push((r) => same(r[c], v)); return this; }
    neq(c, v) { this.f.push((r) => !same(r[c], v)); return this; }
    in(c, vs) { this.f.push((r) => vs.some((v) => same(r[c], v))); return this; }
    gte(c, v) { this.f.push((r) => String(r[c]) >= String(v)); return this; }
    lte(c, v) { this.f.push((r) => String(r[c]) <= String(v)); return this; }
    gt(c, v) { this.f.push((r) => String(r[c]) > String(v)); return this; }
    lt(c, v) { this.f.push((r) => String(r[c]) < String(v)); return this; }
    order(c, o = {}) { this.o.push([c, o.ascending !== false]); return this; }
    limit(n) { this.n = n; return this; }
    single() { this.one = true; return this; }
    maybeSingle() { this.one = true; return this; }
    insert(rows) { this.op = "insert"; this.p = rows; return this; }
    update(o) { this.op = "update"; this.p = o; return this; }
    upsert(rows, opts = {}) { this.op = "upsert"; this.p = rows; this.opts = opts; return this; }
    delete() { this.op = "delete"; return this; }
    then(ok, ko) { return new Promise((r) => setTimeout(() => r(this.run()), 60)).then(ok, ko); }
    run() {
      load();
      const tbl = DB[this.t] || (DB[this.t] = []), match = (r) => this.f.every((fn) => fn(r));
      const prev = JSON.parse(JSON.stringify(tbl));
      let data = null;
      if (this.op === "select") {
        data = tbl.filter(match).map((r) => ({ ...r }));
        this.o.slice().reverse().forEach(([c, asc]) => data.sort((a, b) => (String(a[c] ?? "") > String(b[c] ?? "") ? 1 : String(a[c] ?? "") < String(b[c] ?? "") ? -1 : 0) * (asc ? 1 : -1)));
        if (this.n) data = data.slice(0, this.n);
        if (this.one) { if (!data.length) return { data: null, error: { message: "No encontrado" } }; data = data[0]; }
        return { data, error: null };
      }
      const rows = [].concat(this.p || []);
      if (this.op === "insert") {
        data = rows.map((r) => ({ id: uid(), creado: new Date().toISOString(), ...(this.t === "citas" ? { estado: "confirmada", token: uid() } : {}), ...(this.t === "servicios" || this.t === "equipo" ? { activo: true } : {}), ...r }));
        tbl.push(...data);
      } else if (this.op === "update") {
        data = tbl.filter(match); data.forEach((r) => Object.assign(r, this.p));
      } else if (this.op === "upsert") {
        const keys = (this.opts.onConflict || (this.t === "horario" ? "dia" : "id")).split(",");
        data = rows.map((r) => {
          const ex = tbl.find((x) => keys.every((k) => same(x[k], r[k])));
          if (ex) { if (!this.opts.ignoreDuplicates) Object.assign(ex, r); return ex; }
          const n = { id: uid(), ...r }; tbl.push(n); return n;
        });
      } else if (this.op === "delete") {
        data = tbl.filter(match); DB[this.t] = tbl.filter((r) => !match(r));
      }
      save();
      avisar(this.t, prev, DB[this.t]);
      return { data, error: null };
    }
  }

  // ---------- Tiempo real (entre pestañas del mismo navegador) ----------
  const oyentes = [];
  function avisar(t, prev, now) {
    if (t !== "citas") return;
    const before = new Map(prev.map((r) => [r.id, r]));
    now.forEach((r) => {
      const o = before.get(r.id);
      if (!o) oyentes.forEach((fn) => fn({ eventType: "INSERT", new: r, old: {} }));
      else if (JSON.stringify(o) !== JSON.stringify(r)) oyentes.forEach((fn) => fn({ eventType: "UPDATE", new: r, old: o }));
    });
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY || !e.oldValue || !e.newValue) return;
    try { avisar("citas", JSON.parse(e.oldValue).citas || [], JSON.parse(e.newValue).citas || []); } catch (err) {}
  });

  // ---------- Funciones que usa la app de clientes ----------
  function ocupadoEn(desde, hasta) {
    load();
    const step = DB.ajustes[0].intervalo_min || 30;
    return DB.citas.filter((c) => ["confirmada", "completada"].includes(c.estado) && c.fecha >= desde && c.fecha <= hasta)
      .map((c) => ({ id: c.id, fecha: c.fecha, hora: c.hora, min: c.min, profesional_id: c.profesional_id }))
      .concat(DB.bloqueos.filter((b) => b.fecha >= desde && b.fecha <= hasta).map((b) => ({ fecha: b.fecha, hora: b.hora, min: step, profesional_id: b.profesional_id })));
  }
  const libre = (fecha, ini, min, pro) => !ocupadoEn(fecha, fecha).some((b) => same(b.profesional_id, pro) && ini < toMin(b.hora) + b.min && toMin(b.hora) < ini + min);
  const RPC = {
    es_admin: () => ({ data: true }),
    ocupado: ({ desde, hasta }) => ({ data: ocupadoEn(desde, hasta) }),
    mis_citas: ({ p_tokens }) => { load(); return { data: DB.citas.filter((c) => p_tokens.includes(c.token)) }; },
    async cancelar_cita({ p_id, p_token }) { await SB.from("citas").update({ estado: "cancelada" }).eq("id", p_id).eq("token", p_token); return { data: true }; },
    async reservar({ p_servicio, p_profesional, p_fecha, p_hora, p_nombre, p_tel, p_notas }) {
      load();
      const s = DB.servicios.find((x) => same(x.id, p_servicio));
      if (!s) return { error: { message: "Ese servicio ya no existe." } };
      const ini = toMin(p_hora);
      const pro = p_profesional || (DB.equipo.find((p) => p.activo && libre(p_fecha, ini, s.min, p.id)) || {}).id;
      if (!pro || !libre(p_fecha, ini, s.min, pro)) return { error: { message: "Esa hora se acaba de ocupar. Elige otra." } };
      const { data } = await SB.from("citas").insert({ fecha: p_fecha, hora: p_hora, min: s.min, servicio_id: s.id, servicio_nombre: s.nombre, precio: s.precio,
        profesional_id: pro, cliente_nombre: p_nombre, cliente_tel: p_tel, origen: "app", notas: p_notas || "" });
      return { data: { token: data[0].token, profesional_id: pro } };
    },
  };

  // ---------- Acceso al panel (demo: vale cualquier correo y contraseña) ----------
  const SES = "demo-sesion-" + D.slug;
  const sesion = () => { try { return JSON.parse(sessionStorage.getItem(SES) || "null"); } catch (e) { return null; } };
  const entrar = ({ email }) => { const s = { user: { email } }; try { sessionStorage.setItem(SES, JSON.stringify(s)); } catch (e) {} return { data: { session: s }, error: null }; };

  const archivos = {};
  window.SB = {
    from: (t) => new Q(t),
    rpc: async (fn, args) => ({ error: null, ...(await RPC[fn](args || {})) }),
    auth: {
      getSession: async () => ({ data: { session: sesion() } }),
      signInWithPassword: async (o) => entrar(o),
      signUp: async (o) => entrar(o),
      signOut: async () => { try { sessionStorage.removeItem(SES); } catch (e) {} return { error: null }; },
    },
    channel: () => { const ch = { on: (_ev, _f, fn) => { oyentes.push(fn); return ch; }, subscribe: () => ch }; return ch; },
    storage: {
      from: () => ({
        upload: async (path, file) => { archivos[path] = URL.createObjectURL(file); return { error: null }; },
        getPublicUrl: (path) => ({ data: { publicUrl: archivos[path] || "" } }),
        remove: async () => ({ error: null }),
      }),
    },
  };
})();
