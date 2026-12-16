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
      ".learn-card, .product-card, .education-card, .fact-grid article, .about-method-grid article"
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

const reviewsGrid = document.querySelector(".reviews-grid");
const reviewDots = document.querySelectorAll(".reviews-dots button");
const reviewsSection = document.querySelector(".reviews");
let reviewsDotIndex = 0;
let reviewsDotInterval = null;
const reviewPages = [
  [
    ["«Нарешті зрозуміла різницю між типом шкіри та її станом. Рутині стало набагато менше, а шкіра — спокійнішою»", "Олена Мельник", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80"],
    ["«Чудово пояснюють склад і як користуватися активами. Завдяки поступовому введенню шкіра стала набагато спокійнішою»", "Наталія Савченко", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80"],
    ["«Порадили просто й зрозуміло: мінімум засобів, правильний SPF і без агресивного очищення. Результат відчувається»", "Ігор Дмитренко", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80"]
  ],
  [
    ["«Розбір рутині допоміг прибрати зайві засоби. Зараз догляд займе менше пʼяти хвилин і не дратує шкіру»", "Аліна Волкова", "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80"],
    ["«Дуже корисна інформація про бар’єр: нарешті зрозуміла, чому вологість залежить не лише від крему»", "Марина Коваль", "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&q=80"],
    ["«Замовила гель для очищення за рекомендацією й одразу відчула, що він не пересушує шкіру»", "Софія Петренко", "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=160&q=80"]
  ],
  [
    ["«Подобається, що тут немає обіцянок миттєвого ефекту. Усе пояснюють чесно й з акцентом на наслідки»", "Леся Олійник", "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=160&q=80"],
    ["«Змінила сонцезахисний засіб, від якого раніше пекло очі. Пояснення в каталозі були справді влучними»", "Катерина Романенко", "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&q=80"],
    ["«Тест про тип шкіри показав неочевидні нюанси. Після зміни рутині менше пекаючого дискомфорту»", "Вікторія Ткаченко", "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=160&q=80"]
  ],
  [
    ["«Усе структуровано: від основ до активних інгредієнтів. Зручно повернутись до потрібного розділу»", "Дарина Яковенко", "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=160&q=80"],
    ["«Вже не боюсь ретинолу завдяки зрозумілій інструкції зі поступового введення та спостереженням за реакцією»", "Юлія Бондар", "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?auto=format&fit=crop&w=160&q=80"],
    ["«Критично ставлюсь до реклами — тут нарешті реальні пояснення, а не модні обіцянки»", "Ганна Литвин", "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=160&q=80"]
  ],
  [
    ["«Розуміння складу стало набагато простішим: тепер не купую засіб лише через красиву упаковку»", "Поліна Антоненко", "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=160&q=80"],
    ["«Мені допомогли підібрати базову рутину для сухої шкіри без зайвих активів і пересушування»", "Євгенія Мороз", "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=160&q=80"],
    ["«Дуже сподобалась перевірка міфів: коротко, зрозуміло і з посиланнями на наукові джерела»", "Тетяна Іваненко", "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=160&q=80"]
  ]
];

function renderReviewMarquee() {
  if (!reviewsGrid) return;
  const allReviews = reviewPages.flat();
  const getInitials = (name) => name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
  const createSet = (isClone) => `
    <div class="reviews-set"${isClone ? ' aria-hidden="true"' : ""}>
      ${allReviews.map(([text, author, photo]) => `
    <article class="review-card">
      <blockquote>«${text.replace(/[«»]/g, "")}»</blockquote>
      <div class="review-author">
        <span class="review-avatar" aria-hidden="true">
          <span>${getInitials(author)}</span>
          <img src="${photo}" alt="" loading="eager" onerror="this.remove()">
        </span>
        <div><strong>${author}</strong><span>Google</span></div>
      </div>
    </article>
      `).join("")}
    </div>
  `;
  reviewsGrid.innerHTML = `<div class="reviews-track">${createSet(false)}${createSet(true)}</div>`;
}

function updateReviewDot(index) {
  reviewDots.forEach((dot, dotIndex) => {
    const active = dotIndex === index;
    dot.classList.toggle("is-active", active);
    dot.setAttribute("aria-pressed", String(active));
  });
}

function startReviewDots() {
  if (reviewsDotInterval || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  reviewsDotInterval = window.setInterval(() => {
    reviewsDotIndex = (reviewsDotIndex + 1) % reviewDots.length;
    updateReviewDot(reviewsDotIndex);
  }, 5500);
}

function pauseReviewDots() {
  window.clearInterval(reviewsDotInterval);
  reviewsDotInterval = null;
}

reviewDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    reviewsDotIndex = index;
    updateReviewDot(index);
  });
});

if (reviewsSection) {
  reviewsGrid?.addEventListener("mouseenter", pauseReviewDots);
  reviewsGrid?.addEventListener("mouseleave", startReviewDots);
  reviewsGrid?.addEventListener("focusin", pauseReviewDots);
  reviewsGrid?.addEventListener("focusout", startReviewDots);
}

renderReviewMarquee();
updateReviewDot(0);
startReviewDots();

document.querySelectorAll("[data-procedure-link]").forEach((link) => {
  link.addEventListener("click", () => {
    const target = document.getElementById(link.dataset.procedureLink);
    target?.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
  });
});

const procedureViewAll = document.querySelector(".procedure-view-all");
const procedureListNav = document.querySelector(".procedure-list-nav");
if (procedureViewAll && procedureListNav) {
  procedureViewAll.addEventListener("click", () => {
    const isCollapsed = procedureListNav.hidden;
    procedureListNav.hidden = !isCollapsed;
    procedureViewAll.setAttribute("aria-expanded", String(isCollapsed));
    procedureViewAll.textContent = isCollapsed ? "− Процедури" : "+ Процедури";
  });
}

const bookingModal = document.querySelector("#booking-modal");
const bookingTitle = document.querySelector("#booking-title");
const bookingForm = document.querySelector(".booking-form");
const bookingResult = document.querySelector(".booking-result");
const dateInput = document.querySelector('.booking-form input[type="date"]');
if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

document.querySelectorAll("[data-booking]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!bookingModal) return;
    if (bookingTitle) bookingTitle.textContent = button.dataset.booking;
    if (bookingResult) bookingResult.textContent = "";
    bookingModal.showModal();
  });
});

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (bookingResult) {
      const name = new FormData(bookingForm).get("name");
      bookingResult.textContent = `Дякуємо, ${name}! Заявку прийнято. Ми зв’яжемося з вами для підтвердження часу.`;
    }
    bookingForm.reset();
  });
}

const staffProfiles = {
  "olena-marchenko": {
    name: "Олена Марченко",
    role: "Керівниця освітнього напряму",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=88",
    intro: "Створює освітні матеріали Skin Theory та відповідає за просте й точне пояснення тем догляду за шкірою.",
    areas: ["Будова та потреби шкіри", "Складові догляду", "Перевірка освітнього контенту"],
    bio: "Олена понад 8 років працює в освітньому напрямку, пов’язаному зі здоров’ям і доглядом за шкірою. Її головна задача — допомагати читачам відрізняти перевірені факти від міфів і впроваджувати догляд поступово та усвідомлено."
  },
  "andrii-savchenko": {
    name: "Андрій Савченко",
    role: "Фахівець з добору засобів",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1000&q=88",
    intro: "Допомагає структурувати каталог і пояснювати призначення косметичних засобів та їхніх ключових інгредієнтів.",
    areas: ["Аналіз формул і текстур", "Добір базової рутині", "Описання засобів у каталозі"],
    bio: "Андрій спеціалізується на практичному порівнянні засобів догляду і читанні складів. Він робить акцент на реальному призначенні формули, сумісності кроків рутині та простому поясненні для користувача."
  },
  "mariia-koval": {
    name: "Марія Коваль",
    role: "Редакторка освітніх матеріалів",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=1000&q=88",
    intro: "Редагує статті та перевіряє послідовність формулювань, щоб кожна тема була зрозумілою і без зайвих обіцянок.",
    areas: ["Редактура освітнього контенту", "Фактчекінг формулювань", "Структура навчальних матеріалів"],
    bio: "Марія працює з інформаційними проєктами, пов’язаними з науковими темами. У Skin Theory вона відповідає за ясність тексту, логічну послідовність тем і відсутність маркетингових перебільшень."
  },
  "sofiia-lysenko": {
    name: "Софія Лисенко",
    role: "Спеціалістка з догляду та рутин",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=1000&q=88",
    intro: "Збирає базові доглядові рутині та пояснює, як додавати нові засоби поступово й обачно.",
    areas: ["Щоденні й вечірні рутини", "Поступове введення активів", "Розбір потреб шкіри"],
    bio: "Софія створює практичні посібники зі щоденного догляду. Її підхід заснований на простоті рутині, регулярності та уважному спостереженні за реакцією шкіри."
  }
};

const staffProfile = document.querySelector("[data-staff-profile]");
if (staffProfile) {
  const personKey = new URLSearchParams(window.location.search).get("person");
  const person = staffProfiles[personKey] || staffProfiles["olena-marchenko"];
  staffProfile.innerHTML = `
    <nav class="staff-breadcrumb" aria-label="Хлібні крихти">
      <a href="index.html">Головна</a><span aria-hidden="true">›</span>
      <a href="staff.html">Команда</a><span aria-hidden="true">›</span>
      <span aria-current="page">${person.name}</span>
    </nav>
    <article class="staff-profile-layout">
      <div class="staff-profile-photo"><img src="${person.image}" alt="${person.name}"></div>
      <div class="staff-profile-copy">
        <p class="eyebrow">Профіль співробітника</p>
        <h1>${person.name}</h1>
        <p class="staff-profile-role">${person.role}</p>
        <p class="staff-profile-intro">${person.intro}</p>
        <h2>Напрями роботи</h2>
        <ul>${person.areas.map((area) => `<li>${area}</li>`).join("")}</ul>
        <p class="staff-profile-bio">${person.bio}</p>
        <a class="text-link" href="staff.html"><span>←</span> До команди</a>
      </div>
    </article>
  `;
  document.title = `${person.name} | Команда Skin Theory`;
}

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
