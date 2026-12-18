// Clicking a cow shows its thought bubble, which floats up and fades away.
// Each cow button names its bubble with data-bubble="<id of the bubble>".
// The motion and timing live in css/style.css (.cow-bubble.show / bubble-float).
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

// On the live site, use addresses without ".html" (/research, /music, /contact).
// The links in the HTML keep ".html" so the pages still open straight from the folder.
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
