const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

function setMenu(open) {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#siteNav");
  if (!toggle || !nav) return;
  const mobile = window.matchMedia("(max-width: 800px)").matches;
  const expanded = mobile && open;

  toggle.setAttribute("aria-expanded", String(expanded));
  toggle.setAttribute("aria-label", expanded ? "Close navigation" : "Open navigation");
  nav.classList.toggle("is-open", expanded);
  nav.inert = mobile && !expanded;
  document.body.classList.toggle("menu-open", expanded);
}

function initNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#siteNav");
  if (!toggle || !nav) return;

  setMenu(false);
  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
  window.matchMedia("(min-width: 801px)").addEventListener("change", () => setMenu(false));
}

function initReveals() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reducedMotion.matches) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      activeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });

  items.forEach((item) => observer.observe(item));
}

function initNameReveal() {
  document.querySelectorAll("[data-stagger]").forEach((line) => {
    const text = line.textContent.trim();
    line.replaceChildren(...Array.from(text, (character, index) => {
      const letter = document.createElement("span");
      letter.className = character === " " ? "letter letter-space" : "letter";
      letter.style.setProperty("--letter-index", String(index));
      letter.setAttribute("aria-hidden", "true");
      letter.textContent = character === " " ? "\u00a0" : character;
      return letter;
    }));
  });
}

function renderProjects() {
  const track = document.querySelector("#projectTrack");
  const pagination = document.querySelector("#projectPagination");
  const projects = typeof portfolioData !== "undefined" ? portfolioData.projects : null;
  if (!track || !pagination || !Array.isArray(projects) || !projects.length) return;
  const cards = Array.from(track.querySelectorAll(".project-card"));
  if (cards.length !== projects.length || cards.some((card, index) => card.id !== projects[index].id)) {
    console.error("Project markup and portfolioData are out of sync.");
    return;
  }

  pagination.innerHTML = projects.map((project, index) => `
    <button type="button" data-project-index="${index}" aria-label="Show ${project.name}" aria-pressed="${index === 0}">
      <span>${String(index + 1).padStart(2, "0")}</span>
    </button>
  `).join("");

  const buttons = Array.from(pagination.querySelectorAll("button"));
  const counter = document.querySelector("#projectCounter");
  let currentIndex = 0;
  let scrollFrame = 0;
  let snapRestoreTimer = 0;
  let isProgrammaticScroll = false;

  function restoreScrollSnap() {
    if (snapRestoreTimer) window.clearTimeout(snapRestoreTimer);
    snapRestoreTimer = 0;
    isProgrammaticScroll = false;
    track.style.scrollSnapType = "";
    track.removeEventListener("scrollend", restoreScrollSnap);
  }

  function setCurrent(index) {
    currentIndex = (index + projects.length) % projects.length;
    cards.forEach((card, cardIndex) => {
      const active = cardIndex === currentIndex;
      card.classList.toggle("is-current", active);
      if (active) card.setAttribute("aria-current", "true");
      else card.removeAttribute("aria-current");
    });
    buttons.forEach((button, buttonIndex) => {
      button.setAttribute("aria-pressed", String(buttonIndex === currentIndex));
    });
    if (counter) {
      counter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
    }
  }

  function goTo(index) {
    const nextIndex = (index + projects.length) % projects.length;
    const card = cards[nextIndex];
    const trackBounds = track.getBoundingClientRect();
    const cardBounds = card.getBoundingClientRect();
    const centeredOffset = cardBounds.left + cardBounds.width / 2 - (trackBounds.left + track.clientWidth / 2);
    restoreScrollSnap();
    isProgrammaticScroll = true;
    track.style.scrollSnapType = "none";
    track.scrollBy({ left: centeredOffset, behavior: reducedMotion.matches ? "auto" : "smooth" });
    if (reducedMotion.matches) {
      restoreScrollSnap();
    } else {
      track.addEventListener("scrollend", restoreScrollSnap, { once: true });
      snapRestoreTimer = window.setTimeout(restoreScrollSnap, 2000);
    }
    setCurrent(nextIndex);
  }

  buttons.forEach((button, index) => button.addEventListener("click", () => goTo(index)));
  document.querySelector("#projectPrevious")?.addEventListener("click", () => goTo(currentIndex - 1));
  document.querySelector("#projectNext")?.addEventListener("click", () => goTo(currentIndex + 1));
  setCurrent(0);

  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(currentIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(currentIndex - 1);
    }
  });

  track.addEventListener("scroll", () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      if (isProgrammaticScroll) {
        scrollFrame = 0;
        return;
      }
      const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
      let nearestIndex = 0;
      let nearestDistance = Infinity;
      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - trackCenter);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });
      setCurrent(nearestIndex);
      scrollFrame = 0;
    });
  }, { passive: true });
}

function initScrollMotion() {
  const progress = document.querySelector(".scroll-progress");
  const heroImage = document.querySelector(".hero-image");
  const heroTitle = document.querySelector(".hero-title-wrap");
  let frame = 0;

  function update() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;
    if (heroImage && !reducedMotion.matches) {
      heroImage.style.setProperty("--hero-shift", `${Math.max(window.scrollY * -0.045, -54)}px`);
      heroTitle?.style.setProperty("--title-shift", `${Math.min(window.scrollY * 0.025, 30)}px`);
    }
    frame = 0;
  }

  window.addEventListener("scroll", () => {
    if (frame) return;
    frame = requestAnimationFrame(update);
  }, { passive: true });
  update();
}

function initPointerMotion() {
  if (!finePointer.matches || reducedMotion.matches) return;

  const cursor = document.querySelector(".cursor-aura");
  const hero = document.querySelector(".hero");
  const heroImage = document.querySelector(".hero-image");
  const heroTitle = document.querySelector(".hero-title-wrap");
  if (cursor) document.body.classList.add("has-pointer");

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    if (cursor) cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
    if (hero && heroImage && event.clientY < hero.offsetHeight) {
      const horizontalOffset = ((event.clientX / window.innerWidth) - .5) * -8;
      heroImage.style.setProperty("--pointer-x", `${horizontalOffset}px`);
      heroTitle?.style.setProperty("--pointer-title-x", `${horizontalOffset * -.35}px`);
    }
    document.body.classList.toggle("pointer-hover", Boolean(event.target.closest("a, button")));
  }, { passive: true });

  document.addEventListener("pointerout", (event) => {
    if (!event.relatedTarget) document.body.classList.remove("has-pointer", "pointer-hover");
  });
  window.addEventListener("blur", () => document.body.classList.remove("has-pointer", "pointer-hover"));
}

function init() {
  initNavigation();
  initNameReveal();
  initReveals();
  renderProjects();
  initScrollMotion();
  initPointerMotion();

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
