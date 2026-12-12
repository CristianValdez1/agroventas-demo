// Datos ficticios de la demo. Nada de esto es de una tienda real.
// El stock va en la unidad base (kg, litro o unidad). Los precios van por presentación: Precio 1, 2 y 3.

const USUARIOS = {
  cajero: { nombre: "Rosa Quispe", rol: "Cajera" },
  admin: { nombre: "Carlos Mendoza", rol: "Administrador" }
};

const PRODUCTOS = [
  { id: 1, n: "Urea agrícola 46%", cat: "Fertilizantes", marca: "AgroNorte", u: "kg", costo: 2.30, st: 2150, min: 500,
    pres: [{ d: "Saco 50 kg", k: 50, p: [135, 132, 128] }, { d: "Kilo suelto", k: 1, kg: true, p: [3.00, 2.90, 2.80] }] },
  { id: 2, n: "Fosfato diamónico 18-46-0", cat: "Fertilizantes", marca: "AgroNorte", u: "kg", costo: 2.95, st: 900, min: 400,
    pres: [{ d: "Saco 50 kg", k: 50, p: [170, 166, 162] }, { d: "Kilo suelto", k: 1, kg: true, p: [3.80, 3.70, 3.60] }] },
  { id: 3, n: "Sulfato de potasio", cat: "Fertilizantes", marca: "Campo Sur", u: "kg", costo: 2.70, st: 250, min: 300,
    pres: [{ d: "Saco 50 kg", k: 50, p: [155, 151, 148] }] },
  { id: 4, n: "Nitrato de amonio", cat: "Fertilizantes", marca: "Campo Sur", u: "kg", costo: 2.10, st: 1300, min: 400,
    pres: [{ d: "Saco 50 kg", k: 50, p: [125, 122, 119] }, { d: "Kilo suelto", k: 1, kg: true, p: [2.80, 2.70, 2.60] }] },
  { id: 5, n: "Abono foliar 20-20-20", cat: "Fertilizantes", marca: "Verdor", u: "kg", costo: 15.50, st: 25, min: 10,
    pres: [{ d: "Bolsa 1 kg", k: 1, p: [22, 21, 20] }] },
  { id: 6, n: "Semilla de maíz híbrido", cat: "Semillas", marca: "Semillas del Valle", u: "kg", costo: 15.80, st: 210, min: 60,
    pres: [{ d: "Bolsa 15 kg", k: 15, p: [280, 272, 265] }, { d: "Kilo", k: 1, kg: true, p: [20, 19.5, 19] }] },
  { id: 7, n: "Semilla de arroz certificada", cat: "Semillas", marca: "Semillas del Valle", u: "kg", costo: 4.10, st: 800, min: 200,
    pres: [{ d: "Saco 40 kg", k: 40, p: [190, 185, 180] }] },
  { id: 8, n: "Ivermectina 1%", cat: "Veterinarios", marca: "VetSana", u: "und", costo: 36, st: 15, min: 5,
    pres: [{ d: "Frasco 500 ml", k: 1, p: [48, 46, 45] }] },
  { id: 9, n: "Vitamina ADE inyectable", cat: "Veterinarios", marca: "VetSana", u: "und", costo: 12.50, st: 4, min: 6,
    pres: [{ d: "Frasco 100 ml", k: 1, p: [18, 17, 16.5] }] },
  { id: 10, n: "Herbicida glifosato", cat: "Agroquímicos", marca: "Protecta", u: "L", costo: 20, st: 60, min: 20,
    pres: [{ d: "Litro", k: 1, p: [28, 27, 26] }, { d: "Galón 4 L", k: 4, p: [95, 92, 90] }] },
  { id: 11, n: "Fungicida mancozeb", cat: "Agroquímicos", marca: "Protecta", u: "kg", costo: 24, st: 0, min: 10,
    pres: [{ d: "Kilo", k: 1, p: [32, 31, 30] }] },
  { id: 12, n: "Insecticida cipermetrina", cat: "Agroquímicos", marca: "Protecta", u: "L", costo: 31, st: 18, min: 8,
    pres: [{ d: "Litro", k: 1, p: [42, 40, 39] }] }
];
PRODUCTOS.forEach(p => (p.mov = [{ f: "01/12 08:10", t: "Inventario inicial", q: p.st, quien: "Carlos Mendoza" }]));

const CLIENTES = [
  { doc: "45128763", n: "Juan Carlos Torres Díaz", cel: "987654321", tope: 3000, clave: "123456",
    deudas: [{ b: "B001-001488", monto: 640, pagado: 200, vence: "05/12", vencida: true }] },
  { doc: "70214598", n: "María Elena Huamán Ruiz", cel: "912345678", tope: 2000, clave: "123456",
    deudas: [{ b: "B001-001502", monto: 405, pagado: 0, vence: "28/12", vencida: false }] },
  { doc: "20601234567", n: "Cooperativa Agraria El Progreso", cel: "", tope: 10000, clave: "123456",
    deudas: [{ b: "F001-000211", monto: 2720, pagado: 1000, vence: "20/12", vencida: false }] },
  { doc: "41875230", n: "Pedro Ramírez Vargas", cel: "956111222", tope: 0, clave: "123456", deudas: [] }
];

const POR_ENTREGAR = [
  { doc: "45128763", cliente: "Juan Carlos Torres Díaz", pid: 1, d: "Saco 50 kg", faltan: 6, b: "B001-001477", f: "29/11" },
  { doc: "20601234567", cliente: "Cooperativa Agraria El Progreso", pid: 7, d: "Saco 40 kg", faltan: 10, b: "F001-000211", f: "06/12" },
  { doc: "70214598", cliente: "María Elena Huamán Ruiz", pid: 2, d: "Saco 50 kg", faltan: 2, b: "B001-001502", f: "11/12" }
];

const CUENTAS = [
  { n: "Caja fuerte de la tienda", icono: "lock", s: 4850 },
  { n: "Yape de la tienda", icono: "phone", s: 1320 },
  { n: "Banco · cuenta en soles", icono: "bank", s: 18640 },
  { n: "Banco · cuenta en dólares", icono: "dollar", s: 2150, usd: true }
];
const MOVIMIENTOS = [
  { f: "11/12 18:40", t: "Recibí de Rosa Quispe (cierre de caja)", c: "Caja fuerte de la tienda", q: 1830 },
  { f: "11/12 16:05", t: "Pago a Distribuidora Andina (compra C-0087)", c: "Banco · cuenta en soles", q: -6200 },
  { f: "11/12 12:30", t: "Gasto: flete de mercadería", c: "Caja fuerte de la tienda", q: -180 },
  { f: "10/12 19:00", t: "Yapes del día", c: "Yape de la tienda", q: 860 }
];

const COMPRAS = [
  { n: "C-0087", prov: "Distribuidora Andina S.A.C.", f: "11/12", total: 6200, pagado: 6200, items: "40 sacos de urea" },
  { n: "C-0086", prov: "Agroinsumos del Norte E.I.R.L.", f: "09/12", total: 8450, pagado: 4000, items: "50 sacos de fosfato" },
  { n: "C-0085", prov: "VetSana Perú S.A.C.", f: "05/12", total: 1080, pagado: 0, items: "30 frascos de ivermectina" }
];

const TURNOS = [
  { cajero: "Rosa Quispe", f: "11/12", abre: "08:02", cierra: "19:05", esperado: 2130, contado: 2130 },
  { cajero: "Luis Paredes", f: "10/12", abre: "08:05", cierra: "19:10", esperado: 1876.5, contado: 1866.5 },
  { cajero: "Rosa Quispe", f: "09/12", abre: "07:58", cierra: "18:55", esperado: 2410, contado: 2412 }
];

// Ventas de los días anteriores (para el tablero y los reportes)
const SEMANA = [["Vie", 6240], ["Sáb", 7350], ["Dom", 2100], ["Lun", 4210], ["Mar", 3880], ["Mié", 5120], ["Jue", 4630]];
const MESES = [["Jul", 98, 84], ["Ago", 112, 95], ["Set", 105, 99], ["Oct", 121, 101], ["Nov", 134, 112], ["Dic", 61, 48]];
const MES = { vendido: 58420, ganancia: 9870, ventas: 412, vendidoAntes: 51300 };
const POR_CAJERO = [["Rosa Quispe", 0], ["Luis Paredes", 1240]];
const VENDIDOS_MES = [["Urea agrícola 46%", 14850], ["Fosfato diamónico 18-46-0", 11220], ["Semilla de arroz certificada", 7600], ["Nitrato de amonio", 6250], ["Herbicida glifosato", 3980]];
