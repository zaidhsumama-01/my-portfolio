(function () {
  const menuToggle = document.querySelector(".nav__menu-toggle");
  const navPanel = document.querySelector(".nav__panel");
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const progressBar = document.querySelector(".scroll-progress__bar");
  const backToTop = document.querySelector(".back-to-top-float");
  let scrollQueued = false;

  window.addEventListener("pageshow", function () {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  });

  function closeMenu() {
    if (!menuToggle || !navPanel) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navPanel.classList.remove("is-open");
  }

  if (menuToggle && navPanel) {
    menuToggle.addEventListener("click", function () {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
      navPanel.classList.toggle("is-open", !isExpanded);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (!navPanel.classList.contains("is-open")) return;
      if (!navPanel.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          const isActive = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("is-active", isActive);
          if (isActive) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  function updateScrollUI() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = Math.min(100, Math.max(0, progress)) + "%";
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 560);
    scrollQueued = false;
  }

  window.addEventListener("scroll", function () {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(updateScrollUI);
  }, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  }

  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;

      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const senderEmail = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const recipient = "zaidhsumama@gmail.com";

      if (!name || !senderEmail || !message) {
        if (formStatus) formStatus.textContent = "Please complete all fields before continuing.";
        return;
      }

      const subject = encodeURIComponent("Portfolio enquiry from " + name);
      const body = encodeURIComponent("From: " + name + " (" + senderEmail + ")\n\n" + message);
      window.location.href = "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
      if (formStatus) formStatus.textContent = "Your email app should open with a draft. Review it before sending.";
    });
  }
})();
