# 🧾 Sistema POS para tiendas agropecuarias

Sistema de **caja, inventario y facturación electrónica** hecho a la medida de una tienda de productos agropecuarios en Perú (fertilizantes, semillas, productos veterinarios). Hoy se usa todos los días en una tienda real.

> *Point-of-sale, inventory and Peruvian e-invoicing (SUNAT) system for an agricultural supply store. In daily production use.*

**[▶ Probar la demo](https://cristianvaldez1.github.io/agroventas-demo/)** — pantalla de venta con datos ficticios, funciona en el navegador.

> ℹ️ Este repositorio es una **muestra pública**. El código completo es privado porque pertenece a un cliente. Aquí está la idea, la arquitectura y una demo interactiva.

---

## ✨ Qué hace

| Módulo | Qué resuelve |
|---|---|
| **Caja** | Turnos por cajero, fondo de caja, entregas de dinero al administrador y cierre con cuadre |
| **Ventas** | Armar la venta, cobrar (efectivo, Yape, transferencia, crédito), ticket, anular el mismo día |
| **Por entregar** | El cliente paga y deja sacos para recoger; entregas por partes con constancia |
| **Catálogo** | Productos con varias presentaciones (saco 50 kg, kg suelto, litro) y precios |
| **Inventario** | Kardex, inventario inicial, pérdidas, pesaje de sacos |
| **Compras** | Proveedores, recepción de mercadería, devoluciones y deudas |
| **Clientes** | Consulta de DNI/RUC, crédito y clientes especiales |
| **SUNAT** | Boletas y facturas electrónicas, bajas, QR en el ticket |
| **Cuentas** | Dónde está el dinero, gastos, pagos en dólares, cierre del mes |
| **Reportes** | Ventas, productos vendidos, movimientos de inventario, caja por cajero; imprimir o Excel |
| **Seguridad** | Usuarios, roles y permisos con JWT |

---

## 🏗️ Arquitectura

```
backend/   API .NET 10
├── Api            → controladores, autenticación, Program.cs
├── Dominio        → entidades, reglas de negocio, servicios, migraciones EF Core
├── Intercambio    → DTOs (lo que viaja entre front y back)
└── Tests          → pruebas automáticas (xUnit)
frontend/  React 19 + Vite + Redux Toolkit
database/  PostgreSQL en Docker
```

**Decisiones que vale la pena contar:**
- **Dos usuarios de base de datos:** uno para las migraciones y otro, con menos permisos, para la API. Así la API no puede borrar tablas aunque tenga un error.
- **El dinero se cuadra en la base:** las reglas importantes (stock, montos, estados) también se validan con restricciones en PostgreSQL, no solo en el código.
- **Result Pattern:** los servicios devuelven `Ok` o `Fallo` con un mensaje claro, en vez de lanzar excepciones.
- **Una carpeta por módulo** en cada capa (Seguridad, Catálogo, Caja…), para encontrar todo rápido.
- **Pensado para personas que no son técnicas:** la interfaz se entiende con solo mirarla.

---

## 🛠️ Tecnologías

`C#` `.NET 10` `ASP.NET Core` `Entity Framework Core` `PostgreSQL` `React 19` `Vite` `Redux Toolkit` `React Router` `Docker` `Nginx` `xUnit` `Vitest`

---

## 📸 Capturas

> *(Agregar aquí 3 o 4 capturas con datos de prueba: venta, cierre de caja, kardex, reporte.)*

---

## 👤 Autor

**Cristian Valdez** — [GitHub](https://github.com/CristianValdez1)
