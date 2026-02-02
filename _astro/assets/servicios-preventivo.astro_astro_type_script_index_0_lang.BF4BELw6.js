import i from "./index.DURTWwV8.js";
document.addEventListener("DOMContentLoaded", function () {
  const e = document.getElementById("contactForm");
  e &&
    e.addEventListener("submit", function (o) {
      o.preventDefault();
      const r = e.querySelector(".submit-btn");
      if (!r) return;
      const n = r.innerHTML;
      ((r.innerHTML = "Enviando..."), (r.disabled = !0));
      try {
        const t = {
          nombre: e.querySelector('[name="nombre"]').value,
          email: e.querySelector('[name="email"]').value,
          telefono: e.querySelector('[name="telefono"]').value,
          servicio: e.querySelector('[name="servicio"]').value,
          status:
            e.querySelector('[name="status"]:checked')?.value ||
            "No especificado",
          mensaje:
            e.querySelector('[name="mensaje"]').value ||
            "Sin comentarios adicionales",
          time: new Date().toLocaleString("es-CL", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        (i.send("service_fzy350f", "template_xj4r7td", t, "Q5Qu6LefKc48raJFh"),
          alert(
            "¡Gracias por tu consulta! Nos pondremos en contacto contigo en menos de 24 horas.",
          ),
          e.reset(),
          e.querySelectorAll("input, select, textarea").forEach((a) => {
            a.style.borderColor = "rgba(202, 1, 1, 0.1)";
          }));
      } catch (t) {
        (console.error("Error al enviar el formulario:", t),
          alert(
            "Hubo un error al enviar el formulario. Por favor, intenta nuevamente.",
          ));
      } finally {
        ((r.innerHTML = n), (r.disabled = !1));
      }
    });
});
