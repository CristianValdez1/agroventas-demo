// AgroCaja · demo. Todo vive en memoria: al recargar la página vuelve a empezar.
// Se puede vender como cajera y después cambiar a Administrador para ver cómo llega todo.

// ---------- Estado ----------
const E = {
  rol: "cajero", vista: "inicio", grupoAbierto: "caja",
  caja: { fondo: 300, efectivo: 0, yape: 0, tarjeta: 0, credito: 0, entregas: [], abierta: true, desde: "08:00" },
  ventas: [], anuladas: [], sunat: [], num: { B: 1531, F: 212 },
  tabs: [{ lineas: [] }, { lineas: [] }, { lineas: [] }, { lineas: [] }], tab: 0,
  pedido: null, cobro: null
};


// Íconos de línea (estilo Lucide, como el sistema real)
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M3 7h16a2 2 0 0 1 2 2v3h-5a2 2 0 0 0 0 4h5"/>',
  receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  note: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  truck: '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6.5" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
  bank: '<path d="M3 10h18L12 4zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
  chart: '<path d="M4 20V11M10 20V5M16 20v-7M2 20h20"/>',
  sunat: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 15l2 2 4-4"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 7H6"/>',
  hand: '<path d="M11 17l2 2a1.4 1.4 0 0 0 2-2"/><path d="m13 15 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.8-3.8a2 2 0 0 0-2.8 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a3.5 3.5 0 0 1 4.6-.3l.4.3a3 3 0 0 0 2.1.6H21"/><path d="M21 4v11h-2M3 4v11h2l4 4"/>',
  scale: '<path d="M12 3v18M7 21h10M3 7h18"/><path d="m6 7-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16a3 3 0 0 1 6 0M15 10h3M15 14h3"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  printer: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  upload: '<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>',
  coins: '<circle cx="9" cy="9" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.4 18.1M8 7h1.5v4"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  chev: '<path d="m9 18 6-6-6-6"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  dollar: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  dot: '<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

// ---------- Utilidades ----------
const $ = s => document.querySelector(s);
const S = v => "S/ " + Number(v).toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hora = () => new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });
const prod = id => PRODUCTOS.find(p => p.id === id);
const esAdmin = () => E.rol === "admin";
const porEnviar = () => E.sunat.filter(s => s.estado === "Por enviar" || s.estado === "Baja por enviar").length;
const yo = () => USUARIOS[E.rol].nombre;
const vendidoHoy = () => E.ventas.filter(v => !v.anulada).reduce((s, v) => s + v.total, 0);
const efectivoCajon = () => E.caja.fondo + E.caja.efectivo - E.caja.entregas.reduce((s, e) => s + e.monto, 0);
const deudaDe = c => c.deudas.reduce((s, d) => s + d.monto - d.pagado, 0);
const vencido = c => c.deudas.some(d => d.vencida && d.monto > d.pagado);
const estadoStock = p => p.st <= 0 ? ["cero", "Agotado"] : p.st < p.min ? ["bajo", "Por acabarse"] : ["ok", "Bien"];

function toast(t, error) {
  const e = $("#toast"); e.textContent = t; e.className = "toast ver" + (error ? " error" : "");
  clearTimeout(toast.t); toast.t = setTimeout(() => (e.className = "toast" + (error ? " error" : "")), 2600);
}
function ventana(html, ancho) { const d = $("#dlg"); d.className = ancho ? "ancho" : ""; d.innerHTML = `<div class="ventana">${html}</div>`; if (!d.open) d.showModal(); }
function cerrar() { $("#dlg").close(); }

// Total en letras para el ticket (como lo pide SUNAT)
function enLetras(monto) {
  const U = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"];
  const D = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
  const C = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];
  const menosDeMil = n => {
    if (n === 100) return "cien";
    const c = Math.floor(n / 100), r = n % 100;
    const resto = r < 30 ? U[r] : D[Math.floor(r / 10)] + (r % 10 ? " y " + U[r % 10] : "");
    return [C[c], resto].filter(Boolean).join(" ");
  };
  const entero = Math.floor(monto), cent = Math.round((monto - entero) * 100);
  const miles = Math.floor(entero / 1000), resto = entero % 1000;
  let t = (miles ? (miles === 1 ? "mil" : menosDeMil(miles) + " mil") : "") + (resto ? " " + menosDeMil(resto) : "");
  t = (t.trim() || "cero").replace(/uno$/, "un");
  return (t.trim() + " con " + String(cent).padStart(2, "0") + "/100 soles").toUpperCase();
}

// ---------- Menú según el rol ----------
function menus() {
  const cajero = [
    { v: "inicio", i: "home", n: "Inicio" },
    { g: "caja", i: "wallet", n: "Caja", hijos: [{ v: "venta", n: "Nueva venta" }, { v: "micaja", n: "Mi caja" }, { v: "hoy", n: "Ventas de hoy" }] },
    { g: "ventas", i: "receipt", n: "Clientes", hijos: [{ v: "entregar", n: "Por entregar", num: POR_ENTREGAR.filter(x => x.faltan).length }, { v: "credito", n: "Pagar crédito" }] },
    { g: "inv", i: "box", n: "Inventario", hijos: [{ v: "stock", n: "Stock" }] },
    { v: "cotizacion", i: "note", n: "Cotización" }
  ];
  const admin = [
    { v: "inicio", i: "home", n: "Inicio" },
    { g: "caja", i: "wallet", n: "Caja", hijos: [{ v: "venta", n: "Nueva venta" }, { v: "turnos", n: "Turnos de caja" }, { v: "hoy", n: "Ventas de hoy" }, { v: "anuladas", n: "Ventas anuladas", num: E.anuladas.filter(a => !a.visto).length }] },
    { g: "ventas", i: "receipt", n: "Clientes", hijos: [{ v: "entregar", n: "Por entregar" }, { v: "credito", n: "Pagar crédito" }] },
    { g: "inv", i: "box", n: "Productos", hijos: [{ v: "precios", n: "Productos y precios" }, { v: "stock", n: "Stock y kardex" }] },
    { g: "compras", i: "truck", n: "Compras", hijos: [{ v: "compras", n: "Compras" }, { v: "debemos", n: "Le debemos a..." }] },
    { g: "cuentas", i: "bank", n: "Cuentas", hijos: [{ v: "plata", n: "Dónde está la plata" }] },
    { g: "reportes", i: "chart", n: "Reportes", hijos: [{ v: "reportes", n: "Ventas y ganancia" }] },
    { g: "sunat", i: "sunat", n: "SUNAT", hijos: [{ v: "sunat", n: "Envíos a SUNAT", num: porEnviar() }] },
    { v: "cotizacion", i: "note", n: "Cotización" }
  ];
  return esAdmin() ? admin : cajero;
}

function pintarMenu() {
  const num = n => n ? `<span class="num">${n}</span>` : "";
  $("#menu").innerHTML = menus().map(m => m.hijos
    ? `<li class="${E.grupoAbierto === m.g ? "abierto" : ""}"><button onclick="E.grupoAbierto=E.grupoAbierto==='${m.g}'?null:'${m.g}';pintarMenu()">${ic(m.i)} ${m.n}<span class="flecha">${ic("chev")}</span></button>
       <ul>${m.hijos.map(h => `<li><button class="${E.vista === h.v ? "on" : ""}" onclick="ir('${h.v}')">${h.n}${num(h.num)}</button></li>`).join("")}</ul></li>`
    : `<li><button class="${E.vista === m.v ? "on" : ""}" onclick="ir('${m.v}')">${ic(m.i)} ${m.n}</button></li>`).join("");
  const u = USUARIOS[E.rol];
  $("#usuario").innerHTML = `<b>${u.nombre}</b><span>${u.rol}${E.rol === "cajero" ? (E.caja.abierta ? " · caja abierta desde " + E.caja.desde : " · caja cerrada") : ""}</span>`;
  document.querySelectorAll(".rol button").forEach(b => b.classList.toggle("on", b.dataset.rol === E.rol));
}

function ir(v) {
  E.vista = v;
  const g = menus().find(m => m.hijos && m.hijos.some(h => h.v === v));
  if (g) E.grupoAbierto = g.g;
  pintar(); scrollTo(0, 0);
}
function cambiarRol(r) {
  E.rol = r;
  const permitidas = menus().flatMap(m => m.hijos ? m.hijos.map(h => h.v) : [m.v]);
  if (!permitidas.includes(E.vista)) E.vista = "inicio";
  pintar();
  toast(r === "admin" ? "Ahora ves el sistema como Administrador" : "Ahora ves el sistema como Cajera");
}

// ---------- Encabezado con Ayuda ----------
const AYUDAS = {
  inicio: ["Aquí ve lo más importante del día.", "La cajera ve botones grandes; el Administrador ve el tablero de la tienda.", "Arriba puede cambiar de rol para ver las dos caras del sistema."],
  venta: ["Busque el producto escribiendo su nombre.", "El saco va en dorado y lo suelto en verde: así no se confunden.", "Puede atender hasta 4 ventas a la vez (Venta 1 a 4).", "Teclas: F1, F2 y F3 cambian el precio de la última línea; Enter con el buscador vacío abre el cobro.", "No se puede vender más de lo que hay en stock."],
  micaja: ["Le dice cuánto debe haber en el cajón, sin hacer cuentas.", "El fondo de S/ 300 es para dar cambio: no se entrega.", "Al cerrar, cuente los billetes y el sistema le dice si sobró o faltó."],
  hoy: ["Las ventas de hoy de esta caja.", "Una venta se puede anular solo el mismo día y con un motivo. El stock vuelve solo.", "El Administrador ve las anuladas en rojo hasta marcarlas como vistas."],
  entregar: ["Clientes que pagaron y dejaron sacos para recoger después.", "Para entregar se pide la clave de 6 números del cliente (en la demo: 123456).", "Se puede entregar por partes."],
  credito: ["Clientes que compraron al crédito.", "Lo que pague se aplica primero a la boleta más antigua.", "Si tiene una deuda vencida (en rojo), no puede sacar más al crédito."],
  stock: ["Cuánto queda de cada producto.", "Ningún número cambia sin un movimiento: todo queda en el kardex.", "El costo solo lo ve el Administrador."],
  cotizacion: ["Arme una cotización con los precios del día para el cliente.", "Se puede imprimir o guardar como PDF (Ctrl + P)."],
  turnos: ["Cada cierre de caja con lo que debía haber y lo que se contó.", "Puede pedirle dinero a la cajera: le aparece un aviso amarillo en todas sus pantallas."],
  anuladas: ["Las ventas anuladas salen en rojo hasta que usted las marque como vistas."],
  precios: ["Precio 1, 2 y 3 de cada producto.", "El sistema no deja vender por debajo del costo ni poner el Precio 2 más alto que el 1."],
  compras: ["Al recibir mercadería el stock sube y el costo promedio se recalcula solo."],
  debemos: ["Lo que la tienda le debe a cada proveedor y los pagos hechos."],
  plata: ["Dónde está cada sol: caja fuerte, Yape, banco.", "Los Yapes de las ventas llegan solos a la cuenta de Yape.", "Cada movimiento queda en un libro que no se puede editar."],
  reportes: ["Ventas, ganancia y lo más vendido. En el sistema real se imprimen o se bajan en Excel."],
  sunat: ["Las boletas y facturas electrónicas se envían a SUNAT.", "Verde: aceptada. Amarillo: falta enviar. Use «Subir a SUNAT» (F9)."]
};
function encabezado(titulo, desc, v) {
  return `<div class="encabezado"><div><h1>${titulo}</h1><p>${desc}</p></div><button class="ayuda no-imprimir" onclick="ayuda('${v}')">${ic("help")} Ayuda</button></div>${avisoPedido()}`;
}
function ayuda(v) { ventana(`<h2>¿Qué se puede hacer aquí?</h2><ul class="ayuda-texto">${(AYUDAS[v] || []).map(t => `<li>${t}</li>`).join("")}</ul><button class="primario" onclick="cerrar()">Entendido</button>`); }
function avisoPedido() {
  if (!E.pedido || esAdmin()) return "";
  return `<div class="aviso" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><span>${ic("coins")} El Administrador le pide ${S(E.pedido.monto)} de la caja.</span>
    <span><button class="primario chico" onclick="responderPedido('todo')">Entregar todo</button> <button class="secundario chico" onclick="responderPedido('no')">No puedo</button></span></div>`;
}

// ---------- Vistas ----------
const V = {};

V.inicio = () => esAdmin() ? inicioAdmin() : inicioCajero();
function inicioCajero() {
  const pe = POR_ENTREGAR.filter(x => x.faltan).length;
  const bajos = PRODUCTOS.filter(p => p.st < p.min);
  return encabezado(`Hola, ${USUARIOS.cajero.nombre.split(" ")[0]}`, "Entró como Cajera. Toque lo que pasó, o elija una opción del menú.", "inicio") + `
  <div class="botones">
    <button class="grande" onclick="ir('venta')"><span>${ic("cart")}</span>Nueva venta<small>Atender a un cliente</small></button>
    <button class="grande claro" onclick="ir('entregar')"><span>${ic("box")}</span>Por entregar<small>${pe} clientes con sacos dejados</small></button>
    <button class="grande claro" onclick="ir('credito')"><span>${ic("hand")}</span>Pagar crédito<small>Un cliente viene a pagar</small></button>
    <button class="grande claro" onclick="ir('micaja')"><span>${ic("wallet")}</span>Mi caja<small>En el cajón: ${S(efectivoCajon())}</small></button>
    <button class="grande oro" onclick="ir('stock')"><span>${ic("scale")}</span>Ver stock<small>Cuánto queda de cada producto</small></button>
    <button class="grande oro" onclick="ir('cotizacion')"><span>${ic("note")}</span>Cotización<small>Precios del día para el cliente</small></button>
  </div>
  <div class="grilla g2">
    <div class="tarjeta"><h2>Mi turno de hoy</h2>
      <div class="fila"><span>Ventas</span><b>${E.ventas.filter(v => !v.anulada).length}</b></div>
      <div class="fila"><span>Vendido</span><b>${S(vendidoHoy())}</b></div>
      <div class="fila"><span>Debe haber en el cajón</span><b>${S(efectivoCajon())}</b></div></div>
    <div class="tarjeta"><h2>Avisos</h2>${bajos.map(p => `<div class="aviso">${ic("alert")} ${p.n}: quedan ${p.st} ${p.u}</div>`).join("") || `<div class="aviso verde">${ic("check")} Todo en orden</div>`}</div>
  </div>`;
}
function inicioAdmin() {
  const hoy = vendidoHoy(), ayer = SEMANA[SEMANA.length - 1][1];
  const cambio = (a, b) => { const p = b ? Math.round((a - b) / b * 100) : 0; return `<em class="${p >= 0 ? "sube" : "baja"}">${p >= 0 ? "▲" : "▼"} ${Math.abs(p)}% ${b === ayer ? "contra ayer" : "contra el mes pasado"}</em>`; };
  const noVistas = E.anuladas.filter(a => !a.visto).length, porSunat = porEnviar();
  const vencidos = CLIENTES.filter(vencido).length, bajos = PRODUCTOS.filter(p => p.st < p.min).length;
  const debemos = COMPRAS.reduce((s, c) => s + c.total - c.pagado, 0);
  const dias = [...SEMANA.slice(1), ["Hoy", hoy]], max = Math.max(...dias.map(d => d[1]), 1);
  const maxMes = Math.max(...MESES.map(m => m[1]));
  const cajeros = [["Rosa Quispe", hoy], ...POR_CAJERO.slice(1)], maxC = Math.max(...cajeros.map(c => c[1]), 1);
  const maxV = VENDIDOS_MES[0][1];
  return encabezado(`Hola, ${USUARIOS.admin.nombre.split(" ")[0]}`, "Entró como Administrador. Así va la tienda hoy.", "inicio") + `
  <div class="tarjeta"><h2>Lo que necesita su atención</h2><div class="cuadros">
    <button class="cuadro ${noVistas ? "rojo" : "verde"}" onclick="ir('anuladas')"><b>${noVistas}</b>Ventas anuladas sin ver</button>
    <button class="cuadro ${vencidos ? "rojo" : "verde"}" onclick="ir('credito')"><b>${vencidos}</b>Créditos vencidos</button>
    <button class="cuadro ${porSunat ? "" : "verde"}" onclick="ir('sunat')"><b>${porSunat}</b>Por enviar a SUNAT</button>
    <button class="cuadro ${bajos ? "" : "verde"}" onclick="ir('stock')"><b>${bajos}</b>Productos por acabarse</button>
    <button class="cuadro" onclick="ir('debemos')"><b style="font-size:22px">${S(debemos)}</b>Le debemos a proveedores</button>
  </div></div>
  <div class="grilla g4" style="margin-bottom:18px">
    <div class="kpi"><small>Vendido hoy</small><b>${S(hoy)}</b>${cambio(hoy, ayer)}</div>
    <div class="kpi"><small>Vendido este mes</small><b>${S(MES.vendido + hoy)}</b>${cambio(MES.vendido + hoy, MES.vendidoAntes)}</div>
    <div class="kpi"><small>Ganancia del mes</small><b>${S(MES.ganancia + gananciaHoy())}</b><em class="sube">Solo la ve el Administrador</em></div>
    <div class="kpi"><small>Ventas del mes</small><b>${MES.ventas + E.ventas.length}</b><em>boletas y facturas</em></div>
  </div>
  <div class="grilla g2">
    <div class="tarjeta"><h2>Ventas por día</h2><div class="barras">${dias.map(([d, v], i) => `<div class="${i === dias.length - 1 ? "hoy" : ""}"><small>${v ? (v / 1000).toFixed(1) + "k" : "–"}</small><i style="height:${Math.max(v / max * 150, 3)}px"></i>${d}</div>`).join("")}</div></div>
    <div class="tarjeta"><h2>Entró y salió plata (miles de S/)</h2><div class="barras">${MESES.map(([m, e, s]) => `<div><div style="display:flex;gap:3px;align-items:flex-end;width:100%;justify-content:center;height:150px"><i style="height:${e / maxMes * 140}px;max-width:22px"></i><i style="height:${s / maxMes * 140}px;max-width:22px;background:var(--error)"></i></div>${m}</div>`).join("")}</div><p style="margin:8px 0 0;font-size:13px;color:var(--suave)"><span class="ley" style="background:var(--hoja)"></span> Entró &nbsp; <span class="ley" style="background:var(--error)"></span> Salió</p></div>
    <div class="tarjeta"><h2>Por cajero (hoy)</h2>${cajeros.map(([n, v]) => `<div class="horizontal"><span>${n}${n === "Rosa Quispe" && E.caja.abierta ? " <span class='vivo'></span>" : ""}</span><i style="width:${Math.max(v / maxC * 55, 1)}%"></i><em>${S(v)}</em></div>`).join("")}</div>
    <div class="tarjeta"><h2>Lo más vendido del mes</h2>${VENDIDOS_MES.map(([n, v]) => `<div class="horizontal"><span>${n}</span><i style="width:${v / maxV * 50}%"></i><em>${S(v)}</em></div>`).join("")}</div>
  </div>`;
}
function gananciaHoy() { return E.ventas.filter(v => !v.anulada).reduce((s, v) => s + v.ganancia, 0); }

// ----- Venta -----
V.venta = () => {
  const t = E.tabs[E.tab], total = totalVenta(t);
  return encabezado("Nueva venta", "Escriba el nombre del producto y toque la presentación. El saco va en dorado; lo suelto, en verde.", "venta") + `
  <div class="ventas-tabs">${E.tabs.map((x, i) => `<button class="${i === E.tab ? "on" : ""}" onclick="E.tab=${i};pintar()">Venta ${i + 1}${x.lineas.length ? `<i>(${x.lineas.length})</i>` : ""}</button>`).join("")}</div>
  <div class="venta"><section>
    <div class="tarjeta"><input class="buscador" id="buscar" placeholder="¿Qué producto busca? (ej: urea, semilla, glifosato)" autocomplete="off">
      <div id="resultados"></div>
      <p class="teclas"><kbd>F1</kbd> <kbd>F2</kbd> <kbd>F3</kbd> precio de la última línea · <kbd>Enter</kbd> con el buscador vacío: cobrar</p></div>
    <div class="tarjeta"><h2>Productos en esta venta</h2>${t.lineas.length ? t.lineas.map((l, k) => lineaHtml(l, k)).join("") : `<p class="vacio">Todavía no hay productos. Búsquelos arriba.</p>`}</div>
  </section>
  <aside class="tarjeta" style="position:sticky;top:60px">
    <div class="total-grande"><span>Total</span><span>${S(total)}</span></div>
    <div class="fila"><span>Productos</span><b>${t.lineas.reduce((s, l) => s + l.q, 0)}</b></div>
    <div class="fila"><span>Atiende</span><b>${yo()}</b></div>
    <button class="primario enorme" style="margin-top:16px" ${t.lineas.length ? "" : "disabled"} onclick="abrirCobro()">Cobrar ${t.lineas.length ? S(total) : ""}</button>
    <div class="fila-botones"><button class="secundario" style="flex:1" onclick="E.tabs[E.tab].lineas=[];pintar()">Limpiar</button></div>
    ${esAdmin() ? `<p class="pista">Como Administrador vende sin abrir caja: su efectivo va a Cuentas.</p>` : ""}
  </aside></div>`;
};
function lineaHtml(l, k) {
  const p = prod(l.pid), pr = p.pres[l.pi], precio = pr.p[l.np];
  return `<div class="linea ${pr.kg ? "kg" : pr.k > 1 ? "saco" : ""}">
    <div><b>${p.n}</b><br><small>${pr.d} · ${S(precio)} c/u</small>
      <div class="precios" style="max-width:280px">${pr.p.map((x, i) => `<button class="${i === l.np ? "on" : ""}" onclick="E.tabs[E.tab].lineas[${k}].np=${i};pintar()">P${i + 1} ${S(x)}</button>`).join("")}</div></div>
    <div class="cant"><button onclick="cambiarCant(${k},-1)">−</button>${l.q}<button onclick="cambiarCant(${k},1)">+</button></div>
    <b>${S(precio * l.q)}</b><button class="quitar" title="Quitar" onclick="E.tabs[E.tab].lineas.splice(${k},1);pintar()">${ic("x")}</button></div>`;
}
const totalVenta = t => t.lineas.reduce((s, l) => s + prod(l.pid).pres[l.pi].p[l.np] * l.q, 0);
const usado = pid => E.tabs.flatMap(t => t.lineas).filter(l => l.pid === pid).reduce((s, l) => s + l.q * prod(pid).pres[l.pi].k, 0);
const libre = pid => prod(pid).st - usado(pid);
function buscar() {
  const q = $("#buscar").value.trim().toLowerCase(), r = $("#resultados");
  if (!q) { r.innerHTML = ""; return; }
  const hallados = PRODUCTOS.filter(p => (p.n + " " + p.cat + " " + p.marca).toLowerCase().includes(q)).slice(0, 6);
  r.innerHTML = `<div class="resultados">${hallados.map(p => `<div class="resultado"><div><b>${p.n}</b><br><small>${p.marca} · quedan ${libre(p.id)} ${p.u}${p.st <= 0 ? " · AGOTADO" : ""}</small></div>
    <div class="pres">${p.pres.map((x, j) => `<button class="${x.kg ? "kg" : ""}" ${libre(p.id) < x.k ? "disabled" : ""} onclick="agregar(${p.id},${j})">${x.d} · ${S(x.p[0])}</button>`).join("")}</div></div>`).join("") || `<p class="vacio">No hay productos con «${esc(q)}».</p>`}</div>`;
}
function agregar(pid, pi) {
  const t = E.tabs[E.tab], l = t.lineas.find(l => l.pid === pid && l.pi === pi);
  if (libre(pid) < prod(pid).pres[pi].k) return toast("No hay más stock de ese producto", true);
  l ? l.q++ : t.lineas.push({ pid, pi, q: 1, np: 0 });
  const q = $("#buscar").value; pintar(); $("#buscar").value = ""; $("#buscar").focus();
  toast(`Agregado: ${prod(pid).pres[pi].d} de ${prod(pid).n}`);
}
function cambiarCant(k, d) {
  const l = E.tabs[E.tab].lineas[k];
  if (d > 0 && libre(l.pid) < prod(l.pid).pres[l.pi].k) return toast("No hay más stock de ese producto", true);
  l.q += d; if (l.q <= 0) E.tabs[E.tab].lineas.splice(k, 1); pintar();
}

// Cobro en 3 pasos: quién compra, cómo paga, ¿se lleva todo?
function abrirCobro() {
  if (!esAdmin() && !E.caja.abierta) return toast("Primero abra su caja en «Mi caja»", true);
  E.cobro = { paso: 1, doc: "", cliente: null, pago: "Efectivo", recibe: "", deja: {} };
  pasoCobro();
}
function pasoCobro() {
  const c = E.cobro, total = totalVenta(E.tabs[E.tab]);
  const barra = `<div class="pasos">${[1, 2, 3].map(i => `<div class="${i <= c.paso ? "on" : ""}"></div>`).join("")}</div>`;
  if (c.paso === 1) return ventana(`${barra}<h2>1. ¿Quién compra?</h2>
    <div class="opciones"><button class="${!c.cliente ? "on" : ""}" onclick="E.cobro.cliente=null;E.cobro.doc='';pasoCobro()">${ic("user")} Cliente varios<small>Boleta sin nombre</small></button>
      <button class="${c.cliente ? "on" : ""}" onclick="document.getElementById('doc').focus()">${ic("id")} Con DNI o RUC<small>Para crédito, factura o dejar sacos</small></button></div>
    <div class="campo"><label for="doc">DNI (8 números) o RUC (11 números)</label><input id="doc" inputmode="numeric" maxlength="11" value="${c.doc}" placeholder="Ej: 45128763" oninput="buscarCliente(this.value)">
      <small id="docinfo">${c.cliente ? `${ic("check")} ${esc(c.cliente.n)}` : "Pruebe 45128763, 70214598 o 20601234567"}</small></div>
    <div class="fila-botones"><button class="secundario" onclick="cerrar()">Cancelar</button><button class="primario" style="flex:1" onclick="E.cobro.paso=2;pasoCobro()">Siguiente →</button></div>`);
  if (c.paso === 2) {
    const puedeCredito = c.cliente && c.cliente.tope > 0;
    const libreCredito = puedeCredito ? c.cliente.tope - deudaDe(c.cliente) : 0;
    const motivo = !c.cliente ? "Elija un cliente con DNI" : !c.cliente.tope ? "Este cliente no tiene crédito" : vencido(c.cliente) ? "Tiene una deuda vencida" : libreCredito < total ? `Solo le quedan ${S(libreCredito)}` : "";
    const vuelto = (+c.recibe || 0) - total;
    return ventana(`${barra}<h2>2. ¿Cómo paga?</h2><div class="total-grande"><span>Total a cobrar</span><span>${S(total)}</span></div>
      <div class="opciones">${[["Efectivo", "cash", ""], ["Yape", "phone", ""], ["Tarjeta", "card", ""], ["Crédito", "hand", motivo]].map(([p, i, m]) =>
        `<button class="${c.pago === p ? "on" : ""}" ${m ? "disabled style='opacity:.55'" : ""} onclick="E.cobro.pago='${p}';pasoCobro()">${ic(i)} ${p}<small>${m || (p === "Crédito" ? "Le quedan " + S(libreCredito) : "&nbsp;")}</small></button>`).join("")}</div>
      ${c.pago === "Efectivo" ? `<div class="campo"><label for="recibe">¿Con cuánto paga?</label><input id="recibe" inputmode="decimal" value="${c.recibe}" placeholder="${Math.ceil(total / 10) * 10}" oninput="E.cobro.recibe=this.value;document.getElementById('vuelto').innerHTML=vueltoHtml()"></div><div id="vuelto">${vueltoHtml()}</div>` : ""}
      ${c.pago === "Crédito" && c.cliente ? `<div class="aviso">Vence en 30 días. Se pedirá la clave del cliente en el sistema real.</div>` : ""}
      <div class="fila-botones"><button class="secundario" onclick="E.cobro.paso=1;pasoCobro()">← Atrás</button><button class="primario" style="flex:1" onclick="siguientePago()">Siguiente →</button></div>`);
  }
  const sacos = E.tabs[E.tab].lineas.map((l, k) => ({ l, k })).filter(({ l }) => prod(l.pid).pres[l.pi].k > 1);
  return ventana(`${barra}<h2>3. ¿Se lleva todo ahora?</h2>
    ${sacos.length && c.cliente ? `<p>Si el cliente deja sacos para recoger después, indique cuántos deja. Quedan en «Por entregar» con su clave.</p>
      ${sacos.map(({ l, k }) => `<div class="fila"><span>${prod(l.pid).n} · ${prod(l.pid).pres[l.pi].d} (compra ${l.q})</span>
        <span class="cant"><button onclick="dejar(${k},-1)">−</button>Deja ${c.deja[k] || 0}<button onclick="dejar(${k},1,${l.q})">+</button></span></div>`).join("")}`
    : `<div class="aviso verde">${ic("check")} Se lleva todo ahora.</div>${sacos.length ? `<p class="pista">Para dejar sacos por entregar, el cliente debe tener DNI o RUC (paso 1).</p>` : ""}`}
    <div class="fila-botones"><button class="secundario" onclick="E.cobro.paso=2;pasoCobro()">← Atrás</button><button class="primario" style="flex:1" onclick="confirmarVenta()">Cobrar ${S(total)}</button></div>`);
}
function vueltoHtml() {
  const total = totalVenta(E.tabs[E.tab]), r = +E.cobro.recibe || 0;
  if (!r) return "";
  return r < total ? `<div class="aviso rojo">Falta ${S(total - r)}</div>` : `<div class="vuelto"><span>Vuelto</span><span>${S(r - total)}</span></div>`;
}
function siguientePago() {
  const total = totalVenta(E.tabs[E.tab]);
  if (E.cobro.pago === "Efectivo" && E.cobro.recibe && +E.cobro.recibe < total) return toast("Lo que paga no alcanza", true);
  E.cobro.paso = 3; pasoCobro();
}
function dejar(k, d, max) { const c = E.cobro; c.deja[k] = Math.max(0, Math.min((c.deja[k] || 0) + d, max ?? 99)); pasoCobro(); }
function buscarCliente(v) {
  E.cobro.doc = v.replace(/\D/g, "");
  const c = CLIENTES.find(x => x.doc === E.cobro.doc), info = $("#docinfo");
  if (c) { E.cobro.cliente = c; info.innerHTML = `${ic("check")} ${esc(c.n)}${deudaDe(c) ? ` · debe ${S(deudaDe(c))}` : ""}${vencido(c) ? " · <b style='color:var(--error)'>deuda vencida</b>" : ""}`; return; }
  if (E.cobro.doc.length === 8 || E.cobro.doc.length === 11) {
    info.textContent = "Consultando RENIEC / SUNAT…";
    setTimeout(() => {
      const nuevo = { doc: E.cobro.doc, n: E.cobro.doc.length === 11 ? "Agropecuaria San Martín S.A.C." : "Ana Lucía Fernández Rojas", cel: "", tope: 0, clave: "123456", deudas: [] };
      CLIENTES.push(nuevo); E.cobro.cliente = nuevo; info.innerHTML = `${ic("check")} ${nuevo.n} <i>(nuevo, traído de ${nuevo.doc.length === 11 ? "SUNAT" : "RENIEC"})</i>`;
    }, 700);
  } else { E.cobro.cliente = null; info.textContent = "Pruebe 45128763, 70214598 o 20601234567"; }
}
function confirmarVenta() {
  const c = E.cobro, t = E.tabs[E.tab], total = totalVenta(t);
  const factura = c.cliente && c.cliente.doc.length === 11, serie = factura ? "F" : "B";
  const b = `${serie}00${factura ? 1 : 1}-${String(E.num[serie]++).padStart(6, "0")}`;
  let ganancia = 0;
  const lineas = t.lineas.map((l, k) => {
    const p = prod(l.pid), pr = p.pres[l.pi], precio = pr.p[l.np], base = l.q * pr.k;
    p.st -= base; ganancia += precio * l.q - p.costo * base;
    p.mov.unshift({ f: "Hoy " + hora(), t: `Venta ${b}`, q: -base, quien: yo() });
    if (c.deja[k]) POR_ENTREGAR.push({ doc: c.cliente.doc, cliente: c.cliente.n, pid: l.pid, d: pr.d, faltan: c.deja[k], b, f: "Hoy" });
    return { n: p.n, d: pr.d, q: l.q, precio, t: precio * l.q, pid: l.pid, base };
  });
  const v = { b, h: hora(), quien: yo(), cliente: c.cliente ? c.cliente.n : "Cliente varios", doc: c.cliente?.doc || "", pago: c.pago, total, lineas, ganancia, recibe: +c.recibe || 0 };
  E.ventas.unshift(v);
  E.sunat.unshift({ b, tipo: factura ? "Factura" : "Boleta", cliente: v.cliente, total, estado: "Por enviar" });
  if (c.pago === "Crédito") c.cliente.deudas.push({ b, monto: total, pagado: 0, vence: "en 30 días", vencida: false });
  if (!esAdmin()) E.caja[{ Efectivo: "efectivo", Yape: "yape", Tarjeta: "tarjeta", "Crédito": "credito" }[c.pago]] += total;
  else if (c.pago === "Efectivo") { CUENTAS[0].s += total; MOVIMIENTOS.unshift({ f: "Hoy " + hora(), t: `Venta ${b} (vendió el Administrador)`, c: CUENTAS[0].n, q: total }); }
  if (c.pago === "Yape") { CUENTAS[1].s += total; MOVIMIENTOS.unshift({ f: "Hoy " + hora(), t: `Yape de la venta ${b}`, c: CUENTAS[1].n, q: total }); }
  t.lineas = []; pintar(); verTicket(v);
}
function verTicket(v) {
  const dejo = POR_ENTREGAR.filter(x => x.b === v.b);
  ventana(`<div class="ticket"><div class="c"><b>AGROCAJA DEMO S.A.C.</b><br>RUC 20000000000<br>Av. Ejemplo 123 · Tel. 900 000 000<br><b>${v.b.startsWith("F") ? "FACTURA" : "BOLETA DE VENTA"} ELECTRÓNICA</b><br><b>${v.b}</b><br>${new Date().toLocaleDateString("es-PE")} ${v.h}</div><hr>
    <div>Cliente: ${esc(v.cliente)}${v.doc ? "<br>" + (v.doc.length === 11 ? "RUC" : "DNI") + ": " + v.doc : ""}</div><hr>
    ${v.lineas.map(l => `<div>${l.q} x ${esc(l.n)}</div><div class="r"><small>${l.d} @ ${S(l.precio)}</small><span>${S(l.t)}</span></div>`).join("")}<hr>
    <div class="r"><b>TOTAL</b><b>${S(v.total)}</b></div><div style="font-size:11px">SON: ${enLetras(v.total)}</div>
    <div class="r"><span>Pagó con</span><span>${v.pago}</span></div>${v.pago === "Efectivo" && v.recibe ? `<div class="r"><span>Recibido</span><span>${S(v.recibe)}</span></div><div class="r"><span>Vuelto</span><span>${S(v.recibe - v.total)}</span></div>` : ""}
    ${dejo.length ? `<hr><div class="c"><b>DEJA PARA RECOGER</b></div>${dejo.map(x => `<div>${x.faltan} x ${x.d} ${esc(prod(x.pid).n)}</div>`).join("")}` : ""}
    <hr><div class="qr"></div><div class="c">Representación impresa de la<br>${v.b.startsWith("F") ? "factura" : "boleta"} electrónica · DEMO<br>sin validez tributaria<br>Atendió: ${esc(v.quien)}</div></div>
    <div class="fila-botones"><button class="secundario" onclick="window.print()">${ic("printer")} Imprimir</button><button class="primario" style="flex:1" onclick="cerrar()">Listo, siguiente cliente</button></div>`);
}

// ----- Mi caja -----
V.micaja = () => {
  const c = E.caja, entregado = c.entregas.reduce((s, e) => s + e.monto, 0);
  if (!c.abierta) return encabezado("Mi caja", "Su caja está cerrada.", "micaja") + `<div class="tarjeta" style="text-align:center"><p>Para vender, primero abra la caja con el fondo de ${S(300)}.</p><button class="primario enorme" style="max-width:360px" onclick="abrirCaja()">Abrir caja</button></div>`;
  return encabezado("Mi caja", `Caja abierta desde las ${c.desde}. Lo que debe haber en el cajón, sin hacer cuentas.`, "micaja") + `
  <div class="grilla g2"><div class="tarjeta"><h2>${ic("cash")} Efectivo en el cajón</h2>
    <div class="fila"><span>Fondo para dar cambio <small>(no se entrega)</small></span><b>${S(c.fondo)}</b></div>
    <div class="fila"><span>Ventas en efectivo</span><b class="entra">+ ${S(c.efectivo)}</b></div>
    <div class="fila"><span>Entregué al Administrador</span><b class="sale">− ${S(entregado)}</b></div>
    <div class="fila total"><span>Debe haber</span><span>${S(efectivoCajon())}</span></div>
    <div class="fila-botones"><button class="secundario" onclick="entregarDinero()">Entregué dinero</button><button class="primario" onclick="cerrarCaja(1)">Cerrar caja</button></div></div>
  <div class="tarjeta"><h2>${ic("phone")} Lo que no está en el cajón</h2>
    <div class="fila"><span>Yape</span><b>${S(c.yape)}</b></div><div class="fila"><span>Tarjeta</span><b>${S(c.tarjeta)}</b></div>
    <div class="fila"><span>Al crédito (por cobrar)</span><b>${S(c.credito)}</b></div><div class="fila total"><span>Vendí en total</span><span>${S(vendidoHoy())}</span></div></div></div>
  ${c.entregas.length ? `<div class="tarjeta"><h2>Entregas de dinero</h2><table><tr><th>Hora</th><th>A quién</th><th>Nota</th><th class="n">Monto</th></tr>${c.entregas.map(e => `<tr><td>${e.h}</td><td>${e.a}</td><td>${esc(e.nota)}</td><td class="n"><b>${S(e.monto)}</b></td></tr>`).join("")}</table></div>` : ""}`;
};
function abrirCaja() { E.caja = { fondo: 300, efectivo: 0, yape: 0, tarjeta: 0, credito: 0, entregas: [], abierta: true, desde: hora() }; pintar(); toast("Caja abierta con S/ 300 de fondo"); }
function entregarDinero(monto) {
  const max = efectivoCajon() - E.caja.fondo;
  if (max <= 0) return toast("Solo tiene el fondo de S/ 300: ese no se entrega", true);
  ventana(`<h2>Entregué dinero</h2><p>Puede entregar hasta <b>${S(max)}</b>. El fondo de S/ 300 se queda para dar cambio.</p>
    <div class="campo"><label>¿Cuánto entregó?</label><input id="ent" inputmode="decimal" value="${monto ? Math.min(monto, max) : ""}"></div>
    <div class="campo"><label>Nota (opcional)</label><input id="entnota" placeholder="Ej: para pagar el flete"></div>
    <div class="fila-botones"><button class="secundario" onclick="cerrar()">Cancelar</button><button class="primario" style="flex:1" onclick="guardarEntrega(${max})">Guardar</button></div>`);
}
function guardarEntrega(max) {
  const m = +$("#ent").value;
  if (!m || m <= 0) return toast("Escriba cuánto entregó", true);
  if (m > max) return toast(`No puede entregar más de ${S(max)}`, true);
  E.caja.entregas.push({ h: hora(), a: USUARIOS.admin.nombre, nota: $("#entnota").value, monto: m });
  CUENTAS[0].s += m; MOVIMIENTOS.unshift({ f: "Hoy " + hora(), t: `Recibí de ${USUARIOS.cajero.nombre}`, c: CUENTAS[0].n, q: m });
  if (E.pedido) E.pedido = null;
  cerrar(); pintar(); toast("Entrega guardada. El Administrador ya la ve.");
}
function cerrarCaja(paso, contado) {
  const esperado = efectivoCajon();
  if (paso === 1) return ventana(`<h2>Cerrar caja · paso 1 de 2</h2><p>Cuente todos los billetes y monedas del cajón y escriba el total.</p>
    <div class="campo"><label>¿Cuánto contó?</label><input id="contado" inputmode="decimal" placeholder="Ej: ${esperado.toFixed(2)}"></div>
    <div class="fila-botones"><button class="secundario" onclick="cerrar()">Cancelar</button><button class="primario" style="flex:1" onclick="cerrarCaja(2,+document.getElementById('contado').value)">Siguiente →</button></div>`);
  if (!contado && contado !== 0) return toast("Escriba cuánto contó", true);
  const dif = contado - esperado;
  ventana(`<h2>Cerrar caja · paso 2 de 2</h2>
    <div class="fila"><span>Debía haber</span><b>${S(esperado)}</b></div><div class="fila"><span>Usted contó</span><b>${S(contado)}</b></div>
    <div class="aviso ${dif === 0 ? "verde" : dif > 0 ? "" : "rojo"}" style="margin-top:12px">${dif === 0 ? "✅ Cuadra exacto." : dif > 0 ? `Sobró ${S(dif)}.` : `Faltó ${S(-dif)}.`}</div>
    <div class="fila-botones"><button class="secundario" onclick="cerrarCaja(1)">← Contar de nuevo</button><button class="primario" style="flex:1" onclick="confirmarCierre(${contado})">Cerrar caja</button></div>`);
}
function confirmarCierre(contado) {
  TURNOS.unshift({ cajero: USUARIOS.cajero.nombre, f: "Hoy", abre: E.caja.desde, cierra: hora(), esperado: efectivoCajon(), contado });
  E.caja.abierta = false; cerrar(); pintar(); toast("Caja cerrada. El Administrador ve el cierre en «Turnos de caja».");
}
function responderPedido(r) {
  if (r === "no") { E.pedido = null; pintar(); return toast("Se le avisó al Administrador que no puede"); }
  entregarDinero(E.pedido.monto);
}

// ----- Ventas de hoy -----
V.hoy = () => encabezado("Ventas de hoy", "Todas las ventas del día. Una venta se puede anular solo hoy y con un motivo.", "hoy") + `
  <div class="tarjeta">${E.ventas.length ? `<table><tr><th>Comprobante</th><th>Hora</th><th>Cliente</th><th>Pago</th><th>Atendió</th><th class="n">Total</th><th></th></tr>
  ${E.ventas.map((v, i) => `<tr class="${v.anulada ? "rojo" : ""}"><td><b>${v.b}</b></td><td>${v.h}</td><td>${esc(v.cliente)}</td><td>${v.pago}</td><td>${v.quien}</td><td class="n"><b>${S(v.total)}</b></td>
    <td class="n">${v.anulada ? `<span class="etq cero">Anulada</span>` : `<button class="secundario chico" onclick="verTicket(E.ventas[${i}])">Ticket</button> <button class="peligro chico" onclick="anular(${i})">Anular</button>`}</td></tr>`).join("")}</table>`
  : `<p class="vacio">Todavía no hay ventas hoy.</p><p style="text-align:center"><button class="primario" onclick="ir('venta')">Hacer una venta</button></p>`}</div>`;
function anular(i, paso) {
  const v = E.ventas[i];
  if (!paso) return ventana(`<h2>¿Anular la venta ${v.b}?</h2><p>Total ${S(v.total)} · ${esc(v.cliente)}. El stock vuelve solo y el Administrador lo verá en rojo.</p>
    <div class="campo"><label>¿Por qué se anula? (obligatorio)</label><input id="motivo" placeholder="Ej: el cliente se arrepintió"></div>
    <div class="fila-botones"><button class="secundario" onclick="cerrar()">No anular</button><button class="peligro" style="flex:1" onclick="anular(${i},1)">Sí, anular</button></div>`);
  const motivo = $("#motivo").value.trim();
  if (motivo.length < 5) return toast("Escriba el motivo (al menos 5 letras)", true);
  v.anulada = true;
  v.lineas.forEach(l => { const p = prod(l.pid); p.st += l.base; p.mov.unshift({ f: "Hoy " + hora(), t: `Anulación ${v.b}`, q: l.base, quien: yo() }); });
  if (v.quien === USUARIOS.cajero.nombre) E.caja[{ Efectivo: "efectivo", Yape: "yape", Tarjeta: "tarjeta", "Crédito": "credito" }[v.pago]] -= v.total;
  E.anuladas.unshift({ b: v.b, total: v.total, quien: yo(), motivo, h: hora(), visto: false });
  const s = E.sunat.find(x => x.b === v.b); if (s) s.estado = s.estado === "Aceptado" ? "Baja por enviar" : "Anulada";
  for (let k = POR_ENTREGAR.length - 1; k >= 0; k--) if (POR_ENTREGAR[k].b === v.b) POR_ENTREGAR.splice(k, 1);
  cerrar(); pintar(); toast("Venta anulada. El stock volvió.");
}

// ----- Por entregar -----
V.entregar = () => {
  const lista = POR_ENTREGAR.map((x, i) => ({ x, i })).filter(({ x }) => x.faltan > 0);
  return encabezado("Por entregar", "Clientes que pagaron y dejaron sacos para recoger después.", "entregar") + `
  <div class="tarjeta">${lista.length ? `<table><tr><th>Cliente</th><th>Producto</th><th class="n">Falta entregar</th><th>Comprobante</th><th>Desde</th><th></th></tr>
  ${lista.map(({ x, i }) => `<tr><td><b>${esc(x.cliente)}</b></td><td>${prod(x.pid).n}<br><small>${x.d}</small></td><td class="n"><span class="etq bajo">${x.faltan}</span></td><td>${x.b}</td><td>${x.f}</td><td class="n"><button class="primario chico" onclick="entregar(${i})">Entregar</button></td></tr>`).join("")}</table>`
  : `<p class="vacio">No hay nada por entregar.</p>`}</div>`;
};
function entregar(i, paso) {
  const x = POR_ENTREGAR[i], c = CLIENTES.find(c => c.doc === x.doc);
  if (!paso) return ventana(`<h2>Entregar a ${esc(x.cliente)}</h2><p>${prod(x.pid).n} · ${x.d}. Le faltan <b>${x.faltan}</b>.</p>
    <div class="campo"><label>¿Cuántos se lleva ahora?</label><input id="cuantos" type="number" min="1" max="${x.faltan}" value="${x.faltan}"></div>
    <div class="campo"><label>Clave del cliente (6 números)</label><input id="clave" inputmode="numeric" maxlength="6" placeholder="••••••"><span class="pista">En la demo la clave es 123456</span></div>
    <div class="fila-botones"><button class="secundario" onclick="cerrar()">Cancelar</button><button class="primario" style="flex:1" onclick="entregar(${i},1)">Entregar</button></div>`);
  const n = +$("#cuantos").value;
  if ($("#clave").value !== (c?.clave || "123456")) return toast("La clave no es correcta", true);
  if (!n || n < 1 || n > x.faltan) return toast(`Puede entregar de 1 a ${x.faltan}`, true);
  x.faltan -= n; cerrar(); pintar();
  toast(x.faltan ? `Entregados ${n}. Le faltan ${x.faltan}.` : "Ya se le entregó todo");
}

// ----- Pagar crédito -----
V.credito = () => {
  const lista = CLIENTES.filter(c => deudaDe(c) > 0);
  return encabezado("Pagar crédito", "Clientes que deben. Lo que paguen se aplica primero a la boleta más antigua.", "credito") + `
  <div class="tarjeta">${lista.length ? `<table><tr><th>Cliente</th><th>Documento</th><th class="n">Debe</th><th class="n">Tope</th><th>Estado</th><th></th></tr>
  ${lista.map(c => `<tr class="${vencido(c) ? "rojo" : ""}"><td><b>${esc(c.n)}</b></td><td>${c.doc}</td><td class="n"><b>${S(deudaDe(c))}</b></td><td class="n">${S(c.tope)}</td>
    <td>${vencido(c) ? `<span class="etq cero">Vencido · no puede sacar más</span>` : `<span class="etq ok">Al día</span>`}</td><td class="n"><button class="primario chico" onclick="abonar('${c.doc}')">Recibir pago</button></td></tr>`).join("")}</table>` : `<p class="vacio">Nadie debe.</p>`}</div>`;
};
function abonar(doc, paso) {
  const c = CLIENTES.find(x => x.doc === doc), deuda = deudaDe(c);
  if (!paso) return ventana(`<h2>Recibir pago de ${esc(c.n)}</h2>
    ${c.deudas.filter(d => d.monto > d.pagado).map(d => `<div class="fila"><span>${d.b} · vence ${d.vence}${d.vencida ? " <b style='color:var(--error)'>(vencida)</b>" : ""}</span><b>${S(d.monto - d.pagado)}</b></div>`).join("")}
    <div class="fila total"><span>Debe en total</span><span>${S(deuda)}</span></div>
    <div class="campo"><label>¿Cuánto paga? (cualquier monto)</label><input id="abono" inputmode="decimal" value="${deuda}"></div>
    <div class="fila-botones"><button class="secundario" onclick="cerrar()">Cancelar</button><button class="primario" style="flex:1" onclick="abonar('${doc}',1)">Recibir pago</button></div>`);
  let m = +$("#abono").value;
  if (!m || m <= 0 || m > deuda) return toast(`Escriba un monto entre S/ 0.01 y ${S(deuda)}`, true);
  const pagado = m;
  for (const d of c.deudas) { const r = Math.min(d.monto - d.pagado, m); d.pagado += r; m -= r; if (d.pagado >= d.monto) d.vencida = false; if (!m) break; }
  if (!esAdmin()) E.caja.efectivo += pagado; else CUENTAS[0].s += pagado;
  cerrar(); pintar(); toast(`Pago de ${S(pagado)} recibido. ${deudaDe(c) ? "Aún debe " + S(deudaDe(c)) : "Ya no debe nada"}`);
}

// ----- Stock -----
V.stock = () => encabezado(esAdmin() ? "Stock y kardex" : "Stock", "Cuánto queda de cada producto. Toque «Kardex» para ver cada entrada y salida.", "stock") + `
  <div class="tarjeta"><table><tr><th>Producto</th><th>Categoría</th><th class="n">Stock</th>${esAdmin() ? `<th class="n">Costo prom.</th><th class="n">Vale</th>` : ""}<th>Estado</th><th></th></tr>
  ${PRODUCTOS.map(p => { const [e, t] = estadoStock(p), env = p.pres.find(x => x.k > 1); const det = env && p.st > 0 ? `<br><small style="color:var(--suave)">${Math.floor(p.st / env.k)} × ${env.d.toLowerCase()} + ${+(p.st % env.k).toFixed(2)} ${p.u}</small>` : "";
    return `<tr><td><b>${p.n}</b><br><small style="color:var(--suave)">${p.marca}</small></td><td>${p.cat}</td><td class="n"><b>${p.st} ${p.u}</b>${det}</td>
    ${esAdmin() ? `<td class="n">${S(p.costo)}</td><td class="n">${S(p.costo * p.st)}</td>` : ""}<td><span class="etq ${e}">${t}</span></td><td class="n"><button class="secundario chico" onclick="kardex(${p.id})">Kardex</button></td></tr>`; }).join("")}
  </table>${esAdmin() ? `<div class="fila total"><span>Todo el inventario vale</span><span>${S(PRODUCTOS.reduce((s, p) => s + p.costo * p.st, 0))}</span></div>` : ""}</div>`;
function kardex(id) {
  const p = prod(id);
  ventana(`<h2>Kardex · ${p.n}</h2><p>Stock ahora: <b>${p.st} ${p.u}</b>. Ningún número cambia sin un movimiento.</p>
    <table><tr><th>Cuándo</th><th>Qué pasó</th><th>Quién</th><th class="n">Cantidad</th></tr>${p.mov.map(m => `<tr><td>${m.f}</td><td>${m.t}</td><td>${m.quien}</td><td class="n ${m.q > 0 ? "entra" : "sale"}">${m.q > 0 ? "+" : ""}${m.q} ${p.u}</td></tr>`).join("")}</table>
    <div class="fila-botones"><button class="primario" onclick="cerrar()">Cerrar</button></div>`, true);
}

// ----- Cotización -----
let COT = [];
V.cotizacion = () => {
  const total = COT.reduce((s, l) => s + l.q * prod(l.pid).pres[l.pi].p[0], 0);
  return encabezado("Cotización", "Precios del día para el cliente. Imprímala o guárdela en PDF.", "cotizacion") + `
  <div class="grilla g2"><div class="tarjeta no-imprimir"><h2>Agregar productos</h2><input class="buscador" id="cotbuscar" placeholder="Buscar producto" oninput="buscarCot()"><div id="cotres"></div></div>
  <div class="tarjeta"><div class="c" style="text-align:center"><b style="font-stretch:125%;font-size:20px">AGROCAJA DEMO</b><br><small>Cotización · ${new Date().toLocaleDateString("es-PE")} · válida hasta hoy</small></div>
    ${COT.length ? `<table style="margin-top:10px"><tr><th>Producto</th><th class="n">Cant.</th><th class="n">Precio</th><th class="n">Importe</th><th class="no-imprimir"></th></tr>${COT.map((l, k) => { const pr = prod(l.pid).pres[l.pi]; return `<tr><td>${prod(l.pid).n}<br><small>${pr.d}</small></td><td class="n">${l.q}</td><td class="n">${S(pr.p[0])}</td><td class="n">${S(l.q * pr.p[0])}</td><td class="n no-imprimir"><button class="quitar" onclick="COT.splice(${k},1);pintar()">${ic("x")}</button></td></tr>`; }).join("")}</table>
      <div class="fila total"><span>Total</span><span>${S(total)}</span></div><div class="fila-botones no-imprimir"><button class="primario" onclick="window.print()">${ic("printer")} Imprimir / PDF</button><button class="secundario" onclick="toast('En el sistema real baja un Excel con logo')">${ic("download")} Excel</button></div>`
    : `<p class="vacio">Agregue productos desde la izquierda.</p>`}</div></div>`;
};
function buscarCot() {
  const q = $("#cotbuscar").value.toLowerCase();
  $("#cotres").innerHTML = q ? `<div class="resultados">${PRODUCTOS.filter(p => p.n.toLowerCase().includes(q)).slice(0, 5).map(p => `<div class="resultado"><b>${p.n}</b><div class="pres">${p.pres.map((x, j) => `<button class="${x.kg ? "kg" : ""}" onclick="cotAgregar(${p.id},${j})">${x.d}</button>`).join("")}</div></div>`).join("")}</div>` : "";
}
function cotAgregar(pid, pi) { const l = COT.find(l => l.pid === pid && l.pi === pi); l ? l.q++ : COT.push({ pid, pi, q: 1 }); const q = $("#cotbuscar").value; pintar(); $("#cotbuscar").value = q; buscarCot(); }

// ----- Administrador: turnos, anuladas, precios, compras, cuentas, reportes, SUNAT -----
V.turnos = () => encabezado("Turnos de caja", "Cada cierre con lo que debía haber y lo que se contó.", "turnos") + `
  <div class="tarjeta"><h2>Caja abierta ahora</h2>${E.caja.abierta ? `<div class="fila"><span><span class="vivo"></span> ${USUARIOS.cajero.nombre} · desde ${E.caja.desde}</span><b>En el cajón: ${S(efectivoCajon())}</b></div>
    ${E.pedido ? `<div class="aviso" style="margin-top:10px">Le pidió ${S(E.pedido.monto)}. Esperando respuesta… (cambie a Cajera para responder)</div>` : `<div class="fila-botones"><button class="primario" onclick="pedirDinero()">${ic("coins")} Pedir dinero a ${USUARIOS.cajero.nombre.split(" ")[0]}</button></div>`}`
    : `<p class="vacio">No hay cajas abiertas.</p>`}</div>
  <div class="tarjeta"><h2>Cierres</h2><table><tr><th>Cajero</th><th>Día</th><th>Horario</th><th class="n">Debía haber</th><th class="n">Contó</th><th>Resultado</th></tr>
  ${TURNOS.map(t => { const d = t.contado - t.esperado; return `<tr class="${d < 0 ? "rojo" : ""}"><td><b>${t.cajero}</b></td><td>${t.f}</td><td>${t.abre} – ${t.cierra}</td><td class="n">${S(t.esperado)}</td><td class="n">${S(t.contado)}</td><td>${d === 0 ? `<span class="etq ok">Cuadra</span>` : d > 0 ? `<span class="etq bajo">Sobró ${S(d)}</span>` : `<span class="etq cero">Faltó ${S(-d)}</span>`}</td></tr>`; }).join("")}</table></div>`;
function pedirDinero() {
  const max = efectivoCajon() - E.caja.fondo;
  if (max <= 0) return toast("La caja solo tiene el fondo de S/ 300", true);
  E.pedido = { monto: Math.floor(max) }; pintar(); toast(`Se le pidió ${S(E.pedido.monto)}. Le sale un aviso amarillo.`);
}
V.anuladas = () => encabezado("Ventas anuladas", "Salen en rojo hasta que usted las marque como vistas.", "anuladas") + `
  <div class="tarjeta">${E.anuladas.length ? `<table><tr><th>Comprobante</th><th>Hora</th><th>Quién anuló</th><th>Motivo</th><th class="n">Total</th><th></th></tr>
  ${E.anuladas.map((a, i) => `<tr class="${a.visto ? "" : "rojo"}"><td><b>${a.b}</b></td><td>${a.h}</td><td>${a.quien}</td><td>${esc(a.motivo)}</td><td class="n">${S(a.total)}</td><td class="n">${a.visto ? "Visto" : `<button class="secundario chico" onclick="E.anuladas[${i}].visto=true;pintar()">Visto</button>`}</td></tr>`).join("")}</table>`
  : `<p class="vacio">No hay ventas anuladas. Pruebe anular una en «Ventas de hoy».</p>`}</div>`;
V.precios = () => encabezado("Productos y precios", "Precio 1, 2 y 3 de la presentación principal. El sistema no deja vender por debajo del costo.", "precios") + `
  <div class="tarjeta"><table><tr><th>Producto</th><th>Presentación</th><th class="n">Costo</th><th>Precio 1</th><th>Precio 2</th><th>Precio 3</th><th class="n">Ganancia P1</th><th></th></tr>
  ${PRODUCTOS.map(p => { const pr = p.pres[0], costo = p.costo * pr.k, g = (pr.p[0] - costo) / pr.p[0] * 100;
    return `<tr><td><b>${p.n}</b></td><td>${pr.d}</td><td class="n">${S(costo)}</td>${[0, 1, 2].map(i => `<td><input id="p${p.id}_${i}" value="${pr.p[i].toFixed(2)}" inputmode="decimal" style="width:92px;padding:7px;border:2px solid var(--borde);border-radius:6px"></td>`).join("")}
    <td class="n"><span class="etq ${g < 10 ? "bajo" : "ok"}">${g.toFixed(1)}%</span></td><td class="n"><button class="primario chico" onclick="guardarPrecio(${p.id})">Guardar</button></td></tr>`; }).join("")}</table></div>`;
function guardarPrecio(id) {
  const p = prod(id), pr = p.pres[0], costo = p.costo * pr.k, v = [0, 1, 2].map(i => +$(`#p${id}_${i}`).value);
  if (v.some(x => !x || x <= 0)) return toast("Escriba los tres precios", true);
  if (v.some(x => x < costo)) return toast(`Ningún precio puede ser menor al costo (${S(costo)})`, true);
  if (!(v[0] >= v[1] && v[1] >= v[2])) return toast("Debe cumplirse: Precio 1 ≥ Precio 2 ≥ Precio 3", true);
  pr.p = v; pintar(); toast(`Precios de ${p.n} guardados`);
}
V.compras = () => encabezado("Compras", "Al recibir mercadería el stock sube y el costo promedio se recalcula solo.", "compras") + `
  <div class="fila-botones" style="margin:0 0 16px"><button class="primario" onclick="recibir()">${ic("truck")} Recibir mercadería</button></div>
  <div class="tarjeta"><table><tr><th>N.°</th><th>Proveedor</th><th>Fecha</th><th>Qué llegó</th><th class="n">Total</th><th class="n">Debemos</th></tr>
  ${COMPRAS.map(c => `<tr><td><b>${c.n}</b></td><td>${c.prov}</td><td>${c.f}</td><td>${c.items}</td><td class="n">${S(c.total)}</td><td class="n">${c.total - c.pagado ? `<span class="etq bajo">${S(c.total - c.pagado)}</span>` : `<span class="etq ok">Pagado</span>`}</td></tr>`).join("")}</table></div>`;
function recibir(paso) {
  if (!paso) return ventana(`<h2>Recibir mercadería</h2>
    <div class="campo"><label>Producto</label><select id="rprod">${PRODUCTOS.filter(p => p.pres.some(x => x.k > 1)).map(p => `<option value="${p.id}">${p.n} (${p.pres.find(x => x.k > 1).d})</option>`).join("")}</select></div>
    <div class="grilla g2"><div class="campo"><label>¿Cuántos llegaron?</label><input id="rcant" type="number" min="1" value="20"></div>
    <div class="campo"><label>Costo de cada uno (S/)</label><input id="rcosto" inputmode="decimal" value="120"></div></div>
    <div class="campo"><label>Proveedor</label><select id="rprov"><option>Distribuidora Andina S.A.C.</option><option>Agroinsumos del Norte E.I.R.L.</option></select></div>
    <div class="fila-botones"><button class="secundario" onclick="cerrar()">Cancelar</button><button class="primario" style="flex:1" onclick="recibir(1)">Guardar compra</button></div>`);
  const p = prod(+$("#rprod").value), env = p.pres.find(x => x.k > 1), n = +$("#rcant").value, c = +$("#rcosto").value;
  if (!n || n < 1 || !c || c <= 0) return toast("Revise la cantidad y el costo", true);
  const base = n * env.k, antes = p.costo;
  p.costo = +((p.costo * Math.max(p.st, 0) + c / env.k * base) / (Math.max(p.st, 0) + base)).toFixed(4);
  p.st += base; p.mov.unshift({ f: "Hoy " + hora(), t: `Compra C-00${88 + COMPRAS.length - 3}`, q: base, quien: yo() });
  COMPRAS.unshift({ n: `C-00${88 + COMPRAS.length - 3}`, prov: $("#rprov").value, f: "Hoy", total: n * c, pagado: 0, items: `${n} × ${env.d.toLowerCase()} de ${p.n.toLowerCase()}` });
  cerrar(); pintar(); toast(`Stock +${base} ${p.u}. Costo promedio: ${S(antes)} → ${S(p.costo)} por ${p.u}`);
}
V.debemos = () => {
  const lista = COMPRAS.filter(c => c.total > c.pagado);
  return encabezado("Le debemos a...", "Lo que la tienda debe a cada proveedor.", "debemos") + `<div class="tarjeta">${lista.length ? `<table><tr><th>Proveedor</th><th>Compra</th><th class="n">Total</th><th class="n">Pagado</th><th class="n">Falta</th><th></th></tr>
  ${lista.map(c => `<tr><td><b>${c.prov}</b></td><td>${c.n} · ${c.f}</td><td class="n">${S(c.total)}</td><td class="n">${S(c.pagado)}</td><td class="n"><b>${S(c.total - c.pagado)}</b></td><td class="n"><button class="primario chico" onclick="pagarProveedor('${c.n}')">Pagar</button></td></tr>`).join("")}</table>` : `<p class="vacio">No le debemos a nadie.</p>`}</div>`;
};
function pagarProveedor(n) {
  const c = COMPRAS.find(x => x.n === n), falta = c.total - c.pagado, cta = CUENTAS[2];
  if (cta.s < falta) return toast("No alcanza el saldo del banco", true);
  c.pagado = c.total; cta.s -= falta; MOVIMIENTOS.unshift({ f: "Hoy " + hora(), t: `Pago a ${c.prov} (${c.n})`, c: cta.n, q: -falta });
  pintar(); toast(`Pagado ${S(falta)} desde ${cta.n}`);
}
V.plata = () => encabezado("Dónde está la plata", "Cada sol de la tienda y dónde está. Los movimientos no se pueden editar.", "plata") + `
  <div class="grilla g4" style="margin-bottom:18px">${CUENTAS.map(c => `<div class="kpi"><small>${ic(c.icono)} ${c.n}</small><b>${c.usd ? "US$ " + c.s.toLocaleString("es-PE", { minimumFractionDigits: 2 }) : S(c.s)}</b></div>`).join("")}
  ${E.caja.abierta ? `<div class="kpi" style="background:var(--hoja-suave)"><small>${ic("cash")} En la caja de ${USUARIOS.cajero.nombre.split(" ")[0]}</small><b>${S(efectivoCajon())}</b></div>` : ""}</div>
  <div class="fila-botones" style="margin:0 0 16px"><button class="primario" onclick="gasto()">− Registrar un gasto</button></div>
  <div class="tarjeta"><h2>Movimientos</h2><table><tr><th>Cuándo</th><th>Qué pasó</th><th>Cuenta</th><th class="n">Monto</th></tr>
  ${MOVIMIENTOS.map(m => `<tr><td>${m.f}</td><td>${esc(m.t)}</td><td>${m.c}</td><td class="n ${m.q > 0 ? "entra" : "sale"}">${m.q > 0 ? "+" : "−"} ${S(Math.abs(m.q))}</td></tr>`).join("")}</table></div>`;
function gasto(paso) {
  if (!paso) return ventana(`<h2>Registrar un gasto</h2><div class="campo"><label>¿En qué se gastó?</label><input id="gmot" placeholder="Ej: luz del local"></div>
    <div class="grilla g2"><div class="campo"><label>Monto (S/)</label><input id="gmon" inputmode="decimal"></div><div class="campo"><label>¿De dónde salió?</label><select id="gcta">${CUENTAS.filter(c => !c.usd).map((c, i) => `<option value="${i}">${c.n}</option>`).join("")}</select></div></div>
    <div class="fila-botones"><button class="secundario" onclick="cerrar()">Cancelar</button><button class="primario" style="flex:1" onclick="gasto(1)">Guardar</button></div>`);
  const m = +$("#gmon").value, mot = $("#gmot").value.trim(), c = CUENTAS[+$("#gcta").value];
  if (!mot || !m || m <= 0) return toast("Escriba en qué se gastó y cuánto", true);
  if (m > c.s) return toast(`En ${c.n} solo hay ${S(c.s)}`, true);
  c.s -= m; MOVIMIENTOS.unshift({ f: "Hoy " + hora(), t: "Gasto: " + mot, c: c.n, q: -m }); cerrar(); pintar(); toast("Gasto guardado");
}
V.reportes = () => {
  const dias = [...SEMANA, ["Hoy", vendidoHoy()]], max = Math.max(...dias.map(d => d[1]), 1);
  const porPago = {}; E.ventas.filter(v => !v.anulada).forEach(v => (porPago[v.pago] = (porPago[v.pago] || 0) + v.total));
  const vend = {}; E.ventas.filter(v => !v.anulada).forEach(v => v.lineas.forEach(l => (vend[l.n] = (vend[l.n] || 0) + l.t)));
  const top = Object.entries(vend).sort((a, b) => b[1] - a[1]), maxT = top[0]?.[1] || 1;
  return encabezado("Reportes", "Ventas, ganancia y lo más vendido. En el sistema real se imprimen o se bajan en Excel.", "reportes") + `
  <div class="grilla g3" style="margin-bottom:18px"><div class="kpi"><small>Vendido hoy</small><b>${S(vendidoHoy())}</b></div><div class="kpi"><small>Ganancia de hoy</small><b>${S(gananciaHoy())}</b></div><div class="kpi"><small>Ventas anuladas hoy</small><b>${E.anuladas.length}</b></div></div>
  <div class="grilla g2"><div class="tarjeta"><h2>Ventas de los últimos días</h2><div class="barras">${dias.map(([d, v], i) => `<div class="${i === dias.length - 1 ? "hoy" : ""}"><small>${v ? (v / 1000).toFixed(1) + "k" : "–"}</small><i style="height:${Math.max(v / max * 150, 3)}px"></i>${d}</div>`).join("")}</div></div>
  <div class="tarjeta"><h2>Hoy, por forma de pago</h2>${Object.keys(porPago).length ? Object.entries(porPago).map(([p, v]) => `<div class="fila"><span>${p}</span><b>${S(v)}</b></div>`).join("") : `<p class="vacio">Haga una venta y aparece aquí.</p>`}
    <h2 style="margin-top:18px">Lo más vendido hoy</h2>${top.length ? top.map(([n, v]) => `<div class="horizontal"><span>${n}</span><i style="width:${v / maxT * 45}%"></i><em>${S(v)}</em></div>`).join("") : `<p class="vacio">Todavía nada.</p>`}</div></div>`;
};
V.sunat = () => encabezado("Envíos a SUNAT", "Boletas y facturas electrónicas. Verde: aceptada por SUNAT. Amarillo: falta enviar.", "sunat") + `
  <div class="fila-botones" style="margin:0 0 16px"><button class="primario" onclick="subirSunat()" ${porEnviar() ? "" : "disabled"}>${ic("upload")} Subir a SUNAT (F9)</button></div>
  <div class="tarjeta">${E.sunat.length ? `<table><tr><th>Comprobante</th><th>Tipo</th><th>Cliente</th><th class="n">Total</th><th>Estado</th></tr>
  ${E.sunat.map(s => `<tr><td><b>${s.b}</b></td><td>${s.tipo}</td><td>${esc(s.cliente)}</td><td class="n">${S(s.total)}</td><td><span class="etq ${s.estado === "Aceptado" ? "ok" : s.estado === "Anulada" ? "cero" : s.estado === "Enviando…" ? "azul" : "bajo"}">${s.estado === "Aceptado" ? "Aceptado · CDR recibido" : s.estado}</span></td></tr>`).join("")}</table>`
  : `<p class="vacio">Todavía no hay comprobantes hoy. Venda algo y vuelva aquí.</p>`}</div>`;
function subirSunat() {
  const pend = E.sunat.filter(s => s.estado === "Por enviar" || s.estado === "Baja por enviar");
  pend.forEach(s => (s.estado = "Enviando…")); pintar();
  pend.forEach((s, i) => setTimeout(() => { s.estado = s.b && E.ventas.find(v => v.b === s.b)?.anulada ? "Anulada" : "Aceptado"; if (E.vista === "sunat" || E.vista === "inicio") pintar(); else pintarMenu(); if (i === pend.length - 1) toast(`${pend.length} comprobante(s) aceptado(s) por SUNAT`); }, 600 + i * 400));
}

// ---------- Pintar ----------
function pintar() {
  pintarMenu();
  $("#vista").innerHTML = V[E.vista]();
  if (E.vista === "venta") { const b = $("#buscar"); b.oninput = buscar; b.focus(); }
}
document.addEventListener("keydown", e => {
  if (E.vista === "venta" && !$("#dlg").open) {
    const t = E.tabs[E.tab], ult = t.lineas[t.lineas.length - 1];
    if (["F1", "F2", "F3"].includes(e.key) && ult) { e.preventDefault(); ult.np = +e.key[1] - 1; pintar(); }
    if (e.key === "Enter" && document.activeElement.id === "buscar" && !$("#buscar").value && t.lineas.length) abrirCobro();
  }
  if (e.key === "F9" && esAdmin() && E.vista === "sunat") { e.preventDefault(); subirSunat(); }
});
document.querySelectorAll(".rol button").forEach(b => (b.onclick = () => cambiarRol(b.dataset.rol)));

// Enlaces directos (para compartir una pantalla): ?rol=admin&vista=plata&ejemplo=1&abrir=cobro
function ejemplo() {
  const vender = (lineas, pago, doc) => {
    E.tabs[0].lineas = lineas; E.cobro = { paso: 3, doc: doc || "", cliente: CLIENTES.find(c => c.doc === doc) || null, pago, recibe: "", deja: {} };
    confirmarVenta(); cerrar();
  };
  vender([{ pid: 1, pi: 0, q: 4, np: 0 }, { pid: 10, pi: 0, q: 2, np: 0 }], "Efectivo");
  vender([{ pid: 6, pi: 0, q: 1, np: 1 }, { pid: 8, pi: 0, q: 1, np: 0 }], "Yape", "70214598");
  vender([{ pid: 2, pi: 0, q: 10, np: 2 }], "Crédito", "20601234567");
  vender([{ pid: 5, pi: 0, q: 2, np: 0 }], "Efectivo");
  E.tabs[0].lineas = [{ pid: 1, pi: 0, q: 3, np: 0 }, { pid: 1, pi: 1, q: 5, np: 0 }, { pid: 9, pi: 0, q: 2, np: 0 }];
  E.tabs[1].lineas = [{ pid: 7, pi: 0, q: 1, np: 0 }];
}
{
  const q = new URLSearchParams(location.search);
  if (q.get("ejemplo")) ejemplo();
  if (q.get("rol") === "admin") E.rol = "admin";
  if (q.get("vista") && V[q.get("vista")]) ir(q.get("vista")); else pintar();
  if (q.get("abrir") === "cobro") { abrirCobro(); E.cobro.paso = 2; E.cobro.recibe = "500"; pasoCobro(); }
  if (q.get("abrir") === "ticket" && E.ventas[0]) verTicket(E.ventas[E.ventas.length - 1]);
}
