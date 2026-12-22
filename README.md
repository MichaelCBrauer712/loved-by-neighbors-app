# Loved by Neighbors (Android app)

The mobile version of lovedbyneighbors.com: trusted local businesses across
Collier and Lee County, paid Featured and Sponsor spots, links to the
Neighbors Facebook groups, and a "Visiting Naples" section for tourists.

Built with Expo SDK 58 (React Native) and Expo Router. Android first; the same
code can ship to iPhone later.

## Screens

- **Home**: pick your area, see the area sponsor, browse categories, featured businesses
- **Browse**: search, filter by area and category. Sponsors list first, then Featured, then by neighbor recommendations
- **Visiting**: the paid Naples Visitor Guide (see below)
- **Groups**: the Neighbors Facebook groups, your area first
- **Advertise**: what featured and sponsor listings get, with a button to the free listing form (no prices, see below)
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
- Facebook group links for all 22 areas are in `src/data/groups.ts`. Add a
  line there when you start a new group.

Where to edit things:

- Supabase settings and website links: `src/config.ts`
- Plans and prices: `src/data/plans.ts`
- Colors: `src/theme.ts`
- Screens: `src/app/`

## The Naples Visitor Guide (paid)

The Visiting tab is a tourist guide that stays locked until the visitor buys
the **Naples Visitor Pass**: $2.99 through Google Play, unlocking the guide on
that phone for 30 days. It's a consumable product, so they can buy it again on
their next trip (a second pass adds 30 more days).

- Content: `src/data/visitorGuide.ts` (six sections), `src/data/tours.ts`
  (two self-guided tours), `src/data/history.ts`. It's a researched starter
  list; replace the Loved by Locals picks with the group vote results.
- Neighbor votes: enter tallied counts in `src/data/votes.ts` (place id and
  number). Those places then show "Picked by 84 neighbors" and move to the top
  of Loved by Locals. Never enter a number that wasn't counted.
- Free sample: `src/data/sample.ts` lists what anyone can see without a pass
  (three tour stops and three local picks), shown on `src/app/sample.tsx`.
- Purchase logic: `src/pass/`. Product ID: `naples_visitor_pass_30d`.
- **Preview builds** (`--profile preview`) unlock the guide without paying, so
  you can check it on your phone. Production builds always require the pass.
- A pass is saved on the phone. If someone uninstalls the app, the pass is
  lost (Google Play can't restore used-up purchases).

## Building for the Play Store

Builds run in the cloud on Expo's servers (EAS), so you don't need Android
Studio. The free Expo plan is enough to start.

One-time setup, in a terminal inside this folder:

```
npx eas-cli@latest login      # sign in, or create a free account at expo.dev
npx eas-cli@latest init       # links this folder to an Expo project
```

**Test build (APK you can install on your own phone):**

```
npx eas-cli@latest build --platform android --profile preview
```

When it finishes (10 to 20 minutes) it shows a link and QR code. Open it on
your Android phone to install the app.

**Play Store build (.aab):**

```
npx eas-cli@latest build --platform android --profile production
```

Upload the `.aab` in Google Play Console under Testing > Internal testing for
the first release. The version number goes up on its own with each production
build. Android package name: `com.lovedbyneighbors.app` (it can't change after
the first upload).

Business payments stay on the website, and the app doesn't mention prices or
link to that checkout: section 4 of Google Play's payments policy doesn't let
an app lead people to another way to pay.

Google Play also requires a privacy policy link inside the app. It's at the
bottom of Home and Visiting, and opens lovedbyneighbors.com/privacy/.
