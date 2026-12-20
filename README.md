# n8n-nodes-clearcaption-x

n8n community node: **X (Twitter) data without the X API** — tweets, people (followers, profiles, retweeters), trends, Lists and Communities. Runs [Tweet Scraper for X](https://apify.com/clearcaption/x-tweet-scraper-complete) on Apify: no X developer account, no cookies; duplicates removed before charging, `since` / `until` work, an empty search costs $0.

## Install
Settings → Community Nodes → Install → `n8n-nodes-clearcaption-x`

## Credentials
Apify API token (free account: https://console.apify.com/sign-up → Settings → Integrations).

## Operations
- **Search Tweets** — X search queries (advanced operators allowed), Latest or Top
- **Get Account Tweets** — timelines of one or more handles
- **Get Replies** — direct replies and nested reply threads of tweet IDs
- **Get Other Data** — Lists, Communities, quotes, retweeters, threads, trends, people search or any X link: choose the source in Additional Fields

**Additional Fields** holds the other filters and options of the actor (followers of an account, minimum likes, random sample, translation, columns). The table shows the actor's field names; in the node they have readable titles.

<!-- factory:can -->
| You have | Fill in | You get |
|---|---|---|
| Words, hashtags, X operators | `searchTerms` | Tweets, newest first; continues past the point where X stops a search |
| Accounts | `twitterHandles` | The account's own tweets, retweets and replies (`excludeReplies: true` for no replies) |
| A tweet | `startUrls` with its link | The tweet **and** its comments, with nested threads |
| A tweet, comments only | `conversationIds` | Comments; `maxDepth: 1` for direct replies only, `excludeOriginalAuthor` without the author |
| Tweet IDs | `tweetIds` | Exactly these tweets |
| A tweet that people share | `quoteTweetIds`, `retweeterTweetIds` | Quote tweets; the people who retweeted |
| First tweet of a thread | `threadTweetIds` | The thread |
| X List, Community | `listIds`, `communityIds` | Tweets of the List or Community |
| Accounts, and you need people | `relations: ["followers"]` | Followers; also `following`, `verified_followers`, `profile`, `about`, List and Community members |
| A topic, and you need people | `userSearchTerms` | Accounts that match, with bio, followers, links and emails written in the bio |
| A country | `trendCountries` | About 50 current trends |
| Nothing, or words | `mode: "topTweets"`, `topMetric`, `topWindow` | Top tweets of the last day, week or month, every collected tweet in order with its `rank` |
| Words, and you need a fair sample | `searchTerms` + `randomSample: true` | Tweets from random moments between `start` and `end`, not only the newest |
| Two lists of accounts | `followCheckSources`, `followCheckTargets` | One row per pair: does the source follow the target, and the target follow the source back |
| Tweets in many languages | `translateTo: "en"` (any language code) | `translatedText` on every tweet written in another language |

**Any X link works in `startUrls`:** tweet, profile, `/media`, `/followers`, `/following`, search, hashtag, List, Community, trending.
<!-- /factory -->

Common fields: Max Rows (default 100), Since / Until (YYYY-MM-DD). One output item per tweet: `text`, `createdAt`, `author`, like / retweet / reply / view counts, `media`, `url`.

The node waits up to 5 minutes per execution; for thousands of tweets start an async run with the Apify node. Usable as an AI Agent tool.

## Price
<!-- factory:price -->
**$0.20 per 1,000 rows** ($0.0002 per unique row saved: a tweet, a person, a trend). You pay only for unique rows that pass your filters: duplicates, tweets outside your dates, skipped targets and empty searches cost $0. Set *Max cost per run* to cap spending.

**Two extras, from 26 December 2026, are priced on their own, only when you use them:** a follow check (`followCheckSources`) is **$1.20 per 1,000 pairs** ($0.0012 per pair; accounts that do not exist are free), and translation (`translateTo`) adds **$0.15 per 1,000 translated tweets** (tweets already in your language are not translated and not charged).

**Free plan limit:** up to 450 rows per calendar month (UTC), and no more than 45 data requests per month, 10 per run. One request returns about 20 tweets; strict filters, several targets or searches that find little can use up the requests before the 450 rows. The run keeps what it saved, and its status shows how much you have used or the date the limit resets. Any paid Apify plan has no such limit.

**What we record about a run:** to keep the limits fair and find failures, we store a one-way hash of your Apify user ID, the run ID, whether the plan is paid, the run time, the number of rows and data requests, the names of the input fields you filled in, the maxItems number, how the run was started and how it ended. We do not store what you search for: no search terms, usernames, links or results. Records are deleted after about 13 months; to have yours deleted earlier, open an issue on the Issues tab.
<!-- /factory -->

MIT. Python client: [clearcaption-x-tweets](https://github.com/Andrii2203/clearcaption-x-tweets) · JS: [clearcaption-x-js](https://github.com/Andrii2203/clearcaption-x-js)
