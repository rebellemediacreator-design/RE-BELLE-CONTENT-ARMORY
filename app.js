(() => {
  const storeKey = (k) => `rebelle_armory_${k}`;

  // Save text inputs/areas
  document.querySelectorAll("[data-store]").forEach((el) => {
    const k = el.getAttribute("data-store");
    const saved = localStorage.getItem(storeKey(k));
    if (saved !== null) el.value = saved;

    el.addEventListener("input", () => {
      localStorage.setItem(storeKey(k), el.value);
    });
  });

  // Print
  const btnPrint = document.getElementById("btnPrint");
  if (btnPrint) btnPrint.addEventListener("click", () => window.print());
})();