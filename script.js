// Minimal, interactive enhancements (no Node code) – white/blue theme compliant

// Mobile nav toggle + active link highlight
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
if (hamburger && navMenu){
  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });
}

// Smooth scroll for internal links
document.querySelectorAll('a.nav-link[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    const id = a.getAttribute("href").slice(1);
    const el = document.getElementById(id);
    if(el){
      el.scrollIntoView({behavior:"smooth", block:"start"});
      navMenu.classList.remove("open");
      hamburger.setAttribute("aria-expanded","false");
    }
  });
});

// Scroll spy
const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".nav-link");
const spy = () => {
  let current = "";
  const fromTop = window.scrollY + 100;
  sections.forEach(sec => {
    if (fromTop >= sec.offsetTop && fromTop < sec.offsetTop + sec.offsetHeight){
      current = sec.id;
    }
  });
  links.forEach(l => {
    l.classList.toggle("active", l.getAttribute("href") === `#${current}`);
  });
};
window.addEventListener("scroll", spy);
spy();

// Intersection Observer for reveal animations
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add("in");
  });
},{threshold:.12});
document.querySelectorAll("[data-animate]").forEach(el=>io.observe(el));

// Contact form (demo)
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");
if(form){
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    if(statusEl){
      statusEl.textContent = "Sending…";
      setTimeout(()=>{
        statusEl.textContent = "Thanks! Your message was sent (demo).";
        form.reset();
      }, 1000);
    }
  });
}
