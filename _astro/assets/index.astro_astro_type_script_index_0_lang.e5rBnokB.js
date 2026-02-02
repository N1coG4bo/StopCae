const x = "modulepreload",
  q = function (e) {
    return "/" + e;
  },
  S = {},
  A = function (t, n, o) {
    let s = Promise.resolve();
    if (n && n.length > 0) {
      let r = function (a) {
        return Promise.all(
          a.map((u) =>
            Promise.resolve(u).then(
              (m) => ({ status: "fulfilled", value: m }),
              (m) => ({ status: "rejected", reason: m }),
            ),
          ),
        );
      };
      document.getElementsByTagName("link");
      const c = document.querySelector("meta[property=csp-nonce]"),
        b = c?.nonce || c?.getAttribute("nonce");
      s = r(
        n.map((a) => {
          if (((a = q(a)), a in S)) return;
          S[a] = !0;
          const u = a.endsWith(".css"),
            m = u ? '[rel="stylesheet"]' : "";
          if (document.querySelector(`link[href="${a}"]${m}`)) return;
          const d = document.createElement("link");
          if (
            ((d.rel = u ? "stylesheet" : x),
            u || (d.as = "script"),
            (d.crossOrigin = ""),
            (d.href = a),
            b && d.setAttribute("nonce", b),
            document.head.appendChild(d),
            u)
          )
            return new Promise((w, T) => {
              (d.addEventListener("load", w),
                d.addEventListener("error", () =>
                  T(new Error(`Unable to preload CSS for ${a}`)),
                ));
            });
        }),
      );
    }
    function l(r) {
      const c = new Event("vite:preloadError", { cancelable: !0 });
      if (((c.payload = r), window.dispatchEvent(c), !c.defaultPrevented))
        throw r;
    }
    return s.then((r) => {
      for (const c of r || []) c.status === "rejected" && l(c.reason);
      return t().catch(l);
    });
  };
document.addEventListener("DOMContentLoaded", () => {
  const e =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );
  function t() {
    const o = document.querySelectorAll(".slide-image"),
      s = window.innerWidth >= 1024;
    o.forEach((l) => {
      const r = l;
      s
        ? (r.src = r.getAttribute("data-desktop-src") || r.src)
        : (r.src = r.getAttribute("data-mobile-src") || r.src);
    });
  }
  t();
  let n;
  (window.addEventListener("resize", () => {
    (clearTimeout(n), (n = setTimeout(t, 250)));
  }),
    e &&
      (document.body.classList.add("real-mobile-device"),
      document
        .querySelectorAll(".title-line, .animate-on-scroll")
        .forEach((s) => {
          ((s.style.display = "none"),
            setTimeout(() => {
              ((s.style.display = ""), s.classList.add("mobile-animated"));
            }, 10));
        })));
});
const f = document.querySelectorAll(".slide"),
  L = document.querySelectorAll(".indicator"),
  y = document.querySelector(".prev-btn"),
  p = document.querySelector(".next-btn");
let v = 0;
function E(e) {
  (f.forEach((t) => t.classList.remove("active")),
    L.forEach((t) => t.classList.remove("active")),
    f[e].classList.add("active"),
    L[e].classList.add("active"),
    (v = e));
}
function h() {
  const e = (v + 1) % f.length;
  E(e);
}
function P() {
  const e = v === 0 ? f.length - 1 : v - 1;
  E(e);
}
y && y.addEventListener("click", P);
p && p.addEventListener("click", h);
E(0);
const k = setInterval(h, 5e3),
  I = [y, p];
I.forEach((e) => {
  e &&
    (e.addEventListener("mouseenter", () => clearInterval(k)),
    e.addEventListener("mouseleave", () => setInterval(h, 5e3)));
});
const g = document.getElementById("scroll-to-form");
g &&
  g.addEventListener("click", (e) => {
    e.preventDefault();
    const t = document.getElementById("contacto-form");
    if (t) {
      const n = t.offsetTop;
      window.scrollTo(0, n);
    }
  });
const i = document.getElementById("stopForm");
i &&
  i.addEventListener("submit", async (e) => {
    e.preventDefault();
    const t = i.querySelector(".submit-button");
    if (!t) return;
    const n = t.innerHTML;
    ((t.innerHTML =
      'Enviando... <img src="/stop.png" alt="Logo" class="stop-logo" />'),
      (t.disabled = !0));
    try {
      const [o] = await Promise.all([
          A(() => import("./index.DURTWwV8.js"), []),
        ]),
        s = {
          nombre: i.querySelector('[name="nombre"]')?.value ?? "",
          email: i.querySelector('[name="correo"]')?.value ?? "",
          telefono: i.querySelector('[name="telefono"]')?.value ?? "",
          servicio:
            i.querySelector('[name="servicio"]')?.value ?? "plan-excepcion",
          status:
            i.querySelector('[name="status"]:checked')?.value ||
            "No especificado",
          mensaje:
            i.querySelector('[name="comentario"]')?.value ||
            "Consulta desde Hero Slider - Plan Excepción",
          time: new Date().toLocaleString("es-CL", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
      (o.default.send(
        "service_fzy350f",
        "template_xj4r7td",
        s,
        "Q5Qu6LefKc48raJFh",
      ),
        alert(
          "¡Gracias por tu consulta! Nos pondremos en contacto contigo en menos de 24 horas para ayudarte con tu Plan Excepción.",
        ),
        i.reset(),
        i.querySelectorAll("input, textarea").forEach((l) => {
          (l instanceof HTMLInputElement || l instanceof HTMLTextAreaElement) &&
            (l.style.borderColor = "rgba(202, 1, 1, 0.1)");
        }));
    } catch (o) {
      (console.error("Error al enviar el formulario:", o),
        alert(
          "Hubo un error al enviar el formulario. Por favor, intenta nuevamente.",
        ));
    } finally {
      ((t.innerHTML = n), (t.disabled = !1));
    }
  });
if ("ontouchstart" in window) {
  document.querySelectorAll("input, textarea").forEach((o) => {
    (o instanceof HTMLInputElement || o instanceof HTMLTextAreaElement) &&
      o.addEventListener("focus", () => {
        o.style.fontSize !== "16px" && (o.style.fontSize = "16px");
      });
  });
  const t = document.querySelector('meta[name="viewport"]');
  (t &&
    t.setAttribute(
      "content",
      "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no",
    ),
    (document.body.style.touchAction = "manipulation"));
  const n = document.createElement("style");
  ((n.textContent = `
            @media (max-width: 768px) {
                * {
                    -webkit-backface-visibility: hidden;
                    backface-visibility: hidden;
                }
            }
        `),
    document.head.appendChild(n));
}
