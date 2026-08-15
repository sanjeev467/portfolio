const progress = document.getElementById("progress"),
  nav = document.querySelector(".nav");
window.addEventListener("scroll", () => {
  const y = scrollY,
    max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max ? (y / max) * 100 : 0) + "%";
  nav.classList.toggle("scrolled", y > 20);
});
const jobs = document.querySelectorAll(".job");
jobs.forEach((j) =>
  j.addEventListener("click", () => {
    jobs.forEach((x) => x.classList.remove("active"));
    j.classList.add("active");
  }),
);
const copy = document.getElementById("copyEmail");
copy.addEventListener("click", async () => {
  await navigator.clipboard.writeText("sanjeevpandey467@gmail.com");
  const old = copy.innerHTML;
  copy.innerHTML = "Copied ✓";
  setTimeout(() => (copy.innerHTML = old), 1600);
});
const reveals = document.querySelectorAll(
  ".project,.job,.about-text,.skills,.education,.terminal",
);
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
reveals.forEach((e) => io.observe(e));
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelectorAll(".nav nav a");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("menu-open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("menu-open");
  });
});
