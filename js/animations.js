/* GR Construction: scroll-reveal animations (all pages) */
(function () {
  var groups = [
    [".about-us-one .about-content", "from-left"],
    [".about-us-one .col-md-5", "from-right"],
    [".gr-svc-row > [class*=col-]", "from-bottom"],
    [".facts-sec .fact-box", "zoom-in"],
    [".folder-grid .folder-card", "from-bottom"],
    [".album-top", "from-bottom"],
    [".album-grid .album-item", "zoom-in"],
    [".why-choose-us .row > [class*=col-]", "from-bottom"],
    [".contact-box-gr", "from-bottom"],
    [".testimonials-carousel", "from-bottom"],
    [".get-a-qoute", "from-bottom"],
    [".single-blog-style-one .img-box", "zoom-in"],
    [".single-blog-style-one .text-box", "from-bottom"],
    [".sidebar .single-sidebar", "from-right"],
    [".call-to-action-style-one .thm-container", "zoom-in"]
  ];
  var els = [];
  groups.forEach(function (g) {
    var list = document.querySelectorAll(g[0]);
    for (var i = 0; i < list.length; i++) {
      list[i].classList.add("reveal", g[1]);
      list[i].style.animationDelay = ((i % 4) * 0.12) + "s";
      els.push(list[i]);
    }
  });

  function start() {
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in-view"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  // wait for the preloader to finish so top-of-page animations are seen
  if (document.readyState === "complete") { setTimeout(start, 300); }
  else { window.addEventListener("load", function () { setTimeout(start, 500); }); }
})();
