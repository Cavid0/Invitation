# Dəvətnamə: Online Wedding Invitation Maker (Toy Dəvətnaməsi)

A free, open web app for creating an online wedding invitation and sharing it as a single link. Pick a design, add the names, date and venue, choose a song, and send the link to your guests.

**Live site:** [wedus.vercel.app](https://wedus.vercel.app)

**Azərbaycanca:** Onlayn toy dəvətnaməsi (devetname) hazırlamaq üçün pulsuz sayt. Dizaynı seçin, adları və tarixi yazın, elektron dəvətnamənin linkini qonaqlara göndərin: [wedus.vercel.app](https://wedus.vercel.app)

## Why this exists

Paper invitations take time to print and deliver, and they cannot show a map, play music or count down to the day. This project lets any couple make an animated invitation in a few minutes, without an account or design skills. Guests only need to open a link on their phone.

It is also a starting point for developers who want to build their own invitation website for weddings, engagements, birthdays or other events.

## Features

- 34 invitation designs: simple, floral, dark and photo styles
- 4 opening animations: envelope, curtain, gift box and door
- Live preview inside a phone frame while you type
- Countdown to the wedding day
- Venue map with Google Maps and Waze buttons
- Background music with a selectable start point
- Photo upload in the Memories, Album and Cinema designs
- Preview image when the link is shared on WhatsApp and social media
- Azerbaijani and English interface

## Built with

Next.js 14 (App Router), React 18, TypeScript, plain CSS, Leaflet and Upstash Redis. Map tiles come from Esri and address search uses Nominatim (OpenStreetMap).

## Run it locally

```bash
git clone https://github.com/Cavid0/devetname-wedding-invitation.git
cd devetname-wedding-invitation
npm install
npm run dev
```

Open `http://localhost:3000`.

The app works without a database: the invitation is then stored inside the link itself. For short links such as `/p/elnur-nuray`, create an Upstash Redis database and add its keys to `.env.local`:

```
KV_REST_API_URL=https://...upstash.io
KV_REST_API_TOKEN=...
```

## Deploy to Vercel

1. Import the repository into Vercel.
2. Under Storage, create an Upstash for Redis database and connect it to the project.
3. Deploy. Vercel adds the environment variables for you.

## Project structure

```
app/
  page.tsx                design catalog
  create/page.tsx         invitation builder
  p/[slug]/               page the guest sees
  og/[slug]/route.tsx     share image
  api/                    saving, map links, older audio files
components/
  invite/                 invitation view
  openings/               opening scenes and animation
  preview/                live preview
  designs/                backgrounds and emblems
  shared/                 phone frame, footer
lib/
  config.ts               types, design list, link format
  designs.ts              names, colors, backgrounds, filters
  heroArt.ts              artwork for the full-screen designs
  i18n.ts                 interface text
```

Invitations saved in the database are kept for one year. Design codes in `lib/config.ts` are part of existing links, so add new ones instead of renaming them.

## Using the code

You are welcome to use, change and build on this code for your own project. A link back is appreciated.

This applies to the code only. Songs, photos and fonts belong to their owners, so replace them or check their licenses before you publish your own version.

## Links

- Website: [wedus.vercel.app](https://wedus.vercel.app)
- GitHub: [github.com/Cavid0](https://github.com/Cavid0)
- LinkedIn: [Cavid Shukurov](https://www.linkedin.com/in/cavid-shukurov-2129152b2)

## Keywords

digital wedding invitation, online wedding invitation, wedding invitation maker, wedding invitation website, animated wedding invitation, e-invite, save the date, wedding countdown, invitation template, Next.js wedding template, React wedding invitation, dəvətnamə, devetname, toy dəvətnaməsi, toy devetnamesi, onlayn devetname, onlayn dəvətnamə, elektron dəvətnamə, rəqəmsal toy dəvətnaməsi, dəvətnamə hazırlamaq, düğün davetiyesi, online davetiye
