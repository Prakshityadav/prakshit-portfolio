# Prakshit Yadav, portfolio

Edit **src/portfolio.js** (search for `TODO`). Nothing else needs changing.

## Run locally
    npm install
    npm run dev

## Deploy (Vercel, free)
1. Push this folder to a GitHub repo and import it at vercel.com.
2. Add environment variables: `GITHUB_TOKEN` (classic token, scope `public_repo`/`read:user`) and `GITHUB_USER` = `Prakshityadav`.
3. Deploy. Pinned repos load through `api/pinned.js`; without a token the site shows `projects` from portfolio.js instead.

Medium posts load via RSS (set `socials.medium`). The X timeline needs `socials.twitter` and falls back to a follow link if X blocks embeds.
