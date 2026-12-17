(function () {
  const grid = document.querySelector("#project-grid");
  const modal = document.querySelector("#project-modal");
  const modalContent = document.querySelector("#project-modal-content");
  const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
  const count = document.querySelector("[data-project-count]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let projects = [];
  let selectedCategory = "All";
  let previousFocus = null;
  const fallbackProjects = [
    {
      id: "examguard",
      title: "ExamGuard: An Interactive Wi-Fi Signal Detection and Alert System for Examination Halls",
      category: "Embedded Systems",
      summary: "A Group 21 HCI proposal for a low-cost ESP8266 prototype that summarizes nearby Wi-Fi activity to support examination-hall invigilators.",
      problem: "Unauthorized use of wireless devices can compromise exam integrity, while visual checks may miss hidden phones.",
      contribution: "Fawwas Sumama's listed role in the group proposal is Testing & Evaluation. Planned tests cover detected network counts, RSSI response, new-network alerts and usability.",
      tools: ["NodeMCU ESP8266", "0.96-inch OLED", "Wi-Fi RSSI"],
      screenshot: "assets/images/examguard-project.svg",
      screenshotWebp: null,
      alt: "ExamGuard concept diagram showing an ESP8266 Wi-Fi scanner, OLED network summary and alert LEDs.",
      github: "https://github.com/zaidhsumama-01",
      live: null
    },
    {
      id: "bloodlink",
      title: "BloodLink - Blood Donation & Donor Connection Platform",
      category: "UI/UX Design",
      summary: "A Figma UI/UX project for connecting blood donors with recipients and simplifying urgent blood requests.",
      problem: "Finding a suitable blood donor quickly can be difficult during emergencies.",
      contribution: "Designed a donor-search experience covering user research, journey mapping, information architecture, wireframes, visual design and high-fidelity Figma interfaces.",
      tools: ["Figma", "UI/UX Design", "Interactive Prototype"],
      screenshot: "assets/images/bloodlink-project.svg",
      screenshotWebp: null,
      alt: "BloodLink concept interface showing a blood donor search, blood group filters and donor cards.",
      github: "https://github.com/zaidhsumama-01",
      live: null
    },
    {
      id: "campusconnect-demo",
      title: "CampusConnect - Student Services App",
      category: "Mobile",
      summary: "An illustrative mobile-app demo concept for finding campus announcements, schedules and student services in one place.",
      problem: "Students may have to check different channels for campus updates and everyday services.",
      contribution: "Created an illustrative student dashboard, campus-service shortcuts and a clear announcements and timetable flow.",
      tools: ["Demo Concept", "Mobile UI", "Student Services"],
      screenshot: "assets/images/campusconnect-demo.svg",
      screenshotWebp: null,
      alt: "Illustrative CampusConnect app screen with campus announcements, a timetable and service shortcuts.",
      github: "https://github.com/zaidhsumama-01",
      live: null
    }
  ];

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function createExternalLink(url, label) {
    if (url == null) return null;
    if (typeof url !== "string" || !/^https?:\/\//i.test(url)) {
      return createElement("span", "project-modal__placeholder", label + ": [ADD LINK]");
    }

    const link = createElement("a", "button button--secondary", label + " ↗");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function createCard(project) {
    const article = createElement("article", "project-card");
    const openButton = createElement("button", "project-card__open");
    openButton.type = "button";
    openButton.setAttribute("aria-label", "View details for " + project.title);
    openButton.dataset.projectId = project.id;

    const picture = document.createElement("picture");
    const image = document.createElement("img");
    image.className = "project-card__image";
    image.src = project.screenshot;
    image.alt = project.alt;
    image.loading = "lazy";
    image.decoding = "async";
    if (typeof project.screenshotWebp === "string" && project.screenshotWebp) {
      const source = document.createElement("source");
      source.type = "image/webp";
      source.srcset = project.screenshotWebp;
      picture.appendChild(source);
    }
    picture.appendChild(image);
    openButton.appendChild(picture);

    const body = createElement("div", "project-card__body");
    body.appendChild(createElement("span", "project-card__category", project.category));
    body.appendChild(createElement("span", "project-card__title", project.title));
    body.appendChild(createElement("p", "project-card__summary", project.summary));
    openButton.appendChild(body);

    const footer = createElement("div", "project-card__footer");
    const tags = createElement("div", "project-card__tags");
    (project.tools || []).slice(0, 3).forEach(function (tool) {
      tags.appendChild(createElement("span", "project-tag", tool));
    });
    footer.appendChild(tags);
    footer.appendChild(createElement("span", "project-card__more", "View details ↗"));
    article.append(openButton, footer);
    return article;
  }

  function renderProjects(category) {
    if (!grid) return;
    const filtered = category === "All"
      ? projects
      : projects.filter(function (project) {
        return project.category === category;
      });

    grid.replaceChildren();
    if (filtered.length === 0) {
      grid.appendChild(createElement("p", "project-grid__status", "No projects are listed in this category yet."));
    } else {
      filtered.forEach(function (project) {
        grid.appendChild(createCard(project));
      });
    }
    grid.setAttribute("aria-busy", "false");
  }

  function animateProjectCount(total) {
    if (!count) return;
    if (reducedMotion) {
      count.textContent = String(total).padStart(2, "0");
      return;
    }

    const startedAt = window.performance.now();
    const duration = 500;
    function update(now) {
      const progress = Math.min(1, (now - startedAt) / duration);
      count.textContent = String(Math.round(total * progress)).padStart(2, "0");
      if (progress < 1) window.requestAnimationFrame(update);
    }
    window.requestAnimationFrame(update);
  }

  function addDetail(content, heading, text, id) {
    const section = createElement("section");
    section.appendChild(createElement("h3", "", heading));
    section.appendChild(createElement("p", "", text));
    if (id) section.querySelector("p").id = id;
    content.appendChild(section);
  }

  function openProject(project, trigger) {
    if (!modal || !modalContent) return;
    previousFocus = trigger;
    modalContent.replaceChildren();

    const picture = document.createElement("picture");
    const image = document.createElement("img");
    image.className = "project-modal__image";
    image.src = project.screenshot;
    image.alt = project.alt;
    image.decoding = "async";
    if (typeof project.screenshotWebp === "string" && project.screenshotWebp) {
      const source = document.createElement("source");
      source.type = "image/webp";
      source.srcset = project.screenshotWebp;
      picture.appendChild(source);
    }
    picture.appendChild(image);
    modalContent.appendChild(picture);

    modalContent.appendChild(createElement("p", "eyebrow", project.category + " project"));
    modalContent.appendChild(createElement("h2", "", project.title));
    modalContent.appendChild(createElement("p", "section-description", project.summary));
    addDetail(modalContent, "The problem", project.problem, "modal-problem");
    addDetail(modalContent, "My contribution", project.contribution);
    if (Array.isArray(project.details)) {
      project.details.forEach(function (detail) {
        addDetail(modalContent, detail.heading, detail.text);
      });
    }

    const tools = createElement("section");
    tools.appendChild(createElement("h3", "", "Tools used"));
    const tags = createElement("div", "project-card__tags");
    (project.tools || []).forEach(function (tool) {
      tags.appendChild(createElement("span", "project-tag", tool));
    });
    tools.appendChild(tags);
    modalContent.appendChild(tools);

    const links = createElement("div", "project-modal__links");
    [createExternalLink(project.github, "GitHub"), createExternalLink(project.live, "Live demo")]
      .filter(Boolean)
      .forEach(function (link) {
        links.appendChild(link);
      });
    if (links.childElementCount > 0) modalContent.appendChild(links);

    modal.hidden = false;
    document.body.classList.add("modal-open");
    const closeButton = modal.querySelector(".project-modal__close");
    if (closeButton) closeButton.focus();
  }

  function closeProject() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (previousFocus && document.contains(previousFocus)) previousFocus.focus();
    previousFocus = null;
  }

  if (grid) {
    if (window.location.protocol === "file:") {
      projects = fallbackProjects;
      animateProjectCount(projects.length);
      renderProjects(selectedCategory);
    } else {
      fetch("data/projects.json?v=20261216")
      .then(function (response) {
        if (!response.ok) throw new Error("Project data request failed with status " + response.status);
        return response.json();
      })
      .then(function (data) {
        if (!Array.isArray(data)) throw new Error("Project data must be a JSON array.");
        projects = data;
        animateProjectCount(projects.length);
        renderProjects(selectedCategory);
      })
      .catch(function (error) {
        projects = fallbackProjects;
        animateProjectCount(projects.length);
        renderProjects(selectedCategory);
        console.warn("Project JSON could not be loaded; using the built-in project data.", error);
      });
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      selectedCategory = button.dataset.filter || "All";
      filterButtons.forEach(function (filterButton) {
        const selected = filterButton === button;
        filterButton.classList.toggle("is-active", selected);
        filterButton.setAttribute("aria-pressed", String(selected));
      });
      renderProjects(selectedCategory);
    });
  });

  if (grid) {
    grid.addEventListener("click", function (event) {
      const trigger = event.target.closest("[data-project-id]");
      if (!trigger) return;
      const project = projects.find(function (item) {
        return item.id === trigger.dataset.projectId;
      });
      if (project) openProject(project, trigger);
    });
  }

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target.matches("[data-modal-close]")) closeProject();
    });

    document.addEventListener("keydown", function (event) {
      if (modal.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeProject();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = Array.from(modal.querySelectorAll("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])"))
        .filter(function (element) {
          return element.getClientRects().length > 0;
        });
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }
})();
