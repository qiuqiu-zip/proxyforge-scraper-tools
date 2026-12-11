(function () {
  const DEFAULT_CONFIG = {
    site: { name: "ProxyForge", contactEmail: "sponsors@prismvia.eu.cc", analytics: {} },
    sponsorBanner: { enabled: false },
    affiliates: {
      brightdata: { name: "Bright Data", tagline: "72M+ residential, ISP & mobile proxies + Scraping Browser API", url: "https://brightdata.com/", badge: "Best Enterprise", cta: "Try Bright Data Free →" },
      proxyscrape: { name: "ProxyScrape", tagline: "Fast residential & datacenter proxies with instant setup", url: "https://proxyscrape.com/?ref=njninmj", badge: "Best Value", cta: "Explore ProxyScrape →" },
      rayobyte: { name: "Rayobyte", tagline: "Ethical US/EU datacenter, ISP & residential proxies", url: "https://rayobyte.com/", badge: "Best ISP", cta: "View Rayobyte →" },
      proxyseller: { name: "Proxy-Seller", tagline: "Private IPv4, IPv6 & mobile SOCKS5/HTTP proxies", url: "https://proxy-seller.com/", badge: "Best SOCKS5", cta: "Get Private Proxies →" }
    },
    adSlots: { midPageSponsor: { enabled: false } }
  };

  function getBasePath() {
    const p = window.location.pathname;
    return (p.includes("/tools/") || p.includes("/guides/")) ? "../" : "./";
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function resolveUrl(url) {
    if (!url) return "#";
    if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("mailto:")) return url;
    if (url.startsWith("/")) return getBasePath() + url.slice(1);
    return url;
  }

  let cfg = DEFAULT_CONFIG;
  const cbs = [];

  async function init() {
    try {
      const r = await fetch(getBasePath() + "config/monetization.json", { cache: "no-cache" });
      if (r.ok) cfg = await r.json();
    } catch (_) {}
    apply(cfg);
    cbs.forEach((fn) => { try { fn(cfg); } catch (_) {} });
  }

  function apply(c) {
    const bar = document.getElementById("sponsor-bar-mount");
    if (bar && c.sponsorBanner && c.sponsorBanner.enabled) {
      const data = c.sponsorBanner[c.sponsorBanner.mode || "house"] || c.sponsorBanner.house;
      if (data) {
        let href = data.url ? resolveUrl(data.url) : "#";
        if (data.urlKey && c.affiliates && c.affiliates[data.urlKey]) href = c.affiliates[data.urlKey].url;
        const ext = href.startsWith("http");
        bar.innerHTML = `<div class="sponsor-bar"><div class="sponsor-bar-inner"><span class="sponsor-badge">${escapeHtml(data.badge || "SPONSOR")}</span><span>${escapeHtml(data.text || "")}</span><a class="sponsor-cta" href="${escapeHtml(href)}" ${ext ? 'target="_blank" rel="sponsored noopener noreferrer"' : ""}>${escapeHtml(data.ctaText || "Learn more →")}</a></div></div>`;
      }
    }
    document.querySelectorAll("[data-aff]").forEach((el) => {
      const aff = c.affiliates && c.affiliates[el.getAttribute("data-aff")];
      if (aff && aff.url) { el.href = aff.url; el.target = "_blank"; el.rel = "sponsored noopener noreferrer"; }
    });
    const email = (c.site && c.site.contactEmail) || "sponsors@prismvia.eu.cc";
    document.querySelectorAll("[data-contact-email]").forEach((el) => {
      el.href = "mailto:" + email + "?subject=ProxyForge%20Sponsorship%20Inquiry";
      if (!el.textContent.trim() || el.hasAttribute("data-fill-email")) el.textContent = email;
    });
    document.querySelectorAll("[data-mid-sponsor]").forEach((m) => {
      const s = c.adSlots && c.adSlots.midPageSponsor;
      if (!s || !s.enabled) return;
      m.innerHTML = `<div class="mid-sponsor"><div><h4>${escapeHtml(s.title)}</h4><p>${escapeHtml(s.description)}</p></div><a class="btn btn-primary btn-sm" href="${escapeHtml(resolveUrl(s.url))}">${escapeHtml(s.ctaText)}</a></div>`;
    });
  }

  function renderContextualAff(mount, keys, headline, sub) {
    if (!mount) return;
    const items = keys.map((k) => (cfg.affiliates || DEFAULT_CONFIG.affiliates)[k]).filter(Boolean);
    if (!items.length) return;
    mount.innerHTML = `<div class="aff-box"><h3>${escapeHtml(headline)}</h3><p class="aff-sub">${escapeHtml(sub)}</p><div class="aff-grid">${items.map((i) => `<div class="aff-card"><div class="aff-card-top"><span class="aff-card-name">${escapeHtml(i.name)}</span><span class="aff-card-badge">${escapeHtml(i.badge || "Recommended")}</span></div><p class="aff-card-desc">${escapeHtml(i.tagline)}</p><a class="aff-btn" href="${escapeHtml(i.url)}" target="_blank" rel="sponsored noopener noreferrer">${escapeHtml(i.cta || "Try Free →")}</a></div>`).join("")}</div><div class="aff-disclosure">Disclosure: Affiliate partnerships keep ProxyForge 100% free and browser-only.</div></div>`;
  }

  function copyText(text, btn) {
    const done = () => { if (!btn) return; const o = btn.textContent; btn.textContent = "Copied!"; setTimeout(() => { btn.textContent = o; }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(() => {});
  }

  window.ProxyForge = { getConfig: () => cfg, onReady: (fn) => cbs.push(fn), renderContextualAff, copyText, escapeHtml };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
