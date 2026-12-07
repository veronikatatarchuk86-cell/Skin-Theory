const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reducedMotion.matches) {
  const headings = document.querySelectorAll("h1, h2, h3");
  headings.forEach((heading) => heading.classList.add("heading-reveal"));

  const headingObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -5% 0px" });

  headings.forEach((heading) => {
    if (heading.closest(".hero-copy, .education-hero, .education-article-hero, .catalog-hero, .cart-heading, .about-hero")) {
      heading.classList.add("is-visible");
    } else {
      headingObserver.observe(heading);
    }
  });

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(
      ".learn-card, .product-card, .education-card, .fact-grid article, .about-method-grid article, .about-what-grid article"
    ).forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--card-rx", `${y * -5}deg`);
        card.style.setProperty("--card-ry", `${x * 5}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--card-rx", "0deg");
        card.style.setProperty("--card-ry", "0deg");
      });
    });
  }
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll(".accordion-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".accordion-item");
    const wasOpen = item.classList.contains("is-open");
    document.querySelectorAll(".accordion-item").forEach((entry) => {
      entry.classList.remove("is-open");
      entry.querySelector("b").textContent = "+";
    });
    if (!wasOpen) {
      item.classList.add("is-open");
      button.querySelector("b").textContent = "−";
    }
  });
});

const slider = document.querySelector(".slider");
const prevButton = document.querySelector(".slider-prev");
const nextButton = document.querySelector(".slider-next");
let slideIndex = 0;

function updateSlider() {
  if (!slider) return;
  const card = slider.querySelector(".learn-card");
  const gap = parseFloat(getComputedStyle(slider).gap) || 0;
  const visible = window.innerWidth <= 600 ? 1.14 : window.innerWidth <= 900 ? 2 : 3;
  const maxIndex = Math.max(0, slider.children.length - Math.floor(visible));
  slideIndex = Math.min(slideIndex, maxIndex);
  const offset = (card.getBoundingClientRect().width + gap) * slideIndex;
  slider.style.transform = `translateX(-${offset}px)`;
}

if (nextButton && prevButton && slider) {
  nextButton.addEventListener("click", () => {
    const visible = window.innerWidth <= 600 ? 1.14 : window.innerWidth <= 900 ? 2 : 3;
    const maxIndex = Math.max(0, slider.children.length - Math.floor(visible));
    slideIndex = slideIndex >= maxIndex ? 0 : slideIndex + 1;
    updateSlider();
  });
  prevButton.addEventListener("click", () => {
    const visible = window.innerWidth <= 600 ? 1.14 : window.innerWidth <= 900 ? 2 : 3;
    const maxIndex = Math.max(0, slider.children.length - Math.floor(visible));
    slideIndex = slideIndex <= 0 ? maxIndex : slideIndex - 1;
    updateSlider();
  });
}
window.addEventListener("resize", updateSlider);

document.querySelectorAll(".product-favorite").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("is-active");
    button.textContent = button.classList.contains("is-active") ? "♥" : "♡";
  });
});

const quizModal = document.querySelector("#quiz-modal");
document.querySelectorAll(".quiz-open").forEach((button) => {
  button.addEventListener("click", () => quizModal.showModal());
});
document.querySelectorAll(".quiz-options button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".quiz-result").textContent =
      `Ймовірно, тобі підходить догляд для: ${button.dataset.answer}.`;
  });
});

const mythModal = document.querySelector("#myth-modal");
document.querySelectorAll(".myth-open").forEach((button) => {
  button.addEventListener("click", () => mythModal.showModal());
});

document.querySelectorAll(".modal-close").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

const aboutCarousel = document.querySelector("[data-auto-carousel]");
if (aboutCarousel) {
  const slides = Array.from(aboutCarousel.querySelectorAll("img"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (slides.length > 1 && !reducedMotion.matches) {
    let activeIndex = 0;
    let intervalId;

    const showNextSlide = () => {
      slides[activeIndex].classList.remove("is-active");
      slides[activeIndex].setAttribute("aria-hidden", "true");
      activeIndex = (activeIndex + 1) % slides.length;
      slides[activeIndex].classList.add("is-active");
      slides[activeIndex].setAttribute("aria-hidden", "false");
    };

    const startCarousel = () => {
      if (!intervalId) intervalId = window.setInterval(showNextSlide, 3000);
    };
    const stopCarousel = () => {
      window.clearInterval(intervalId);
      intervalId = undefined;
    };

    aboutCarousel.addEventListener("focusin", stopCarousel);
    aboutCarousel.addEventListener("focusout", startCarousel);
    startCarousel();
  }
}
