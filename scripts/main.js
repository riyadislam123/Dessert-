const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const toTopBtn = document.querySelector(".to-top");
const yearSpan = document.getElementById("year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const handleToTop = () => {
  if (!toTopBtn) return;
  if (window.scrollY > 320) {
    toTopBtn.classList.add("visible");
  } else {
    toTopBtn.classList.remove("visible");
  }
};

window.addEventListener("scroll", handleToTop);

if (toTopBtn) {
  toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
