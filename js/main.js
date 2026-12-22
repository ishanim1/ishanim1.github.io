document.querySelectorAll("[data-bubble]").forEach((cow) => {
  const bubble = document.getElementById(cow.dataset.bubble);
  if (!bubble) return;

  cow.addEventListener("click", () => {
    // remove and re-add the class so a second click restarts the animation
    bubble.classList.remove("show");
    void bubble.offsetWidth;
    bubble.classList.add("show");
  });

  bubble.addEventListener("animationend", () => bubble.classList.remove("show"));
});


if (location.protocol.startsWith("http")) {
  document.querySelectorAll('a[href$=".html"]').forEach((link) => {
    const href = link.getAttribute("href");
    if (!/^[a-z]+:/i.test(href)) link.setAttribute("href", href.replace(/\.html$/, ""));
  });
  if (location.pathname.endsWith(".html")) {
    const clean = location.pathname.replace(/(\/index)?\.html$/, "") || "/";
    history.replaceState(null, "", clean + location.search + location.hash);
  }
}
