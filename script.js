const screens = Array.from(
  document.querySelectorAll("[data-screen]")
);

const nextButtons = Array.from(
  document.querySelectorAll("[data-next]")
);

const backButtons = Array.from(
  document.querySelectorAll("[data-back]")
);

const restartButtons = Array.from(
  document.querySelectorAll("[data-restart]")
);

const progressLabel =
  document.getElementById("progress-label");

const experienceNav =
  document.querySelector(".experience-nav");

let currentScreen = 0;

const labels = [
  "Introduction",
  "Environment 1 of 4",
  "Response 1 of 4",
  "Environment 2 of 4",
  "Response 2 of 4",
  "Environment 3 of 4",
  "Response 3 of 4",
  "Environment 4 of 4",
  "Response 4 of 4",
  "Final reflection",
  "Complete"
];

const navScreens = new Set([
  1, 2, 3, 4, 5, 6, 7, 8, 9
]);

function showScreen(index, options = {}) {
  const {
    focus = true
  } = options;

  const clampedIndex = Math.max(
    0,
    Math.min(index, screens.length - 1)
  );

  currentScreen = clampedIndex;

  screens.forEach((screen, i) => {
    const isCurrent = i === currentScreen;

    screen.classList.toggle(
      "is-active",
      isCurrent
    );

    screen.setAttribute(
      "aria-hidden",
      isCurrent ? "false" : "true"
    );
  });

  if (progressLabel) {
    progressLabel.textContent =
      labels[currentScreen] ?? "";
  }

  if (experienceNav) {
    experienceNav.hidden =
      !navScreens.has(currentScreen);
  }

  backButtons.forEach((button) => {
    button.disabled =
      currentScreen <= 0;
  });

  nextButtons.forEach((button) => {
    const isGlobalNext =
      button.closest(".experience-nav");

    if (isGlobalNext) {
      button.disabled =
        currentScreen >= screens.length - 1;
    }
  });

  window.scrollTo({
    top: 0,
    behavior: "auto"
  });

  if (focus) {
    const activeScreen =
      screens[currentScreen];

    requestAnimationFrame(() => {
      activeScreen?.focus({
        preventScroll: true
      });
    });
  }
}

function goNext() {
  if (currentScreen < screens.length - 1) {
    showScreen(currentScreen + 1);
  }
}

function goBack() {
  if (currentScreen > 0) {
    showScreen(currentScreen - 1);
  }
}

function restart() {
  showScreen(0);
}

nextButtons.forEach((button) => {
  button.addEventListener(
    "click",
    goNext
  );
});

backButtons.forEach((button) => {
  button.addEventListener(
    "click",
    goBack
  );
});

restartButtons.forEach((button) => {
  button.addEventListener(
    "click",
    restart
  );
});


/* =========================================
   KEYBOARD NAVIGATION
   ========================================= */

document.addEventListener(
  "keydown",
  (event) => {
    const activeTag =
      document.activeElement
        ?.tagName
        ?.toLowerCase();

    const isTyping =
      activeTag === "textarea" ||
      activeTag === "input" ||
      activeTag === "select";

    if (isTyping) {
      return;
    }

    if (!navScreens.has(currentScreen)) {
      return;
    }

    if (event.key === "ArrowRight") {
      goNext();
    }

    if (event.key === "ArrowLeft") {
      goBack();
    }
  }
);

showScreen(0, {
  focus: false
});
