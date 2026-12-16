(() => {
  const labels = {
    de: "Letztes Deployment",
    en: "Last deploy",
    es: "Último despliegue",
    fr: "Dernier déploiement",
    it: "Ultima pubblicazione",
    la: "Ultima publicatio",
    pl: "Ostatnie wdrożenie",
    pt: "Último deploy",
  };
  const deployedAt = document.querySelector('meta[name="smartrosary-deployed-at"]')?.content;
  const modified = new Date(deployedAt || document.lastModified);
  if (Number.isNaN(modified.getTime())) return;

  const footer = document.createElement("footer");
  footer.className = "deploy-footer";
  const labelElement = document.createElement("span");
  labelElement.className = "deploy-footer__label";
  const timeElement = document.createElement("time");
  timeElement.className = "deploy-footer__time";
  timeElement.dateTime = modified.toISOString();
  footer.insertAdjacentHTML('beforeend', '<span class="sr-project-links"><a href="https://drlechk.github.io/smartrosary/en.html">Smart Rosary</a><a href="https://drlechk.github.io/smartrosary/privacy-en.html">Privacy</a><a href="https://drlechk.github.io/smartrosary/about-en.html">About us</a></span>');
  footer.append(labelElement, timeElement);

  function getLanguage() {
    const selected = document.getElementById("howto-language-control")?.value;
    const language = selected || document.documentElement.lang || navigator.language || "en";
    return language.toLowerCase().split("-")[0];
  }

  function formatDate(language) {
    try {
      return new Intl.DateTimeFormat(language, {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZoneName: "short",
      }).format(modified);
    } catch {
      return modified.toLocaleString();
    }
  }

  function render() {
    const language = getLanguage();
    const label = labels[language] || labels.en;
    footer.title = `${label}: ${modified.toISOString()}`;
    labelElement.textContent = `${label}:`;
    timeElement.textContent = formatDate(language);
  }

  render();
  document.body.appendChild(footer);

  document.getElementById("howto-language-control")?.addEventListener("change", render);
  new MutationObserver(render).observe(document.documentElement, {
    attributeFilter: ["lang"],
    attributes: true,
  });
})();
