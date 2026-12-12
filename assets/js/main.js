const $themeSwitches = document.querySelectorAll("[data-theme]");
function updateTheme(isDark) {
  document.documentElement.classList.toggle("dark", isDark);
  $themeSwitches.forEach((el) =>
    el.setAttribute("aria-pressed", (el.dataset.theme === "dark") === isDark),
  );
}

const darkModeMatcher = window.matchMedia("(prefers-color-scheme: dark)");
darkModeMatcher.addEventListener("change", () =>
  updateTheme(darkModeMatcher.matches),
);
updateTheme(darkModeMatcher.matches);

$themeSwitches.forEach((el) =>
  el.addEventListener("click", () => updateTheme(el.dataset.theme === "dark")),
);

// community slider controls
const $community = document.querySelector(".community_container");
const $communityInner = document.querySelector(".community_inner");
const $communityLeft = document.querySelector(".community_page_left");
const $communityRight = document.querySelector(".community_page_right");
const $communitySwitches = document.querySelectorAll("[data-community]");
if ($community) {
  const updateButtonVisibility = () => {
    const scrollLeft = $communityInner.scrollLeft;
    const maxScrollLeft =
      $communityInner.scrollWidth - $communityInner.clientWidth;

    $communityLeft.style.display = scrollLeft > 0 ? "block" : "none";
    $communityRight.style.display =
      scrollLeft < maxScrollLeft ? "block" : "none";
  };

  const scrollBy = 330;

  $communityLeft.addEventListener("click", () => {
    const current = $communityInner.scrollLeft;
    const left = Math.max(0, current - scrollBy);
    $communityInner.scrollTo({ left, behavior: "smooth" });
  });

  $communityRight.addEventListener("click", () => {
    const current = $communityInner.scrollLeft;
    const max = $communityInner.scrollWidth;
    const left = Math.min(max, current + scrollBy);
    $communityInner.scrollTo({ left, behavior: "smooth" });
  });

  $communityInner.addEventListener("scroll", updateButtonVisibility);
  window.addEventListener("resize", updateButtonVisibility);

  updateButtonVisibility();

  const updateCommunity = (view) => {
    $community.classList.toggle("community--tech", view === "tech");
    $communitySwitches.forEach((el) =>
      el.setAttribute("aria-pressed", el.dataset.community === view),
    );
  };
  $communitySwitches.forEach((el) =>
    el.addEventListener("click", () => updateCommunity(el.dataset.community)),
  );
  updateCommunity("person");
}
