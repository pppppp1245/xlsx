ExcelMaster.initHome = () => {
  ExcelMaster.recent.add("index.html", "홈");

  if (typeof SplitType !== "undefined") {
    const titleEl = document.querySelector(".hero__title");
    if (titleEl) {
      new SplitType(titleEl, { types: "lines,words", tagName: "span" });
      gsap.from(".hero__title .word", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "power3.out",
      });
    }
  }

  gsap.from(".hero__subtitle", { y: 20, opacity: 0, duration: 0.8, delay: 0.4 });
  gsap.from(".hero__actions .btn", { y: 20, opacity: 0, duration: 0.6, stagger: 0.1, delay: 0.6 });
  gsap.from(".hero__preview-card", { x: 60, opacity: 0, duration: 1, delay: 0.5, ease: "power2.out" });

  gsap.to(".hero__bg-shape--1", {
    y: -80,
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
  });
  gsap.to(".hero__bg-shape--2", {
    y: 60,
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
  });
  gsap.to(".hero__grid", {
    y: 100,
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
  });

  const counters = [
    { id: "counter-shortcuts", end: 30, suffix: "+" },
    { id: "counter-functions", end: 20, suffix: "+" },
    { id: "counter-examples", end: 100, suffix: "+" },
    { id: "counter-hours", end: 5, suffix: "시간" },
  ];

  counters.forEach(({ id, end, suffix }) => {
    const el = document.getElementById(id);
    if (!el || typeof countUp === "undefined") return;
    ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        const counter = new countUp.CountUp(el, end, {
          duration: 2.5,
          suffix,
          separator: ",",
        });
        if (!counter.error) counter.start();
      },
    });
  });

  const roadmapSteps = document.querySelectorAll(".roadmap__step");
  const roadmapProgress = document.querySelector(".roadmap__progress");

  ScrollTrigger.create({
    trigger: ".roadmap",
    start: "top 70%",
    end: "bottom 30%",
    onUpdate: (self) => {
      const progress = self.progress;
      if (roadmapProgress) roadmapProgress.style.width = `${progress * 100}%`;
      roadmapSteps.forEach((step, i) => {
        const threshold = (i + 0.5) / roadmapSteps.length;
        step.classList.toggle("is-active", progress >= threshold - 0.15);
      });
    },
  });

  roadmapSteps.forEach((step) => {
    step.addEventListener("click", () => {
      const href = step.dataset.href;
      if (href) window.location.href = href;
    });
  });

  gsap.utils.toArray(".feature-card, .card").forEach((card) => {
    gsap.from(card, {
      y: 40,
      opacity: 0,
      duration: 0.7,
      scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none none" },
    });
  });
};
