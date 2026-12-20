# Loved by Neighbors (Android app)

The mobile version of lovedbyneighbors.com: trusted local businesses across
Collier and Lee County, paid Featured and Sponsor spots, links to the
Neighbors Facebook groups, and a "Visiting Naples" section for tourists.

Built with Expo SDK 58 (React Native) and Expo Router. Android first; the same
code can ship to iPhone later.

## Screens

- **Home**: pick your area, see the area sponsor, browse categories, featured businesses
- **Browse**: search, filter by area and category. Sponsors list first, then Featured, then by neighbor recommendations
- **Visiting**: tours and charters, vacation rentals, waterfront dining, restaurants
- **Groups**: the Neighbors Facebook groups, your area first
- **Advertise**: the $15/wk, $40/mo and $150/mo plans, with a button to the website's sign-up
- **Business page**: call, website, directions, share, and "Ask about them in <area> Neighbors"

## Run it on your Android phone (about 10 minutes)

1. Install Node.js LTS from https://nodejs.org
2. Install the **Expo Go** app from the Play Store on your phone
3. Unzip this folder, open a terminal in it and run:

   ```
   npm install
   npx expo start
   ```

4. Scan the QR code with Expo Go. The app opens on your phone and reloads when files change.

## Connecting it to the website's database

The app and the website share one database. Right now the app shows sample
listings (marked with a yellow "Preview" bar). To switch to real data:

1. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL` to the endpoint that serves the listings
2. Adjust `mapResponse` in `src/data/api.ts` to the website's format

The app caches the last listings it loaded so it still works offline.

Where to edit things:

- Listings, areas, groups, plans (sample): `src/data/sampleData.ts`
- Data shapes: `src/data/types.ts`
- Colors: `src/theme.ts`
- Screens: `src/app/`

## Building for the Play Store

```
npx eas-cli@latest login
npx eas-cli@latest build:configure
npx eas-cli@latest build --platform android
```

That makes an `.aab` file to upload in Google Play Console. Android package
name: `com.lovedbyneighbors.app` (change it in `app.json` before the first
upload; it can't change afterwards).

Business payments stay on the website: the Advertise screen links to the
website's checkout. Check Google Play's payments policy before launch to
confirm that's allowed for business listings (it usually is for services sold
to businesses, but confirm).
