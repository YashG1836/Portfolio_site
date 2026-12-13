/* Renders projects from assets/data/projects.js into any element carrying
   data-projects="<tier>". Nothing here needs editing to add a project. */

(function () {
  "use strict";

  var ALL = window.PROJECTS || [];

  var ICON = {
    ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h11v11h-2V8.41L6.41 19 5 17.59 15.59 7H8V5Z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm-1 2v4a1 1 0 0 0 1 1h4v11H6V4h7Z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h11v11h-2V8.41L6.41 19 5 17.59 15.59 7H8V5Z"/></svg>',
    chevron: '<svg class="early__chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15.5 5.5 9 7 7.5l5 5 5-5L18.5 9 12 15.5Z"/></svg>'
  };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Stable anchor for each project, so a single project can be linked directly. */
  function slug(title) {
    return String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function isPdf(href) {
    return /\.pdf($|\?)/i.test(href);
  }

  function isExternal(href) {
    return /^https?:/i.test(href);
  }

  function linkHTML(link, primary) {
    var target = isExternal(link.href) || isPdf(link.href) || /\.(html|mp4)$/i.test(link.href)
      ? ' target="_blank" rel="noopener"'
      : "";
    return (
      '<a class="link-btn' + (primary ? " link-btn--primary" : "") + '" href="' + esc(link.href) + '"' + target + ">" +
      esc(link.label) +
      (isPdf(link.href) ? ICON.doc : ICON.ext) +
      "</a>"
    );
  }

  function linksHTML(links) {
    if (!links || !links.length) return "";
    return '<div class="links">' + links.map(function (l, i) { return linkHTML(l, i === 0); }).join("") + "</div>";
  }

  function chipsHTML(tech) {
    if (!tech || !tech.length) return "";
    return '<div class="chips">' + tech.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>";
  }

  /* Big editorial row — featured tier. */
  function featuredHTML(p, i) {
    var titleText = esc(p.title);
    var title = p.links && p.links.length
      ? '<a href="' + esc(p.links[0].href) + '"' + (isExternal(p.links[0].href) ? ' target="_blank" rel="noopener"' : "") + ">" + titleText + ICON.arrow + "</a>"
      : titleText;

    return (
      '<article class="project" id="' + slug(p.title) + '" data-reveal>' +
        '<div class="project__rail">' +
          '<span class="project__index">' + String(i + 1).padStart(2, "0") + "</span>" +
          (p.timeline ? '<span class="project__when">' + esc(p.timeline) + "</span>" : "") +
          (p.kind ? '<span class="project__kind">' + esc(p.kind) + "</span>" : "") +
          (p.tech && p.tech.length
            ? '<ul class="stack">' + p.tech.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>"
            : "") +
        "</div>" +
        "<div>" +
          '<h3 class="project__title">' + title + "</h3>" +
          (p.context ? '<p class="project__context">' + esc(p.context) + "</p>" : "") +
          (p.summary ? '<p class="project__summary">' + esc(p.summary) + "</p>" : "") +
          (p.highlights && p.highlights.length
            ? '<ul class="project__points">' + p.highlights.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>"
            : "") +
          (p.metric
            ? '<div class="metric"><span class="metric__value">' + esc(p.metric.value) +
              '</span><span class="metric__label">' + esc(p.metric.label) + "</span></div>"
            : "") +
          chipsHTML(p.tech) +
          linksHTML(p.links) +
        "</div>" +
      "</article>"
    );
  }

  /* Compact card — hackathon, course and applied tiers. */
  function cardHTML(p) {
    return (
      '<article class="card" id="' + slug(p.title) + '" data-reveal>' +
        '<div class="card__top">' +
          '<h3 class="card__title">' + esc(p.title) + "</h3>" +
          (p.timeline ? '<span class="card__when">' + esc(p.timeline) + "</span>" : "") +
        "</div>" +
        (p.context ? '<p class="project__context">' + esc(p.context) + "</p>" : "") +
        (p.summary ? '<p class="card__summary">' + esc(p.summary) + "</p>" : "") +
        (p.metric
          ? '<p class="card__metric"><strong>' + esc(p.metric.value) + "</strong>" + esc(p.metric.label) + "</p>"
          : "") +
        chipsHTML(p.tech) +
        linksHTML(p.links) +
      "</article>"
    );
  }

  /* One line each — early tier, inside a collapsed <details>. */
  function earlyHTML(p) {
    return (
      '<div class="early__item">' +
        "<h3>" + esc(p.title) + "</h3>" +
        (p.summary ? "<p>" + esc(p.summary) + "</p>" : "") +
        linksHTML(p.links) +
      "</div>"
    );
  }

  var RENDER = { featured: featuredHTML, hackathon: cardHTML, course: cardHTML, applied: cardHTML, early: earlyHTML };

  document.querySelectorAll("[data-projects]").forEach(function (mount) {
    var tier = mount.getAttribute("data-projects");
    var list = ALL.filter(function (p) { return p.tier === tier; });
    var render = RENDER[tier] || cardHTML;
    mount.innerHTML = list.map(render).join("");
  });

  /* data-project-count        -> every project
     data-project-count="a b"  -> projects in those tiers only */
  document.querySelectorAll("[data-project-count]").forEach(function (el) {
    var tiers = (el.getAttribute("data-project-count") || "").split(/\s+/).filter(Boolean);
    el.textContent = tiers.length
      ? ALL.filter(function (p) { return tiers.indexOf(p.tier) !== -1; }).length
      : ALL.length;
  });

  /* --- open source --------------------------------------------------------- */

  var OSS = window.OPEN_SOURCE || { merged: [], review: [] };
  var GH = "https://github.com/";
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8L12 2.8Z"/></svg>';

  function starsHTML(stars) {
    return stars ? '<span class="oss__stars">' + STAR + esc(stars) + "</span>" : "";
  }

  function repoHTML(r) {
    return (
      '<article class="oss__repo" data-reveal>' +
        '<div class="oss__head">' +
          '<a class="oss__name" href="' + GH + esc(r.repo) + '" target="_blank" rel="noopener">' + esc(r.name) + ICON.arrow + "</a>" +
          '<p class="oss__meta">' + starsHTML(r.stars) + (r.about ? "<span>" + esc(r.about) + "</span>" : "") + "</p>" +
        "</div>" +
        '<ul class="oss__prs">' +
          r.prs.map(function (pr) {
            var href = GH + esc(r.repo) + "/pull/" + pr.number;
            return (
              "<li>" +
                '<a class="oss__num" href="' + href + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">#' + pr.number + "</a>" +
                "<div>" +
                '<a class="oss__title" href="' + href + '" target="_blank" rel="noopener">' + esc(pr.title) + "</a>" +
                '<p class="oss__status">' +
                  '<span class="tag tag--live">Merged</span>' +
                  (pr.merged ? '<span class="oss__when">' + esc(pr.merged) + "</span>" : "") +
                  (pr.issue
                    ? '<a class="oss__issue" href="' + GH + esc(r.repo) + "/issues/" + pr.issue + '" target="_blank" rel="noopener">fixes #' + pr.issue + ", which I reported</a>"
                    : "") +
                "</p>" +
                "</div>" +
              "</li>"
            );
          }).join("") +
        "</ul>" +
      "</article>"
    );
  }

  function reviewHTML(list) {
    if (!list || !list.length) return "";
    return (
      '<div class="oss__review" data-reveal>' +
        '<p class="mono">Open, in review</p>' +
        "<ul>" +
          list.map(function (r) {
            var nums = r.numbers.map(function (n) {
              return '<a href="' + GH + esc(r.repo) + "/pull/" + n + '" target="_blank" rel="noopener">#' + n + "</a>";
            }).join(" ");
            return (
              "<li>" +
                '<span class="oss__review-repo">' + esc(r.name) + starsHTML(r.stars) + "</span>" +
                '<span class="oss__review-title">' + esc(r.title) + "</span>" +
                '<span class="oss__review-nums">' + nums + "</span>" +
              "</li>"
            );
          }).join("") +
        "</ul>" +
      "</div>"
    );
  }

  document.querySelectorAll("[data-oss]").forEach(function (mount) {
    mount.innerHTML =
      '<div class="oss__list">' + OSS.merged.map(repoHTML).join("") + "</div>" +
      reviewHTML(OSS.review) +
      (OSS.all
        ? '<div class="oss__more"><a class="btn btn--outline" href="' + esc(OSS.all) + '" target="_blank" rel="noopener">Every merged PR on GitHub' + ICON.arrow + "</a></div>"
        : "");
  });

  document.querySelectorAll("[data-oss-count]").forEach(function (el) {
    el.textContent = OSS.merged.reduce(function (n, r) { return n + r.prs.length; }, 0);
  });

  document.querySelectorAll("[data-early-chevron]").forEach(function (el) {
    el.outerHTML = ICON.chevron;
  });
})();
