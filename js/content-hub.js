!function () {
  "use strict";
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  document.addEventListener("DOMContentLoaded", function () {
    var D = window.CHYK_DATA || {};

    // Featured Talks
    (function () {
      var grid = document.getElementById("featured-talks-grid");
      var talks = D.talks || [];
      if (!grid || !talks.length) return;
      var list = talks.filter(function (t) { return t.featured; });
      if (list.length < 3) list = talks;
      grid.innerHTML = list.slice(0, 3).map(function (t) {
        var who = t.speakerType === "gurudev" ? "Pujya Gurudev" : t.speakerType === "acharya" ? "Acharya" : t.speakerType === "guest" ? "Guest Speaker" : "CHYK Member";
        return '<a class="talk-card" href="talks-and-articles.html">' +
          '<div class="talk-card-img"><img src="' + esc(t.image || "assets/placeholder.jpg") + '" alt="' + esc(t.title) + '" loading="lazy">' +
          '<span class="talk-type-badge">' + (t.type === "video" ? "Video" : "Audio") + '</span></div>' +
          '<div class="talk-card-body"><p class="talk-card-speaker-type">' + who + '</p>' +
          '<h3 class="talk-card-title">' + esc(t.title) + '</h3>' +
          '<p class="talk-card-speaker">' + esc(t.speaker) + '</p>' +
          '<p class="talk-card-desc">' + esc(t.shortDesc) + '</p></div></a>';
      }).join("");
    })();

    // Latest Articles & Essays (exclude Chinmaya Udghosh — that lives under Publications)
    (function () {
      var grid = document.getElementById("featured-articles-grid");
      var arts = (D.articles || []).filter(function (a) { return a.category !== "Chinmaya Udghosh"; });
      if (!grid || !arts.length) return;
      var list = arts.filter(function (a) { return a.featured; });
      if (list.length < 3) list = arts;
      grid.innerHTML = list.slice(0, 3).map(function (a) {
        return '<a class="article-card" href="article.html?id=' + encodeURIComponent(a.id) + '&from=content-hub.html">' +
          '<div class="article-card-img"><img src="' + esc(a.image || "assets/placeholder.jpg") + '" alt="' + esc(a.title) + '" loading="lazy"></div>' +
          '<div class="article-card-body"><p class="article-card-cat">' + esc(a.category) + '</p>' +
          '<h3 class="article-card-title">' + esc(a.title) + '</h3>' +
          '<p class="article-card-desc">' + esc(a.shortDesc) + '</p>' +
          '<div class="article-card-meta"><span>' + esc(a.author) + '</span><span>' + esc(a.readTime) + ' read</span></div>' +
          '</div></a>';
      }).join("");
    })();

    // Short Reflections (text cards — no broken thumbnails)
    (function () {
      var grid = document.getElementById("featured-reflections-grid");
      var reads = (D.magazine && D.magazine.shortReads) || [];
      if (!grid || !reads.length) return;
      grid.innerHTML = reads.slice(0, 3).map(function (r) {
        return '<a class="reflection-card" href="chinmaya-udghosh.html">' +
          '<span class="reflection-tag">' + esc(r.readTime || "Reflection") + '</span>' +
          '<h3>' + esc(r.title) + '</h3>' +
          '<p>' + esc(r.shortDesc) + '</p>' +
          '<span class="reflection-link">Read &rarr;</span></a>';
      }).join("");
    })();

    // From Instagram (link cards)
    (function () {
      var grid = document.getElementById("featured-social-grid");
      var posts = (D.social && D.social.instagram) || [];
      if (!grid || !posts.length) return;
      grid.innerHTML = posts.slice(0, 3).map(function (p) {
        return '<a class="reflection-card reflection-card--social" href="' + esc(p.link) + '" target="_blank" rel="noopener">' +
          '<span class="reflection-tag">' + esc(p.type || "Post") + '</span>' +
          '<h3>' + esc(p.title) + '</h3>' +
          '<p>' + esc(p.description) + '</p>' +
          '<span class="reflection-link">Watch on Instagram &rarr;</span></a>';
      }).join("");
    })();
  });
}();
