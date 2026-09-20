(() => {
  function render(element, setIndex, rawTitle, genericTitle, peaceTitle) {
    if (!element) return;
    const generic = String(genericTitle ?? "").replace(/[\r\n]/g, " ").trim();
    const lines = String(rawTitle ?? "").replace(/\r/g, "\n").split("\n")
      .map(line => line.trim()).filter(Boolean);
    const shortTitle = lines.filter(line => line !== generic).join(" ") || lines.join(" ");
    element.textContent = setIndex === 6 ? (peaceTitle || shortTitle) : shortTitle;
    element.dataset.mysterySet = String(setIndex);
    element.style.fontSize = "";
    // Keep long translations on one line inside the device's badge width.
    if (element.clientWidth > 0 && element.scrollWidth > element.clientWidth) {
      const style = getComputedStyle(element);
      const padding = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
      const scale = (element.clientWidth - padding) / (element.scrollWidth - padding);
      element.style.fontSize = `calc(var(--screen-size) * ${16 * scale * 0.98} / 240)`;
    }
  }

  window.SmartRosaryMysteryTitle = { render };
})();
