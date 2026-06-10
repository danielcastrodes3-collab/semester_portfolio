/* ==========================================================================
   INTERACTIVE JAVASCRIPT: CYBER-BLUEPRINT PORTFOLIO (AGM.JR)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  
  // Console welcome greeting
  console.log(
    `%c   ___   ____ __  __      _ ____  \n  / _ \\ / ___|  \\/  |    | |  _ \\ \n | |_| | |  _| |\\/| | _  | | |_) |\n |  _  | |_| | |  | || |_| |  _ < \n |_| |_|\\____|_|  |_| \\___/|_| \\_\\\n`,
    "color: #00f0ff; font-weight: bold; font-family: monospace;"
  );
  console.log(
    "%c[SYSTEM STATUS: ONLINE] Precision-engineered cyber-portfolio initialized.",
    "color: #00e676; font-family: monospace;"
  );

  /* ==========================================================================
     1. MOBILE MENU TOGGLE
     ========================================================================== */
  const menuToggleBtn = document.getElementById("menu-toggle-btn");
  const navbar = document.getElementById("global-header");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggleBtn) {
    menuToggleBtn.addEventListener("click", () => {
      navbar.classList.toggle("mobile-active");
      const icon = menuToggleBtn.querySelector("i");
      if (navbar.classList.contains("mobile-active")) {
        icon.className = "fa-solid fa-xmark";
      } else {
        icon.className = "fa-solid fa-bars-staggered";
      }
    });
  }

  // Close mobile menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (navbar.classList.contains("mobile-active")) {
        navbar.classList.remove("mobile-active");
        menuToggleBtn.querySelector("i").className = "fa-solid fa-bars-staggered";
      }
    });
  });

  /* ==========================================================================
     2. SCROLLSPY (NAVBAR HIGHLIGHTING)
     ========================================================================== */
  const sections = document.querySelectorAll("section");

  const highlightNav = () => {
    let scrollPos = window.scrollY || document.documentElement.scrollTop;
    
    // Add offset for header height
    scrollPos += 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  };

  window.addEventListener("scroll", highlightNav);
  highlightNav(); // Initial call

  /* ==========================================================================
     3. STATS COUNT-UP ANIMATION
     ========================================================================== */
  const countUpElements = document.querySelectorAll(".count-up");
  const statsSection = document.getElementById("about");
  let statsAnimated = false;

  const runCountUp = () => {
    countUpElements.forEach(el => {
      const target = parseInt(el.getAttribute("data-value"), 10);
      let count = 0;
      const duration = 1500; // ms
      const stepTime = Math.max(Math.floor(duration / target), 15);
      
      const timer = setInterval(() => {
        count += 1;
        el.textContent = count;
        if (count >= target) {
          el.textContent = target;
          clearInterval(timer);
        }
      }, stepTime);
    });
  };

  // Trigger when about section enters viewport
  if (statsSection && countUpElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !statsAnimated) {
            runCountUp();
            statsAnimated = true;
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(statsSection);
  }

  /* ==========================================================================
     4. ACADEMIC TABS AND OUTPUT FILTERING
     ========================================================================== */
  const tabButtons = document.querySelectorAll(".tab-btn");
  const outputCards = document.querySelectorAll(".output-card");
  const semBadgeText = document.getElementById("sem-badge-text");
  const courseTitleText = document.getElementById("course-title-text");

  const semDescriptions = {
    "1": "IS112 - Programming 1: Foundations of programming, system design, and creative digital outputs.",
    "2": "IS114 - Systems Analysis & ML Applications: Pre-Harvest Quality Classification (PitayaGrade) & Universal Health Care Redesign (PhilHealth)."
  };

  const filterOutputs = (semester) => {
    outputCards.forEach(card => {
      const cardSem = card.getAttribute("data-semester");
      if (cardSem === semester) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  };

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      // Set active button state
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const sem = btn.getAttribute("data-sem");
      
      // Update badge metadata
      if (semBadgeText) semBadgeText.textContent = `SEM 0${sem}`;
      if (courseTitleText) courseTitleText.textContent = semDescriptions[sem] || "";

      // Filter grid
      filterOutputs(sem);
    });
  });

  // Filter 1st semester by default on load
  filterOutputs("1");

  /* ==========================================================================
     5. PROJECT DETAILED LIGHTBOX MODAL
     ========================================================================== */
  const lightbox = document.getElementById("project-lightbox");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalOverlay = document.getElementById("modal-overlay");
  
  const modalImg = document.getElementById("modal-project-img");
  const modalMeta = document.getElementById("modal-project-meta");
  const modalTitle = document.getElementById("modal-project-title");
  const modalDesc = document.getElementById("modal-project-desc-long");
  const modalTags = document.getElementById("modal-project-tags");

  const projectDetails = {
    "figma design": {
      meta: "SEM 01 / FIGMA LAYOUTS",
      title: "Figma UI/UX Mockups",
      desc: "Developed comprehensive high-fidelity component libraries and prototype dashboards in Figma. Focused on creating modular color structures, standard spacing utilities, and accessible contrast ratios aligning with WCAG 2.1 templates. Features components for system setup, user onboarding, and database management.",
      tags: ["FIGMA", "UI / UX", "WIREFRAMING", "PROTOTYPING"]
    },
    "hci project proposal": {
      meta: "SEM 01 / SYSTEM INTERACTION DESIGN",
      title: "HCI Design System Proposal",
      desc: "Co-authored and formatted a system research design proposal tailored for Davao del Norte State College agricultural partners. Formulated detailed user persona descriptions, workflow flowcharts, and error-prevention guidelines specifically for local farmers monitoring crops in field settings.",
      tags: ["SYSTEM DESIGN", "USER RESEARCH", "HCI THEORY", "DNSC"]
    },
    "ios design": {
      meta: "SEM 01 / PHOTOSHOP WORKFLOW",
      title: "iOS Custom Mobile Mockups",
      desc: "Crafted layered mobile interfaces using Adobe Photoshop. Focused on high-fidelity visual compositing, gradient overlays, neon highlights, and system icon packaging. Implemented custom widgets showing device telemetry, calendar planning, and dark-themed notification flows.",
      tags: ["PHOTOSHOP", "MOBILE LAYOUTS", "ASSETS EDITING", "IOS"]
    },
    "pitayagrade ml system": {
      meta: "SEM 02 / CAPSTONE PROJECT",
      title: "PitayaGrade Machine Learning Portal",
      desc: "Engineered a pre-harvest dragon fruit quality classification dashboard. Trained machine learning models (EfficientNetB3 & MobileNetV2) to separate fruits into Grade A, B, C, or Reject and detect pathogens like Stem Canker (Neocytalidium dimidiatum) and Anthracnose. Built a client-side scanning interface showcasing simulated canvas filters (Resizing, Heatmap, Bounding boxes) and detailed grading records database.",
      tags: ["PYTHON", "TENSORFLOW", "OPENCV", "VANILLA JS", "ML INFERENCE", "DASHBOARD"]
    },
    "philhealth portal redesign": {
      meta: "SEM 02 / WEB DEVELOPMENT",
      title: "PhilHealth Redesigned Portal",
      desc: "Redesigned the official landing page and online portal structure for the Philippine Health Insurance Corporation (PhilHealth) using semantic HTML5 and responsive Vanilla CSS. Added accessibility controls (tab-index, screen reader aria-labels, high contrast toggles), interactive beneficiary counters, and security login portals.",
      tags: ["HTML5", "VANILLA CSS", "ACCESSIBILITY", "CSS GRID", "SECURE PORTALS"]
    }
  };

  const openLightbox = (cardTitle, cardImgSrc) => {
    const key = cardTitle.toLowerCase().trim();
    const info = projectDetails[key];

    if (!info) return;

    // Populate Modal
    if (modalImg) modalImg.src = cardImgSrc;
    if (modalMeta) modalMeta.textContent = info.meta;
    if (modalTitle) modalTitle.textContent = info.title;
    if (modalDesc) modalDesc.textContent = info.desc;
    
    if (modalTags) {
      modalTags.innerHTML = "";
      info.tags.forEach(t => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = t;
        modalTags.appendChild(span);
      });
    }

    // Show Lightbox
    if (lightbox) {
      lightbox.style.display = "flex";
      document.body.style.overflow = "hidden"; // Prevent background scroll
    }
  };

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.style.display = "none";
      document.body.style.overflow = "auto"; // Re-enable scroll
    }
  };

  // Bind click to output card images / hover overlays
  outputCards.forEach(card => {
    const overlay = card.querySelector(".output-hover");
    const img = card.querySelector(".output-img");
    const titleEl = card.querySelector(".output-title");
    
    if (overlay && img && titleEl) {
      overlay.addEventListener("click", () => {
        openLightbox(titleEl.textContent, img.src);
      });
    }
  });

  // Close button and overlay hooks
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeLightbox);
  if (modalOverlay) modalOverlay.addEventListener("click", closeLightbox);

  // Close modal on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  /* ==========================================================================
     6. CONTACT FORM SIMULATION
     ========================================================================== */
  const contactForm = document.getElementById("form-contact");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const submitBtn = document.getElementById("btn-submit-form");
      const btnText = submitBtn.querySelector(".btn-text");
      const btnIcon = submitBtn.querySelector("i");
      
      const name = document.getElementById("input-name").value;
      
      // Cyber-style transmit animation
      btnText.textContent = "TRANSMITTING DATA...";
      btnIcon.className = "fa-solid fa-spinner fa-spin";
      submitBtn.style.pointerEvents = "none";
      submitBtn.style.opacity = "0.7";

      setTimeout(() => {
        btnText.textContent = "TRANSMISSION SUCCESSFUL";
        btnIcon.className = "fa-solid fa-check";
        submitBtn.style.backgroundColor = "#00e676";
        submitBtn.style.borderColor = "#00e676";
        submitBtn.style.color = "#02070f";
        submitBtn.style.boxShadow = "0 0 15px rgba(0, 230, 118, 0.4)";

        // Reset form inputs
        contactForm.reset();

        setTimeout(() => {
          // Reset button back to normal
          btnText.textContent = "TRANSMIT MESSAGE";
          btnIcon.className = "fa-solid fa-paper-plane";
          submitBtn.style.backgroundColor = "";
          submitBtn.style.borderColor = "";
          submitBtn.style.color = "";
          submitBtn.style.boxShadow = "";
          submitBtn.style.pointerEvents = "auto";
          submitBtn.style.opacity = "1";
        }, 3000);

      }, 1800);
    });
  }

});
