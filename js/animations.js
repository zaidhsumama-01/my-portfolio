(function () {
  document.documentElement.classList.add("js-enabled");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll("[data-reveal]");
  const typedFirstName = document.querySelector("#typed-first-name");
  const typedLastName = document.querySelector("#typed-last-name");

  if (typedFirstName && typedLastName) {
    typedFirstName.textContent = reducedMotion ? "Fawwas" : "";
    typedLastName.textContent = reducedMotion ? "Sumama" : "";

    if (!reducedMotion) {
      const typeText = function (element, text, startDelay, characterDelay) {
        window.setTimeout(function () {
          let characterIndex = 0;
          const typeNextCharacter = function () {
            if (characterIndex >= text.length) return;
            element.textContent += text.charAt(characterIndex);
            characterIndex += 1;
            window.setTimeout(typeNextCharacter, characterDelay);
          };
          typeNextCharacter();
        }, startDelay);
      };

      typeText(typedFirstName, "Fawwas", 350, 110);
      typeText(typedLastName, "Sumama", 1050, 110);
      window.setTimeout(function () {
        document.querySelector(".typewriter-cursor")?.classList.add("is-finished");
      }, 1900);
    }
  }

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) {
      item.classList.add("is-revealed");
    });
  } else {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

})();
