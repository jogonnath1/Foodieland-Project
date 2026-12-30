/* ==========================================================================
   Foodieland — Lightweight Frontend Interactions
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initFavoriteHearts();
  initInstagramLikes();
  initCategoryFilter();
  initNewsletterForms();
  initBlogSearch();
  initPagination();
  initRecipeActions();
  initContactForm();
});

/* Sticky header subtle border on scroll */
function initHeaderScroll() {
  const header = document.querySelector(".fl-header");
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* Simple toast feedback helper */
function showToast(message) {
  let container = document.querySelector(".fl-toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "fl-toast-container";
    document.body.appendChild(container);
  }
  const el = document.createElement("div");
  el.className = "fl-toast mb-2";
  el.setAttribute("role", "status");
  el.setAttribute("aria-live", "polite");
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    el.style.opacity = "0";
    el.style.transform = "translateY(8px)";
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

/* Heart favorite toggle with localStorage persistence */
function initFavoriteHearts() {
  const STORAGE_KEY = "foodieland_favorites";
  let favorites = {};
  try {
    favorites = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    favorites = {};
  }

  document.querySelectorAll(".fl-heart-btn[data-recipe-id]").forEach((btn) => {
    const id = btn.dataset.recipeId;
    if (Object.prototype.hasOwnProperty.call(favorites, id)) {
      const liked = Boolean(favorites[id]);
      btn.classList.toggle("is-liked", liked);
      btn.setAttribute("aria-pressed", String(liked));
    }

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const next = !btn.classList.contains("is-liked");
      btn.classList.toggle("is-liked", next);
      btn.setAttribute("aria-pressed", String(next));
      btn.classList.remove("is-popping");
      void btn.offsetWidth;
      btn.classList.add("is-popping");
      favorites[id] = next;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
      } catch {
        // Ignore storage quota / privacy errors
      }
      showToast(next ? "Saved to your favorite recipes." : "Removed from favorites.");
    });
  });
}

/* Instagram card like toggle */
function initInstagramLikes() {
  document.querySelectorAll("[data-ig-like]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const liked = btn.classList.toggle("is-liked");
      btn.setAttribute("aria-pressed", String(liked));
      const card = btn.closest(".fl-ig-card");
      const countEl = card && card.querySelector("[data-ig-count]");
      if (countEl) {
        const base = Number(countEl.dataset.baseCount || 44686);
        countEl.textContent = (liked ? base + 1 : base).toLocaleString();
      }
    });
  });
}

/* Homepage Category interactive filtering */
function initCategoryFilter() {
  const buttons = document.querySelectorAll("[data-filter-category]");
  const recipeCols = document.querySelectorAll("[data-recipe-category]");
  const viewAllBtn = document.getElementById("viewAllCategoriesBtn");
  const statusBar = document.getElementById("categoryFilterStatus");
  if (!buttons.length || !recipeCols.length) return;

  let active = "all";

  const applyFilter = (category) => {
    active = category;
    buttons.forEach((b) => {
      const isMatch = b.dataset.filterCategory === category;
      b.classList.toggle("is-active", isMatch);
      b.setAttribute("aria-pressed", String(isMatch));
    });

    let visibleCount = 0;
    recipeCols.forEach((col) => {
      const cats = (col.dataset.recipeCategory || "").toLowerCase().split(/\s+/);
      const show = category === "all" || cats.includes(category.toLowerCase());
      col.classList.toggle("d-none", !show);
      if (show && !col.dataset.isAd) visibleCount++;
    });

    if (statusBar) {
      if (category === "all") {
        statusBar.classList.add("d-none");
      } else {
        const label = category.charAt(0).toUpperCase() + category.slice(1);
        statusBar.classList.remove("d-none");
        const txt = statusBar.querySelector("[data-filter-text]");
        if (txt) {
          txt.textContent =
            visibleCount > 0
              ? `Showing ${visibleCount} ${label} recipe${visibleCount === 1 ? "" : "s"}`
              : `No recipes match "${label}" yet — showing all options available soon.`;
        }
      }
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filterCategory;
      applyFilter(active === cat ? "all" : cat);
      const target = document.getElementById("recipes");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
      applyFilter("all");
      const target = document.getElementById("recipes");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  document.querySelectorAll("[data-reset-filter]").forEach((btn) => {
    btn.addEventListener("click", () => applyFilter("all"));
  });
}

/* Newsletter Subscribe forms across all pages */
function initNewsletterForms() {
  document.querySelectorAll(".fl-subscribe-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type='email']");
      const email = input ? input.value.trim() : "";
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Please enter a valid email address.");
        if (input) input.focus();
        return;
      }
      form.reset();
      showToast(`Subscribed ${email} to Foodieland weekly recipes!`);
    });
  });
}

/* Blog List live search filter */
function initBlogSearch() {
  const form = document.getElementById("blogSearchForm");
  const input = document.getElementById("blogSearchInput");
  const items = document.querySelectorAll("[data-blog-item]");
  const emptyState = document.getElementById("blogEmptyState");
  if (!form || !input || !items.length) return;

  const filter = () => {
    const q = input.value.trim().toLowerCase();
    let count = 0;
    items.forEach((item) => {
      const hay = item.textContent.toLowerCase();
      const show = !q || hay.includes(q);
      item.classList.toggle("d-none", !show);
      if (show) count++;
    });
    if (emptyState) emptyState.classList.toggle("d-none", count > 0);
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    filter();
  });
  input.addEventListener("input", filter);
}

/* Pagination active state feedback */
function initPagination() {
  const group = document.querySelector("[data-pagination]");
  if (!group) return;
  const pageBtns = Array.from(group.querySelectorAll(".fl-page-btn[data-page]"));
  const nextBtn = group.querySelector(".fl-page-btn[data-page-next]");

  const setPage = (pageNum) => {
    pageBtns.forEach((b) => {
      const isActive = Number(b.dataset.page) === pageNum;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-current", isActive ? "page" : "false");
    });
    showToast(`Showing page ${pageNum} of articles.`);
    window.scrollTo({ top: 320, behavior: "smooth" });
  };

  pageBtns.forEach((btn) => {
    btn.addEventListener("click", () => setPage(Number(btn.dataset.page)));
  });

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const current = pageBtns.find((b) => b.classList.contains("is-active"));
      const curNum = current ? Number(current.dataset.page) : 1;
      const nextNum = curNum < 5 ? curNum + 1 : 1;
      setPage(nextNum);
    });
  }
}

/* Recipe Details Print & Share buttons */
function initRecipeActions() {
  const printBtn = document.getElementById("printRecipeBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  document.querySelectorAll("[data-share-btn]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const url = window.location.href;
      if (navigator.share) {
        try {
          await navigator.share({ title: document.title, url });
          return;
        } catch {
          // Fall back to clipboard copy
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(url);
          showToast("Recipe link copied to clipboard!");
          return;
        } catch {
          // Fall back
        }
      }
      showToast("Copy the link from your browser address bar to share.");
    });
  });
}

/* Contact Form Bootstrap validation + submission feedback */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const alertBox = document.getElementById("contactSuccessAlert");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add("was-validated");
      return;
    }
    const nameInput = form.querySelector("#contactName");
    const sender = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "there";
    form.reset();
    form.classList.remove("was-validated");
    if (alertBox) {
      alertBox.textContent = `Thanks, ${sender}! Your message has been sent to the Foodieland kitchen team.`;
      alertBox.classList.remove("d-none");
      alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    showToast("Message sent successfully!");
  });
}
