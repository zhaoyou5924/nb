const topNavLinks = [...document.querySelectorAll(".nav-link")];
const drawerLinks = [...document.querySelectorAll(".drawer-link")];
const allLinks = [...topNavLinks, ...drawerLinks];
const sections = [...document.querySelectorAll("main section[id]")];
const navToggle = document.querySelector(".nav-toggle");
const mobileDrawer = document.querySelector("#mobileDrawer");

const setActiveLink = (id) => {
  allLinks.forEach((link) => {
    const isMatch = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-active", isMatch);
  });
};

const observer = new IntersectionObserver(
  (entries) => {
    const visibleSection = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (visibleSection) {
      setActiveLink(visibleSection.target.id);
    }
  },
  {
    rootMargin: "-25% 0px -45% 0px",
    threshold: [0.2, 0.5, 0.75]
  }
);

sections.forEach((section) => observer.observe(section));

navToggle?.addEventListener("click", () => {
  mobileDrawer?.classList.toggle("is-open");
});

drawerLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileDrawer?.classList.remove("is-open");
  });
});
