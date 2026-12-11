# ProxyForge — Browser-Only Bulk Proxy Converter, cURL Scraper Generator & WebRTC Leak Tester

Live Web App: **https://proxy.prismvia.eu.cc/**

100% client-side developer utilities for web scraping engineers and browser automation teams. Proxy credentials, usernames, passwords, and cURL headers **never leave your browser**.

## Live Free Tools

- **Bulk Proxy Format Converter & Deduplicator:** https://proxy.prismvia.eu.cc/tools/proxy-converter.html  
  Convert mixed `ip:port:user:pass`, `user:pass@ip:port`, `http://`, and `socks5://` proxy lists into Python `requests` pools, Playwright JSON arrays, Node.js, cURL `--proxy` lines, or AdsPower/Multilogin CSVs offline.
- **cURL to Python / Node.js / Playwright Scraper Generator:** https://proxy.prismvia.eu.cc/tools/curl-to-code.html  
  Paste Chrome DevTools "Copy as cURL" requests to generate clean scraper scripts with rotating proxy hooks pre-wired.
- **Live IP, WebRTC Leak & Automation Fingerprint Tester:** https://proxy.prismvia.eu.cc/tools/ip-leak-tester.html  
  Verify exit IP, WebRTC STUN local IP masking, timezone/language alignment, WebGL renderer, and `navigator.webdriver` flags.
- **Web Scraping Bandwidth & Proxy Cost Calculator:** https://proxy.prismvia.eu.cc/tools/proxy-cost-calculator.html  
  Estimate monthly GB usage and compare Residential vs Static ISP vs Datacenter proxy costs.

## Engineering Guides

- [24 Web Scraping & Proxy Engineering Playbooks](https://proxy.prismvia.eu.cc/guides/index.html)

## Local Development

```bash
python3 -m http.server 4174
```

Zero build step, zero server logging.

## License

MIT
