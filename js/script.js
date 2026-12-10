// Portfolio Luca — interactions, thèmes et animations
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  // Le thème choisi est conservé lors du changement de page.
  const savedTheme = localStorage.getItem("luca-theme");
  if (savedTheme === "light") body.classList.add("light");

  function updateThemeButton() {
    const isLight = body.classList.contains("light");
    if (themeIcon) themeIcon.textContent = isLight ? "☾" : "☀";
    if (themeLabel) themeLabel.textContent = isLight ? "Mode sombre" : "Mode clair";
  }
  updateThemeButton();

  themeToggle?.addEventListener("click", () => {
    body.classList.toggle("light");
    localStorage.setItem("luca-theme", body.classList.contains("light") ? "light" : "dark");
    updateThemeButton();
  });

  // Menu mobile
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  menuToggle?.addEventListener("click", () => {
    const opened = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(opened));
    menuToggle.textContent = opened ? "✕" : "☰";
  });
  mainNav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
      if (menuToggle) menuToggle.textContent = "☰";
    });
  });

  // Création des hexagones décoratifs en JavaScript
  const hexBackground = document.getElementById("hexBackground");
  if (hexBackground) {
    for (let i = 0; i < 105; i++) {
      const hex = document.createElement("span");
      hex.className = "hex-tile";
      // Répartition pseudo-aléatoire régulière pour couvrir tout l'écran.
      const x = (i * 47 + (i % 7) * 13) % 100;
      const y = (i * 29 + (i % 9) * 11) % 100;
      hex.style.setProperty("--x", `${x}%`);
      hex.style.setProperty("--y", `${y}%`);
      hex.style.setProperty("--size", `${28 + (i % 5) * 15}px`);
      hex.style.setProperty("--opacity", `${0.14 + (i % 6) * 0.075}`);
      hex.style.setProperty("--duration", `${5 + (i % 8)}s`);
      hex.style.setProperty("--delay", `${-(i % 11)}s`);
      hexBackground.appendChild(hex);
    }
  }

  // Apparition progressive des sections au défilement
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Année automatique dans le pied de page
  document.querySelectorAll(".year").forEach(node => {
    node.textContent = new Date().getFullYear();
  });

  // Le formulaire est une démonstration front-end : il prépare un mailto.
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`[Portfolio] ${data.get("subject")}`);
    const message = encodeURIComponent(
      `Nom : ${data.get("name")}\nE-mail : ${data.get("email")}\n\n${data.get("message")}`
    );
    const note = document.getElementById("formNote");
    if (note) note.textContent = "Ton application e-mail va s'ouvrir. Remplace l'adresse de démonstration dans le code par ton adresse réelle.";
    window.location.href = `mailto:luca.exemple@email.com?subject=${subject}&body=${message}`;
  });
});
