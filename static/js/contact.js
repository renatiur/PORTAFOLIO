/**
 * Client-side validation + submission for the contact form.
 * Posts to /api/contact, which validates again server-side and is the
 * integration point for a future SMTP/email API (see app.py).
 */
(function () {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const fields = {
    name: { input: document.getElementById("contactName"), error: document.getElementById("contactNameError") },
    email: { input: document.getElementById("contactEmail"), error: document.getElementById("contactEmailError") },
    subject: { input: document.getElementById("contactSubject"), error: document.getElementById("contactSubjectError") },
    message: { input: document.getElementById("contactMessage"), error: document.getElementById("contactMessageError") },
  };

  const validators = {
    name: (value) => (value.trim().length >= 2 ? "" : "Ingresa tu nombre completo."),
    email: (value) => (EMAIL_PATTERN.test(value.trim()) ? "" : "Ingresa un correo electrónico válido."),
    subject: (value) => (value.trim().length >= 3 ? "" : "Ingresa un asunto para tu mensaje."),
    message: (value) => (value.trim().length >= 10 ? "" : "Tu mensaje debe tener al menos 10 caracteres."),
  };

  function setFieldError(fieldName, errorMessage) {
    const { input, error } = fields[fieldName];
    const group = input.closest(".form-group");
    group.classList.toggle("has-error", Boolean(errorMessage));
    error.textContent = errorMessage;
  }

  function validateField(fieldName) {
    const value = fields[fieldName].input.value;
    const errorMessage = validators[fieldName](value);
    setFieldError(fieldName, errorMessage);
    return !errorMessage;
  }

  Object.keys(fields).forEach((fieldName) => {
    fields[fieldName].input.addEventListener("blur", () => validateField(fieldName));
    fields[fieldName].input.addEventListener("input", () => {
      if (fields[fieldName].input.closest(".form-group").classList.contains("has-error")) {
        validateField(fieldName);
      }
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const isValid = Object.keys(fields)
      .map(validateField)
      .every(Boolean);

    if (!isValid) {
      window.PortfolioUtils?.showToast("Revisa los campos marcados en rojo.", "error");
      return;
    }

    const submitButton = form.querySelector("button[type='submit']");
    submitButton.disabled = true;

    const payload = {
      name: fields.name.input.value.trim(),
      email: fields.email.input.value.trim(),
      subject: fields.subject.input.value.trim(),
      message: fields.message.input.value.trim(),
    };

    try {
      const response = await fetch("api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (response.ok && result.success) {
        window.PortfolioUtils?.showToast(result.message, "success");
        form.reset();
      } else if (result.errors) {
        Object.entries(result.errors).forEach(([fieldName, message]) => setFieldError(fieldName, message));
        window.PortfolioUtils?.showToast("Revisa los campos marcados en rojo.", "error");
      } else {
        window.PortfolioUtils?.showToast("No se pudo enviar el mensaje. Intenta de nuevo.", "error");
      }
    } catch (error) {
      // Sin backend (p. ej. GitHub Pages): abre el cliente de correo con el mensaje prellenado.
      const mailLink = document.querySelector(".contact__links a[href^='mailto:']");
      if (mailLink) {
        const params = `subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(`${payload.message}\n\n— ${payload.name} (${payload.email})`)}`;
        window.PortfolioUtils?.showToast("Abriendo tu cliente de correo para enviar el mensaje.", "success");
        window.location.href = `${mailLink.getAttribute("href")}?${params}`;
      } else {
        window.PortfolioUtils?.showToast("Error de conexión. Intenta más tarde.", "error");
      }
    } finally {
      submitButton.disabled = false;
    }
  });
})();
