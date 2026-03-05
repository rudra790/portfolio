// ================= TYPING EFFECT =================
const typedTextSpan = document.getElementById("typed");

const textArray = [
  "an AI & Machine Learning Enthusiast",
  "a B.Tech CSE Student",
  "a Data Science Learner",
  "a Problem Solver"
];

const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;

let textArrayIndex = 0;
let charIndex = 0;

function type() {
  if (!typedTextSpan) return;

  if (charIndex < textArray[textArrayIndex].length) {
    typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } else {
    setTimeout(erase, newTextDelay);
  }
}

function erase() {
  if (!typedTextSpan) return;

  if (charIndex > 0) {
    typedTextSpan.textContent =
      textArray[textArrayIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingDelay);
  } else {
    textArrayIndex++;

    if (textArrayIndex >= textArray.length) {
      textArrayIndex = 0;
    }

    setTimeout(type, typingDelay + 500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (typedTextSpan) {
    setTimeout(type, 1000);
  }
});


// ================= MOBILE NAVIGATION =================
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
      hamburger.innerHTML = '<i class="fas fa-times"></i>';
    } else {
      hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    }
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });
}


// ================= SCROLL REVEAL =================
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, observerOptions);

// apply animation only to sections except hero
document.querySelectorAll("section").forEach(section => {
  if (!section.classList.contains("hero")) {
    section.classList.add("hidden");
    observer.observe(section);
  }
});


// ================= PARTICLES BACKGROUND =================
if (typeof particlesJS !== "undefined") {

  particlesJS("particles-js", {

    particles: {
      number: {
        value: 50,
        density: {
          enable: true,
          value_area: 800
        }
      },

      color: {
        value: ["#00e0ff", "#b224ef"]
      },

      shape: {
        type: "circle"
      },

      opacity: {
        value: 0.5,
        random: true
      },

      size: {
        value: 3,
        random: true
      },

      line_linked: {
        enable: true,
        distance: 150,
        color: "#ffffff",
        opacity: 0.1,
        width: 1
      },

      move: {
        enable: true,
        speed: 1.5,
        random: true,
        out_mode: "out"
      }
    },

    interactivity: {
      detect_on: "window",

      events: {
        onhover: {
          enable: true,
          mode: "grab"
        },

        onclick: {
          enable: true,
          mode: "push"
        },

        resize: true
      },

      modes: {
        grab: {
          distance: 150,
          line_linked: {
            opacity: 0.5
          }
        },

        push: {
          particles_nb: 3
        }
      }
    },

    retina_detect: true
  });
}