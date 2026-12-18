const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];

const menuToggle = $("#menuToggle");
const nav = $("#nav");
menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.setAttribute("aria-label", opened ? "Close navigation" : "Open navigation");
});
$$(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Animated job titles
const roles = ["Java Developer", "ServiceNow Developer", "Software Developer"];
const typedRole = $("#typedRole");
let roleIndex = 0, charIndex = 0, deleting = false;
function typeRole() {
  const current = roles[roleIndex];
  typedRole.textContent = current.slice(0, charIndex);
  if (!deleting && charIndex < current.length) charIndex++;
  else if (!deleting) { deleting = true; setTimeout(typeRole, 1300); return; }
  else if (charIndex > 0) charIndex--;
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  setTimeout(typeRole, deleting ? 48 : 95);
}
typeRole();

// Theme toggle remembers the visitor's choice on this device.
const themeToggle = $("#themeToggle");
if (localStorage.getItem("sukanya-theme") === "light") document.body.classList.add("light");
themeToggle.textContent = document.body.classList.contains("light") ? "☾" : "☼";
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const light = document.body.classList.contains("light");
  localStorage.setItem("sukanya-theme", light ? "light" : "dark");
  themeToggle.textContent = light ? "☾" : "☼";
});

// Reveal sections as they enter the viewport.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
$$(".reveal").forEach(el => revealObserver.observe(el));

// Project category filters.
$$(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    $$(".filter-btn").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    $$(".project-card").forEach(card => {
      card.classList.toggle("hide", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

// Scroll progress, active navigation, and back-to-top.
const progress = $("#scrollProgress");
const backTop = $("#backTop");
const navLinks = $$(".nav a");
const sections = navLinks.map(link => $(link.getAttribute("href"))).filter(Boolean);
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  backTop.classList.toggle("show", window.scrollY > 500);
  let active = "";
  sections.forEach(section => { if (window.scrollY >= section.offsetTop - 150) active = section.id; });
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${active}`));
}
window.addEventListener("scroll", onScroll, {passive:true});
onScroll();
backTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

// Copy email address.
const toast = $("#toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
$("#copyEmail").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("singapogusukanya@gmail.com");
    showToast("Email address copied!");
  } catch {
    showToast("Email: singapogusukanya@gmail.com");
  }
});
$("#year").textContent = new Date().getFullYear();
