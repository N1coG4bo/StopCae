document.addEventListener("DOMContentLoaded", () => {
  const d = document.getElementById("menu-toggle"),
    r = document.getElementById("nav-menu");
  d &&
    r &&
    (d.addEventListener("click", () => {
      r.classList.toggle("active");
      const o = d.querySelector("i");
      o &&
        (r.classList.contains("active")
          ? (o.classList.remove("fa-bars"), o.classList.add("fa-times"))
          : (o.classList.remove("fa-times"), o.classList.add("fa-bars")));
    }),
    r.querySelectorAll("a").forEach((o) => {
      o.addEventListener("click", () => {
        r.classList.remove("active");
        const t = d.querySelector("i");
        t && (t.classList.remove("fa-times"), t.classList.add("fa-bars"));
      });
    }));
  const n = document.querySelector(".dropdown-container"),
    l = document.querySelector(".dropdown-toggle");
  if (n && l) {
    let e = !1;
    (n.addEventListener("mouseenter", () => {
      window.innerWidth > 768 && !e && n.classList.add("active");
    }),
      n.addEventListener("mouseleave", () => {
        window.innerWidth > 768 && !e && n.classList.remove("active");
      }),
      l.addEventListener("touchstart", (t) => {
        if (
          ((e = !0),
          t.preventDefault(),
          t.stopPropagation(),
          n.classList.toggle("active"),
          window.innerWidth <= 768)
        ) {
          const s = document.getElementById("nav-menu");
          s &&
            (s.classList.add("active"),
            n.classList.contains("active")
              ? s.classList.add("dropdown-expanded")
              : s.classList.remove("dropdown-expanded"));
        }
        setTimeout(() => {
          e = !1;
        }, 300);
      }),
      l.addEventListener("click", (t) => {
        if (
          (t.preventDefault(),
          t.stopPropagation(),
          !e && (n.classList.toggle("active"), window.innerWidth <= 768))
        ) {
          const s = document.getElementById("nav-menu");
          s &&
            (s.classList.add("active"),
            n.classList.contains("active")
              ? s.classList.add("dropdown-expanded")
              : s.classList.remove("dropdown-expanded"));
        }
      }),
      document.addEventListener("click", (t) => {
        if (!n.contains(t.target) && n.classList.contains("active")) {
          n.classList.remove("active");
          const s = document.getElementById("nav-menu");
          s && s.classList.remove("dropdown-expanded");
        }
      }),
      document.addEventListener("touchstart", (t) => {
        if (!n.contains(t.target) && n.classList.contains("active")) {
          n.classList.remove("active");
          const s = document.getElementById("nav-menu");
          s && s.classList.remove("dropdown-expanded");
        }
      }),
      n.querySelectorAll(".dropdown-link").forEach((t) => {
        t.addEventListener("click", () => {
          n.classList.remove("active");
          const s = document.getElementById("nav-menu");
          if (
            (s && s.classList.remove("dropdown-expanded"),
            window.innerWidth <= 768)
          ) {
            const a = document.getElementById("menu-toggle");
            if ((s && s.classList.remove("active"), a)) {
              const c = a.querySelector("i");
              c && (c.classList.remove("fa-times"), c.classList.add("fa-bars"));
            }
          }
        });
      }),
      window.addEventListener("resize", () => {
        window.innerWidth > 768 && n.classList.remove("active");
      }),
      n.addEventListener("click", (t) => {
        t.stopPropagation();
      }));
  }
  const u = document.querySelectorAll(".nav-link");
  function v() {
    const e = window.location.pathname;
    let o = "inicio";
    (e === "/"
      ? (o = "inicio")
      : e.startsWith("/servicios") ||
          e.startsWith("/serviciosanticipado") ||
          e.startsWith("/serviciosaccionlegal")
        ? (o = "servicios")
        : e.startsWith("/quienes-somos")
          ? (o = "quienes-somos")
          : e.startsWith("/faq")
            ? (o = "faq")
            : e.startsWith("/trabaja-con-nosotros") &&
              (o = "trabaja-con-nosotros"),
      u.forEach((t) => {
        (t.classList.remove("active"),
          t.getAttribute("data-section") === o && t.classList.add("active"));
      }));
  }
  function m() {
    const e = document.querySelector("header");
    e &&
      (window.scrollY > 100
        ? e.classList.add("scrolled")
        : e.classList.remove("scrolled"));
  }
  function L(e) {
    const o = document.querySelector(`#${e}`);
    if (o) {
      const t = o.offsetTop;
      window.scrollTo({ top: t, behavior: "smooth" });
    }
  }
  let f = 0,
    g;
  function p() {
    const e = window.scrollY,
      o = e > f ? "down" : "up",
      t = Math.abs(e - f);
    (t > 30 &&
      (clearTimeout(g),
      (g = setTimeout(() => {
        const s = document.querySelectorAll("section[id]"),
          a = e + 50;
        let c = null;
        if (o === "down") {
          for (let i = 0; i < s.length; i++)
            if (s[i].offsetTop > a) {
              c = s[i];
              break;
            }
        } else
          for (let i = s.length - 1; i >= 0; i--)
            if (s[i].offsetTop < a) {
              c = s[i];
              break;
            }
        if (c && t > 50) {
          const i = c.getAttribute("id");
          L(i);
        }
      }, 100))),
      (f = e));
  }
  function w() {
    const e = document.querySelectorAll(".scroll-dot"),
      o = window.scrollY + 100;
    e.forEach((t) => {
      const s = t.getAttribute("data-section"),
        a = document.querySelector(`#${s}`);
      if (a) {
        const c = a.offsetTop,
          i = c + a.offsetHeight;
        o >= c && o < i
          ? t.classList.add("active")
          : t.classList.remove("active");
      }
    });
  }
  (document.addEventListener("click", (e) => {
    if (e.target.classList.contains("scroll-dot")) {
      const o = e.target.getAttribute("data-section");
      L(o);
    }
  }),
    window.addEventListener("scroll", () => {
      (m(), p(), w());
    }),
    window.addEventListener("popstate", () => {
      v();
    }),
    v(),
    m(),
    w(),
    u.forEach((e) => {
      e.addEventListener("click", () => {
        (u.forEach((o) => o.classList.remove("active")),
          e.classList.add("active"),
          setTimeout(() => {
            v();
          }, 100));
      });
    }));
});
