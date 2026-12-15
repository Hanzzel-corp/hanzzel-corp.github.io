(function () {
  "use strict";
  // Fixed event taxonomy: no email addresses, message bodies, input values or raw query strings.
  var config = window.HANZZEL_ANALYTICS;
  var site = document.documentElement.getAttribute("data-analytics-site");
  if (!config || !config.websites || !site) return;
  if (navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;
  var websiteId = config.websites[site];
  var validId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (typeof websiteId !== "string" || !validId.test(websiteId)) return;
  if (document.querySelector("script[data-hanzzel-tracker]")) return;
  var tracker = document.createElement("script");
  tracker.defer = true;
  tracker.src = (config.host || "https://cloud.umami.is").replace(/\/$/, "") + "/script.js";
  tracker.setAttribute("data-hanzzel-tracker", "true");
  tracker.setAttribute("data-website-id", websiteId);
  tracker.setAttribute("data-domains", "hanzzel-corp.github.io");
  tracker.setAttribute("data-do-not-track", "true");
  tracker.setAttribute("data-exclude-search", "true");
  tracker.setAttribute("data-exclude-hash", "true");
  document.head.appendChild(tracker);
  var allowed = new Set(["contact_intent","consulting_intent","book_question_intent","book_order_intent","partnership_view","blue_arrow_view","store_view","knowledge_map_view","antivirus_view","laptop_view","demo_open","demo_interaction","graph_interaction","configurator_interaction","github_outbound","linkedin_outbound","research_source_outbound"]);
  function emit(name) {
    if (!allowed.has(name) || !window.umami || typeof window.umami.track !== "function") return;
    try { window.umami.track(name); } catch (_) { /* analytics cannot block navigation */ }
  }
  function classify(el) {
    var explicit = el.getAttribute("data-hanzzel-event");
    if (allowed.has(explicit)) return explicit;
    if (el.tagName !== "A") return null;
    var raw = el.getAttribute("href") || "";
    var path = location.pathname;
    if (/^mailto:/i.test(raw)) {
      if (site === "store") {
        var section = el.closest("#consultoria");
        if (section) return "consulting_intent";
        if (el.closest("#grid-books")) {
          return el.classList.contains("ghost") ? "book_question_intent" : "book_order_intent";
        }
      }
      return "contact_intent";
    }
    var u; try { u = new URL(raw, location.href); } catch (_) { return null; }
    if (!/^https?:$/.test(u.protocol)) return null;
    if (u.origin === location.origin) {
      if (u.hash && /^#(?:demo|cq-animation|enterprise-pilot|hml-config|evidence-lab)$/.test(u.hash)) return "demo_open";
      if (u.pathname === path) return null;
      if (/^\/(?:en\/)?partnerships\//.test(u.pathname)) return "partnership_view";
      if (/^\/(?:en\/)?research\/blue-arrow\/visor\//.test(u.pathname)) return "demo_open";
      if (/^\/(?:en\/)?research\/blue-arrow\//.test(u.pathname)) return "blue_arrow_view";
      if (/^\/hanzzel-store\//.test(u.pathname)) return "store_view";
      if (/^\/(?:en\/)?knowledge-map\//.test(u.pathname)) return "knowledge_map_view";
      if (/^\/antivirus\//.test(u.pathname)) return "antivirus_view";
      if (/^\/hanzzel-modular-laptop\//.test(u.pathname)) return "laptop_view";
    }
    if (u.hostname === "github.com") return "github_outbound";
    if (u.hostname === "www.linkedin.com" || u.hostname === "linkedin.com") return "linkedin_outbound";
    if (u.hostname === "doi.org" || u.hostname === "orcid.org") return "research_source_outbound";
    return null;
  }
  document.addEventListener("click", function (event) {
    var el = event.target && event.target.closest && event.target.closest("a,button,[data-hanzzel-event]");
    if (!el) return;
    var name = classify(el);
    if (name) emit(name);
    else if (el.closest("#demo") && el.tagName === "BUTTON") emit("demo_interaction");
    else if (el.closest("#km-interactive") && el.tagName === "BUTTON") emit("graph_interaction");
  }, true);
  document.addEventListener("change", function (event) {
    var el = event.target;
    if (!el || !el.closest) return;
    if (el.closest("#hml-config")) emit("configurator_interaction");
    else if (el.closest("#km-interactive")) emit("graph_interaction");
  }, true);
})();
