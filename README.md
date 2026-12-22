# Dental clinic demo (Lujain Dental Center)

A demo website for a dental clinic in New Damietta, Egypt, in Arabic (RTL), with a sample owner dashboard.

- `index.html`: the clinic site (services and prices, interactive tooth chart that sends a WhatsApp message, before/after cases, payment methods, team and video, Google and Vezeeta reviews, booking form, map, FAQ).
- `admin.html`: demo dashboard (sample stats and booking requests, plus working editors for prices, services, photos, before/after cases, reviews and contact details).
- `content.js`: all editable content and default values.
- `clinics.js`: per-clinic details. `?c=slug` in the URL shows the site and dashboard for that clinic; without it, the default is Lujain.

Edits made in the dashboard are saved in the browser's local storage only, so they show on the same device. Plain static files: no build step.
