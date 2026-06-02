const meter = document.querySelector(".scroll-meter span");
const navLinks = [...document.querySelectorAll(".rail nav a")];
const sections = [...document.querySelectorAll("[data-section]")];
const reveals = [...document.querySelectorAll(".reveal")];
const playlistVideos = [...document.querySelectorAll("video[data-playlist]")];

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  if (meter) meter.style.height = `${Math.max(0.04, progress) * 100}%`;

  let activeId = "";
  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.42 && rect.bottom >= window.innerHeight * 0.32) {
      activeId = section.id;
    }
  }
  navLinks.forEach((link) => {
    const href = link.getAttribute("href")?.slice(1);
    link.classList.toggle("active", href === activeId);
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

reveals.forEach((node) => revealObserver.observe(node));

playlistVideos.forEach((video) => {
  const sources = video.dataset.playlist?.split("|").filter(Boolean) ?? [];
  if (sources.length < 2) return;

  let sourceIndex = 0;
  const sourceNode = video.querySelector("source");

  video.addEventListener("ended", () => {
    sourceIndex = (sourceIndex + 1) % sources.length;
    if (sourceNode) sourceNode.src = sources[sourceIndex];
    video.src = sources[sourceIndex];
    video.load();
    video.play().catch(() => {});
  });
});

window.addEventListener("scroll", updateProgress, { passive: true });

updateProgress();
