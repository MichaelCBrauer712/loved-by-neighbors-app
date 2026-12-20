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
- **Business page**: call, website, share, neighbor and Google ratings, "Ask about them in <area> Neighbors", and links to the full listing on the website

## Run it on your Android phone (about 10 minutes)

1. Install Node.js LTS from https://nodejs.org
2. Install the **Expo Go** app from the Play Store on your phone
3. Unzip this folder, open a terminal in it and run:

   ```
   npm install
   npx expo start
   ```

4. Scan the QR code with Expo Go. The app opens on your phone and reloads when files change.

## Where the listings come from

The app reads the same Supabase database as lovedbyneighbors.com, so a
listing you publish or upgrade on the website shows up in the app too. It
only reads published businesses, areas and categories, using the same public
read-only key the website's pages already use.

- No signal? The app shows the last listings it loaded, or the copy built into
  the app (`src/data/snapshot.json`), and says so with a yellow bar.
- Featured and Sponsor come from the `plan` column on `businesses`.
- Facebook group links: paste them into `src/data/groups.ts`. Until then the
  Join buttons open a Facebook search for the group name.
- "Visiting Naples" categories are listed in `src/data/api.ts`
  (`VISITOR_CATEGORIES`). Add tour, charter and rental categories there as
  they're added to the database.

Where to edit things:

- Supabase settings and website links: `src/config.ts`
- Plans and prices: `src/data/plans.ts`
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
