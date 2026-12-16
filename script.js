document.addEventListener("DOMContentLoaded", () => {
    // 1. Theme toggle with localStorage persistence
    const themeToggle = document.getElementById("theme-toggle");
    const root = document.documentElement;
  
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      root.setAttribute("data-theme", savedTheme);
    }
  
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  
    // 2. Toggle BibTeX citation snippet
    const bibtexBtn = document.getElementById("bibtex-btn");
    const bibtexBox = document.getElementById("bibtex-box");
  
    if (bibtexBtn && bibtexBox) {
      bibtexBtn.addEventListener("click", () => {
        const isHidden = bibtexBox.hasAttribute("hidden");
        if (isHidden) {
          bibtexBox.removeAttribute("hidden");
          bibtexBtn.textContent = "Hide BibTeX";
        } else {
          bibtexBox.setAttribute("hidden", "");
          bibtexBtn.textContent = "BibTeX";
        }
      });
    }
  
    // 3. Highlight active navigation link
    const navLinks = document.querySelectorAll(".site-nav a");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      });
    });
  });