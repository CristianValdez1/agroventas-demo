# 🧾 Sistema POS para tiendas agropecuarias

![.NET](https://img.shields.io/badge/.NET-512BD4?style=flat-square&logo=dotnet&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

[![Probar la demo](https://img.shields.io/badge/▶_Probar_la_demo-4F6150?style=for-the-badge)](https://agroventas-demo.netlify.app/) [![Ver la arquitectura](https://img.shields.io/badge/Ver_la_arquitectura-E0B26E?style=for-the-badge)](https://github.com/CristianValdez1/agrocaja-arquitectura)

Sistema de **caja, inventario y facturación electrónica** hecho a la medida de una tienda de productos agropecuarios en Perú (fertilizantes, semillas, productos veterinarios). Hoy se usa todos los días en una tienda real.

> *Point-of-sale, inventory and Peruvian e-invoicing (SUNAT) system for an agricultural supply store. In daily production use.*

**[▶ Probar la demo](https://agroventas-demo.netlify.app/)**: funciona en el navegador, con datos ficticios.

En la demo puedes **cambiar entre Cajera y Administrador** (arriba) y ver las dos caras del sistema:
- **Cajera:** vende (Venta 1–4, precios P1/P2/P3, cobro en 3 pasos, vuelto, ticket con QR y total en letras), deja sacos por entregar, recibe pagos de crédito, cierra su caja y responde los pedidos de dinero.
- **Administrador:** tablero de la tienda, ventas anuladas en rojo, turnos de caja con faltó/sobró, precios que no bajan del costo, compras con costo promedio, "Dónde está la plata", reportes y envío a SUNAT.

Prueba esto: vende algo como Cajera, anúlalo y cambia a Administrador.

> **Sobre el código de este repositorio:** la demo está hecha en HTML, CSS y JavaScript para que funcione en cualquier navegador sin instalar nada, con datos inventados. **El sistema real está hecho en C# (.NET), React y PostgreSQL**, con arquitectura en capas y más de 1500 pruebas automáticas. Ese código es privado porque pertenece a un cliente; aquí se muestra cómo funciona y cómo está armado.
>
> **¿Quieres ver cómo está hecho por dentro?** La arquitectura en capas que uso en .NET y React está en [agrocaja-arquitectura](https://github.com/CristianValdez1/agrocaja-arquitectura), con pruebas automáticas, JWT y Docker.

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

**Tablero del Administrador**
![Tablero del Administrador](capturas/05-agro-tablero-admin.png)

**Venta: el saco en dorado, lo suelto en verde y Precio 1, 2 y 3**
![Pantalla de venta](capturas/02-agro-venta.png)

**Cobro en 3 pasos, con vuelto**
![Cobro](capturas/03-agro-cobro.png)

**Ticket con QR y total en letras**
![Ticket](capturas/04-agro-ticket.png)

**Dónde está la plata**
![Cuentas del Administrador](capturas/06-agro-plata-admin.png)

---

## 👤 Autor

**Cristian Valdez** — [GitHub](https://github.com/CristianValdez1)
