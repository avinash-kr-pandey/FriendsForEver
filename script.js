// DOM Elements
const pages = {
  page1: document.getElementById("page1"),
  page2: document.getElementById("page2"),
  page3: document.getElementById("page3"),
  page4: document.getElementById("page4"),
  page5: document.getElementById("page5"),
};

const buttons = {
  yesBtn1: document.getElementById("yesBtn1"),
  noBtn1: document.getElementById("noBtn1"),
  yesBtn2: document.getElementById("yesBtn2"),
  noBtn2: document.getElementById("noBtn2"),
  yesBtn3: document.getElementById("yesBtn3"),
  noBtn3: document.getElementById("noBtn3"),
  popupYesBtn: document.getElementById("popupYesBtn"),
};

const popupElements = {
  overlay: document.getElementById("popupOverlay"),
  close: document.getElementById("popupClose"),
};

const musicToggle = document.getElementById("musicToggle");
const backgroundMusic = document.getElementById("backgroundMusic");
const shapesContainer = document.getElementById("shapes-container");
const heartsContainer = document.getElementById("hearts-container");
const currentDateElement = document.getElementById("currentDate");

// Current page tracker
let currentPage = 1;
const noButtons = [];

// Initialize all NO buttons
function initializeNoButtons() {
  noButtons.push({
    element: buttons.noBtn1,
    page: 1,
    originalPosition: { x: 70, y: 60 },
    isMoving: false,
    isMobile: false,
  });
  noButtons.push({
    element: buttons.noBtn2,
    page: 3,
    originalPosition: { x: 65, y: 55 },
    isMoving: false,
    isMobile: false,
  });
  noButtons.push({
    element: buttons.noBtn3,
    page: 4,
    originalPosition: { x: 75, y: 65 },
    isMoving: false,
    isMobile: false,
  });
}

// Check if mobile
function checkIfMobile() {
  return window.innerWidth <= 768;
}

// Create floating shapes for background
function createFloatingShapes() {
  shapesContainer.innerHTML = "";
  for (let i = 0; i < 10; i++) {
    const shape = document.createElement("div");
    shape.classList.add("shape");

    const size = Math.random() * 80 + 15;
    shape.style.width = `${size}px`;
    shape.style.height = `${size}px`;
    shape.style.left = `${Math.random() * 100}%`;
    shape.style.top = `${Math.random() * 100}%`;

    const colors = [
      "rgba(255, 182, 193, 0.2)",
      "rgba(173, 216, 230, 0.2)",
      "rgba(152, 251, 152, 0.2)",
      "rgba(255, 255, 224, 0.2)",
    ];
    shape.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];
    shape.style.animationDuration = `${Math.random() * 20 + 15}s`;

    shapesContainer.appendChild(shape);
  }
}

// Create floating hearts for page 2
function createHearts() {
  heartsContainer.innerHTML = "";
  for (let i = 0; i < 12; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${Math.random() * 15 + 15}px`;
    heart.style.animationDelay = `${Math.random() * 4}s`;
    heart.style.animationDuration = `${Math.random() * 3 + 3}s`;

    heartsContainer.appendChild(heart);
  }
}

// Set current date in certificate
function setCurrentDate() {
  const now = new Date();
  const options = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  currentDateElement.textContent = now.toLocaleDateString("en-US", options);
}

// Set initial position for NO button - FIXED
function setInitialNoButtonPosition(noButton) {
  const btn = noButton.element;
  const page = pages[`page${noButton.page}`];

  if (!page || !page.classList.contains("active")) return;

  const isMobile = checkIfMobile();
  noButton.isMobile = isMobile;

  // Set mobile positions
  if (isMobile) {
    if (noButton.page === 1) {
      btn.style.left = "50%";
      btn.style.top = "75%";
      btn.style.transform = "translate(-50%, 0)";
    } else if (noButton.page === 3) {
      btn.style.left = "50%";
      btn.style.top = "70%";
      btn.style.transform = "translate(-50%, 0)";
    } else if (noButton.page === 4) {
      btn.style.left = "50%";
      btn.style.top = "80%";
      btn.style.transform = "translate(-50%, 0)";
    }
  } else {
    // Set desktop positions
    btn.style.left = `${noButton.originalPosition.x}%`;
    btn.style.top = `${noButton.originalPosition.y}%`;
    btn.style.transform = "translate(-50%, -50%)";
  }

  // Add floating animation
  btn.classList.add("no-floating");
}

// Move NO button to random position - FIXED
function moveNoButtonRandomly(noButton) {
  if (noButton.isMoving) return;

  noButton.isMoving = true;
  const btn = noButton.element;
  const page = pages[`page${noButton.page}`];

  if (!page || !page.classList.contains("active")) return;

  // Remove floating animation temporarily
  btn.classList.remove("no-floating");

  // Apply quick movement animation
  if (noButton.isMobile) {
    btn.style.animation = "quickFloatMobile 0.8s ease-in-out";
  } else {
    btn.style.animation = "quickFloat 0.8s ease-in-out";
  }

  // Get page dimensions
  const pageRect = page.getBoundingClientRect();

  // Define safe zones (avoid YES button area)
  const safeZones = noButton.isMobile
    ? [
        { x: 20, y: 80 }, // Bottom-left
        { x: 80, y: 80 }, // Bottom-right
        { x: 10, y: 70 }, // Middle-left
        { x: 90, y: 70 }, // Middle-right
        { x: 50, y: 85 }, // Bottom-center
      ]
    : [
        { x: 20, y: 20 }, // Top-left
        { x: 80, y: 20 }, // Top-right
        { x: 20, y: 80 }, // Bottom-left
        { x: 80, y: 80 }, // Bottom-right
        { x: 10, y: 50 }, // Far left
        { x: 90, y: 50 }, // Far right
      ];

  // Pick a random safe zone
  const randomZone = safeZones[Math.floor(Math.random() * safeZones.length)];

  // Add some random variation
  const variationX = Math.random() * 10 - 5;
  const variationY = Math.random() * 10 - 5;

  const newX = Math.max(5, Math.min(95, randomZone.x + variationX));
  const newY = Math.max(5, Math.min(95, randomZone.y + variationY));

  // Move to new position
  btn.style.left = `${newX}%`;
  btn.style.top = `${newY}%`;

  // Return to original position after delay
  setTimeout(() => {
    returnToOriginalPosition(noButton);
  }, 800);
}

// Return NO button to original position - FIXED
function returnToOriginalPosition(noButton) {
  const btn = noButton.element;

  // Clear animation
  btn.style.animation = "";

  // Return to original position
  if (noButton.isMobile) {
    if (noButton.page === 1) {
      btn.style.left = "50%";
      btn.style.top = "75%";
      btn.style.transform = "translate(-50%, 0)";
    } else if (noButton.page === 3) {
      btn.style.left = "50%";
      btn.style.top = "70%";
      btn.style.transform = "translate(-50%, 0)";
    } else if (noButton.page === 4) {
      btn.style.left = "50%";
      btn.style.top = "80%";
      btn.style.transform = "translate(-50%, 0)";
    }
  } else {
    btn.style.left = `${noButton.originalPosition.x}%`;
    btn.style.top = `${noButton.originalPosition.y}%`;
    btn.style.transform = "translate(-50%, -50%)";
  }

  // Restore floating animation
  setTimeout(() => {
    btn.classList.add("no-floating");
    noButton.isMoving = false;
  }, 400);
}

// Initialize all NO button positions
function initializeAllNoButtonPositions() {
  noButtons.forEach((noButton) => {
    const page = pages[`page${noButton.page}`];
    if (page.classList.contains("active")) {
      setInitialNoButtonPosition(noButton);
    }
  });
}

// Show popup when NO button is clicked
function showPopup() {
  popupElements.overlay.style.display = "flex";
}

// Hide popup
function hidePopup() {
  popupElements.overlay.style.display = "none";
}

// Page transition function
function goToPage(pageNumber) {
  // Hide all pages
  Object.values(pages).forEach((page) => {
    page.classList.remove("active");
  });

  // Show the requested page
  pages[`page${pageNumber}`].classList.add("active");
  currentPage = pageNumber;

  // Special actions for each page
  switch (pageNumber) {
    case 1:
      setTimeout(() => {
        initializeAllNoButtonPositions();
      }, 100);
      break;
    case 2:
      const typingText = document.querySelector(".typing-text");
      typingText.style.animation = "none";
      setTimeout(() => {
        typingText.style.animation =
          "typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite";
      }, 10);

      setTimeout(createHearts, 300);
      setTimeout(() => goToPage(3), 4000);
      break;
    case 3:
    case 4:
    case 5:
      setTimeout(() => {
        initializeAllNoButtonPositions();
      }, 100);
      if (pageNumber === 5) setCurrentDate();
      break;
  }
}

// NO button hover handler - FIXED
function handleNoButtonHover(noButton, event) {
  event.preventDefault();
  event.stopPropagation();

  if (noButton.isMoving) return;

  // Update mobile status
  noButton.isMobile = checkIfMobile();

  moveNoButtonRandomly(noButton);
}

// NO button click handler
function handleNoButtonClick(noButton, event) {
  event.preventDefault();
  event.stopPropagation();

  // Update mobile status
  noButton.isMobile = checkIfMobile();

  // Move button first, then show popup
  moveNoButtonRandomly(noButton);

  // Show popup after short delay
  setTimeout(() => {
    showPopup();
  }, 300);
}

// Event Listeners for YES buttons
buttons.yesBtn1.addEventListener("click", () => goToPage(2));
buttons.yesBtn2.addEventListener("click", () => goToPage(4));
buttons.yesBtn3.addEventListener("click", () => goToPage(5));

// Event Listeners for NO buttons hover - FIXED
buttons.noBtn1.addEventListener("mouseenter", (e) => {
  e.preventDefault();
  e.stopPropagation();
  handleNoButtonHover(noButtons[0], e);
});

buttons.noBtn2.addEventListener("mouseenter", (e) => {
  e.preventDefault();
  e.stopPropagation();
  handleNoButtonHover(noButtons[1], e);
});

buttons.noBtn3.addEventListener("mouseenter", (e) => {
  e.preventDefault();
  e.stopPropagation();
  handleNoButtonHover(noButtons[2], e);
});

// Event Listeners for NO buttons click - FIXED
buttons.noBtn1.addEventListener("click", (e) =>
  handleNoButtonClick(noButtons[0], e),
);
buttons.noBtn2.addEventListener("click", (e) =>
  handleNoButtonClick(noButtons[1], e),
);
buttons.noBtn3.addEventListener("click", (e) =>
  handleNoButtonClick(noButtons[2], e),
);

// Touch events for mobile - FIXED
buttons.noBtn1.addEventListener(
  "touchstart",
  (e) => {
    e.preventDefault();
    const noButton = noButtons[0];
    noButton.isMobile = true;
    handleNoButtonHover(noButton, e);
    setTimeout(() => {
      handleNoButtonClick(noButton, e);
    }, 500);
  },
  { passive: false },
);

buttons.noBtn2.addEventListener(
  "touchstart",
  (e) => {
    e.preventDefault();
    const noButton = noButtons[1];
    noButton.isMobile = true;
    handleNoButtonHover(noButton, e);
    setTimeout(() => {
      handleNoButtonClick(noButton, e);
    }, 500);
  },
  { passive: false },
);

buttons.noBtn3.addEventListener(
  "touchstart",
  (e) => {
    e.preventDefault();
    const noButton = noButtons[2];
    noButton.isMobile = true;
    handleNoButtonHover(noButton, e);
    setTimeout(() => {
      handleNoButtonClick(noButton, e);
    }, 500);
  },
  { passive: false },
);

// Popup event listeners
popupElements.close.addEventListener("click", hidePopup);
popupElements.overlay.addEventListener("click", (e) => {
  if (e.target === popupElements.overlay) hidePopup();
});
buttons.popupYesBtn.addEventListener("click", () => {
  hidePopup();
  if (currentPage < 5) goToPage(currentPage + 1);
});

// Music toggle functionality
let musicPlaying = false;
musicToggle.addEventListener("click", () => {
  if (musicPlaying) {
    backgroundMusic.pause();
    musicToggle.innerHTML = '<i class="fas fa-music"></i>';
    musicToggle.style.background = "rgba(255, 255, 255, 0.2)";
  } else {
    backgroundMusic.play().catch((e) => {
      console.log("Autoplay prevented. User interaction required.");
      musicToggle.innerHTML = '<i class="fas fa-play"></i>';
    });
    musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
    musicToggle.style.background = "rgba(255, 255, 255, 0.4)";
  }
  musicPlaying = !musicPlaying;
});

// Initialize the application
window.addEventListener("DOMContentLoaded", () => {
  initializeNoButtons();
  createFloatingShapes();

  // Set initial positions
  setTimeout(() => {
    initializeAllNoButtonPositions();
  }, 500);

  // Auto-play music with user interaction
  document.body.addEventListener(
    "click",
    () => {
      if (!musicPlaying) {
        backgroundMusic
          .play()
          .then(() => {
            musicPlaying = true;
            musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
            musicToggle.style.background = "rgba(255, 255, 255, 0.4)";
          })
          .catch((e) => {
            console.log("Audio autoplay requires explicit user interaction");
          });
      }
    },
    { once: true },
  );

  setCurrentDate();
});

// Handle window resize - FIXED
window.addEventListener("resize", () => {
  setTimeout(() => {
    initializeAllNoButtonPositions();
  }, 300);
});

// Handle orientation change
window.addEventListener("orientationchange", () => {
  setTimeout(() => {
    initializeAllNoButtonPositions();
  }, 500);
});

// Prevent context menu on NO buttons
document.addEventListener("contextmenu", (e) => {
  if (e.target.classList.contains("btn-no")) {
    e.preventDefault();
    const noButton = noButtons.find((btn) => btn.element === e.target);
    if (noButton) {
      noButton.isMobile = checkIfMobile();
      moveNoButtonRandomly(noButton);
      setTimeout(() => showPopup(), 300);
    }
  }
});
