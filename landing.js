"use strict";

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const marketingNav = document.querySelector(".marketing-nav");

if (marketingNav) {
  const onScroll = () => {
    marketingNav.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  });
});

const revealTargets = document.querySelectorAll(".reveal, .feature-row");

const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 },
);

revealTargets.forEach((el, i) => {
  el.style.setProperty("--delay", `${(i % 4) * 0.08}s`);
  revealObserver.observe(el);
});

const mockupBalanceEl = document.getElementById("mockupBalance");
const mockupRowsEl = document.getElementById("mockupRows");

const demoMovements = [
  { type: "deposit", label: "Salary", value: 2400 },
  { type: "withdrawal", label: "Rent", value: -950 },
  { type: "deposit", label: "Refund", value: 68 },
  { type: "withdrawal", label: "Groceries", value: -74 },
  { type: "deposit", label: "Transfer in", value: 300 },
];

const eur = (value) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(
    value,
  );

const animateBalance = (from, to, duration = 900) => {
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = from + (to - from) * eased;
    if (mockupBalanceEl) mockupBalanceEl.textContent = eur(current);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

const renderMockupLoop = () => {
  if (!mockupRowsEl) return;
  let visible = [];
  let runningTotal = 1650;
  let i = 0;

  const tick = () => {
    const mov = demoMovements[i % demoMovements.length];
    const prevTotal = runningTotal;
    runningTotal += mov.value;

    visible.unshift(mov);
    if (visible.length > 4) visible.pop();

    mockupRowsEl.innerHTML = visible
      .map(
        (m, idx) => `
        <div class="mockup__row" style="animation-delay:${idx * 0.05}s">
          <span class="mockup__row-tag mockup__row-tag--${m.type}">${m.type}</span>
          <span>${m.label}</span>
          <span class="mockup__row-value">${m.value > 0 ? "+" : ""}${eur(
            m.value,
          )}</span>
        </div>`,
      )
      .join("");

    animateBalance(prevTotal, runningTotal);
    i++;
  };

  tick();
  if (!prefersReducedMotion) setInterval(tick, 2800);
};

renderMockupLoop();

const opTabs = document.querySelectorAll(".op-tab");
const opPanels = document.querySelectorAll(".op-panel");

opTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.op;

    opTabs.forEach((t) => t.classList.toggle("is-active", t === tab));
    opPanels.forEach((p) =>
      p.classList.toggle("is-active", p.dataset.op === target),
    );
  });
});

const testiSlides = document.querySelectorAll(".testi-slide");
const testiDots = document.querySelectorAll(".testi-dot");
const testiPrev = document.querySelector(".testi-btn--prev");
const testiNext = document.querySelector(".testi-btn--next");
let testiIndex = 0;
let testiTimer;

const goToSlide = (index) => {
  testiIndex = (index + testiSlides.length) % testiSlides.length;
  testiSlides.forEach((s, i) =>
    s.classList.toggle("is-active", i === testiIndex),
  );
  testiDots.forEach((d, i) =>
    d.classList.toggle("is-active", i === testiIndex),
  );
};

const restartAutoplay = () => {
  clearInterval(testiTimer);
  if (!prefersReducedMotion) {
    testiTimer = setInterval(() => goToSlide(testiIndex + 1), 6000);
  }
};

if (testiSlides.length) {
  goToSlide(0);
  restartAutoplay();

  testiPrev?.addEventListener("click", () => {
    goToSlide(testiIndex - 1);
    restartAutoplay();
  });
  testiNext?.addEventListener("click", () => {
    goToSlide(testiIndex + 1);
    restartAutoplay();
  });
  testiDots.forEach((dot, i) =>
    dot.addEventListener("click", () => {
      goToSlide(i);
      restartAutoplay();
    }),
  );
}
const hero = document.querySelector(".hero");
if (
  hero &&
  !prefersReducedMotion &&
  window.matchMedia("(hover: hover)").matches
) {
  const blobs = hero.querySelectorAll(".hero__blob");
  hero.addEventListener("mousemove", (e) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 2;
    const y = (e.clientY / innerHeight - 0.5) * 2;
    blobs.forEach((blob, i) => {
      const strength = (i + 1) * 10;
      blob.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });
  });
}
