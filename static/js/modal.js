/**
 * Elegant modal for certification details, built from the JSON embedded
 * in index.html (#certificationsData) — no extra network request needed.
 */
(function () {
  const certCards = document.querySelectorAll("[data-cert-index]");
  if (!certCards.length) return;

  const dataScript = document.getElementById("certificationsData");
  let certifications = [];
  try {
    certifications = dataScript ? JSON.parse(dataScript.textContent) : [];
  } catch (error) {
    certifications = [];
  }

  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.innerHTML = `
    <div class="modal" role="document">
      <button type="button" class="modal__close" aria-label="Cerrar"><i class="fa-solid fa-xmark"></i></button>
      <div class="modal__image" id="modalImage"></div>
      <h3 class="modal__title" id="modalTitle"></h3>
      <p class="modal__meta" id="modalMeta"></p>
      <p class="modal__description" id="modalDescription"></p>
      <a href="#" target="_blank" rel="noopener noreferrer" class="btn btn--primary modal__link" id="modalLink" hidden>
        Ver credencial <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>
    </div>
  `;
  document.body.appendChild(overlay);

  const modalImage = overlay.querySelector("#modalImage");
  const modalTitle = overlay.querySelector("#modalTitle");
  const modalMeta = overlay.querySelector("#modalMeta");
  const modalDescription = overlay.querySelector("#modalDescription");
  const modalLink = overlay.querySelector("#modalLink");
  const closeButton = overlay.querySelector(".modal__close");
  let lastFocusedElement = null;

  function openModal(cert) {
    modalImage.innerHTML = cert.image
      ? `<img src="/static/img/certificates/${cert.image}" alt="Certificado: ${cert.name}">`
      : "";
    modalImage.hidden = !cert.image;
    modalTitle.textContent = cert.name || "";
    modalMeta.textContent = [cert.institution, cert.date].filter(Boolean).join(" · ");
    modalDescription.textContent = cert.description || "";
    modalDescription.hidden = !cert.description;

    if (cert.link) {
      modalLink.href = cert.link;
      modalLink.hidden = false;
    } else {
      modalLink.hidden = true;
    }

    lastFocusedElement = document.activeElement;
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  function closeModal() {
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
    lastFocusedElement?.focus();
  }

  certCards.forEach((card) => {
    card.addEventListener("click", () => {
      const index = Number(card.getAttribute("data-cert-index"));
      const cert = certifications[index];
      if (cert) openModal(cert);
    });
  });

  closeButton.addEventListener("click", closeModal);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("is-open")) closeModal();
  });
})();
