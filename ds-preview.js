/* Sidebar for the design system preview site.
   One nav list, rendered into every page, so a new page is added here once
   and never copied by hand into a dozen files. */
(function () {
  var VERSION = "v1.3.0";

  var NAV = [
    { group: null, items: [["index.html", "Overview"]] },
    { group: "Foundations", items: [
      ["color.html", "Color"],
      ["typography.html", "Typography"],
      ["spacing.html", "Spacing and layout"],
      ["shape.html", "Shape and elevation"]
    ]},
    { group: "Components", items: [
      ["buttons.html", "Buttons and links"],
      ["navigation.html", "Navigation"],
      ["badges.html", "Badges and tags"],
      ["cards.html", "Cards"],
      ["editorial.html", "Editorial"],
      ["media.html", "Media and data"]
    ]}
  ];

  var here = location.pathname.split("/").pop() || "index.html";

  var side = document.createElement("nav");
  side.className = "ds-side";

  var html = '<a class="brand" href="index.html">' +
             '<span class="nm">Amie\u2019s<br>Design System</span>' +
             '<span class="ver">' + VERSION + '</span></a>';

  NAV.forEach(function (sec) {
    if (sec.group) html += '<div class="grp">' + sec.group + "</div>";
    sec.items.forEach(function (it) {
      var cls = it[0] === here ? "nav here" : "nav";
      html += '<a class="' + cls + '" href="' + it[0] + '">' + it[1] + "</a>";
    });
  });
  side.innerHTML = html;

  var burger = document.createElement("button");
  burger.className = "ds-burger";
  burger.type = "button";
  burger.textContent = "Menu";
  burger.setAttribute("aria-label", "Open the section menu");
  burger.addEventListener("click", function () {
    side.classList.toggle("open");
  });

  var layout = document.querySelector(".ds-layout");
  layout.insertBefore(side, layout.firstChild);
  document.body.appendChild(burger);

  /* on a phone the drawer sits over the page, so any choice should close it */
  side.addEventListener("click", function (e) {
    if (e.target.classList.contains("nav")) side.classList.remove("open");
  });
})();
