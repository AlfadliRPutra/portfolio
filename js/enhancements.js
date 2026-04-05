(function () {
  "use strict";

  // --- Scroll Reveal ---
  var revealElements = document.querySelectorAll(".scroll-reveal");
  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach(function (el, i) {
    el.style.transitionDelay = (i % 3) * 0.15 + "s";
    revealObserver.observe(el);
  });

  // --- Hero Floating Particles ---
  var particleContainer = document.getElementById("heroParticles");
  if (particleContainer) {
    for (var i = 0; i < 25; i++) {
      var particle = document.createElement("div");
      particle.classList.add("hero-particle");
      var size = Math.random() * 5 + 2;
      particle.style.width = size + "px";
      particle.style.height = size + "px";
      particle.style.left = Math.random() * 100 + "%";
      particle.style.animationDuration = Math.random() * 15 + 10 + "s";
      particle.style.animationDelay = Math.random() * 10 + "s";
      particleContainer.appendChild(particle);
    }
  }

  // --- Tilt effect on service boxes ---
  var serviceBoxes = document.querySelectorAll(".service-box");
  serviceBoxes.forEach(function (box) {
    box.addEventListener("mousemove", function (e) {
      var rect = box.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var centerX = rect.width / 2;
      var centerY = rect.height / 2;
      var rotateX = ((y - centerY) / centerY) * -4;
      var rotateY = ((x - centerX) / centerX) * 4;
      box.style.transform =
        "translateY(-10px) perspective(800px) rotateX(" +
        rotateX + "deg) rotateY(" + rotateY + "deg)";
    });
    box.addEventListener("mouseleave", function () {
      box.style.transform =
        "translateY(0) perspective(800px) rotateX(0) rotateY(0)";
    });
  });

  // --- Navbar brand ---
  var navbar = document.getElementById("mainNav");
  if (navbar) {
    var brand = navbar.querySelector(".navbar-brand");
    if (brand) {
      brand.innerHTML = "PORTFOLIO";
    }
  }

  // --- Dark Mode Toggle ---
  var darkToggle = document.getElementById("darkModeToggle");
  var darkIcon = document.getElementById("darkModeIcon");
  var savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (darkIcon) darkIcon.className = "ri-sun-line";
  }

  if (darkToggle) {
    darkToggle.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
      var isDark = document.body.classList.contains("dark-mode");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      if (darkIcon) {
        darkIcon.className = isDark ? "ri-sun-line" : "ri-moon-line";
      }
    });
  }

  // --- Portfolio Filter ---
  var filterBtns = document.querySelectorAll(".filter-btn");
  var portfolioItems = document.querySelectorAll(".portfolio-item");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = this.getAttribute("data-filter");

      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      this.classList.add("active");

      portfolioItems.forEach(function (item) {
        if (filter === "all" || item.getAttribute("data-category") === filter) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  // --- Animated Count-Up for Stats ---
  var statNumbers = document.querySelectorAll(".stat-number[data-count]");
  var countObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseInt(el.getAttribute("data-count"), 10);
          var duration = 1500;
          var start = 0;
          var startTime = null;

          function animate(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            el.textContent = Math.floor(eased * target);
            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              el.textContent = target;
            }
          }

          requestAnimationFrame(animate);
          countObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(function (el) {
    countObserver.observe(el);
  });

  // --- Parallax effect on hero background ---
  var intro = document.querySelector(".intro.bg-image");
  if (intro) {
    window.addEventListener("scroll", function () {
      var scrolled = window.pageYOffset;
      if (scrolled < window.innerHeight) {
        intro.style.backgroundPositionY = scrolled * 0.4 + "px";
      }
    });
  }

  // --- Magnetic effect on hero buttons ---
  var heroButtons = document.querySelectorAll(".btn-hero, .btn-hero-outline");
  heroButtons.forEach(function (btn) {
    btn.addEventListener("mousemove", function (e) {
      var rect = btn.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = "translateY(-3px) translate(" + x * 0.15 + "px, " + y * 0.15 + "px)";
    });
    btn.addEventListener("mouseleave", function () {
      btn.style.transform = "translateY(0) translate(0, 0)";
    });
  });

  // --- Typed cursor styling ---
  var style = document.createElement("style");
  style.textContent = ".typed-cursor { color: #06b6d4 !important; font-weight: 300; }";
  document.head.appendChild(style);
})();
