/**
 * Client-side search + technology filter for the projects page.
 * Works directly on the server-rendered cards, so it degrades gracefully
 * if JavaScript is disabled (the full unfiltered list still renders).
 */
(function () {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const searchInput = document.getElementById("projectSearch");
  const techFilter = document.getElementById("techFilter");
  const noResultsMessage = document.getElementById("noResultsMessage");
  const cards = Array.from(grid.querySelectorAll(".project-card"));

  function applyFilters() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const selectedTech = techFilter?.value || "all";
    let visibleCount = 0;

    cards.forEach((card) => {
      const name = card.getAttribute("data-project-name") || "";
      const techs = card.getAttribute("data-project-tech") || "";

      const matchesSearch = !query || name.includes(query);
      const matchesTech = selectedTech === "all" || techs.includes(selectedTech);
      const isVisible = matchesSearch && matchesTech;

      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (noResultsMessage) noResultsMessage.hidden = visibleCount !== 0;
  }

  const debouncedFilter = window.PortfolioUtils
    ? window.PortfolioUtils.debounce(applyFilters, 150)
    : applyFilters;

  searchInput?.addEventListener("input", debouncedFilter);
  techFilter?.addEventListener("change", applyFilters);
})();
