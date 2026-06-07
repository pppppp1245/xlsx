/**
 * Excel Master - Main Application Bootstrap
 */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  ExcelMaster.initTheme();
  ExcelMaster.initProgressBar();
  ExcelMaster.initSearch();
  ExcelMaster.initHeader();
  ExcelMaster.initAI?.();
  ExcelMaster.recent.updateUI();
  ExcelMaster.updateBookmarkList?.();

  if (typeof Lenis !== "undefined") {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger?.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  if (typeof AOS !== "undefined") {
    AOS.init({ duration: 800, once: true, offset: 80 });
  }

  const initMap = {
    home:         "initHome",
    beginner:     "initBeginner",
    intermediate: "initIntermediate",
    advanced:     "initAdvanced",
    practical:    "initPractical",
    shortcuts:    "initShortcuts",
  };

  const fn = initMap[page];
  if (fn && ExcelMaster[fn]) ExcelMaster[fn]();
});
