// ========================================
// Page Setup
// ========================================

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});


// ========================================
// Reveal Animations
// ========================================

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});


// ========================================
// Infinite Services Ticker
// ========================================

const tickerTrack = document.querySelector(".ticker-track");

if (tickerTrack) {
  const original = tickerTrack.innerHTML;

  tickerTrack.innerHTML = original.repeat(2);

  while (
    tickerTrack.scrollWidth <
    window.innerWidth * 3
  ) {
    tickerTrack.innerHTML += original;
  }

  let position = 0;
  let lastTime = 0;
  const speed = 72;

  function animateTicker(time) {
    const delta = lastTime
      ? Math.min((time - lastTime) / 1000, 0.05)
      : 0;

    lastTime = time;

    const width =
      tickerTrack.firstElementChild.getBoundingClientRect().width;

    position = (position + speed * delta) % width;

    tickerTrack.style.transform =
      `translateX(${-position}px)`;

    requestAnimationFrame(animateTicker);
  }

  requestAnimationFrame(animateTicker);
}


// ========================================
// Smooth Scroll & Active Navigation
// ========================================

const navLinks = document.querySelectorAll(".desktop-nav a");
const smoothLinks = document.querySelectorAll('a[href^="#"]:not(.footer-logo)');
const servicesSection = document.querySelector("#services");
const workSection = document.querySelector("#work");

let isClickScrolling = false;
let currentSection = "";

function setActive(section) {
  if (currentSection === section) return;

  currentSection = section;

  navLinks.forEach((link) => {
    link.classList.remove("active");
  });

  if (section) {
    document
      .querySelector(`.desktop-nav a[href="#${section}"]`)
      ?.classList.add("active");
  }
}

function updateActiveNav() {
  if (isClickScrolling || !servicesSection || !workSection) return;

  const triggerPoint = window.innerHeight * 0.25;
  const servicesRect = servicesSection.getBoundingClientRect();
  const workRect = workSection.getBoundingClientRect();

  if (
    servicesRect.top <= triggerPoint &&
    servicesRect.bottom >= triggerPoint
  ) {
    setActive("services");
  } else if (
    workRect.top <= triggerPoint &&
    workRect.bottom >= triggerPoint
  ) {
    setActive("work");
  } else {
    setActive("");
  }
}

let navAnimationFrame;

smoothLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;

    const target = document.querySelector(href);
    if (!target) return;

   event.preventDefault();
cancelAnimationFrame(navAnimationFrame);

isClickScrolling = true;
setActive(href === "#services" || href === "#work"
  ? href.substring(1)
  : "");

    const start = window.scrollY;
    const destination = Math.max(0, Math.min(
      target.getBoundingClientRect().top + start,
      document.documentElement.scrollHeight - window.innerHeight
    ));

    const distance = Math.abs(destination - start);
    const isMobile = window.innerWidth <= 768;

    const duration = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches ? 0 : isMobile
      ? Math.min(2200, Math.max(700, distance * 0.65))
      : Math.min(1600, Math.max(500, distance * 0.45));

    const startTime = performance.now();

    function animateScroll(time) {
      const progress = duration === 0
        ? 1
        : Math.min((time - startTime) / duration, 1);

      const eased = progress * progress * progress *
        (progress * (progress * 6 - 15) + 10);

      window.scrollTo({
        top: Math.round(start + (destination - start) * eased),
        left: 0,
        behavior: "instant"
      });

      if (progress < 1) {
        navAnimationFrame = requestAnimationFrame(animateScroll);
      } else {
        history.replaceState(null, "", window.location.pathname);
        isClickScrolling = false;
        updateActiveNav();
      }
    }

    navAnimationFrame = requestAnimationFrame(animateScroll);
  });
});

window.addEventListener("scroll", updateActiveNav, {
  passive: true
});

window.addEventListener("load", updateActiveNav);


// ========================================
// Work Card Tap Animation
// ========================================

document.querySelectorAll(".work-card").forEach((card) => {
  card.addEventListener("pointerdown", () => {
    card.classList.add("tap-active");
  });

  card.addEventListener("pointerup", () => {
    setTimeout(() => {
      card.classList.remove("tap-active");
    }, 220);
  });

  card.addEventListener("pointercancel", () => {
    card.classList.remove("tap-active");
  });

  card.addEventListener("pointerleave", () => {
    card.classList.remove("tap-active");
  });
});


// ========================================
// Instagram App Link
// ========================================

const instagramLink = document.querySelector(".instagram-link");

if (instagramLink) {
  instagramLink.addEventListener("click", (event) => {
    event.preventDefault();

    window.location.href = "instagram://user?username=orocustomz";

    setTimeout(() => {
      window.location.href = "https://instagram.com/orocustomz";
    }, 500);
  });
}




// ========================================
// Footer
// ========================================

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelector(".footer-logo")?.addEventListener("click", (e) => {
  e.preventDefault();

  isClickScrolling = true;
  setActive("");

  const start = window.scrollY;
  const isMobile = window.innerWidth <= 768;

  const duration = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches ? 0 : isMobile ? 3000 : 1800;

  const startTime = performance.now();

  function scrollToTop(time) {
    const progress = duration === 0
      ? 1
      : Math.max(0, Math.min((time - startTime) / duration, 1));

    const eased = progress * progress * progress *
      (progress * (progress * 6 - 15) + 10);

    window.scrollTo({
      top: Math.round(start * (1 - eased)),
      left: 0,
      behavior: "instant"
    });

    if (progress < 1) {
      requestAnimationFrame(scrollToTop);
    } else {
      isClickScrolling = false;
      updateActiveNav();
    }
  }

  requestAnimationFrame(scrollToTop);
  history.replaceState(null, "", window.location.pathname);
});
