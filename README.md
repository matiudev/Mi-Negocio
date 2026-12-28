<p align="center">
  <img src="./assets/icon.png" alt="Ícono de Mi Negocio" width="96" />
</p>

<h1 align="center">Mi Negocio</h1>

<p align="center">App móvil para que pequeños negocios lleven sus ventas, productos y clientes desde el teléfono.</p>

<p align="center">
  <a href="https://minegocio.matiudev.cl/">Ver web</a> ·
  <a href="#-características">Características</a> ·
  <a href="#-correrlo-en-local">Correrlo en local</a>
</p>

---

## 📖 Descripción

**Mi Negocio** es una app móvil que te permite anotar cada venta, saber cuánto vendiste en el mes y ver quién te debe. No necesitas crear una cuenta ni tener internet.

Los datos se guardan solo en el teléfono: no hay copia en la nube, así que se pierden si borras los datos de la app.

**Estado:** versión 1.0.0, todavía sin descarga pública.

## ✨ Características

- **Inicio**: total vendido en el mes, ventas por cobrar y accesos para vender o agregar un producto.
- **Ventas**: eliges cliente, producto, cantidad y fecha, y el total se calcula solo.
- **Pagos**: cada venta queda pendiente hasta que la marcas como pagada.
- **Resumen de ventas**: total pagado y pendiente, con filtros por cliente y fecha.
- **Productos y clientes**: los agregas y editas cuando quieras.
- **Análisis**: ventas por día de esta semana o de este mes, los 5 productos más vendidos y los 5 clientes que más compran.

## 🛠️ Hecho con

| Parte | Tecnología |
| --- | --- |
| App | React Native + Expo |
| Datos | Zustand + AsyncStorage, en el dispositivo |
| Navegación | React Navigation |
| Estilos | NativeWind (Tailwind CSS) y React Native Paper |
| Publicación | EAS Build y Expo Updates |

## 💻 Correrlo en local

Necesitas **Node.js 20.19.4** o superior y **Expo Go** en el teléfono (o un emulador).

```bash
git clone https://github.com/matiudev/Mi-Negocio.git
cd Mi-Negocio
npm install
npm start
```

Escanea el QR con el teléfono. No hay variables de entorno que configurar.

## 🚢 Publicar

El APK de Android se genera con EAS:

```bash
eas build --platform android --profile production
```

Para una versión de prueba, usa `--profile preview`.

## 📁 Estructura

```
Mi-Negocio/
├── src/
│   ├── feature/      # Un módulo por dominio: ventas, productos, clientes, análisis e inicio
│   ├── screens/      # Pantallas
│   ├── navigation/   # Pestañas y navegación
│   ├── components/   # Componentes comunes
│   ├── theme/        # Colores
│   └── utils/        # Formato de fechas y datos de ejemplo
├── assets/           # Íconos y splash
└── landing/          # Página web de la app
```

---

<p align="center">
  Hecho con ❤️ por <a href="https://matiudev.cl/">matiudev</a> · <a href="https://github.com/matiudev">GitHub</a>
</p>
