// =========================================================
// Mi Negocio · Landing
// =========================================================

const ICONS = {
  bag: '<svg viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/></svg>',
  circle: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>',
};

const formatMonto = (n) => n.toLocaleString("es-AR");

const formatLabel = (n) => {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}k`;
  return `$${n}`;
};

// ---------- Navbar ----------
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 10);
}, { passive: true });

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);

// ---------- Demo del Dashboard (mockup del teléfono) ----------
const productos = [
  { nombre: "Alfajores de maicena", precio: 1500 },
  { nombre: "Torta de chocolate", precio: 18000 },
  { nombre: "Budín de limón", precio: 6500 },
  { nombre: "Docena de medialunas", precio: 9000 },
  { nombre: "Pastafrola", precio: 12000 },
];
const clientes = ["Lucía Fernández", "Martín Gómez", "Sofía Ruiz", "Diego Pérez", "Carla Sosa"];

const ventas = [
  { producto: productos[1], cliente: clientes[0], cantidad: 1, pagado: false },
  { producto: productos[0], cliente: clientes[1], cantidad: 6, pagado: true },
  { producto: productos[3], cliente: clientes[2], cantidad: 2, pagado: false },
  { producto: productos[2], cliente: clientes[3], cantidad: 1, pagado: true },
];

// Ventas previas del mes (no visibles en la lista) para que el total sea realista
const BASE_COUNT = 38;
const BASE_TOTAL = 412500;

const demoList = document.getElementById("demoList");
const ventasCountEl = document.getElementById("ventasCount");
const ventasTotalEl = document.getElementById("ventasTotal");

let totalMostrado = 0;

function animarNumero(el, desde, hasta, duracion = 900) {
  const inicio = performance.now();
  const paso = (t) => {
    const p = Math.min((t - inicio) / duracion, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = formatMonto(Math.round(desde + (hasta - desde) * eased));
    if (p < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}

function renderVentas() {
  demoList.innerHTML = ventas
    .slice(0, 4)
    .map((v, i) => {
      const monto = v.producto.precio * v.cantidad;
      return `
        <li class="app-item ${v.pagado ? "is-paid" : ""}" data-index="${i}" style="animation-delay:${i * 60}ms">
          <span class="app-item__icon">${ICONS.bag}</span>
          <div class="app-item__body">
            <div class="app-item__row">
              <span class="app-item__name">${v.producto.nombre}<span class="app-item__qty">x${v.cantidad}</span></span>
              <span class="app-item__amount">$${formatMonto(monto)}</span>
            </div>
            <div class="app-item__row">
              <span class="app-item__client">${v.cliente}</span>
              <button class="app-item__pay" type="button">
                ${v.pagado ? ICONS.check + "Pagado" : ICONS.circle + "Pendiente"}
              </button>
            </div>
          </div>
        </li>`;
    })
    .join("");

  const count = BASE_COUNT + ventas.length;
  const total = BASE_TOTAL + ventas.reduce((acc, v) => acc + v.producto.precio * v.cantidad, 0);
  ventasCountEl.textContent = count;
  animarNumero(ventasTotalEl, totalMostrado, total);
  totalMostrado = total;
}

demoList.addEventListener("click", (e) => {
  const btn = e.target.closest(".app-item__pay");
  if (!btn) return;
  const i = Number(btn.closest(".app-item").dataset.index);
  ventas[i].pagado = !ventas[i].pagado;
  renderVentas();
});

document.getElementById("demoVender").addEventListener("click", () => {
  const producto = productos[Math.floor(Math.random() * productos.length)];
  const cliente = clientes[Math.floor(Math.random() * clientes.length)];
  const cantidad = 1 + Math.floor(Math.random() * 4);
  ventas.unshift({ producto, cliente, cantidad, pagado: false });
  renderVentas();
});

renderVentas();

// ---------- Gráfico de ventas (Semana / Mes) ----------
const datos = {
  semana: {
    labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    values: [24000, 31500, 18000, 42000, 56500, 71000, 0],
  },
  mes: (() => {
    const values = [];
    const labels = [];
    for (let i = 0; i < 30; i++) {
      const base = 15000 + Math.sin(i / 3) * 9000 + (i % 7 >= 4 ? 22000 : 0);
      values.push(i % 9 === 8 ? 0 : Math.round(base / 500) * 500);
      labels.push((i + 1) % 5 === 1 ? String(i + 1) : "");
    }
    return { labels, values };
  })(),
};

const ranking = {
  semana: [
    ["Alfajores de maicena", 48],
    ["Docena de medialunas", 21],
    ["Torta de chocolate", 12],
    ["Budín de limón", 9],
    ["Pastafrola", 6],
  ],
  mes: [
    ["Alfajores de maicena", 186],
    ["Docena de medialunas", 94],
    ["Budín de limón", 51],
    ["Torta de chocolate", 43],
    ["Pastafrola", 27],
  ],
};

const chartY = document.getElementById("chartY");
const chartBars = document.getElementById("chartBars");
const chartLabels = document.getElementById("chartLabels");
const rankingEl = document.getElementById("ranking");

function renderChart(periodo) {
  const { labels, values } = datos[periodo];
  const max = Math.max(...values.filter((v) => v > 0), 1000);

  chartY.innerHTML = [1, 0.75, 0.5, 0.25, 0]
    .map((s) => `<span>${formatLabel(Math.round(max * s))}</span>`)
    .join("");

  chartBars.innerHTML = values
    .map((v) =>
      v > 0
        ? `<div class="chart__bar" data-h="${(v / max) * 100}" data-tip="$${formatMonto(v)}"></div>`
        : `<div class="chart__bar is-empty"></div>`
    )
    .join("");

  chartLabels.innerHTML = labels.map((l) => `<span>${l}</span>`).join("");

  // Doble rAF para que la transición de altura se dispare
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      chartBars.querySelectorAll("[data-h]").forEach((bar) => {
        bar.style.height = `${bar.dataset.h}%`;
      });
    })
  );

  const top = ranking[periodo];
  const maxRank = top[0][1];
  rankingEl.innerHTML = top
    .map(
      ([nombre, unidades], i) => `
      <li>
        <span class="ranking__pos">${i + 1}</span>
        <div>
          ${nombre}
          <div class="ranking__bar"><i data-w="${(unidades / maxRank) * 100}"></i></div>
        </div>
        <span class="ranking__val">${unidades}</span>
      </li>`
    )
    .join("");

  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      rankingEl.querySelectorAll("[data-w]").forEach((b) => {
        b.style.width = `${b.dataset.w}%`;
      });
    })
  );
}

document.querySelectorAll(".segmented button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".segmented button").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderChart(btn.dataset.periodo);
  });
});

// El gráfico se anima recién cuando entra en pantalla
const chartCard = document.querySelector(".chart-card");
let chartRendered = false;

// ---------- Reveal on scroll ----------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      if (entry.target === chartCard && !chartRendered) {
        chartRendered = true;
        renderChart("semana");
      }
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ---------- Footer ----------
document.getElementById("year").textContent = new Date().getFullYear();
