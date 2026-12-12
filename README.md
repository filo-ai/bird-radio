# Bird Radio for bird-radio.flmno.com (Vercel)

Files
- index.html          the radio
- api/recordings.js   Vercel function that calls xeno-canto API v3 with your key

Steps
1. Get a key: xeno-canto.org > create account, verify email, copy the key from xeno-canto.org/account.
2. New GitHub repo (for example bird-radio). Upload index.html, the api folder and this README to its root.
3. Vercel > Add New > Project > import that repo. Framework preset: Other. No build command. Deploy.
4. Project > Settings > Environment Variables: add XC_KEY = your key (Production). Redeploy.
5. Project > Settings > Domains: add bird-radio.flmno.com. Because flmno.com is already on Vercel,
   it should add the DNS record for you; if it asks for one, add a CNAME for "bird-radio" as shown.
6. Open the site and press play. If recordings can't load, parks fall back to synthesized calls and the
   screen says "No recordings found".

Update later by uploading a new index.html to the repo, same as the Wonderland Trail game.

Parks
- Each station is a national park. Its search box (lat/lon) and fallback birds are in the `regions` list in index.html.
- Recordings are searched with xeno-canto's box: tag. If a park comes back empty, widen its box or check the key.
