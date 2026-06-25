// ^ Write your JavaScript code here

// dark theme
// html واخد class dark فلو موجود هشيله ولو مش موجود هحطه باستخدام toggle
const toggleButton = document.getElementById("theme-toggle-button");
toggleButton.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
});

// علشان اظهر السايد بار
const settingsToggle = document.getElementById("settings-toggle");
const settingSidebar = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");
// هنشيل الاختفاء علشان السايد بار يظهر
settingsToggle.addEventListener("click", () => {
  settingSidebar.classList.remove("translate-x-full");
});
// هنرجع الاختفاء تاني لما نضغط على x
closeSettings.addEventListener("click", () => {
  settingSidebar.classList.add("translate-x-full");
});
// جزء الصاروخ
const scrollToTop = document.getElementById("scroll-to-top");
// هراقب الصاروخ على الويندو كله
window.addEventListener("scroll", () => {
  // هنشوف لو بعد اكتر من 400 هظهره ولو رجع تاني هخفيه
  if (window.scrollY > 400) {
    scrollToTop.classList.remove("opacity-0", "invisible");
  } else {
    scrollToTop.classList.add("opacity-0", "invisible");
  }
});
// لما نضغط على الصاروخ
scrollToTop.addEventListener("click", () => {
  // هخليه يتحرك لاعلى نقطه
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const resetSettingsBtn = document.getElementById("reset-settings");

resetSettingsBtn.addEventListener("click", () => {
  settingSidebar.classList.add("translate-x-full");
});
// الالوان بتاعت الموقع
const themeColorsGrid = document.getElementById("theme-colors-grid");
const colorThemes = [
  { primary: "#ec4899", secondary: "#db2777", accent: "#f472b6" },
  { primary: "#3b82f6", secondary: "#1d4ed8", accent: "#60a5fa" },
  { primary: "#10b981", secondary: "#047857", accent: "#34d399" },
  { primary: "#f43f5e", secondary: "#be123c", accent: "#fb7185" },
  { primary: "#8b5cf6", secondary: "#6d28d9", accent: "#a78bfa" },
  { primary: "#f59e0b", secondary: "#b45309", accent: "#fbbf24" },
  { primary: "#06b6d4", secondary: "#0891b2", accent: "#22d3ee" },
];
colorThemes.forEach((theme, index) => {
  // هنضيف زرار علشان ياخد شكل اللون
  const colorBtn = document.createElement("button");
  colorBtn.type = "button";
  colorBtn.className =
    "w-10 h-10 rounded-full  hover:scale-110 transition-all duration-300 cursor-pointer focus:outline-none block";
  colorBtn.style.backgroundColor = theme.primary;
  //   هنخلي اول لون عندنا هو الاساسي
  if (index == 0) {
    colorBtn.classList.add("active");
  }
  //   لما يضغط على لون تاني يمسح القديم ويضيف الجديد
  colorBtn.addEventListener("click", () => {
    document.querySelectorAll(".color-option").forEach((btn) => {
      btn.classList.remove("active");
    });
    colorBtn.classList.add("active");
    document.documentElement.style.setProperty(
      "--color-primary",
      theme.primary,
    );
    document.documentElement.style.setProperty(
      "--color-secondary",
      theme.secondary,
    );
    document.documentElement.style.setProperty("--color-accent", theme.accent);
  });
  colorBtn.classList.add("color-option");
  themeColorsGrid.appendChild(colorBtn);
});

//Scrollable Content
// Fonts Section
const fontOptions = document.querySelectorAll(".font-option");
fontOptions.forEach((btn) => {
  btn.addEventListener("click", () => {
    // هنشيل الاكتيف من كل الزراير
    fontOptions.forEach((item) => item.classList.remove("active"));
    //    هشغل بقى الخط الى عوزاه
    btn.classList.add("active");
    const font = btn.getAttribute("data-font");
    // بنغير للخط الى عاوز
    document.body.style.fontFamily = font;
  });
});

//Navs & Tabs
const carousel = document.getElementById("testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const nextBtn = document.getElementById("next-testimonial");
const prevBtn = document.getElementById("prev-testimonial");
const indicators = document.querySelectorAll(".carousel-indicator");

let currentIndex = 0;
// دلوقتي هنحسب عدد الكروت فى كل شاشه
function visibility() {
  if (window.innerWidth >= 1000) return 3;
  if (window.innerWidth >= 600) return 2;
  return 1;
}

function updateCarousel() {
  const cardsVisible = visibility();
  const maxIndex = cards.length - cardsVisible;
  if (currentIndex > maxIndex) currentIndex = maxIndex;
  if (currentIndex < 0) currentIndex = 0;
  // getBoundingClientRect() دي داله بتحسب ابعاد الكارت بالبكسل هنستخدها علشان متلغبطه فى ال css الى مبعوت
  const cardWidth = cards[0].getBoundingClientRect().width;
  // css بجيب ال المطبق على ال carousel
  const calc = window.getComputedStyle(carousel);
  // هنحسب الجاب بين الكروت
  const gap = parseFloat(calc.gap) || 0;
  const moveAmount = currentIndex * (cardWidth + gap);
  carousel.style.transform = `translateX(${moveAmount}px)`;
  indicators.forEach((indicators, index) => {
    if (index == currentIndex) {
      indicators.classList.add("bg-accent");
      indicators.setAttribute("aria-selected", "true");
    } else {
      indicators.classList.remove("bg-accent");
      indicators.setAttribute("aria-selected", "true");
    }
  });
}
// nextbtn هشوف لو لسه فى كروت ازود لو مفيش ارجع لاول كارت
nextBtn.addEventListener("click", () => {
  const cardsVisible = visibility();
  if (currentIndex < cards.length - cardsVisible) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  updateCarousel();
});
prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    const cardsVisible = visibility();
    currentIndex = cards.length - cardsVisible;
  }
  updateCarousel();
});
indicators.forEach((indicators) => {
  indicators.addEventListener("click", () => {
    currentIndex = parseInt(indicators.getAttribute("data-index"));
    updateCarousel();
  });
});
// لو الشاشه اختلفت هنشغل ال update
window.addEventListener("resize", updateCarousel);

// active nav
// هنمسك كل اللينكات الى عندهاrole='menuitem'
const navLinks = document.querySelectorAll(".nav-links [role='menuitem']");
//div بشرط يكون عندهم id همسك كل ال
const sections = document.querySelectorAll("section, header, div[id]");
const observerOption = {
  root: null,
  //   دي المسافات الى اول ما يدخله السيكشن اللينك بتاعه ينور
  rootMargin: "-20% 0px -60% 0px",
  //   لو دخل واحد بكسل بس ينور
  threshold: 0,
};
// هستخدم IntersectionObserver بدل sddEventListner لانه بيشتغل طول ما اليوزر بيعمل اسكرول او يلمس الشاشه لاكن دي هتشاغل بس لما السيكشن يلمس الشاشه
const observer = new IntersectionObserver((entries) => {
  // هنعمل فور لوب ونشوف لو السكشن الى isIntersecting واخد نفس ال id ننور اللينك بتاعه
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute("id");
      const activeColor =
        window
          .getComputedStyle(document.documentElement)
          .getPropertyValue("--color-primary")
          .trim() || "#10b981";
      navLinks.forEach((link) => {
        if (link.getAttribute("href") == `#${id}`) {
          link.classList.add("active-nav");
          link.style.color = activeColor;
        } else {
          link.classList.remove("active-nav");
          link.style.color = "";
        }
      });
    }
  });
  //   يعني يشغل كل الكلام دا بشرط انه يراعي الحدود الى مدياها
}, observerOption);
// هنتأكد من اللينكات ونطابق ال id مع ال hash
navLinks.forEach((link) => {
  const hash = link.getAttribute("href");
  if (hash && hash.startsWith("#")) {
    const targetSection = document.querySelector(hash);
    if (targetSection) {
      // بنخلي ال obsercer ياخد باله من السكشن دا
      observer.observe(targetSection);
    }
  }
});

//Navs & Tabs
const ProfileFilter = document.querySelectorAll(".portfolio-filter");
const ProfileItem = document.querySelectorAll(".portfolio-item");
// الاول هنشيل الاكتف من الزراير كلها وبعدين احط الاكتف على الزرار الى عوزاه
ProfileFilter.forEach((filterBtn) => {
  filterBtn.addEventListener("click", () => {
    ProfileFilter.forEach((btn) => {
      btn.classList.remove("active");

      btn.setAttribute("aria-pressed", "false");
    });
    filterBtn.classList.add("active");

    filterBtn.setAttribute("aria-pressed", "true");
    // data-category هظهرها واخفى الباقى دلوقتي هشوف الزارر الى عنده نفس ال
    const filterValue = filterBtn.getAttribute("data-filter");
    ProfileItem.forEach((item) => {
      const itemCategory = item.getAttribute("data-category");
      if (filterValue == "all" || filterValue == itemCategory) {
        item.classList.remove("hidden");
        item.classList.add("block");
      } else {
        item.classList.add("hidden");
        item.classList.remove("block");
      }
    });
  });
});
