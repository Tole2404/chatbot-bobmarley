// Cosmic Explorer Interactive Features

document.addEventListener("DOMContentLoaded", function () {
  // Initialize main features
  initStars();
  initPlanetRotation();
  initShootingStars();
  initScrollAnimations();

  // Mobile navigation toggle
  const menuButton = document.querySelector(".mobile-menu-button");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", function () {
      mobileMenu.classList.toggle("hidden");
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });

        // Close mobile menu if open
        if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
          mobileMenu.classList.add("hidden");
        }
      }
    });
  });

  // Planet info hover effect
  const planets = document.querySelectorAll(".planet-card");
  if (planets) {
    planets.forEach((planet) => {
      planet.addEventListener("mouseenter", function () {
        this.querySelector(".planet-details")?.classList.remove("opacity-0");
      });

      planet.addEventListener("mouseleave", function () {
        this.querySelector(".planet-details")?.classList.add("opacity-0");
      });
    });
  }
});

// Generate dynamic star background
function initStars() {
  const starsContainer = document.getElementById("stars-container");
  if (!starsContainer) return;

  // Clear existing stars
  starsContainer.innerHTML = "";

  // Create stars with varying sizes and layers for parallax effect
  createStarLayer(starsContainer, 100, "stars-near");
  createStarLayer(starsContainer, 150, "stars-medium");
  createStarLayer(starsContainer, 200, "stars-far");
}

// Create a layer of stars with parallax effect
function createStarLayer(container, count, className) {
  const layer = document.createElement("div");
  layer.classList.add("absolute", "inset-0", className);

  for (let i = 0; i < count; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    // Random position
    const x = Math.random() * 100;
    const y = Math.random() * 100;

    // Random size weighted toward smaller stars
    const size = Math.random() * 2 + 0.5;

    // Random opacity
    const opacity = Math.random() * 0.5 + 0.5;

    // Random twinkle animation
    const animationDuration = 3 + Math.random() * 7; // 3-10 seconds

    // Apply styles
    star.style.cssText = `
            left: ${x}%;
            top: ${y}%;
            width: ${size}px;
            height: ${size}px;
            opacity: ${opacity};
            animation: twinkle ${animationDuration}s ease-in-out infinite;
            animation-delay: ${Math.random() * animationDuration}s;
        `;

    layer.appendChild(star);
  }

  container.appendChild(layer);
}

// Add planet rotation animation
function initPlanetRotation() {
  const planets = document.querySelectorAll(".planet");
  if (!planets.length) return;

  planets.forEach((planet) => {
    // Random rotation speed
    const rotationSpeed = 10 + Math.random() * 20; // 10-30 seconds
    planet.style.animationDuration = `${rotationSpeed}s`;
  });
}

// Create shooting stars effect
function initShootingStars() {
  const starsContainer = document.getElementById("stars-container");
  if (!starsContainer) return;

  // Create shooting stars container
  const shootingStarsContainer = document.createElement("div");
  shootingStarsContainer.classList.add("absolute", "inset-0", "overflow-hidden", "pointer-events-none");
  starsContainer.appendChild(shootingStarsContainer);

  // Function to create a single shooting star
  function createShootingStar() {
    const star = document.createElement("div");
    star.classList.add("shooting-star");

    // Random position and angle
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * (window.innerHeight / 3); // Mostly from top portion
    const angle = 30 + Math.random() * 60; // 30-90 degrees

    star.style.cssText = `
            left: ${startX}px;
            top: ${startY}px;
            transform: rotate(${angle}deg);
            animation-duration: ${3 + Math.random() * 4}s;
            animation-delay: ${Math.random() * 10}s;
        `;

    shootingStarsContainer.appendChild(star);

    // Remove after animation completes
    setTimeout(() => {
      star.remove();
    }, 10000);
  }

  // Create initial shooting stars
  for (let i = 0; i < 5; i++) {
    createShootingStar();
  }

  // Periodically create new shooting stars
  setInterval(() => {
    if (Math.random() > 0.7) {
      // 30% chance each interval
      createShootingStar();
    }
  }, 3000);
}

// Add scroll-based animations
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll(".animate-on-scroll");

  // Observer options
  const options = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  };

  // Callback function for intersection observer
  const handleIntersection = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animated");
        observer.unobserve(entry.target);
      }
    });
  };

  // Create observer
  const observer = new IntersectionObserver(handleIntersection, options);

  // Observe elements
  if (animatedElements.length) {
    animatedElements.forEach((element) => {
      observer.observe(element);
    });
  }
}

// Interactive space quiz
class SpaceQuiz {
  constructor(quizContainer) {
    this.container = quizContainer;
    this.currentQuestion = 0;
    this.score = 0;
    this.questions = [
      {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        answer: 1,
      },
      {
        question: "How many planets are in our solar system?",
        options: ["7", "8", "9", "10"],
        answer: 1,
      },
      {
        question: "What is the largest planet in our solar system?",
        options: ["Earth", "Saturn", "Jupiter", "Neptune"],
        answer: 2,
      },
      {
        question: "Which of these is NOT a moon of Jupiter?",
        options: ["Europa", "Ganymede", "Titan", "Callisto"],
        answer: 2,
      },
      {
        question: "What is the name of the galaxy we live in?",
        options: ["Andromeda", "Milky Way", "Triangulum", "Centaurus A"],
        answer: 1,
      },
    ];
  }

  init() {
    this.renderQuestion();

    this.container.addEventListener("click", (e) => {
      if (e.target.matches(".quiz-option")) {
        const selectedOption = parseInt(e.target.dataset.index);
        this.checkAnswer(selectedOption);
      } else if (e.target.matches(".next-question")) {
        this.nextQuestion();
      } else if (e.target.matches(".restart-quiz")) {
        this.restartQuiz();
      }
    });
  }

  renderQuestion() {
    const question = this.questions[this.currentQuestion];

    let html = `
            <div class="bg-gray-900 p-6 rounded-lg">
                <h3 class="text-xl font-bold mb-4 text-white">${question.question}</h3>
                <div class="space-y-3">
        `;

    question.options.forEach((option, index) => {
      html += `
                <div class="quiz-option cursor-pointer p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors" data-index="${index}">
                    ${option}
                </div>
            `;
    });

    html += `
                </div>
                <div class="mt-4 text-sm text-gray-400">Question ${this.currentQuestion + 1} of ${this.questions.length}</div>
            </div>
        `;

    this.container.innerHTML = html;
  }

  checkAnswer(selectedIndex) {
    const question = this.questions[this.currentQuestion];
    const options = this.container.querySelectorAll(".quiz-option");

    // Disable all options
    options.forEach((option) => {
      option.classList.add("pointer-events-none");
    });

    // Highlight correct and incorrect answers
    options.forEach((option, index) => {
      if (index === question.answer) {
        option.classList.add("bg-green-700");
      } else if (index === selectedIndex) {
        option.classList.add("bg-red-700");
      }
    });

    // Update score
    if (selectedIndex === question.answer) {
      this.score++;
    }

    // Add next button
    const nextButton = document.createElement("button");
    nextButton.className = "next-question mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors";
    nextButton.textContent = this.currentQuestion === this.questions.length - 1 ? "Show Results" : "Next Question";
    this.container.querySelector(".bg-gray-900").appendChild(nextButton);
  }

  nextQuestion() {
    this.currentQuestion++;

    if (this.currentQuestion < this.questions.length) {
      this.renderQuestion();
    } else {
      this.showResults();
    }
  }

  showResults() {
    const percentage = (this.score / this.questions.length) * 100;

    let html = `
            <div class="bg-gray-900 p-6 rounded-lg text-center">
                <h3 class="text-2xl font-bold mb-3 text-white">Quiz Results</h3>
                <div class="text-4xl font-bold mb-4 text-gradient">${this.score} / ${this.questions.length}</div>
                <p class="mb-6 text-gray-300">You scored ${percentage.toFixed(0)}%</p>
                <button class="restart-quiz bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors">
                    Try Again
                </button>
            </div>
        `;

    this.container.innerHTML = html;
  }

  restartQuiz() {
    this.currentQuestion = 0;
    this.score = 0;
    this.renderQuestion();
  }
}

// Initialize quiz if container exists
const quizContainer = document.getElementById("space-quiz");
if (quizContainer) {
  const quiz = new SpaceQuiz(quizContainer);
  quiz.init();
}

// Planet 3D Viewer
class PlanetViewer {
  constructor(container) {
    this.container = container;
    this.isDragging = false;
    this.prevX = 0;
    this.rotationX = 0;
    this.rotationY = 0;
  }

  init() {
    this.container.addEventListener("mousedown", (e) => {
      this.isDragging = true;
      this.prevX = e.clientX;
      this.prevY = e.clientY;
      this.container.style.cursor = "grabbing";
    });

    document.addEventListener("mouseup", () => {
      this.isDragging = false;
      this.container.style.cursor = "grab";
    });

    document.addEventListener("mousemove", (e) => {
      if (!this.isDragging) return;

      const deltaX = e.clientX - this.prevX;
      const deltaY = e.clientY - this.prevY;

      this.rotationY += deltaX * 0.5;
      this.rotationX -= deltaY * 0.5;

      // Limit rotation on X axis
      this.rotationX = Math.max(-30, Math.min(30, this.rotationX));

      this.container.style.transform = `rotateX(${this.rotationX}deg) rotateY(${this.rotationY}deg)`;

      this.prevX = e.clientX;
      this.prevY = e.clientY;
    });
  }
}

// Initialize planet viewers
const planetViewers = document.querySelectorAll(".planet-3d-viewer");
if (planetViewers.length) {
  planetViewers.forEach((viewer) => {
    const planetViewer = new PlanetViewer(viewer);
    planetViewer.init();
  });
}

// Real-time ISS tracker
function initISSTracker() {
  const issTrackerContainer = document.getElementById("iss-tracker");
  if (!issTrackerContainer) return;

  // Fetch ISS location
  async function fetchISSLocation() {
    try {
      const response = await fetch("http://api.open-notify.org/iss-now.json");
      const data = await response.json();

      if (data.message === "success") {
        const { latitude, longitude } = data.iss_position;
        updateISSPosition(latitude, longitude);
      }
    } catch (error) {
      console.error("Error fetching ISS location:", error);
    }
  }

  // Update ISS position on the tracker
  function updateISSPosition(lat, lng) {
    const latDisplay = document.getElementById("iss-lat");
    const lngDisplay = document.getElementById("iss-lng");

    if (latDisplay && lngDisplay) {
      latDisplay.textContent = parseFloat(lat).toFixed(4);
      lngDisplay.textContent = parseFloat(lng).toFixed(4);
    }

    // Update position on map (if implemented)
    const issMarker = document.getElementById("iss-marker");
    if (issMarker) {
      // Convert lat/lng to x/y coordinates on your map implementation
      // Example assuming simple mapping to container dimensions:
      const x = ((parseFloat(lng) + 180) / 360) * issTrackerContainer.offsetWidth;
      const y = ((90 - parseFloat(lat)) / 180) * issTrackerContainer.offsetHeight;

      issMarker.style.left = `${x}px`;
      issMarker.style.top = `${y}px`;
    }
  }

  // Initial fetch
  fetchISSLocation();

  // Update every 10 seconds
  setInterval(fetchISSLocation, 10000);
}

// Initialize ISS tracker
initISSTracker();
