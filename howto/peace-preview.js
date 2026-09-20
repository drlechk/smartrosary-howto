(() => {
  const totalBeads = 22;

  function prayerText(mysteries, activeBead) {
    if (activeBead <= 0 || activeBead > totalBeads) return "";
    if (activeBead === 1) return mysteries.m06 ?? "Creed";
    const group = Math.floor((activeBead - 2) / 3) + 1;
    const prayer = (activeBead - 2) % 3 + 1;
    const lines = (mysteries.m56 ?? "").split("\n");
    return [
      lines[group <= 3 ? 0 : group <= 6 ? 1 : 2],
      mysteries[`m${prayer}6`],
      activeBead === totalBeads ? lines[3] : "",
    ].filter(Boolean).join(" - ");
  }

  function renderBeads(container, activeBead = 0) {
    container.replaceChildren();
    for (let index = 0; index < totalBeads; index++) {
      const size = index === 0 ? 10 : 8;
      const group = Math.floor((index - 1) / 3);
      const within = (index - 1) % 3;
      const angle = (90 + 360 / 14 - 13 + group * 360 / 7 + within * 13) * Math.PI / 180;
      const x = index === 0 ? 120 : 120 + 103 * Math.cos(angle);
      const y = index === 0 ? 120 + (103 + 54) / 2 : 120 + 103 * Math.sin(angle);
      const bead = document.createElement("span");
      bead.className = `bead bead--${index === 0 ? "red" : "blue"}`;
      bead.dataset.bead = String(index + 1);
      bead.classList.toggle("bead--active", index < activeBead);
      bead.classList.toggle("bead--current", index + 1 === activeBead);
      bead.style.left = `${(x - size / 2) / 240 * 100}%`;
      bead.style.top = `${(y - size / 2) / 240 * 100}%`;
      bead.style.width = bead.style.height = `${size / 240 * 100}%`;
      container.appendChild(bead);
    }
  }

  window.SmartRosaryPeacePreview = { totalBeads, prayerText, renderBeads };
})();
