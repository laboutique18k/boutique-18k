// Animaciones ligadas al scroll, sin librerías externas.
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

// 1. Aparición de bloques al entrar en pantalla
const observador = new IntersectionObserver(
  (entradas) => {
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      entrada.target.classList.add("visible");
      observador.unobserve(entrada.target);
    }
  },
  { rootMargin: "0px 0px -8% 0px" },
);
document.querySelectorAll("[data-reveal]").forEach((el) => observador.observe(el));

// 2. Efectos continuos: cabecera y palabras
const cabecera = document.querySelector("[data-cabecera]");
const manifiestos = [...document.querySelectorAll("[data-palabras]")];

const limitar = (n) => Math.min(1, Math.max(0, n));

function pintar() {
  const alto = window.innerHeight;

  cabecera?.classList.toggle("solida", window.scrollY > 40);

  const quieto = sinMovimiento.matches;

  for (const bloque of manifiestos) {
    const caja = bloque.getBoundingClientRect();
    if (caja.top > alto || caja.bottom < 0) continue;
    const avance = limitar((alto * 0.85 - caja.top) / (caja.height + alto * 0.35));
    const palabras = bloque.querySelectorAll("span");
    palabras.forEach((palabra, i) => {
      palabra.style.opacity = quieto || avance * palabras.length > i ? "1" : "0.14";
    });
  }
}

let pendiente = false;
function pedirPintado() {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(() => {
    pendiente = false;
    pintar();
  });
}

window.addEventListener("scroll", pedirPintado, { passive: true });
window.addEventListener("resize", pedirPintado);
sinMovimiento.addEventListener("change", pedirPintado);
pintar();
