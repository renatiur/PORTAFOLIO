/**
 * Navbar scroll state, mobile menu, active-section highlighting,
 * scroll progress bar and back-to-top button.
 */
(function () {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  const progressBar = document.getElementById("scrollProgressBar");
  const backToTop = document.getElementById("backToTop");
  const sectionLinks = document.querySelectorAll("[data-section-link]");

  function closeMobileNav() {
    mobileNav?.classList.remove("is-open");
    navToggle?.classList.remove("is-active");
    navToggle?.setAttribute("aria-expanded", "false");
    mobileNav?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function toggleMobileNav() {
    const isOpen = mobileNav?.classList.toggle("is-open");
    navToggle?.classList.toggle("is-active", isOpen);
    navToggle?.setAttribute("aria-expanded", String(Boolean(isOpen)));
    mobileNav?.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  navToggle?.addEventListener("click", toggleMobileNav);
  mobileNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMobileNav));

  function updateOnScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    navbar?.classList.toggle("is-scrolled", scrollTop > 8);

    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;
    }

    backToTop?.classList.toggle("is-visible", scrollTop > 480);
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Highlights the nav link matching the section currently in view.
  const sections = Array.from(sectionLinks)
    .map((link) => link.getAttribute("data-section-link"))
    .filter((id, index, all) => all.indexOf(id) === index)
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          sectionLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("data-section-link") === activeId);
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }
})();
