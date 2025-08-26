document.addEventListener("DOMContentLoaded", () => {
  const slideshow = document.querySelector(".slideshow");
  if (!slideshow) {
    return;
  }

  // Create slides
  const slideshowDivs = () => {
    for (let i = 1; i <= 5; i++) {
      const div = document.createElement("div");
      div.style.backgroundImage = `url("images/slideshow/section-1-bg-${i}.jpg")`;
      if (i === 1) {
        div.classList.add("change");
      }
      slideshow.appendChild(div);
    }
  };

  slideshowDivs();

  const divs = document.querySelectorAll(".slideshow div");
  if (divs.length === 0) return;

  let index = 0;

  const startSlideshow = () => {
    setInterval(() => {
      divs[index].classList.remove("change");
      index = (index + 1) % divs.length;
      divs[index].classList.add("change");
    }, 3000); // Change every 3 seconds
  };

  startSlideshow();

  // Handle image loading errors
  const img = document.querySelector(".media-container img");
  if (img) {
    img.addEventListener("error", () => {
      img.src = "images/fallback.jpg";
    });
  }
});
// ================ End Slideshow (Section 1) ================

// ======================= Section 3 ==========================
const section3Content = document.querySelector(".section-3-content");
if (section3Content) {
  window.addEventListener("scroll", () => {
    if (
      window.pageYOffset + window.innerHeight >=
      section3Content.offsetTop + section3Content.offsetHeight / 2
    ) {
      section3Content.classList.add("change");
    }
  });
}
// ===================== End Section 3 =======================

// ======================= Section 4 =========================
document.addEventListener("DOMContentLoaded", () => {
  const watchBands = document.querySelector(".watch-bands");
  const watchCases = document.querySelector(".watch-cases");

  const watchTopControl = document.querySelector(".watch-top-control");
  const watchRightControl = document.querySelector(".watch-right-control");
  const watchLeftControl = document.querySelector(".watch-left-control");
  const watchBottomControl = document.querySelector(".watch-bottom-control");

  if (!watchBands || !watchCases) return;

  watchBands.style.willChange = "transform";
  watchCases.style.willChange = "transform";
  watchBands.style.transition = "transform 0.6s ease";
  watchCases.style.transition = "transform 0.6s ease";

  let offsetX = 0;
  let offsetY = 0;
  let stepX = 0;
  let stepY = 0;
  let maxOffsetX = 0;
  let maxOffsetY = 0;
  let maxBandIndex = 0;
  let maxCaseIndex = 0;
  let bandIndex = 0;
  let caseIndex = 0;

  const bandItems = () => watchBands.querySelectorAll(".watch-bands-img");
  const caseItems = () => watchCases.querySelectorAll(".watch-case-img");

  const toNumber = (val) => parseFloat(val) || 0;

  function computeMetrics() {
    const bands = bandItems();
    const cases = caseItems();

    if (!bands.length && !cases.length) {
      toggleControl(watchLeftControl, true);
      toggleControl(watchRightControl, true);
      toggleControl(watchTopControl, true);
      toggleControl(watchBottomControl, true);
      return;
    }

    const bandItem = bands[0];
    const caseItem = cases[0];

    const bandsStyles = getComputedStyle(watchBands);
    const casesStyles = getComputedStyle(watchCases);

    const gapX = toNumber(bandsStyles.gap || bandsStyles.columnGap || "0");
    const gapY = toNumber(casesStyles.gap || casesStyles.rowGap || "0");

    const itemW = bandItem ? bandItem.getBoundingClientRect().width : 0;
    const itemH = caseItem ? caseItem.getBoundingClientRect().height : 0;

    stepX = itemW + gapX;
    stepY = itemH + gapY;

    const countX = bands.length;
    const countY = cases.length;

    const viewport = watchBands.parentElement;
    const viewportW = viewport ? viewport.clientWidth : 0;
    const viewportH = viewport ? viewport.clientHeight : 0;

    const totalW = countX * itemW + Math.max(0, countX - 1) * gapX;
    const totalH = countY * itemH + Math.max(0, countY - 1) * gapY;

    maxOffsetX = Math.max(0, Math.round(totalW - viewportW));
    maxOffsetY = Math.max(0, Math.round(totalH - viewportH));

    maxBandIndex = stepX > 0 ? Math.ceil(maxOffsetX / stepX) : 0;
    maxCaseIndex = stepY > 0 ? Math.ceil(maxOffsetY / stepY) : 0;

    bandIndex = Math.min(bandIndex, maxBandIndex);
    caseIndex = Math.min(caseIndex, maxCaseIndex);

    offsetX = clamp(bandIndex * stepX, 0, maxOffsetX);
    offsetY = clamp(caseIndex * stepY, 0, maxOffsetY);

    applyTransform();
    updateControls();
  }

  function applyTransform() {
    watchBands.style.transform = `translateX(${-offsetX}px)`;
    watchCases.style.transform = `translateY(${-offsetY}px)`;
  }

  function toggleControl(el, hide) {
    if (!el) return;
    if (hide) el.classList.add("hideControl");
    else el.classList.remove("hideControl");
  }

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  // --------- Controls ---------
  function handleRightControl(e) {
    e.preventDefault();
    if (bandIndex < maxBandIndex) {
      bandIndex += 1;
      offsetX = clamp(bandIndex * stepX, 0, maxOffsetX);
      applyTransform();
      updateControls();
    }
  }

  function handleLeftControl(e) {
    e.preventDefault();
    if (bandIndex > 0) {
      bandIndex -= 1;
      offsetX = clamp(bandIndex * stepX, 0, maxOffsetX);
      applyTransform();
      updateControls();
    }
  }

  function handleTopControl(e) {
    e.preventDefault();
    if (caseIndex < maxCaseIndex) {
      caseIndex += 1;
      offsetY = clamp(caseIndex * stepY, 0, maxOffsetY);
      applyTransform();
      updateControls();
    }
  }

  function handleBottomControl(e) {
    e.preventDefault();
    if (caseIndex > 0) {
      caseIndex -= 1;
      offsetY = clamp(caseIndex * stepY, 0, maxOffsetY);
      applyTransform();
      updateControls();
    }
  }

  if (watchRightControl) {
    watchRightControl.addEventListener("click", handleRightControl);
    watchRightControl.addEventListener("touchstart", handleRightControl);
  }

  if (watchLeftControl) {
    watchLeftControl.addEventListener("click", handleLeftControl);
    watchLeftControl.addEventListener("touchstart", handleLeftControl);
  }

  if (watchTopControl) {
    watchTopControl.addEventListener("click", handleTopControl);
    watchTopControl.addEventListener("touchstart", handleTopControl);
  }

  if (watchBottomControl) {
    watchBottomControl.addEventListener("click", handleBottomControl);
    watchBottomControl.addEventListener("touchstart", handleBottomControl);
  }

  const debounce = (fn, wait = 150) => {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  };
  window.addEventListener("resize", debounce(computeMetrics, 150));
  window.addEventListener("orientationchange", debounce(computeMetrics, 150));

  computeMetrics();
});
// ===================== End Section 4 =======================
// ===== Section 5 AirPods =====
// Currently no extra JS needed for AirPods.
// Buttons already work like normal <button> elements.
// If you want, you can attach events here later:

document.querySelectorAll(".airpods-card .btn").forEach((button) => {
  button.addEventListener("click", () => {
    alert("AirPods added to cart!"); // Example
  });
});
