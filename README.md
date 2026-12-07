# Maison Peonia — Floral Boutique Demo

A static storefront demo for a fictional haute-couture florist: hero, curated
collection, product cards, wedding/bespoke banners, gallery strip, cart drawer
and a small chat widget. Vietnamese, English and Russian copy.

No build step. Open `index.html` directly, or serve the folder:

```bash
python -m http.server 8000
```

## Stack

- Plain HTML, CSS and vanilla JavaScript (no framework, no bundler)
- Product data in `scripts/products.js`, translations in `scripts/translations.js`
- Cart state in `localStorage`, entirely client-side

## Notes

- Brand, prices, address and contact details are placeholders for the demo.
- All photography is from Unsplash under the [Unsplash License](https://unsplash.com/license).
  See [CREDITS.md](CREDITS.md) for per-file attribution.
- Checkout is simulated; the site never sends an order anywhere.

## License

Code is released under the MIT License. Images keep their Unsplash license.
