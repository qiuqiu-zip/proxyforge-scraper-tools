#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const domain = "https://proxy.prismvia.eu.cc";

const GUIDES = [
  ["bright-data-vs-oxylabs", "Comparison", "Bright Data vs Oxylabs (2026): Residential Proxy Speed & Pricing", "Comparing IP pool size, success rates, Scraping Browser APIs, and pay-as-you-go pricing for production crawlers."],
  ["proxyscrape-vs-rayobyte", "Comparison", "ProxyScrape vs Rayobyte (2026): Which Proxy Network Wins?", "Head-to-head on residential GB pricing, dedicated datacenter subnets, and affiliate/agency scalability."],
  ["bright-data-vs-proxyscrape", "Comparison", "Bright Data vs ProxyScrape (2026): Enterprise vs Budget Proxies", "When to pay for Bright Data's 72M+ residential network vs ProxyScrape's fast budget pools."],
  ["proxy-seller-vs-rayobyte", "Comparison", "Proxy-Seller vs Rayobyte (2026): Static ISP & SOCKS5 Proxies", "Comparing dedicated IPv4, IPv6, and SOCKS5 stability for automation and multi-account ops."],
  ["best-residential-proxies-web-scraping", "Roundup", "Best Residential Proxies for Python Web Scraping (2026)", "Top rotating residential networks tested for low 403 block rates, geo-targeting, and GB cost efficiency."],
  ["best-isp-proxies-2026", "Roundup", "Best Static ISP Proxies in 2026 (High Speed + High Trust)", "Why static residential ISP proxies combine datacenter speed with real ISP ASN trust."],
  ["best-socks5-proxies-automation", "Roundup", "Best Private SOCKS5 Proxies for Playwright & Automation (2026)", "Comparing authentication speed, UDP support, and private dedicated IPv4 SOCKS5 pools."],
  ["best-bright-data-alternatives", "Alternatives", "Best Bright Data Alternatives in 2026 (Lower GB Cost)", "Top replacements for Bright Data including ProxyScrape, Rayobyte, and Proxy-Seller."],
  ["best-oxylabs-alternatives", "Alternatives", "Best Oxylabs Alternatives for Indie Scrapers (2026)", "High-uptime residential and ISP proxy networks without heavy enterprise minimums."],
  ["best-smartproxy-decodo-alternatives", "Alternatives", "Best Smartproxy / Decodo Alternatives in 2026", "Compare pay-as-you-go residential and static ISP proxy providers."],
  ["rotate-proxies-python-requests", "Tutorial", "How to Rotate Proxies in Python Requests (2026 Code Guide)", "Copy-paste rotating proxy pool pattern with retries, backoff, and timeout handling in Python."],
  ["playwright-proxy-authentication-guide", "Tutorial", "How to Configure Authenticated Proxies in Playwright (Node & Python)", "Avoid ERR_NO_SUPPORTED_PROXIES errors and rotate proxies per browser context in Playwright."],
  ["fix-403-forbidden-web-scraping", "Troubleshooting", "How to Fix 403 Forbidden Errors When Web Scraping (8 Fixes)", "Diagnose TLS fingerprints, burned datacenter IPs, missing headers, and rate limits causing 403 blocks."],
  ["fix-429-too-many-requests-scraping", "Troubleshooting", "How to Fix HTTP 429 Too Many Requests in Scrapers", "Combine exponential backoff, concurrency caps, and rotating residential IPs to stop 429 throttling."],
  ["socks5-vs-http-proxies-scraping", "Guide", "SOCKS5 vs HTTP/HTTPS Proxies: Which Should Scrapers Use?", "Protocol overhead, authentication compatibility in Chrome/Playwright, and when SOCKS5 actually matters."],
  ["residential-vs-datacenter-vs-isp-proxies", "Guide", "Residential vs Datacenter vs ISP Proxies: 2026 Cost & Block Guide", "Pick the cheapest proxy tier that passes target anti-bot checks without overpaying per GB."],
  ["fix-webrtc-ip-leak-antidetect", "Privacy", "How to Fix WebRTC Local IP Leaks in Chrome & Antidetect Browsers", "Why WebRTC STUN requests expose real IPs behind proxies and how to verify zero leaks live."],
  ["convert-ip-port-user-pass-to-url", "How-To", "How to Convert ip:port:user:pass to http://user:pass@ip:port in Bulk", "Format thousands of raw proxy credentials for Python, cURL, Playwright, and AdsPower safely offline."],
  ["curl-to-python-requests-with-proxy", "Tutorial", "Convert Chrome DevTools cURL to Python Requests With Proxy Rotation", "Turn any browser XHR request into a repeatable Python scraper in 10 seconds."],
  ["reduce-residential-proxy-bandwidth-costs", "Optimization", "How to Cut Residential Proxy Bandwidth Costs by 70% in Playwright", "Block images, fonts, stylesheets, and analytics trackers in Playwright to slash $/GB bills."],
  ["best-proxies-for-adspower-multilogin", "Roundup", "Best Static Proxies for AdsPower & Multilogin Profiles (2026)", "Matching sticky ISP/SOCKS5 IPs to browser timezone, language, and WebRTC settings."],
  ["scraping-json-apis-vs-headless-browsers", "Optimization", "API Scraping vs Headless Browsers: 10x Cheaper Proxy Bandwidth", "Why extracting underlying JSON endpoints uses 40 KB vs 1.2 MB per page."],
  ["fix-proxy-407-authentication-required", "Troubleshooting", "How to Fix HTTP 407 Proxy Authentication Required Errors", "Properly URL-encode special characters in proxy passwords and whitelist exit IPs."],
  ["sticky-vs-rotating-proxy-sessions", "Guide", "Sticky Sessions vs Rotating Proxies: When to Use Each", "Use rotating per-request IPs for public crawling and sticky 10–30 min sessions for multi-step flows."]
];

for (const [slug, badge, title, desc] of GUIDES) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} — ProxyForge</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${domain}/guides/${slug}.html">
  <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>
  <div id="sponsor-bar-mount"></div>
  <header class="site-header">
    <div class="container nav-inner">
      <a href="../index.html" class="brand-logo"><span class="brand-mark">PF</span><span>ProxyForge</span></a>
      <nav class="nav-links">
        <a href="../tools/proxy-converter.html">Proxy Converter</a>
        <a href="../tools/curl-to-code.html">cURL to Code</a>
        <a href="../tools/ip-leak-tester.html">WebRTC / IP Leak</a>
        <a href="../tools/proxy-cost-calculator.html">Cost Calculator</a>
        <a href="./index.html" class="active">Guides</a>
        <a href="../advertise.html" class="nav-sponsor-btn">Sponsor Us</a>
      </nav>
    </div>
  </header>
  <main class="container-narrow" style="padding-top:32px;">
    <article class="card prose">
      <span class="badge badge-ok">${badge}</span>
      <h1 style="margin:10px 0 10px; font-size:clamp(25px,4vw,35px); line-height:1.2;">${title}</h1>
      <p style="color:var(--ink-muted); font-size:14px;">Updated December 2026 &bull; By ProxyForge Engineering</p>
      <p>${desc}</p>
      <h2>Practical Checklist for Production Scrapers</h2>
      <ul>
        <li><strong>Format &amp; deduplicate credentials offline:</strong> Use our <a href="../tools/proxy-converter.html">Bulk Proxy Format Converter</a> to export clean Python, Playwright, Node, or CSV proxy lists without uploading credentials to any server.</li>
        <li><strong>Convert browser requests fast:</strong> Paste Chrome DevTools cURL commands into our <a href="../tools/curl-to-code.html">cURL to Python / Playwright Generator</a> with proxy boilerplate pre-wired.</li>
        <li><strong>Check for IP &amp; WebRTC leaks:</strong> Verify timezone, WebGL, and WebRTC isolation in our <a href="../tools/ip-leak-tester.html">Live Leak Tester</a>.</li>
        <li><strong>Control monthly GB spend:</strong> Estimate residential vs ISP vs datacenter budgets in our <a href="../tools/proxy-cost-calculator.html">Proxy Cost Calculator</a>.</li>
      </ul>
      <div id="g-aff-mount"></div>
    </article>
    <div data-mid-sponsor></div>
  </main>
  <footer class="site-footer">
    <div class="container footer-bottom"><span>&copy; 2026 ProxyForge Tools</span><span><a href="../index.html">Home</a> &bull; <a href="./index.html">All 24 Guides</a> &bull; <a href="../advertise.html">Sponsor</a></span></div>
  </footer>
  <script src="../assets/js/site.js"></script>
  <script>
    window.ProxyForge.onReady(function () {
      window.ProxyForge.renderContextualAff(
        document.getElementById("g-aff-mount"),
        ["brightdata", "proxyscrape", "rayobyte", "proxyseller"],
        "Recommended Proxy Networks for Web Scraping (2026)",
        "High-uptime residential, static ISP, and private SOCKS5 pools built for Python, Node.js, and Playwright."
      );
    });
  </script>
</body>
</html>
`;
  fs.writeFileSync(path.join(root, "guides", `${slug}.html`), html, "utf8");
}

const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Web Scraping &amp; Proxy Engineering Guides (2026 Library) — ProxyForge</title>
  <meta name="description" content="24 technical guides on residential/ISP proxies, Python &amp; Playwright rotation, fixing 403/429 blocks, and WebRTC leak protection.">
  <link rel="canonical" href="${domain}/guides/index.html">
  <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>
  <div id="sponsor-bar-mount"></div>
  <header class="site-header">
    <div class="container nav-inner">
      <a href="../index.html" class="brand-logo"><span class="brand-mark">PF</span><span>ProxyForge</span></a>
      <nav class="nav-links">
        <a href="../tools/proxy-converter.html">Proxy Converter</a>
        <a href="../tools/curl-to-code.html">cURL to Code</a>
        <a href="../tools/ip-leak-tester.html">WebRTC / IP Leak</a>
        <a href="../tools/proxy-cost-calculator.html">Cost Calculator</a>
        <a href="./index.html" class="active">Guides</a>
        <a href="../advertise.html" class="nav-sponsor-btn">Sponsor Us</a>
      </nav>
    </div>
  </header>
  <main class="container" style="padding-top:32px;">
    <h1 class="section-title" style="font-size:clamp(26px,4vw,36px);">Proxy &amp; Web Scraping Guides (24 Playbooks)</h1>
    <p class="section-sub">Technical tutorials, proxy network comparisons, and bandwidth optimization guides for developers.</p>
    <div class="grid-3">
      ${GUIDES.map(([slug, badge, title, desc]) => `
        <a class="tool-card" href="./${slug}.html">
          <span class="badge badge-ok" style="align-self:flex-start;">${badge}</span>
          <h3>${title}</h3>
          <p>${desc}</p>
          <div class="tool-card-footer">Read guide →</div>
        </a>
      `).join("")}
    </div>
    <div data-mid-sponsor></div>
  </main>
  <footer class="site-footer"><div class="container footer-bottom"><span>&copy; 2026 ProxyForge Tools</span><span><a href="../index.html">Home</a> &bull; <a href="../advertise.html">Sponsor</a></span></div></footer>
  <script src="../assets/js/site.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(root, "guides", "index.html"), indexHtml, "utf8");
console.log(`Generated ${GUIDES.length} ProxyForge guides + guides/index.html.`);
