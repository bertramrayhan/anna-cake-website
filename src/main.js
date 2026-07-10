import "./style.css";

const whatsappNumber = "6282244911102";

const whatsappLinks = document.querySelectorAll('a[href*="wa.me/"]');
whatsappLinks.forEach((link) => {
  link.href = `https://wa.me/${whatsappNumber}`;
});

const scrollTargets = Array.from(
  document.querySelectorAll("header[id], section[id]"),
);
const topNavbar = document.querySelector("nav.fixed");
const navLinks = topNavbar
  ? Array.from(topNavbar.querySelectorAll('a[href^="#"]'))
  : [];

const setActiveNavLink = (sectionId) => {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;

    link.classList.toggle("text-dusty-rose", isActive);
    link.classList.toggle("border-b-2", isActive);
    link.classList.toggle("border-brass-accent", isActive);
    link.classList.toggle("pb-1", isActive);
    link.classList.toggle("font-bold", isActive);
    link.classList.toggle("text-warm-espresso/70", !isActive);
  });
};

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visibleEntries = entries.filter((entry) => entry.isIntersecting);

    visibleEntries.forEach((entry) => {
      setActiveNavLink(entry.target.id);
    });
  },
  {
    rootMargin: "-35% 0px -50% 0px",
    threshold: 0,
  },
);

scrollTargets.forEach((target) => {
  target.style.scrollMarginTop = "96px";
  sectionObserver.observe(target);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("opacity-100", "translate-y-0");
        entry.target.classList.remove("opacity-0", "translate-y-10");
      }
    });
  },
  { threshold: 0.1 },
);

document.querySelectorAll("section, .group").forEach((element) => {
  element.classList.add(
    "transition-all",
    "duration-1000",
    "opacity-0",
    "translate-y-10",
  );
  revealObserver.observe(element);
});

if (scrollTargets.length > 0) {
  setActiveNavLink(scrollTargets[0].id);
}
