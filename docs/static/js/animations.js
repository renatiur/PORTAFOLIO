/**
 * Lightweight scroll-reveal animation (a dependency-free alternative to AOS).
 * Any element with a `data-aos` attribute fades/slides in once it enters the
 * viewport. Respects prefers-reduced-motion via CSS (see style.css).
 */
(function () {
  const animatedElements = document.querySelectorAll("[data-aos]");
  if (!animatedElements.length) return;

  if (!("IntersectionObserver" in window)) {
    animatedElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = el.getAttribute("data-aos-delay");
        el.style.transitionDelay = delay ? `${delay}ms` : "0ms";
        el.classList.add("is-visible");
        observer.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  animatedElements.forEach((el) => observer.observe(el));
})();
