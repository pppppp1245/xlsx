/**
 * Shared page bootstrap
 */
ExcelMaster.loadPage = (activeId, pageScript) => {
  document.getElementById("app-header").innerHTML = ExcelMaster.renderHeader(activeId);
  document.getElementById("app-footer").innerHTML = ExcelMaster.renderFooter();
};

ExcelMaster.CORE_SCRIPTS = [
  "scripts/core/formula-engine.js",
  "scripts/core/virtual-excel-engine.js",
  "scripts/core/learning-module.js",
  "scripts/core/ai-assistant.js",
];

ExcelMaster.renderPageScripts = (base, pageScript) => {
  const libs = [
    "libs/gsap.min.js",
    "libs/ScrollTrigger.min.js",
    "libs/lenis.min.js",
    "libs/aos.js",
  ];
  const core = ExcelMaster.CORE_SCRIPTS.map((s) => `${base}/${s}`);
  const shared = [
    `${base}/scripts/utils.js`,
    `${base}/scripts/components/header.js`,
    `${base}/scripts/components/footer.js`,
    `${base}/scripts/components/keyboard-viz.js`,
    `${base}/scripts/main.js`,
  ];
  const page = pageScript ? [`${base}/scripts/pages/${pageScript}`] : [];
  return [...libs, ...core, ...shared, ...page]
    .map((src) => `<script src="${src}"></script>`)
    .join("\n");
};
