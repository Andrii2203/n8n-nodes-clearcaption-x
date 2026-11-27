# n8n-nodes-clearcaption-x

n8n community node: **X (Twitter) tweets without the X API** — search, account timelines and reply threads. Runs [Tweet Scraper for X](https://apify.com/clearcaption/x-tweet-scraper-complete) on Apify: no X developer account, no cookies; duplicates removed before charging, `since` / `until` work, an empty search costs $0.

## Install
Settings → Community Nodes → Install → `n8n-nodes-clearcaption-x`

## Credentials
Apify API token (free account: https://console.apify.com/sign-up → Settings → Integrations).

## Operations
- **Search Tweets** — X search queries (advanced operators allowed), Latest or Top
- **Get Account Tweets** — timelines of one or more handles
- **Get Replies** — direct replies and nested reply threads of tweet IDs

Common fields: Max Tweets (default 100), Since / Until (YYYY-MM-DD). One output item per tweet: `text`, `createdAt`, `author`, like / retweet / reply / view counts, `media`, `url`.

The node waits up to 5 minutes per execution; for thousands of tweets start an async run with the Apify node. Usable as an AI Agent tool.

## Price
$0.20 per 1,000 unique tweets, billed by Apify; no subscription.

MIT. Python client: [clearcaption-x-tweets](https://github.com/Andrii2203/clearcaption-x-tweets) · JS: [clearcaption-x-js](https://github.com/Andrii2203/clearcaption-x-js)
