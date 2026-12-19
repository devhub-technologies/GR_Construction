/* Logo preloader: page open / refresh / link click */
(function () {
  var pre = document.querySelector(".preloader");
  if (!pre) return;

  var MIN_TIME = 2000;   // logo stays at least 2 seconds
  var MAX_TIME = 6000;   // safety: hide even if the page never finishes loading

  function hide() {
    pre.style.display = "";            // reset display:none set by custom.js
    pre.classList.add("gr-hide");
    document.body.classList.remove("active-preloader-ovh");
  }

  function show() {
    pre.style.display = "flex";
    void pre.offsetWidth;              // reflow
    pre.classList.remove("gr-hide");
    document.body.classList.add("active-preloader-ovh");
  }

  // 1. After load, hide only once 2s have passed since the script started
  var started = Date.now();
  function onReady() {
    var wait = Math.max(0, MIN_TIME - (Date.now() - started));
    setTimeout(hide, wait);
  }
  if (document.readyState === "complete") onReady();
  else window.addEventListener("load", onReady);

  // safety fallback (must be longer than MIN_TIME)
  setTimeout(hide, MAX_TIME);

  // 2. Back / forward cache: hide immediately
  window.addEventListener("pageshow", function (e) { if (e.persisted) hide(); });

  // 3. Show the preloader when clicking a link to another page
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null;
    if (!a || e.defaultPrevented) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;

    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#" || /^(tel:|mailto:|javascript:|https:\/\/wa\.me)/i.test(href)) return;
    if (a.target === "_blank" || a.hasAttribute("download")) return;
    if (/\.(jpe?g|png|gif|webp|svg|pdf)(\?.*)?$/i.test(href)) return;     // image popup links
    if (a.classList.contains("album-item") || a.classList.contains("img-popup")) return;
    if (a.hostname && a.hostname !== window.location.hostname) return;     // external site

    show();
  });

  // 4. Refresh / address-bar navigation: show the preloader before unload
  window.addEventListener("beforeunload", function () { show(); });
})();