(() => {
  const toggle = document.querySelector("[data-language-toggle]");
  if (!toggle) return;

  const translations = document.querySelectorAll("[data-zh][data-en]");
  let language = localStorage.getItem("campus-wheel-language") || "zh";

  const applyLanguage = () => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    translations.forEach((element) => {
      element.innerHTML = element.dataset[language];
    });
    document.querySelectorAll("img[alt]").forEach((image) => {
      const translations = image.dataset;
      if (translations.altZh && translations.altEn) {
        image.alt = language === "zh" ? translations.altZh : translations.altEn;
      }
    });
    toggle.textContent = language === "zh" ? "EN" : "中文";
    toggle.setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换到中文");
  };

  toggle.addEventListener("click", () => {
    language = language === "zh" ? "en" : "zh";
    localStorage.setItem("campus-wheel-language", language);
    applyLanguage();
  });

  applyLanguage();
})();
