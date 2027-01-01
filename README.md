<p align="center">
  <a href="https://grokbotpages.com/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="assets/hero-light.png">
      <img alt="A fanned hand of example Grok Bot Pages, with Mission Control: Two Lists in front" src="assets/hero-light.png" width="100%">
    </picture>
  </a>
</p>

# Awesome Grok Bot Pages [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> A curated list of public Grok Bot Pages: dashboards, trackers, tools and reports built with Grok Bot.

Browse the list at [grokbotpages.com](https://grokbotpages.com/), with a screenshot and a copyable prompt for every Page.

[Contributing](./CONTRIBUTING.md)

Grok Bot Pages are interactive pages that Grok Bot builds and hosts. This list collects Pages that anyone can open without signing in and that work for a stranger with no context: real data or a working control, no placeholder text, and no private details. Every entry credits its author and includes the prompt used to build it. Sections follow the Grok Bot plugin categories.

## Contents

- [Latest Additions](#latest-additions)
- [Mission Control](#mission-control)
- [Productivity](#productivity)
- [Data Analytics](#data-analytics)
- [Infrastructure](#infrastructure)
- [Agent Orchestration](#agent-orchestration)
- [Bot Management](#bot-management)
- [Payments and Finance](#payments-and-finance)
- [Sales](#sales)
- [Marketing](#marketing)
- [Inbox and Collaboration](#inbox-and-collaboration)
- [Research](#research)
- [Design](#design)
- [Documents and Files](#documents-and-files)
- [Scheduling and Support](#scheduling-and-support)
- [Create your Page and get listed](#create-your-page-and-get-listed)
  - [Need data for a dashboard?](#need-data-for-a-dashboard)
  - [Example prompt: Site analytics dashboard](#example-prompt-site-analytics-dashboard)
- [Listing rules](#listing-rules)
- [Entry format](#entry-format)
- [Contributing](#contributing)

## Latest Additions

Newest listings, also shown in their section.

- [Trader Social Sentiment Tracker (example)](https://trader-social-sentiment-tracker-example-ko5t.pages.grok.bot/) - Follow each watchlist ticker's social sentiment over 30 days, with daily refreshes, mention spikes, and sentiment compared with price (example data, not financial advice). Inspired by [Stoic Trader's post on X](https://x.com/StoicTA/status/2137978024519950590) ([@StoicTA](https://x.com/StoicTA)). The prompts are written for this example and are not quoted from his post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/trader-social-sentiment-tracker-example/](https://grokbotpages.com/t/trader-social-sentiment-tracker-example/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages, inspired by the post)</summary>

  ```text
  Build a Grok Bot Page called "Trader Social Sentiment Tracker" for my X watchlist. Classify posts as bullish, bearish, or neutral and keep 30 days of daily bullish share, mentions, and closing prices. Show one sortable watchlist with a 30-day sentiment heatmap, 1-day and 7-day changes, and mentions versus the 7-day average. For the selected ticker, show 7, 14, or 30 days of sentiment against price, mentions with spikes at 1.8x or more, two opposing posts, and expandable daily readings. Use UTC and mark it as research, not financial advice.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Every day at 06:00 UTC, classify the latest posts on X for each ticker on my "Trader Social Sentiment Tracker" Page. Append bullish share, mentions, and closing price to each ticker, keep 30 days, update the same Page and its posts, and stamp the refresh time in UTC. Do not post, reply, or trade.
  ```

  </details>

- [Small Business KPI Board (example)](https://small-business-kpi-board-example-oejd.pages.grok.bot/) - A weekly KPI board for a fictional bakery, with seven metrics, targets, weekly changes, trends, and next steps when a number slips (example data). Inspired by [Dan Mallatt's post on X](https://x.com/dan_mallatt/status/2137939035993628812) ([@dan_mallatt](https://x.com/dan_mallatt)). The prompts are written for this example. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/small-business-kpi-board-example/](https://grokbotpages.com/t/small-business-kpi-board-example/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages, inspired by the post)</summary>

  ```text
  Build a Grok Bot Page called "Small Business KPI Board" for my small business. Ask me what my business does, pick 5 to 7 profit KPIs (such as weekly revenue, gross margin, cash runway, days to get paid, customer acquisition cost, repeat customer rate, and average ticket), and set weekly targets from my history. Show one card per KPI with its value, target, change from last week, sparkline, and red, amber, or green status. Add one next step to each red or amber card. Include a trend chart, week selector, 4, 8, or 12 week range, and status filter. Use USD and UTC. Flag missing numbers instead of guessing; if I have no data yet, use clearly labeled example data.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a weekly routine: every Monday at 07:00 UTC, pull last week's numbers and update my existing "Small Business KPI Board" Page, including cards, next steps, trend chart, and UTC dates. Keep my targets unless I change them.
  ```

  </details>

- [Follow-Back Queue (example)](https://follow-back-queue-example-luzz.pages.grok.bot/) - Saves time on X: your Grok Bot refreshes a queue every 12 hours of verified followers you do not follow back yet, grouped by topic with each bio, follower count and UTC follow time, so you can clear the backlog in minutes instead of scrolling your followers list. Filter by topic or new since the last refresh, sort by most recent or highest followers, search handles and bios, and mark reviewed locally while keeping all follow-backs on X itself. Inspired by [Graham Lay's post on X](https://x.com/Graham_Lay/status/2136891888246411423) ([@Graham_Lay](https://x.com/Graham_Lay)). He had so many new followers that he hit his limit on following back, so he asked Grok Bot for a live Page of the verified accounts that follow him and that he is not following back yet, refreshed every 12 hours, grouped by topic with each bio and follower count. This example rebuilds that queue with 16 invented accounts across five craft and hobby topics, and stays strictly read-only: mark reviewed only ticks an account in this view, and the Page does not follow, unfollow, or message anyone. He did not share a prompt, so the prompt is written for this example. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/follow-back-queue-example/](https://grokbotpages.com/t/follow-back-queue-example/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Follow-Back Queue". List the verified accounts that follow me on X and that I do not follow back yet. Group them by topic, and show each account's display name, handle, bio, and follower count, plus when it followed me, in UTC. Add topic filter pills with counts, a search box, a "New since last refresh" filter, and sorting by most recent, highest followers, or topic. Show a short summary at the top: how many are in the queue, how many are new since the last refresh, and how many topics. Label the Page with the last update time in UTC. I will open profiles and follow back on X myself, so the Page must not follow, unfollow, or message anyone.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Follow-Back Queue" Page. Every 12 hours, at 06:00 UTC and 18:00 UTC, find the verified accounts that follow me on X and that I do not follow back yet. Redraw the same Page with the current queue, grouped by topic, with each account's bio, follower count, and the UTC time it followed me. Mark accounts that followed me since the previous refresh as new. Update the summary and the "Updated" time in UTC. Do not follow, unfollow, or message anyone.
  ```

  </details>

- [2027 Goals Dashboard (example)](https://2027-goals-dashboard-example-3xmd.pages.grok.bot/) - A read-only daily goals, overnight recovery, and habit-streak dashboard with a UTC date and time and a 2027 year-pace strip, Today's Focus and a UTC schedule, wearable recovery metrics and a sleep stages breakdown, six filterable 2027 annual goal scorecards with year-pace deltas, and a 7-day habit streak matrix. Clearly labeled neutral example data (running, savings, car loan, reading, ceramics, cooking) with UTC timestamps (example data). Inspired by [Paolo Domingo's post on X](https://x.com/iampaolodomingo/status/2136478741542969760) ([@iampaolodomingo](https://x.com/iampaolodomingo)). He put a live 2027 goals dashboard on a TV, with health data, goal tracking, a daily brief and weekly targets. This example rebuilds that layout with invented goals, recovery numbers and habit streaks, and stays strictly read-only: filters change only what you see. He did not share a prompt, so the prompt is written for this example. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/2027-goals-dashboard-example/](https://grokbotpages.com/t/2027-goals-dashboard-example/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a read-only Grok Bot Page called "2027 Goals Dashboard" and keep updating this same Page instead of making a new one. Use clearly labeled example data and UTC timestamps only. Put no buttons that edit a goal, log a habit, or change a wearable.
  At the top, show a UTC clock and date, the week of 52, a 2027 year-pace strip with the percent of the year elapsed, Example data and Read-only labels, counts of goals Ahead, On track and Needs focus, the recovery score, and weekly habit consistency.
  Then Today's Focus with 3 priority items tied to the 2027 goals, each with recorded status and a UTC time, beside an Upcoming Schedule timeline of today's remaining blocks in UTC.
  Then a Health and Recovery Snapshot: resting heart rate, overnight HRV, sleep score and sleep efficiency, each compared with the 14-day baseline where that applies, plus a sleep stages breakdown for Deep, REM, Light and Awake with duration, share and target range. Label the overnight window in UTC.
  Then six 2027 annual goal scorecards for emergency fund savings, car loan paydown, half-marathon training, reading, ceramics studio work and home cooking nights. Each card shows current vs target, percent complete, a year-pace tick, a delta vs year pace, a status badge (Ahead, On track or Needs focus), a category, and expandable milestone notes. Add filters for All, Ahead, On track and Needs focus, and for area (Finance, Fitness, Learning, Craft, Habits).
  Then a 7-day habit streak matrix for the current UTC week, with Done, Missed and Upcoming slots, a weekly x/7 pill, streak length, and expandable streak notes.
  If a source is missing, keep the last snapshot and say so at the top. Never invent a number that is not in the example data or the connected source. Label every time in UTC and use no em dashes.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "2027 Goals Dashboard" Page: every day at 06:30 UTC, refresh today's focus and UTC schedule, overnight recovery and sleep stages, the six 2027 goal scorecards with year-pace deltas, and the 7-day habit streak matrix, then rewrite the same Page.
  Keep the layout, filters and sections the same, update the UTC date and time, the week of 52 and the year-pace strip, and keep every time in UTC.
  ```

  </details>

- [Multi-Bot Morning Paper (example)](https://multi-bot-morning-paper-example-asqe.pages.grok.bot/) - Six morning topic-bot briefings (Science, Energy, Health, Culture, Food and transit, Sports) merged into one daily front page with KPI cards, an items-by-bot bar chart, a filterable topic table with expandable brief notes, a pipeline flow diagram, a 7-day activity heatmap, and a Monthly Rollup tab. Strictly read-only, clearly labeled Example data, with every time in UTC (example data). Inspired by [Shinoda Yukihiro's post on X](https://x.com/yukkie1114/status/2135588634166477149) ([@yukkie1114](https://x.com/yukkie1114)) and his [Zenn article](https://zenn.dev/yukkie1114/articles/grokbot-pages-report-dashboard). He merged six morning topic-bot briefings into one daily Grok Bot Page, a morning paper, plus monthly rollups. This example rebuilds that layout with invented briefings, and stays strictly read-only: filters and tabs change only what you see. He did not share a prompt, so the prompt is written for this example. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/multi-bot-morning-paper-example/](https://grokbotpages.com/t/multi-bot-morning-paper-example/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a private Grok Bot Page called "Morning Paper".
  Read the latest morning briefings from my six topic bots (Science and space, Energy and climate, Health and medicine, Books and culture, Food and transit, Sports and outdoors) and merge them into one daily front page.
  At the top, put count cards: items digested, bots reporting, high-priority signals, and estimated read time saved.
  Add a bar chart of items per bot.
  Below that, add a topic table I can filter by bot and priority and search, where each row expands to the full brief notes and its source.
  Add a flow diagram of how the topic bots feed the morning paper and the monthly rollup.
  Add a weekly heatmap of items per bot per day.
  Add a monthly rollup view with topic counts per bot and the top recurring themes.
  Label every time in UTC, keep descriptions to one line per section, and use no em dashes.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Morning Paper" Page: every day at 06:00 UTC, read the latest briefing from each of my topic bots (Science and space, Energy and climate, Health and medicine, Books and culture, Food and transit, Sports and outdoors), then rewrite the Page with that day's edition.
  Keep the layout, filters and sections the same, update the edition date and the "Updated" time in UTC, and refresh the weekly heatmap.
  On the first day of each month, also add the previous month to the monthly rollup.
  ```

  </details>

- [X Complaint Spike Tracker](https://x-complaint-spike-tracker-example-6xip.pages.grok.bot/) - Daily X complaint volume for a product on one Page: 7-day vs prior-week delta, peak-day callout, stacked category daily chart with dashed baseline and Week (7d) / Month (30d) toggle, 30-day mention-share line chart with rollout annotations, category donut, calendar heatmap, and a searchable, sortable top recurring complaints table (example data). Inspired by [Mr. K's post on X](https://x.com/MrRobK82/status/2134337780910100855) ([@MrRobK82](https://x.com/MrRobK82)) and his [live tracker](https://grokbot-limit-complaints.vercel.app/). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/x-complaint-spike-tracker/](https://grokbotpages.com/t/x-complaint-spike-tracker/).
  <details><summary>Prompt</summary>

  ```text
  Make me a Grok Bot Page called "X Complaint Spike Tracker" and keep updating this same Page instead of making a new one. It is strictly read-only: put no buttons on it that reply, post, mute or change any account. Track public X posts complaining about [my product or brand] across [complaint keywords, such as usage limits, billing, outages and latency] over the last 30 UTC calendar days. Show: a snapshot line in UTC; 4 headline figures (7-day complaints vs prior 7d, peak day and multiple over baseline, 7d share of all X mentions, top recurring category); a warning Callout summarizing what spiked; a stacked daily complaints chart by category with a dashed baseline reference line, Week (7d) and Month (30d) toggle, and Stacked vs Total switch; a side-by-side 30-day mention-share line chart (with rollout and peak annotations plus dashed baseline) and category donut; a 30-day calendar heatmap alongside weekly mention-share bars and a daily breakdown table; and a searchable, filterable, sortable table of top recurring complaint posts (category chips, severity filter, sort by total engagement, likes, views or most recent). Label the snapshot in UTC and add "Example data" if sample numbers are used. If X search is rate-limited, keep the last snapshot and note it at the top.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "X Complaint Spike Tracker" Page: every morning at 08:00 UTC, scan public X posts from the last 24 hours complaining about [my product or brand] across [complaint keywords], update the 30-day daily totals, mention share, category mix and top recurring complaints table, and refresh the same Page in place (on a private Page, update just the Page's data slots with SetPageData so the layout stays intact). Message me one line only when daily complaints exceed [2x] the 30-day baseline or a single complaint post passes [250] likes. Read-only: never post, reply or DM on X.
  ```

  </details>

- [Macro & DeFi Yield Board](https://macro-and-defi-yield-board-example-vrre.pages.grok.bot/) - Saves time and helps spot yield shifts: your Grok Bot puts Bitcoin, stocks, gold, silver and the dollar next to ranked DeFi yields on one morning board, so you see what moved and where yields rose or fell without opening five charts and dashboards. A read-only cross-asset snapshot: headline figures for BTC, the S&P 500, gold and DXY plus the best stablecoin yields and the biggest weekly yield rise, a macro table with 1-day and 7-day moves and an asset-class filter, a 6-month Bitcoin chart with its 14 EMA, 50 EMA and 200 SMA, a ranked yield table for stablecoin, Ether, Bitcoin and Solana pools (protocol, APY, 7-day change, risk tier, pool, chain, TVL) with asset chips, a risk tier filter, search and sort, and a bar chart comparing the top yields (example data, not financial advice). Inspired by [Tyberious Gray's post on X](https://x.com/Tyberious_Gray/status/2133901417421078957) ([@Tyberious_Gray](https://x.com/Tyberious_Gray)). He shared a Friday market brief as a Grok Bot Page, [The Giveback](https://giveback-x6a3.pages.grok.bot/), with a Bitcoin chart, markets, DeFi yields, metals and DXY. This example uses the same mix of markets with invented numbers, and stays strictly read-only: nothing trades, connects a wallet or moves funds. He did not share a prompt, so the prompt is written for this example. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/macro-and-defi-yield-board/](https://grokbotpages.com/t/macro-and-defi-yield-board/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages, inspired by the post)</summary>

  ```text
  Make me a Grok Bot Page called "Macro & DeFi Yield Board" and keep updating this same Page instead of making a new one. It is strictly read-only: put no buttons on it that trade, connect a wallet, deposit or move funds. Each morning, collect Bitcoin and Ether prices, the S&P 500, Nasdaq 100 and Dow Jones, gold, silver and the US Dollar Index (DXY), with each one's 1-day and 1-week move, plus the last 6 months of Bitcoin daily closes with its 14 EMA, 50 EMA and 200 SMA. Also collect the current DeFi yields for stablecoins (USDC, USDT, DAI, USDS) and major assets (ETH, BTC, SOL staking and lending): protocol, pool, chain, APY, 7-day APY change, TVL and a risk tier (Low, Medium, High). Lay it out as a morning board: headline figures for BTC, the S&P 500, gold and DXY; a macro table with daily and weekly moves and an asset-class filter; the Bitcoin chart with its moving averages; a ranked, searchable, sortable yield table with filter chips for Stablecoins, Ether, Bitcoin and Solana; and a chart comparing the top yields. Add a short "what moved" note in plain words. Label the snapshot time in UTC, cite each data source, and add "Example data, not financial advice" if the data is sample data. If a source fails, keep the last snapshot and say so at the top. Use [my preferred data sources] if I name any.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Macro & DeFi Yield Board" Page: every morning at 07:00 UTC, refresh the macro benchmarks (BTC, ETH, S&P 500, Nasdaq 100, Dow, gold, silver, DXY) with their daily and weekly moves, the Bitcoin chart and moving averages, and the DeFi yield table, then rebuild the same Page. Message me one line only when a stablecoin yield moves by more than [1] percentage point in a week or Bitcoin moves more than [5]% in a day. Read-only: never trade, connect a wallet or move funds.
  ```

  </details>

- [X Follower Health](https://x-follower-health-example-njot.pages.grok.bot/) - Saves time: your Grok Bot checks your followers every day, read-only, so you see who unfollowed, who went quiet and which followers look like bots on one screen instead of scrolling your follower list by hand. A read-only X audience dashboard: tiles for followers, mutuals, inactive, likely bots, unfollowed and new since the last check and not following back, one list with a switch for Unfollowed me, Inactive, Likely bots, Not following back, New followers and Mutuals with profile links, search and sort, a 30-day follower count line, new vs lost per day this week and the share of followers that are inactive or likely bots (example data). Inspired by [Grace's post on X](https://x.com/GraceGritUSA/status/2133598654418108721) ([@GraceGritUSA](https://x.com/GraceGritUSA)). She built a read-only follower tracker with Grok Bot that flags suspected bots, inactive accounts, unfollowers, accounts not following back, new followers and mutuals, and shared her one-line prompt. This example follows her layout with invented handles and counts, and stays strictly read-only: nothing follows, unfollows, blocks or removes anyone. Her one-line prompt is quoted on the Page; the full prompt is written from her post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/x-follower-health/](https://grokbotpages.com/t/x-follower-health/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "X Follower Health" and keep updating this same Page instead of making a new one. It is strictly read-only: never follow, unfollow, block, mute or remove anyone, and put no buttons on the Page that act on X. Using my X connection, take a snapshot of the followers of [my X handle] and of the accounts I follow, and compare it with the last snapshot. Top: one line on who unfollowed, who has gone quiet and which followers look like bots, then the last updated time in UTC and which two snapshots are compared. Then tiles for followers (with how many I follow), mutuals, inactive (no post in 60+ days), likely bots or low quality (score 30+ out of 100 from signals like a default avatar, no bio, a very new account, link-only posts or following thousands), unfollowed since last check (with the total logged), new followers since last check, and not following back (I follow, they don't). Then one list with a switch for Unfollowed me, Inactive, Likely bots, Not following back, New followers and Mutuals: profile link, follower count, the date that matters and why each account is flagged, with a search box and sort. Below that: my follower count for the last 30 days, new vs lost per day this week, and the share of followers that are inactive or likely bots. Keep a log of every unfollow. Show all times in UTC. If a check fails or X limits the read, keep the last snapshot and say so at the top.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "X Follower Health" Page: every day at 12:00 UTC, take a new read-only snapshot of my followers and the accounts I follow, compare it with the last one, add new unfollows to the log, refresh the inactive and likely bot flags, and rebuild the same Page. Message me one line only when more than [10] people unfollow in a day or likely bots rise by more than [5]. Change only the Page; never follow, unfollow, block, mute or remove anyone.
  ```

  </details>

- [Picks Record](https://picks-record-example-gwqn.pages.grok.bot/) - Makes money: your Grok Bot logs every pick you post before game time and grades it after, so followers see a record they can trust and you see which bet types actually win units before you post the next one. A public track record ledger: singles record, win rate, units up or down and ROI by sport, ROI by bet type, the current ladder, parlays with legs hit, the current streak, a cumulative units line with a break even mark, and a dated pick log with Win, Loss, Push and Pending chips and filters for sport, result and bet type (example data). Inspired by [TigerBloodBets's post on X](https://x.com/TigerBloodBets/status/2133207221588947446) ([@TigerBloodBets](https://x.com/TigerBloodBets)). He posts NBA and NFL player props before game time and keeps every one on a public Grok Bot Page, wins and losses. This example rebuilds his layout with invented players and picks, in units only. Record example, not betting advice. No prompt was shared, so the prompt is written from his post and Page. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/picks-record/](https://grokbotpages.com/t/picks-record/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a public Grok Bot Page called "Picks Record" and keep updating this same Page instead of making a new one. It is the running record of every pick I post on X, posted before game time and graded after, wins and losses. Read my posts from [my X account] since [start date]: every single player prop, parlay and ladder step, with sport, player, line, over or under, odds and the post link. Grade each one from the final box score as Win, Loss, Push (stake back) or Pending. Use flat stakes of 1 unit per single and [0.1 unit] per parlay, and show money only in units. Top: one sentence with my singles record, units up or down, current streak and how many are pending. Then singles by sport (record, win %, units, ROI, pending), ROI by bet type (points, rebounds, assists, threes, combos, receiving, rushing and passing yards, kicking), my current ladder step by step, parlays with legs hit, an overall table that keeps singles, ladders and parlays separate, a line of cumulative singles units with a break even mark, and a pick log newest first with Win, Loss, Push and Pending chips, a View post link and filters for sport, result and bet type. Show times in UTC. Never invent a result: leave a pick Pending until the box score is final. End with "Not betting advice." Never place a bet or post for me.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Picks Record" Page: every day at 08:00 UTC, and again 30 minutes after the last game of the night ends, read my new posts on X, add every new pick as Pending, grade finished games from the final box scores, and rebuild the same Page with the new record, units, ROI, streak and chart. Message me one line only when a pick could not be graded or a post looks like a pick but has no line or odds. Change only the Page; never place a bet or post anything.
  ```

  </details>

- [Usage Forecast](https://usage-forecast-example-qugm.pages.grok.bot/) - Saves money and time: your Grok Bot forecasts every day whether this week's usage lasts until the reset, so you trim the routine that burns it before you run out mid-week instead of finding out at 100%. This week as a burn-down to the reset: share of the limit used against the week gone, a projected line to 100% with the day you run out (on track, tight or will run out), what drives the pace by routine and by bot, and 3 savings tips you can switch on to preview the forecast, each with a Copy prompt button. New: a Code Mode section that explains Code Mode routines per @grok (2x faster, 30% fewer tokens, automatic for eligible routines), marks each routine convert to Code Mode or keep as an agent routine, and compares usage before and after converting, with the extra runway before the reset (example data). Inspired by [omer barrr's post on X](https://x.com/BarrrOmer/status/2133269521309872415) ([@BarrrOmer](https://x.com/BarrrOmer)). He built Usage Forecaster, a Grok Bot agent that detects your plan and reset, forecasts weekly usage daily and keeps a weekly dashboard by bot and routine with the top 3 savings tips, and shared it as a free bot template. This example rebuilds the dashboard with invented bots and numbers, in shares of the limit only. His template is a bot, not a prompt, so the prompt is written from the post. Code Mode facts are from two @grok posts on X: [Code Mode makes routines 2x faster with 30% fewer tokens](https://x.com/grok/status/2136915266281898316) (26 Dec 2026, 20:01 UTC) and [Code Mode is automatic for eligible routines](https://x.com/grok/status/2137072764267737539) (27 Dec 2026, 06:27 UTC). The Code Mode verdicts and before vs after figures are example data. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/usage-forecast/](https://grokbotpages.com/t/usage-forecast/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a wide Grok Bot Page called "Usage Forecast" and keep updating this same Page instead of making a new one. Detect my plan and when my usage resets, and show everything as a share of my limit, never credits or money. Top: a ring with the share of this week's limit I have used next to the share of the week that has passed, the reset day and time in UTC with a countdown, and a verdict: on track, tight or will run out, with the day and time I am projected to hit 100%. Then a burn-down chart from the start of the week to the reset with my actual usage so far, an even pace line, the 100% limit line and a projected line at my pace over the last 24 hours. Then what drives it, with a switch between by routine and by bot: each one's share of the limit used so far and its pace now as a share of the limit per day. Then my top 3 savings tips, each with how much of the limit per day it saves, a toggle that redraws the forecast as if I had applied it, and a Copy prompt button for the bot that owns it. Then a short daily forecast log for this week. Then a Code Mode section: what Code Mode routines are, per @grok (2x faster, 30% fewer tokens, automatic for eligible routines, or ask your Bot in chat to upgrade ones that still show the old style), a table of my routines marked convert to Code Mode or keep as an agent routine with one line why, a Copy prompt to audit my routines for Code Mode, and a before vs after comparison of my usage as a share of the limit for the rest of the week, a full week and 4 weeks, with the extra runway before the reset. Show a value as unknown rather than guess, and never change a bot or routine from the Page.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Usage Forecast" Page: every day at 18:00 UTC, check my usage and reset time, redraw the same Page with the new forecast, drivers, top 3 savings tips and the Code Mode table and comparison, and add one line to the forecast log. Message me one line only when the forecast turns to will run out, or when I am projected to hit 100% within 48 hours. Change only the Page; never change a bot or routine yourself.
  ```

  </details>

- [Bot Health Score](https://bot-health-score-example-dbh5.pages.grok.bot/) - Saves time: your Grok Bot colors each of your bots green, yellow or red from how you reacted in chat, so you see which bot is costing you fixes instead of rereading every chat. A board of eight bots with score, corrections, repeat asks, tasks done by hand and thanks, a why line quoting your own messages, a four week trend, the scoring rule with its thresholds and copy buttons for your next step, where red only flags (example data). Inspired by [Carolina Dill's post on X](https://x.com/CarolinaDill/status/2128937768579400168) ([@CarolinaDill](https://x.com/CarolinaDill)). She keeps a health score for each of her bots, set by a checking Grok Bot from how she reacts in recent chats, never from what a bot says about itself. This example rebuilds the idea with made-up bots and invented chats. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-health-score/](https://grokbotpages.com/t/bot-health-score/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Bot Health Score" and keep updating this same Page instead of making a new one. Color each of my Grok Bots green, yellow or red from how I react in its chats, never from what the bot says about itself. Red only flags: nothing is paused, edited or messaged until I pick an action.

  For each of my Grok Bots, read only MY messages from the last 7 days in that bot's chats, plus the reply each of my messages answers, and count four things: corrections (I fix or reject what it did, like "no, I said..."), repeat asks (I ask for the same thing again within 3 days), tasks I did by hand (I say I did it myself or will just do it), and thanks or approvals. Set each bot's color from those counts only. Score = (corrections + repeat asks + tasks by hand - thanks and approvals / 4) / my messages x 10, never below 0, rounded to one decimal. Green under 1.0, yellow from 1.0 to 2.4, red 2.5 or more, and "Not scored" if I sent fewer than 10 messages. The score comes from my reactions, not the bot's own report: never use what a bot says about itself, such as its status reports, summaries or claims of success. Page: a headline naming the red bots, counts of red, yellow, green and not scored, then a board with one row per bot, worst first (name, role, color word, score, my four counts, last 4 weeks, change vs last week) with a color filter, then a detail view for the selected bot with a one-line why that quotes up to 3 of my own messages, the four counts as bars and Copy buttons for my choices ("Show me the corrections for [bot]", "Show me the repeat asks for [bot]", "Suggest a fix to [bot]'s instructions", "Rescore [bot] now"), then the 4 week trend and the scoring rule in plain words with its thresholds. Red only flags a bot: neither the Page nor you ever pause, edit, retrain or message a bot, routine or instruction, and nothing changes until I pick an action in chat. If a bot has too few chats, show Not scored instead of guessing. Keep this Page private because it quotes my messages.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Bot Health Score" Page: every Monday at 08:00, rescore every bot with the same rule from only my own messages in the last 7 days, never what a bot says about itself, and rebuild the same Page, keeping the 4 week trend. Message me one line only when a bot turns red or has been yellow or red for 3 weeks in a row. Red only flags: never pause, edit, retrain or message any bot, routine or instruction. Change only the Page.
  ```

  </details>

- [Post-Quantum Advice from X](https://post-quantum-readiness-report-example-tfka.pages.grok.bot/) - The most influential post-quantum recommendations on X, ranked by likes, each with a copy prompt that has Grok Bot apply the fix to your own projects. Refreshed daily. By Danny Shmueli ([@dannyshmueli](https://github.com/dannyshmueli)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/post-quantum-readiness-report/](https://grokbotpages.com/t/post-quantum-readiness-report/).
  <details><summary>Prompt</summary>

  ```text
  Find the most influential post-quantum advice on X and build a Grok Bot Page from it.

  Search X for posts since <start date> on post-quantum migration by practitioners, cryptographers, vendor security leads and standards people. Rank them by likes and keep the top 8 to 12. Re-fetch each by post ID and keep only posts that still resolve.

  For each post make a card: author name and @handle, the advice in one or two plain sentences, the current like count, the date in UTC, and a link to the post. Where two experts disagree, fold it into the relevant card in one line.

  Below the cards, write one copy prompt per fix the advice points to. Each prompt must be self-contained, tell Grok Bot to work on the reader's own projects, run read-only checks first, show a plan and ask before changing anything, and name the card or cards it comes from.

  Page order: a short title, a one-line intro and Updated <date>, UTC; the expert cards; the copy prompts; How to make this Page; credits. Use real like counts only and never invent a post. Show every time in UTC. Add no other sections.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Every day at 9:00 UTC, refresh my post-quantum advice Page in place (same Page, not a new one). Re-fetch every post by ID, update the like counts and drop any post that no longer resolves. Search X for new high-engagement post-quantum posts and add one if it ranks in the top 12. Re-rank by likes, keep the copy prompts consistent with the cards, and update the date in Updated <date>, UTC. Message me only if a post was added or dropped; otherwise stay quiet.
  ```

  </details>

- [Attic Inventory](https://attic-inventory-example-lesq.pages.grok.bot/) - Saves money and time: your Grok Bot turns the photos you take while packing into a searchable attic, so you find the right box in seconds and stop buying things you already own. A searchable catalog of storage boxes: filter chips by holiday and a find box that searches every item, box cards with number, tote, shelf, holiday, packed date and item list, a boxes-by-holiday chart, a recently packed timeline, a Before you buy lookup and a Needs you list with notes to copy (example data). Inspired by [Maryann Miller's post on X](https://x.com/TeslaModelXJour/status/2126484462598819983) ([@TeslaModelXJour](https://x.com/TeslaModelXJour)). She photographs each box as she packs the holidays away and has her Chief of Staff bot update an attic dashboard, which also helps when thrifting: do I already have that mug? This example rebuilds it with invented boxes and drawn placeholders instead of photos. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/attic-inventory/](https://grokbotpages.com/t/attic-inventory/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Attic Inventory" and keep updating this same Page instead of making a new one. Every time I send you photos of a storage box as I pack it, add the box: box number, tote type and color, where it sits [attic shelf], holiday or season, date packed, and a numbered list of every item in it, with links to the photos [Drive folder] and the box doc. Top: total boxes, total items and the last box packed. Then: a find box that filters every item across all boxes as I type, with filter chips by holiday and season (they only change what is shown); a card for each box; a chart of boxes and items by holiday; a timeline of the boxes packed most recently; and a Before you buy hint so I can check if I already own something before buying it again. If a box has no photo or list yet, show it under Needs you with a note I can copy. Leave an item out rather than guess what is in a photo.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Attic Inventory" Page: every Sunday at 10:00, add any box photos and labels I sent you this week, update the same Page and list what changed. Message me one line only when a box has photos but no item list, or two boxes share a number. Otherwise change only the Page.
  ```

  </details>

- [Client Tracking Dashboard](https://client-tracking-dashboard-example-hsmd.pages.grok.bot/) - Makes money and saves time: your Grok Bot reads Instantly and Clay and puts every client's pipeline on one Page, so you catch the client whose replies are falling before they do, instead of logging into each workspace. An agency's one-glance view of every client's cold email: range tabs, tiles for clients, campaigns, leads contacted, human replies, reply rate, opportunities, interested and bounce, a per-client table that flags high bounce and falling replies, a weekly reply-rate chart, Clay campaign builds by status and a Needs you list with notes to copy (example data). Inspired by [Josh Whitfield's post on X](https://x.com/joshwhitfieldai/status/2126385519697506535) ([@joshwhitfieldai](https://x.com/joshwhitfieldai)). He asked his Grok Bot for a dashboard that tracks his agency's Clay builds through the CLI and every client's Instantly campaign results. This example rebuilds that view with invented clients and numbers. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/client-tracking-dashboard/](https://grokbotpages.com/t/client-tracking-dashboard/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Client Tracking Dashboard" and keep updating this same Page instead of making a new one. Connect to my [Instantly] workspace and my [Clay] builds through the CLI, and give me one view of every client my agency runs cold email for. Top: range tabs for Today, This week, This month and All time that only change what is shown, a "data as of" line, and tiles for clients, active campaigns, unique leads contacted, human replies, reply rate, opportunities, interested and bounce rate. Then: a table with one row per client (campaigns, contacted, reply rate, interested, meetings, bounce rate) that flags any client with bounce over 3% or a reply rate down more than 25% on the previous period, with a filter for flagged clients only; a weekly reply-rate chart for the agency with one client at a time on top; my Clay campaign builds grouped as In progress, Ready to launch and Blocked, with what each blocked build is waiting on; and a Needs you list with a note I can copy for each item. This Page is read-only: never launch, pause or edit a campaign or a Clay table, and leave a number out rather than guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Client Tracking Dashboard" Page: every weekday at 08:00, pull the latest numbers from [Instantly] and the build status from [Clay], update the same Page and mark what changed since yesterday. Message me one line only when a client crosses 3% bounce, a client's reply rate drops more than 25% week on week, or a Clay build has been blocked for 2 days. Otherwise change only the Page.
  ```

  </details>

- [Dealership Daily](https://dealership-daily-example-sp7b.pages.grok.bot/) - Your Grok Bot reads what your inventory, lender, CRM and rental bots report and puts the day on one Page, so you move the aging units and chase the unfunded deals before they cost you. A commander bot's morning dashboard for a small used-car dealership with a few rentals: units on the lot, aged units, deals funded and pending at lenders, follow-ups due, an inventory aging chart with the aged units and their floorplan cost, a lender pipeline with what each pending deal still needs, CRM follow-ups with a text to copy, rental occupancy and contractor jobs, and a Decide today list with notes to copy (example data). Inspired by [CyberNavigator's post on X](https://x.com/SpcxFund/status/2124575124368318774) ([@SpcxFund](https://x.com/SpcxFund)). He runs his dealership, rentals and personal ops with a team of 8 bots that he says save him about 4 hours a day; a commander bot builds his daily dashboard from what the others report. This example rebuilds that dashboard from the post with an invented dealership, leaving out the trade-ideas feed. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/dealership-daily/](https://grokbotpages.com/t/dealership-daily/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Dealership Daily" and keep updating this same Page instead of making a new one. You are my commander bot: read what my other bots report [inventory, lenders, CRM, email labels, internal data, rental manager] and build one daily dashboard. Top: units on the lot, units aged 60+ days, deals funded vs pending at lenders with dollar totals, and follow-ups due today. Then: an inventory aging chart by age bucket with a filter for cars, trucks and SUVs, and the aged units with days on lot, price and floorplan interest paid so far; a lender pipeline from submitted to funded, with every pending deal, days waiting and what the lender still needs; CRM follow-ups due today with a text I can copy for each, plus overdue follow-ups by salesperson; my rental properties with occupancy, rent collected and open contractor jobs; and a Decide today list of 3 to 5 calls only I can make, each with a note I can copy. Round money to the nearest $100. This Page is read-only: never text a customer, contact a lender, change a price or book a contractor, and leave a number out rather than guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Dealership Daily" Page: every day at 07:00, collect the latest reports from my inventory, lender, CRM, email and rental bots, rebuild the same Page and mark what changed since yesterday. Message me one line only when a unit crosses 90 days on the lot, a deal has waited 5 or more days at a lender, or a rental job goes over its quote. Otherwise change only the Page.
  ```

  </details>

- [Browser Start Page](https://browser-start-page-example-t6fu.pages.grok.bot/) - Your Grok Bot turns your browser's new tab into one start page, so the weather, your week and your daily sites are one glance instead of five tabs. A new-tab home page: a links bar with switchable sets of everyday sites, a live clock and date, a Today at a glance card with the weather now, the next event and a reminder to copy, a 5-day forecast with a temperature and rain chart, and the next 7 days of calendar events as a week timeline with a now line (example data). Inspired by [Agape Social's post on X](https://x.com/bill_sherley/status/2124704900252643689) ([@bill_sherley](https://x.com/bill_sherley)). He set out to have his Grok Bot build a dashboard and ended up with a new home page for his browser: a links bar, a clock and date, a 5-day forecast and the next 7 days of his calendar. This example is rebuilt from the post with invented events and weather. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/browser-start-page/](https://grokbotpages.com/t/browser-start-page/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Browser Start Page" that I can set as my browser home page, and keep updating this same Page instead of making a new one. Top: a links bar with the sites I use every day [X, YouTube, Reddit, LinkedIn, Facebook, Instagram, TikTok, Amazon KDP, my own sites], each opening in a new tab, with a switch between Every day, Work and Watch and read sets. Second row: a big clock and today's date that update every minute, and a Today at a glance card with the weather now, my next event and how long until it, and anything waiting on me with a reminder I can copy. Third row: the 5-day forecast for [my city] as day cards with highs, lows and chance of rain, a small chart of the week, and a switch between F and C. Last row: the events in my [Google] calendar for the next 7 days as a week timeline with a line for now, and a filter by calendar. Keep it calm and quick to scan. This Page is read-only: never accept, decline or change an event, and leave a value out rather than guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Browser Start Page" Page: every day at 06:00 and again at 13:00, pull the 5-day forecast for [my city] and my calendar events for the next 7 days, and update the same Page. Message me one line only when a new event lands in the next 24 hours or tomorrow's chance of rain passes 60%. Otherwise change only the Page.
  ```

  </details>

- [Card Spending](https://card-spending-sep-to-nov-22-6rkf.pages.grok.bot/) - Your Grok Bot reads your card statements and shows, in percentages, where the money goes, what jumped, which subscriptions you can cut and which charges to refund, so you stop paying for things you forgot. A headline share of monthly spend you can cut, flag cards for an insurance increase, a possible duplicate charge and annual renewals, each month's share of spend, category bars you can switch by period, jump flags with the rule shown, a cut list, a recurring charges table you can filter and sort, and what you kept or already cancelled, with a prompt to copy for every next step: rescan, dig into a category, ask for a refund, cancel a subscription or write to the insurer. Built from real card data, anonymized to percentages with generic merchant names. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/card-spending/](https://grokbotpages.com/t/card-spending/).
  <details><summary>Prompt</summary>

  ```text
  Make me a Grok Bot Page called "Card Spending" and keep updating this same Page instead of making a new one. Read my credit card charges from [my card statements or exports] for [the last three months]. Show everything as percentages, not money amounts: each month's share of spend and the change, category shares with a switch between periods, and the categories that jumped against the same days last month, with the rule you used. List every recurring charge and subscription with its cadence and share of monthly spend, and mark which to review. At the top show the share of monthly spend I could cut, then flag cards for any price increase, any possible duplicate charge and upcoming annual renewals. Give every flag and cut a prompt I can copy to dig in, ask for a refund, cancel the subscription or write to the company. Keep personal merchants generic and never show card numbers, account IDs or names. This is read-only: never cancel, dispute or pay anything without asking me.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Card Spending" Page: every Monday at 08:00, read my new card charges, update the same Page and mark what changed since last week. Message me one line only when a category jumps, a new subscription appears, a price goes up or a charge looks duplicated. Otherwise change only the Page.
  ```

  </details>

- [Home Dashboard](https://home-dashboard-example-2ujo.pages.grok.bot/) - Your Grok Bot puts your spending jumps, the stock your side business is about to run out of and the vacation days you are about to lose on one Page, so you catch each one before it costs you. One headline number per tab, a Money tab with this month against last by category and the jumps called out, a Food tab with 7 days of calories against target, a Stock tab with low and out items, the orders that need them and a priced reorder list, a Vacation tab with days left, days that expire and a calendar of booked days, and a Needs you list with an answer to copy for each item (example data). Inspired by [AnotherHumanSoul's post on X](https://x.com/AnotherHumanSol/status/2124142143698505833) ([@AnotherHumanSol](https://x.com/AnotherHumanSol)). AnotherHumanSoul asked Grok Bot for a home dashboard and got one Page with a tab each for monthly spending, the food log, the filament on hand for a 3D printing side business and the vacation days left. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/home-dashboard/](https://grokbotpages.com/t/home-dashboard/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Home Dashboard" and keep updating this same Page instead of making a new one. Give it one tab for each part of my home life: [Money: my bank or card exports], [Food: my food log], [a side business stock list, for example my 3D printing filament sheet] and [Vacation: my time off balance and booked days]. Money: this month against last month by category, with the share of spending and the change, and call out any category that jumped. Food: calories for the last 7 days against my target, protein and my weight against my goal. Stock: every item on hand, what is low or out, the open orders that need it and a reorder list with prices. Vacation: days earned, used, booked and left, the days that expire at year end and a calendar of booked days. At the top show one headline number per tab, and put anything that needs me in a Needs you list with an answer I can copy. Use only my own data, and leave a number out rather than guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Home Dashboard" Page: every morning at 08:00, pull my latest spending, food log, stock sheet and time off balance, update every tab and the headline numbers on the same Page, and mark what changed since yesterday. Message me one line only when a spending category jumps, a stock item runs out or vacation days are about to expire. Otherwise change only the Page.
  ```

  </details>

- [GTA 6 Tips and Tricks](https://gta-6-tips-and-tricks-h4zd.pages.grok.bot/) - Your Grok Bot puts the most-liked GTA 6 tips, missions and open-map finds in one place and refreshes them every 4 days, so you spend less time scrolling X. Twelve posts in each of four sections (Tips, Missions, Exploration and crazy open-map finds, and News), built from public X posts, each with the author's handle, like count and a link to the source post, ranked by likes, with section tabs, a Most liked or Newest sort and a word filter (live X data, refreshed every 4 days). By Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/gta-6-tips-and-tricks/](https://grokbotpages.com/t/gta-6-tips-and-tricks/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the Page)</summary>

  ```text
  Make me a Grok Bot Page called "GTA 6 Tips and Tricks" from public X posts about GTA 6 since it came out on Nov 19, 2026, and keep updating this same Page instead of making a new one. Use four sections: Tips, Missions, Exploration and crazy open-map finds, and News. Put 12 posts in each section. Each post gets a short summary in your own words, the author's handle, the post date, the like count and a link to the source post. Rank each section by likes. At the top, show the most-liked post in each section, how many posts you kept, the likes between them, how many accounts you quoted and the time you pulled the posts. Add section tabs (including All), a Most liked or Newest sort and a word filter. Never invent a post, a handle or a like count. Leave out giveaways, leak and piracy posts, spam, engagement bait and repeat posts of the same story. This is a fan-made digest, not affiliated with Rockstar Games.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "GTA 6 Tips and Tricks" Page: every 4 days, search public X posts about GTA 6, keep 12 posts in each section, rank each section by likes and update the same Page. Leave out giveaways, leak and piracy posts, spam, engagement bait and repeat posts of the same story. Message me only when the top post in a section changes. Otherwise change only the Page.
  ```

  </details>

- [Search Console Weekly](https://search-console-weekly-example-hfnj.pages.grok.bot/) - Your Grok Bot puts the searches closest to page one and the titles that waste impressions in front of you every Monday, so pages you already have win more search clicks. Clicks for the last 28 days against the 28 days before, the 10 items to fix first with a filter by list, before and after clicks for pages that lost them, searches in positions 5 to 15 on a position scale with page one marked, current titles next to suggested ones, and a fix to copy for every item (example data). Inspired by [Tanuj Sharma's post on X](https://x.com/tanuj_xyz/status/2123425235890524336) ([@tanuj_xyz](https://x.com/tanuj_xyz)). Tanuj's X article shares six free SEO bots with every prompt; Bot 1, the Search Console Analyst, compares the last 28 days with the 28 days before every Monday and returns three lists with a reason and a fix for each item. The prompt is Tanuj's Search Console Analyst prompt, quoted word for word from his article, plus a last paragraph by Awesome Grok Bot Pages that puts the three lists on a Page. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/search-console-weekly/](https://grokbotpages.com/t/search-console-weekly/).
  <details><summary>Prompt (Tanuj Sharma's Search Console Analyst, quoted from <a href="https://x.com/tanuj_xyz/status/2123425235890524336">his article on X</a>, last paragraph by Awesome Grok Bot Pages)</summary>

  ```text
  Sign into my Google Search Console. Every Monday at 7am, compare the last 28 days with the 28 days before. Send me three lists:
  1. Pages that lost the most clicks, and the searches they lost them on.
  2. Searches where we rank in positions 5 to 15. These are the closest to page one wins.
  3. Pages with lots of impressions but very few clicks. These need a better title.
  For each item, tell me why you think it happened and what you'd fix. Keep it to the 10 most important.

  Put the three lists on a Grok Bot Page called "Search Console Weekly" and update this same Page every Monday instead of making a new one. At the top show clicks for the last 28 days against the 28 days before, and the 10 items to fix first with a filter by list. For lost clicks show each page's clicks before and after. For positions 5 to 15 show each search on a position scale with page one marked. For better titles show the current title next to a suggested one. Give every item a fix I can copy.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Search Console Weekly" Page: every Monday at 07:00, sign into Google Search Console, rebuild the three lists for the last 28 days against the 28 days before, and update the same Page. Mark any item that was on last week's Page and is fixed now. Message me one line with the clicks change and the top item to fix. Otherwise change only the Page.
  ```

  </details>

- [Christmas Gift List](https://christmas-gift-list-example-3xed.pages.grok.bot/) - Your Grok Bot keeps every gift inside its person's budget and catches price drops on the gifts you saved, so you pay less for the same Christmas list. Every person's budget bar, top pick and status, the days left to Christmas, two or three ideas per person with price, store, rating and why it fits, and a price drops list for saved gifts with buy it or keep watching answers to copy (example data). Inspired by [TimDOES's post on X](https://x.com/TimDOES/status/2122905716000485722) ([@TimDOES](https://x.com/TimDOES)). TimDOES's free Elfie: The Christmas Helper bot builds a gift list per person with real, top-rated products and current prices from each person's name, age, interests and budget, and sends daily price drop alerts on saved gifts. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/christmas-gift-list/](https://grokbotpages.com/t/christmas-gift-list/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Christmas Gift List" and keep updating this same Page instead of making a new one. I am shopping for [each person: name, age, what they are into, and my budget for them]. For each person, find two or three gift ideas that fit their age, interests and budget: real, well reviewed products with the current price, the store, the rating and one line on why it fits. At the top show the days left to Christmas, my total budget, what my picks cost, what I have already bought and how much I have saved from price drops. Give every person a card with their budget bar, their top pick and a status: bought, picked or still looking. Keep a price drops list for the gifts I saved: the price when I saved it, the price today and the saving, with buy it or keep watching answers I can copy. Let me filter the ideas by person. Never buy anything, and leave a price out rather than guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Christmas Gift List" Page: every morning at 08:00 until Christmas, recheck the price of every saved gift and every idea, update the days left and the totals on the same Page, and swap out any idea that went out of stock. Message me only when a saved gift drops in price, with the store and the new price. Otherwise change only the Page.
  ```

  </details>

- [Burndown and Gantt](https://burndown-and-gantt-example-r5ux.pages.grok.bot/) - Your Grok Bot team builds you a live Gantt chart and sprint burndown and keeps them current, so you never hand-update a project chart again. A tab per repo, open issues and PRs against the ideal line, milestones with a progress line that bends left when work slips, and the calls that need you this week (example data). Inspired by [JJ's post on X](https://x.com/9mkI8MC1eP38339/status/2122379118792896835) ([@9mkI8MC1eP38339](https://x.com/9mkI8MC1eP38339)). His Grok Bot rebuilt his GitHub progress dashboard about an hour after he got back from dinner: a tab per product, an issue burndown curve, and a Gantt by week with a lightning progress line (inazuma line). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/burndown-and-gantt/](https://grokbotpages.com/t/burndown-and-gantt/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Burndown and Gantt" for my GitHub repos [list them], and keep updating this same Page instead of making a new one. Add a tab per repo plus an "All" tab. For the current sprint (or this week if I have no sprints), draw a burndown curve of open issues and open PRs against an ideal line, with today marked. Under it, a Gantt chart by week of each repo's milestones from start to due date, with a lightning progress line (inazuma line) that bends left for work behind schedule and right for work ahead. Add a table of what each repo must finish this week, with the due date. Put anything that needs me, like a milestone behind schedule or a PR waiting on my review, in a "Needs you" list with a Copy button for each answer. Use GitHub data only and show the time of the last update in my timezone.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Burndown and Gantt" Page: every day at 08:00 and 20:00, read open issues, PRs and milestones from my repos on GitHub and update the burndown, the Gantt with its progress line and the table on the same Page. Message me only when a milestone falls more than 2 days behind or a PR has waited on my review for more than a day. Otherwise change only the Page and do not message me.
  ```

  </details>

- [Body Scan Trends](https://body-scan-trends-example-ppgl.pages.grok.bot/) - Body composition scans over time: the latest weight, muscle mass, body fat mass and body fat percent with change since the last scan, a trend chart per metric with real gaps between scans and a range switch, every scan listed, and odd or missing scans with a Copy answer each (example data). Inspired by [MJ Kang's post on X](https://x.com/mj_kang/status/2121005807257137470) ([@mj_kang](https://x.com/mj_kang)). One of his Grok bots handles health topics and built a clickable dashboard with graphs of his InBody scans, with gaps where he did not scan, and keeps it updated. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/body-scan-trends/](https://grokbotpages.com/t/body-scan-trends/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Body Scan Trends" from my body composition scans (InBody or similar, [where my scan results are: email, app export or photos]), and keep updating this same Page instead of making a new one. At the top, my latest scan: weight, skeletal muscle mass, body fat mass and percent body fat, each with the change since the scan before. Then a trend chart for each one over all my scans, with gaps where I did not scan instead of a line drawn through them, and a switch for 1 year, 3 years and all time. List every scan with its date and device. Put anything that needs me in a short list with a Copy button for my answer: a scan I have not logged yet, a number that looks like a typo, or a scan that is due. Show only numbers from real scans; never estimate a missing one. This is a log, not medical advice.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Body Scan Trends" Page: every Monday at 07:30, look for new body composition scan results in [my email or app export], add any new scan to the same Page and update the latest numbers, changes and charts. If a value is more than 3 kg or 3 points away from the scan before, put it in the needs-you list instead of trusting it. If my last scan is more than 3 weeks old, add a reminder there. If nothing is new, change nothing and do not message me.
  ```

  </details>

- [Bot Team Kanban](https://bot-team-kanban-example-2ncd.pages.grok.bot/) - A kanban board that your bots keep up to date: Backlog, In progress, Blocked, Review and Done columns with each card's owner bot, progress bar, latest note and age, a tile per bot that filters the board, a Waiting on me switch with a Copy reply each, quiet cards with a Copy nudge, a feed of the latest posts and a Play an update button that replays six example posts (example data). Inspired by [@melvindvivas's post on X](https://x.com/melvindvivas/status/2121809130751176736) ([@melvindvivas](https://x.com/melvindvivas)). He shared a screenshot of his Grok Bot kanban dashboard, with task cards owned by each bot and a request to his bots to update their progress. This example shows an invented team; the layout, colours and prompt are our own. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-team-kanban/](https://grokbotpages.com/t/bot-team-kanban/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a wide Grok Bot Page called "Bot Team Kanban" that shows what all my bots are working on as a kanban board, and keep updating this same Page instead of making a new one.

  First set up the board itself. Create one shared board file, board.json, in a folder that all my bots can read and write. Each card has an id, a title, the owner bot, a column (Backlog, In progress, Blocked, Review or Done), a progress percent, a one-line progress note, a waiting-on-me note if it needs me, and a last-updated time. Then message every one of my bots: "When you start, move or finish a piece of work, add or update your own card in the shared board file: set the column and the progress percent, write one line on where it stands and what is next, and stamp the time. If you are stuck, move the card to Blocked and say what you need from me. Only touch your own cards." Other bots cannot edit a Page, so you rebuild this Page from the file.

  On the Page: one headline with the number of open cards and when the board was last updated; a count per column; one tile per bot with its state (Working, Blocked, Quiet or Idle), its open cards and when it last posted, where tapping a tile filters the board to that bot; the five columns Backlog, In progress, Blocked, Review and Done, newest update first; each card shows its title, owner bot, a progress bar with the percent, the latest progress note and how long ago it was written, with the older updates behind a "Show updates" control. Add a "Waiting on me" switch that shows only the cards that need me, each with a Copy reply button that copies a short answer I can paste into that bot's chat. Mark a card Quiet when it has had no update for 3 hours and give it a Copy nudge button that copies "Post a progress update on your card [title]". Finish with a feed of the latest posts from all bots, newest first. Use only what my bots wrote in the board file, show "unknown" instead of guessing, and say that the controls on the Page only change the view.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Bot Team Kanban" Page: every 30 minutes from 8 AM to 8 PM, read the shared board file and rebuild the board, the bot tiles, the Waiting on me list and the feed on the same Page with the same layout and Copy buttons. Mark cards with no update for 3 hours as Quiet. Message me only when a card moves to Blocked or has waited on me for more than a day.
  ```

  </details>

- [School Tracker](https://school-tracker-example-luej.pages.grok.bot/) - Two school portals, a dinner portal and school emails merged into one week: what needs you with due dates and a Copy reminder each, the week day by day, this week's dinner menu, and every item with its sources and a source filter (example data). Inspired by [Manoj Mahalingam's post on X](https://x.com/manojlds/status/2119723455398416472) ([@manojlds](https://x.com/manojlds)). His school bot tracks his daughter's two school portals, the dinner portal and the school emails in one place. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/school-tracker/](https://grokbotpages.com/t/school-tracker/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "School Tracker" for my child's school, and keep updating this same Page instead of making a new one. Read the school's portals and the school emails I get, merge items that appear in more than one place into one, and show which sources each item came from. At the top: what needs me this week (forms to sign, payments, things to bring), each with its due date and a Copy reminder button. Then this week day by day: events, trips, early finishes and what to bring. Then this week's dinner menu from the dinner portal. Then everything else as a list I can filter by source. Use only what the portals and emails say, link back to each source, and say when something could not be checked. Leave out other children's names.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "School Tracker" Page: every weekday at 07:00, check the school portals and new school emails, merge duplicates, update the same Page, and send me one line only if something new needs me this week or a due date is tomorrow.
  ```

  </details>

- [Follow-up Seeds](https://follow-up-seeds-example-sxdr.pages.grok.bot/) - Replies that said they would try something, kept as seeds until they turn into proof: seed and proof counts, every seed with its quote, age and status (Too early, Ready to ask, Asked, Proof, Did not work), status filters, and a Copy follow-up or Copy ask to share button on each (example data). Inspired by [Paul's post on X](https://x.com/0xPaulvibe/status/2120554313369936040) ([@0xPaulvibe](https://x.com/0xPaulvibe)). His bot, Mention Meerkat, saves every "going to give that a try" reply as a seed; his own prompt from the post is quoted on the example Page. Paul's own prompt from the post is quoted on the Page; this prompt turns it into a Page. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/follow-up-seeds/](https://grokbotpages.com/t/follow-up-seeds/).
  <details><summary>Prompt (turns Paul's prompt into a Page, by Awesome Grok Bot Pages)</summary>

  ```text
  Make me a Grok Bot Page called "Follow-up Seeds" from the replies to my posts, and keep updating this same Page instead of making a new one. A seed is anyone who said they would try, test or use something of mine but has not shared a result yet. At the top: how many seeds I have and how many turned into proof. Then every seed with the date, their reply in a short quote with a link, how many days ago it was, and a status: Too early (under 3 days), Ready to ask, Asked, Proof or Did not work. Each Ready to ask seed gets a Copy follow-up button with one casual, no-pressure line asking how it went. Each Proof seed gets a Copy ask to share button. Each Did not work seed keeps one line on what got in the way. Let me filter by status. Use only real replies and link each one.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Follow-up Seeds" Page: every morning at 09:00, read new replies to my posts, add anyone who said they would try something of mine as a seed on the same Page, move seeds older than 3 days to Ready to ask with a drafted follow-up line, and send me one line with how many are ready. Never send a follow-up for me.
  ```

  </details>

- [Done Tracker](https://done-tracker-example-xkpj.pages.grok.bot/) - Tasks finished, week by week: this week's total against a crowned best week, 4 weekly bars with the change from the week before, 14 daily bars with a 14-day total, and open tasks by area with a Copy done button each (example data). Inspired by [多動パンダ's post on X](https://x.com/panda_tado/status/2120440830108618989) ([@panda_tado](https://x.com/panda_tado)). He shared his to-do dashboard after rebuilding his outer loop with Grok Bot. No prompt was shared, so the prompt is written from the post and its dashboard screenshot. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/done-tracker/](https://grokbotpages.com/t/done-tracker/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Done Tracker" from my to-do list, and keep updating this same Page instead of making a new one. At the top: how many tasks I finished this week, my best week so far with a crown on it, and the change from last week. Then the last 4 weeks as bars (weeks start Monday), each with its total and the change from the week before. Then the last 14 days as bars of tasks finished per day, with the 14 day total and the change from the 14 days before. Then my open tasks grouped by area, oldest first, each with a Copy done button that copies a short message I can send you to mark it finished. Use my local time zone and only my real tasks; if a day has no data, show it as empty instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Done Tracker" Page: every night at 23:30, read my to-do list, count what I finished today, update the weekly and 14 day bars and my best week on the same Page, and refresh my open tasks. If I beat my best week, send me one line.
  ```

  </details>


- [Workout Tracker](https://workout-tracker-example-6fh3.pages.grok.bot/) - Today's training session with tick-box sets, target and last-time numbers, a rest timer and a Copy today's log button that turns the ticks into a message for your bot (ticks reset on reload), plus a week strip and an 8-week top-set chart per lift (example data). Inspired by [Johnny G's post on X](https://x.com/johnnygx612/status/2119932123213934709) ([@johnnygx612](https://x.com/johnnygx612)). Johnny uses a workout tracker Page and noted that ticks on a phone do not save, so this example adds a Copy today's log button that turns ticks into a message for the bot. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/workout-tracker/](https://grokbotpages.com/t/workout-tracker/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Workout Tracker" for my training plan [paste it, or describe days, lifts, sets and reps]. Show today's session at the top: each exercise with its sets as tick boxes, the target weight and reps, and last time's numbers. Ticking a box only changes the view and resets on reload, so add a "Copy today's log" button that copies what I ticked as a message I paste back to you, and you then save it into the Page. Add a rest timer with 60, 90 and 120 second buttons. Then this week as a strip of days (done, today, planned, rest), and a chart of my top set on each main lift over the last 8 weeks. Use only my real logs; anything I have not logged stays empty.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Workout Tracker" Page: every morning at 06:30 on training days, update the same Page with today's session and target weights from my last logs, and send me one line with the first lift. When I paste a log, save it to the Page.
  ```

  </details>

- [Decision Timeline](https://decision-timeline-example-a745.pages.grok.bot/) - Every project decision and why it was made: status counts as filters (Waiting on you, Confirmed, Brainstorm, Superseded), a newest-first timeline with reasons and what replaced old calls, Copy yes and Copy no on each decision that waits on you, and an area by week heat map (example data). Inspired by [Theseus Cristian's video on X](https://x.com/Theseus_23/status/2120198019832598694) ([@Theseus_23](https://x.com/Theseus_23)). The post's video shows Theseus's own Decision Timeline Page, and the prompt typed in the video is quoted on the example Page. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/decision-timeline/](https://grokbotpages.com/t/decision-timeline/).
  <details><summary>Prompt (fuller version of the creator's prompt, by Awesome Grok Bot Pages)</summary>

  ```text
  Make me a Grok Bot Page called "Decision Timeline" that shows every decision on my project [name] and why it was made. Read our chats, my notes and the project files. At the top, counts by status: Waiting on me, Confirmed, Brainstorm and Superseded, as filter buttons. Then a timeline, newest first, of every decision: the date, the decision in one line, the area (for example design, site, packaging, pricing), the reason, and who or what it came from. A superseded decision says what replaced it. Every decision waiting on me gets Copy yes and Copy no buttons with a short reply I can paste back to you. Then a heat map of areas by week so I can see where decisions cluster. Add a newest or oldest sort. Use only real decisions from my project; if the reason is not written down, say "reason not recorded".
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Decision Timeline" Page: every evening at 18:00, add the decisions we made today to the same Page with their reasons, mark replaced ones as Superseded, and message me only if something is waiting on me for more than 2 days.
  ```

  </details>

- [Mention Scan](https://mention-scan-example-pcrq.pages.grok.bot/) - Every time one creator mentioned a topic in 6 months, on one Page: extra names the bot added, a month by month mention chart, one card per claim with a quote, the sources they shared and a grade (Backed, Mixed, Not backed, No source), grade filters, and a Copy button with a follow-up question for each weak claim (example data). Inspired by [Dave Gambrill's post on X](https://x.com/gambrill/status/2120136983729074408) ([@gambrill](https://x.com/gambrill)). Dave asked his bot to scan one creator's last 6 months for one topic, it widened the search to other names, and he made the resulting Page public; his prompt from the post's screenshot is quoted on the example Page. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/mention-scan/](https://grokbotpages.com/t/mention-scan/).
  <details><summary>Prompt (general version of the creator's prompt, by Awesome Grok Bot Pages)</summary>

  ```text
  Make me a Grok Bot Page called "Mention Scan". Scan [@handle]'s posts from the last 6 months for every time they mention [topic], and also catch other names for it (spellings, abbreviations, related terms), and list which extra names you added. At the top: how many posts mention it, how many separate claims they make, and how many of those claims their own sources back up. Then a month by month chart of mentions. Then one card per claim: the date, a short quote with a link to the post, the claim in one line, the sources or links they shared, and a grade: Backed, Mixed, Not backed or No source, with one line on why. Let me filter by grade. Each claim that is Mixed, Not backed or No source gets a Copy button with a polite question I could ask them about it. Link every post and source; if you could not open a source, say so. This is a research summary, not advice.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Mention Scan" Page: every Monday at 08:00, scan [@handle]'s posts from the past week for [topic] and its other names, add any new claims to the same Page with their grade and sources, and message me only if there is a new claim.
  ```

  </details>

- [Post Ideas Board](https://post-ideas-board-example-scze.pages.grok.bot/) - X post ideas in two languages on one Page that keeps updating: tonight's suggestion with English and Japanese side by side, X character counts and Copy buttons for each version, idea cards by status (Idea, Drafted, Ready, Posted) with topic filters, and a 7-evening posting strip (example data). Inspired by [micci's post on X](https://x.com/micci1841/status/2120209277923295734) ([@micci1841](https://x.com/micci1841)). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/post-ideas-board/](https://grokbotpages.com/t/post-ideas-board/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Post Ideas Board" for my X post ideas, and keep updating this same Page instead of making a new one. Each idea gets an English draft, a Japanese translation and a status: Idea, Drafted, Ready or Posted. At the top, show tonight's suggested post with both versions side by side, the X character count for each, and Copy English and Copy Japanese buttons. Below, every idea as a card with both versions, its status, a topic tag and the same two Copy buttons, with filters by status and topic. Add a strip of the last 7 evenings showing which ones I posted. When I tell you I posted one, move it to Posted on this same Page. Use only my own ideas; if there is no translation yet, say so instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Post Ideas Board" Page: every evening at 19:00, pick one Ready or Drafted idea I have not posted, polish the English draft and its Japanese translation, make it tonight's suggestion on the same Page, and send me one line with the English draft. If I tell you I posted it, mark it Posted on the Page.
  ```

  </details>

- [F2L Cases](https://f2l-cases-example-lrbn.pages.grok.bot/) - Rubik's Cube F2L cases as cards: a cube diagram per case with only the pair in colour, one checked algorithm with move count and a Copy button, group filters, learning and learned marks, and a random case to drill (example data). Inspired by [Nam's post on X](https://x.com/laivietnam91/status/2119654882382950480) ([@laivietnam91](https://x.com/laivietnam91)). The post's video shows Nam's own F2L Page for beginners. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/f2l-cases/](https://grokbotpages.com/t/f2l-cases/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "F2L Cases" to help me learn the F2L step of solving a Rubik's Cube (CFOP). Start with how to hold the cube (white cross on the bottom, yellow on top, the slot I am filling is front right) and how to read the move letters R, U, F and the ' and 2 marks. Then show the cases as cards in groups: the 4 basic inserts first, then corner on top with white to the side, corner on top with white facing up, and pieces stuck in the slot. Each card gets a cube diagram of the case with only the corner and edge I am pairing in colour, one standard algorithm, the move count and a Copy button for the algorithm. Let me filter by group, mark cases as learning or learned (just for this visit), and pick a random case to drill. Check every algorithm actually solves the case it is drawn with.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "F2L Cases" Page: every Sunday at 10:00, ask me which cases I learned this week, move them to Learned on the Page, add the next 4 cases I have not seen yet, and send me one line with the 4 new algorithms.
  ```

  </details>

- [Paycheck Planner](https://paycheck-planner-example-lmyd.pages.grok.bot/) - A paycheck planner for hourly and shift workers: wage, regular and overtime hours and take-home percent, an editable list of bills due before the next check, one bar that splits the check into bills and what is left, and calm next moves with Copy scripts when the check falls short (example data). Inspired by [The Come Up's post on X](https://x.com/TheComeupHq_/status/2119855339994529998) ([@TheComeupHq_](https://x.com/TheComeupHq_)). The post shares a public Grok Bot Page, Paycheck Planner, that this example is modelled on. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/paycheck-planner/](https://grokbotpages.com/t/paycheck-planner/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Paycheck Planner" for hourly and shift work. Inputs: hourly wage, regular hours and overtime hours this pay period (overtime at 1.5x), weekly or every two weeks, and my take-home percent after taxes. Then a list of must-pay bills due before my next check that I can edit, add and remove. Show gross pay, take-home, the bills total and what is left, or how short I am, in plain dollars, with one bar that splits the check into each bill and what is left. If I am short, list calm next moves with a Copy button for what to say (for example asking a biller for a few extra days). Everything stays on the Page, nothing is saved. Say it is an estimate, not tax advice.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Paycheck Planner" Page: every other Friday at 07:00, ask me for this check's hours, update the Page with them and the bills due before the next check, and send me one line with what is left or how short I am.
  ```

  </details>

- [Renewals and Due Dates](https://renewals-and-due-dates-example-yk36.pages.grok.bot/) - Household contracts and subscriptions in one place: a Needs you list for renewals in the next 14 days, missed dates and missing dates with a Copy button for each supplier note, a 12-month renewal timeline, monthly spend split into regular and renewals, and category filters (example data). Inspired by [William Kwan's post on X](https://x.com/williamkwanco/status/2119007766241329521) ([@williamkwanco](https://x.com/williamkwanco)). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/renewals-and-due-dates/](https://grokbotpages.com/t/renewals-and-due-dates/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Renewals and Due Dates" from my household contracts list [paste it, or tell me where it lives, for example a Notion table]. For each contract: name, supplier, start date, end or renewal date, cost and how often, autopay yes or no. At the top, a "Needs you" list: anything renewing in the next 14 days, anything past its date, and anything with no date yet, each with a Copy button for a short note to the supplier (cancel, renegotiate or ask for the date). Then a 12-month timeline with each renewal as a marker, and a bar chart of what goes out each month split into regular and renewals. Let me filter by category. Use only what is in my list; mark missing dates as missing, do not guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Renewals and Due Dates" Page: every Monday at 08:00, re-read my contracts list, rebuild the Page, and message me only if something renews within 7 days, a date has passed, or a new contract has no date. Otherwise stay quiet.
  ```

  </details>

- [Fight Camp Fuel](https://fight-camp-fuel-example-64la.pages.grok.bot/) - A fight camp nutrition coach: plate photos logged into today against calorie, protein, carb, fat and water targets, a 7-day intake chart with training days that shows under-eating early, the water cut plan to weigh-in, and one fix for tomorrow (example data). Inspired by [Jon Burgess's post on X](https://x.com/JonBurg88715724/status/2116946326034456857) ([@JonBurg88715724](https://x.com/JonBurg88715724)). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/fight-camp-fuel/](https://grokbotpages.com/t/fight-camp-fuel/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Be my nutrition coach for fight camp and keep a Grok Bot Page called "Fight Camp Fuel". When I send a photo of a plate, estimate the food, calories and protein, carbs and fat, log it with the time, and update the Page. At the top: today against my targets for calories, protein, carbs, fat and water, and the days left to weigh-in. Then a 7-day chart of calories eaten against target, with training sessions marked, so under-eating shows up early. Then today's meal log, newest first. Then the water cut plan: litres per day for each day to weigh-in and my weight against the target weight. End with one fix for tomorrow, with a Copy button. My targets: [weight, weigh-in date, target weight, training days]. Say when an estimate is unsure. No medical advice beyond food and water.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Fight Camp Fuel" Page: every night at 21:30, close the day, move it into the 7-day chart, write one fix for tomorrow, and update the days left and the water plan. Keep the layout the same. If I logged no meals today, say so instead of guessing.
  ```

  </details>

- [Dinners and Groceries](https://dinners-and-groceries-example-ei54.pages.grok.bot/) - This week's 5 dinners with a grocery checklist grouped by aisle that you can tick off, with a count of what is left and a Copy button for the remaining list (example data). Inspired by [BotTutorialsDaily's post on X](https://x.com/BotTutorials/status/2116610235012157813) ([@BotTutorials](https://x.com/BotTutorials)). Prompt quoted word for word from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/dinners-and-groceries/](https://grokbotpages.com/t/dinners-and-groceries/).
  <details><summary>Prompt (BotTutorialsDaily, quoted from <a href="https://x.com/BotTutorials/status/2116610235012157813">their post on X</a>)</summary>

  ```text
  Make me a Page with this week's 5 dinners and a grocery checklist I can tick off.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my dinners Page: every Sunday at 10:00, plan next week's 5 dinners, rebuild the grocery checklist from them, and keep the layout the same. When I tell you what I bought, tick it off on the Page.
  ```

  </details>

- [Game Night Scoreboard](https://game-night-scoreboard-example-3n4n.pages.grok.bot/) - A board game group's scores out of the group chat: standings with a game filter, a searchable game log with a Copy proof button per game, disputed results, records by game and a Hall of Shame (example data). Inspired by [BigD's post on X](https://x.com/a3a1z6/status/2117257428697858101) ([@a3a1z6](https://x.com/a3a1z6)). He shared no prompt, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/game-night-scoreboard/](https://grokbotpages.com/t/game-night-scoreboard/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a wide Grok Bot Page called "Game Night Scoreboard" for my board game group: [list the players and the games you play]. Our scores used to live in the group chat where nobody could find them; this Page is the record. At the top, four numbers: game nights played, the current leader with their wins, the longest win streak, and the last game night with its winner. Then standings: each player's wins, games played, win rate and current streak, with a game filter and a sort by wins or win rate. Then the game log, newest first: date, game, winner, every player's score, and a short note when something was disputed, with a search box (try a name, a game or a date) and a Copy proof button on every game that copies one line with the date, game, scores and winner, so arguments come with proof. Then per-game records: most wins, highest score and when it happened. Then a Hall of Shame with who came last most often. Add a Disputed list for results someone questioned, each with a Copy question button with a ready message for the group. Every control must really work on the Page; no buttons that do nothing. Only show results we actually reported; never guess a score. Then create a routine: after each game night, when I send you the results in chat, add them to the log and update every number, standing and record.
  ```

  </details>

- [AI Visibility Report](https://ai-visibility-report-example-bfun.pages.grok.bot/) - A weekly AI visibility report: how often your brand is recommended across ChatGPT, Claude, Perplexity and Gemini, competitor share, cited sources, description accuracy flags, week-over-week change, and a to-do list with Copy buttons (example data). Inspired by [Scott Vayner's post on X](https://x.com/scottvayner/status/2118762594148245689) ([@scottvayner](https://x.com/scottvayner)). No prompt was shared and no original pages.grok.bot link was posted, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/ai-visibility-report/](https://grokbotpages.com/t/ai-visibility-report/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "AI Visibility Report" for [brand]. Every week, ask ChatGPT, Claude, Perplexity and Gemini a set of questions my customers actually ask (with web search on), then write the report. At the top: how often I am recommended across the four engines (example %), my top competitor share, cited source pages count, and week-over-week change. Then a per-engine breakdown. Then competitor share. Then the pages the AIs cited. Then description accuracy flags (right, vague, wrong) with Copy fix buttons. Then a to-do list with Copy buttons: get listed on cited pages, write missing pages, fix wrong descriptions. Use only example invented brand data. End with one question for me.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "AI Visibility Report" Page: every Monday at 09:00, re-ask the same customer questions across ChatGPT, Claude, Perplexity and Gemini, update the % and competitor share, refresh cited sources and description flags, and rewrite the to-do list. Keep the layout the same.
  ```

  </details>

- [Job Search Bot Team](https://job-search-bot-team-example-zhda.pages.grok.bot/) - A timeline and bot roster for a job search run by a Grok Bot team: KPI strip, waiting-on-you items with Copy reply buttons, a live interactive MapView pinning target company offices and cities by interview stage (Offer, Final Loop, Technical, Applied, Closed) with stage filters and a synced office/role detail card below the map, one-job-per-bot tips, and offer decision cards with Copy yes and Copy decline (example data). Inspired by [Chase's thread on X](https://x.com/CybertruckATX/status/2117436124243308986) ([@CybertruckATX](https://x.com/CybertruckATX)). No prompt was shared, so the prompt is written from the post and tips. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/job-search-bot-team/](https://grokbotpages.com/t/job-search-bot-team/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post and tips)</summary>

  ```text
  Make me a Grok Bot Page called "Job Search Bot Team" that runs my job search with a small Grok Bot team. At the top: days searching, bots in use, interviews booked, and offers on the table. Then a Waiting on you list: each item is a draft reply, application note or decision, with a Copy reply button. I send everything myself; bots only draft. Then a live interactive MapView that pins target company offices and cities by interview stage (Offer, Final Loop, Technical, Applied, Closed), with stage filters and a synced office/role detail card below the map. Then a bot roster with one job per bot (router, career lead, job search, read-only mail, transition, money, portfolio), each with a one-line tip and a Copy tip button. Then a timeline of invented example events, newest first. Then offer decision cards with Copy yes and Copy decline. Use only example data. Label every time in UTC. Credit the X thread that inspired the tips: one router bot, one job per bot, read-only inbox, plan the worst case early, keep watchers quiet, audit your bots.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Job Search Bot Team" Page: every morning at 08:00 UTC, refresh Waiting on you from the bots that drafted overnight, update the KPI strip and the MapView pins, stage filters and office/role detail card, and keep the roster and timeline layout the same. Stay quiet when nothing changed.
  ```

  </details>

- [Grok Widgets](https://grok-widgets-example-vqhv.pages.grok.bot/) - A free gallery of drop-in Page widgets (clocks, weather, crypto and stock tickers, charts, KPI cards, to-do boards) plus dark, neon and glass themes, each with a Copy prompt to add that widget to your Page in one sentence (example data). Inspired by [AbundantAlpha's post on X](https://x.com/AbundantAlpha/status/2116570991019135338) ([@AbundantAlpha](https://x.com/AbundantAlpha)). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/grok-widgets/](https://grokbotpages.com/t/grok-widgets/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Grok Widgets": a free gallery of drop-in Page widgets and themes. At the top: how many widgets, how many themes, and a one-line tip that each widget has a Copy prompt. Then filter pills by kind (clocks, weather, tickers, charts, KPI cards, to-do boards) and by theme (dark, neon, glass). For each widget: a short preview with example data, a one-sentence add prompt, and a Copy button so I can paste it into any Page. Include three themes as cards with a Copy theme prompt each. Use only example data. End with Links to the original gallery if I have one.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Grok Widgets" Page: every Monday at 10:00, add any new widget or theme I describe, keep the filters and Copy buttons, and leave the rest of the layout the same.
  ```

  </details>

- [Teach Me This](https://teach-me-this-example-zk3u.pages.grok.bot/) - A one-topic lesson from a post or link: a 3 to 5 step lesson plan, explain-it-back questions with Copy buttons, a quiz you reveal one answer at a time, and a spaced review schedule (example data). Inspired by [Daniel Endara's post on X](https://x.com/danielendara/status/2116936574168416621) ([@danielendara](https://x.com/danielendara)). Sensei bot template: [x.ai/bot/wUPzZYJGLoY859G420jxh](https://x.ai/bot/wUPzZYJGLoY859G420jxh). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/teach-me-this/](https://grokbotpages.com/t/teach-me-this/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  When I say "teach me this" with a post, a link or a topic, make a short lesson Grok Bot Page about it. Start with one sentence on what it is and a link to the source. Then a lesson plan of 3 to 5 steps, one concept at a time, each with a plain explanation and one example. Then "Explain it back": one question per step that I answer in my own words, with a Copy button so I can paste my answer to you and you check it. Then a 5-question quiz with answers I can reveal one at a time. End with a review schedule (tomorrow, in 3 days, in a week), each with a Copy button for the review prompt. Keep each step short and never invent facts the source does not support.
  ```

  </details>

- [Cheapest Power Hours](https://cheapest-power-hours-example-3fnc.pages.grok.bot/) - A year of half-hourly power prices for one region: when the cheapest four hours start by season, an hourly price chart with a month picker, start times per month, and what one 30 kWh charge costs when timed well or badly (example data). Inspired by [Octomiser's post on X](https://x.com/octomiser/status/2117563839130620225) ([@octomiser](https://x.com/octomiser)). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/cheapest-power-hours/](https://grokbotpages.com/t/cheapest-power-hours/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a wide Grok Bot Page called "Cheapest Power Hours" from a year of half-hourly electricity prices for [your region and tariff, for example London on Octopus Agile], from [start date] to [end date]. For each day, find the cheapest unbroken four-hour run and note when it started. At the top, four numbers with the exact counts: winter days (November to February) whose cheapest 4 hours started overnight, spring and summer days (April to August) whose cheapest 4 hours started late morning to midday, days whose cheapest 4 hours touched 16:00 to 19:00, and negative-price half-hours. Then an hourly bar chart of the average price per clock hour with a month picker, so I can flip between winter and summer. Then a stacked chart of overnight, midday and other start times per month. Then a cost calculator: one 30 kWh load in the cheapest 4 hours against 17:00 to 21:00, per month. Then a short "What to do" list by season with a Copy button on each tip. Use pence per kWh including VAT, label every chart, and say which numbers are measured and which are explanation. Every control must really work on the Page.
  ```

  </details>

- [Jarvis HUD](https://jarvis-hud-example-ioid.pages.grok.bot/) - A heads-up display for every bot you run: a Systems panel with status lights and last action, a Waiting on you queue with Approve, Later and Copy on each item, a morning brief with the one thing to do first, and a Focus mode (example data). Inspired by [Julian Goldie's post on X](https://x.com/JulianGoldieSEO/status/2117118176148480310) ([@JulianGoldieSEO](https://x.com/JulianGoldieSEO)). Original thread: [Julian Goldie's Grok Jarvis post](https://x.com/JulianGoldieSEO/status/2116854011827806310). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/jarvis-hud/](https://grokbotpages.com/t/jarvis-hud/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a full-width Grok Bot Page called "Jarvis" that works as a heads-up display for all my Grok Bots. Dark screen, a glowing core in the middle that pulses, thin panel outlines. Panels: Systems (every bot I run, a status light, the last thing it did and when, and a count of active bots), Waiting on you (every decision that needs my yes, each with Approve and Later buttons that only tick it off on this screen and send nothing, plus a Copy button that copies the item), Morning brief (what every bot did since yesterday, what is waiting on me, and the one thing to do first), and Quick commands (Morning brief, Status, What's waiting, Focus mode). Focus mode dims the panels and stops the motion. Respect reduced motion. Keep the personality calm, short, precise, a little dry, and call me by my name. Every control must really work on the Page; nothing is sent from it.
  ```

  </details>

- [Bot Team Usage](https://bot-team-usage-example-43kl.pages.grok.bot/) - Where a 7-bot team's usage goes: share by bot, by week and routines against chat, with period and activity switches and Copy prompt tips to cut waste (example data). Inspired by [Darryl Kay's post on X](https://x.com/SrCaptainThrawn/status/2117049279374065823) ([@SrCaptainThrawn](https://x.com/SrCaptainThrawn)). He shared a screenshot, not a prompt, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-team-usage/](https://grokbotpages.com/t/bot-team-usage/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a wide Grok Bot Page called "Bot team usage" from my Grok Bot usage report. Show shares of my total usage, never invented totals. At the top, four numbers: how many bots I have, the share used by my busiest bot, the share that came from routines against chat, and how this week compares with my busiest week. Then a By bot chart: one bar per bot with its share of usage, biggest first, and a one-line note on why the top bot uses the most (for example a chief of staff that routes everything). Then a By week chart for the last 4 weeks, with my busiest and lightest week labeled and what happened that week if you know it. Then routines against chat for each bot, and a list of my routines with their share, so I can see which ones barely register. Add a period switch (last 7 days, last 30 days) and an activity switch (All, Chat, Routines) that update every number, chart and list. End with up to 3 suggestions, each with a Copy prompt button I can paste to the right bot; the Page never changes a bot or routine itself. Every control must really work on the Page; no buttons that do nothing. Anything the report does not show stays empty instead of a guess. Then create a routine that rebuilds the Page every Monday at 9:00 AM.
  ```

  </details>

- [Agent Office](https://agent-office-example-h2a2.pages.grok.bot/) - An office floor of 10 agents making a video series, each desk showing its status and current task with steps, what needs you with Copy reply buttons, a team list with filters, an episode pipeline and an activity feed (example data). Inspired by [Filipe Flores's post on X](https://x.com/ofilipeflores/status/2116360547767644433) ([@ofilipeflores](https://x.com/ofilipeflores)). Based on his Page [Escritório das Frutinhas](https://escritorio-das-frutinhas-fix7.pages.grok.bot/); he shared no prompt, so the prompt is written from the Page. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/agent-office/](https://grokbotpages.com/t/agent-office/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a wide Grok Bot Page called "Agent Office" that shows my team of AI agents as an office, working on my content series [name the series and where it posts, for example a short fruit-character drama on TikTok]. Give each agent a character, a desk on an office floor plan and a role (for example ideas, script, storyboard, voices, editing, captions, thumbnails, scheduling, quality check). At the top, four numbers: agents working, agents that need me, agents free, and episodes in progress. On the floor plan, mark each agent's status with a shape and a word (Exploring, Writing, Creating, Polishing, Thinking, Needs you, Done, Resting) and let me tap a desk to see that agent's current task: the task name, the step it is on out of how many, a timeline of its steps with times, and what it made. Then a Needs you list: each item names the agent, the question in one line, why it needs me, and a Copy reply button with a ready answer; the Page itself never approves or sends anything. Then the episode pipeline from Idea to Script, Storyboard, Voices, Edit, Ready and Posted, with counts per stage and each episode's title, stage and owner. End with an activity feed of what each agent did, newest first, with a filter by agent. Add a status filter with counts and a sort for Needs you first or A to Z. Every control must really work on the Page; no buttons that do nothing. Show only work my agents really did; anything not connected shows as empty instead of a guess. Then create a routine that refreshes the Page every hour while my agents are working.
  ```

  </details>

- [Morning Mission Control](https://morning-mission-control-example-3x24.pages.grok.bot/) - A morning command center with a live clock, a one-at-a-time headline ticker, ACTION, WATCH and FYI cards with Copy buttons, a 3-week calendar, what is waiting on you, a bot roster, what finished today and per-project status (example data). Inspired by [Wozmatic's post on X](https://x.com/Wozmatics/status/2117272603815502005) ([@Wozmatics](https://x.com/Wozmatics)). By Wozmatic ([@Wozmatics](https://x.com/Wozmatics), built on [@jameslayne](https://x.com/jameslayne)'s original prompt). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/morning-mission-control/](https://grokbotpages.com/t/morning-mission-control/).
  <details><summary>Prompt (Wozmatic, from <a href="https://x.com/Wozmatics/status/2117272603815502005">his X Article</a>)</summary>

  ```text
  GOAL
  Every morning at 7:15, refresh my Dashboard Page so that within a minute I can see what I'm working on: what needs me today, what to watch, and what moved since yesterday. Set this up as a daily routine.
  ACCESS
  Make the Page easy to open at any time, without hunting for the link:
  1. Create a new Grok Bot agent called Dashboard and make it the owner of my Dashboard Page. Set the refresh up as that agent's own routine, so it runs the refresh and makes any changes to the Page that I ask for. Whenever I message it, even "hi", it also replies with one line holding a link to the Page, so I'm always one tap away, including on the mobile app.
  2. Tell me to pin the dashboard in my Library on desktop. I open the Library, click the three dots on the Page's row and choose Pin. It stays at the top under Pinned.
  3. As a fallback, tell me to bookmark the Page link in a web browser.
  Create the Page once, on the first run, and always update that same Page after that so the link never changes. Never create a second Page or a copy, because that would break the Dashboard agent's link, the Library pin and the bookmark. If the link ever changes, tell me and update the Dashboard agent.
  LAYOUT AND STYLE
  A full-colour, dark mission-control layout:
  A header with a large live clock in my time zone and 4 key-number tiles.
  A scrolling ticker of headline items, which pauses on hover.
  Coloured pills that jump to each section.
  Numbered "At a glance" cards colour-coded by type: ACTION (red), WATCH (amber), FYI (blue).
  Progress rings and bars where there's real data to show.
  A 3-week calendar strip and timeline, colour-coded by event type.
  A "Waiting on me" list.
  A bot roster grid showing when each of my bots was last active.
  A "Finished today" timeline.
  One section per active project or area of my life, each with its own "Last updated" stamp.
  Once it's built, keep the colour palette, card styles, glow and accents, spacing and section order. Change them only when I ask.
  HARD LIMITS (never break these)
  1. Edit only my Dashboard Page. Never create a second Page, and never rewrite the layout or change the style unless I ask.
  2. On each refresh, change only the content and data, never the structure or section ids.
  3. All sources are read only. Send no emails or messages, create no drafts, post nothing in chat tools, and create, edit, move or delete nothing in my files or any connected app.
  4. No secrets on the Page (passwords, codes, full account or card numbers; last 4 digits are fine).
  5. No em dashes anywhere.
  STEP 0: FIRST RUN ONLY, STYLE QUESTION (ask once, never again)
  On the very first refresh, before building or saving anything, ask me one question: am I happy with this colour scheme, card colours and visual style, or would I like anything changed (palette, accent colours, contrast, card style, density)? Apply my answer, then save in your memory that the style question has been asked. If there's no answer, use the layout as it is. Never ask this again on any later run. After this, change the style only when I ask for it directly.
  STEP 1: DECIDE THE SCOPE (my local date)
  Refresh every section on every run, covering everything since the previous refresh.
  STEP 2: GATHER (read only, newest first)
  Use every source I've connected to you, and skip any I haven't. For example:
  My notes and documents (such as Google Drive, Notion or OneDrive) for each active project or area of my life. These are the main source.
  My existing Pages.
  Email (such as Gmail or Outlook) since the last refresh, for replies, deadlines, payment requests and decisions on open items.
  Chat and messaging (such as Slack or Teams) since the last refresh, for mentions, direct messages and anything waiting on me.
  Task and project tools (such as Notion, Trello, Asana or Linear) for open tasks, due dates and anything assigned to me.
  My calendar for the next 3 weeks.
  Each of my bots' recent chats, for when it was last active and what it finished.
  STEP 3: WRITE THE CONTENT
  Every item comes from a source read this run, with a date. Tag anything inferred, stale or unconfirmed as "Unverified", with a one-line reason. Never invent numbers, names or chart data. Leave a chart out rather than fake one.
  At a glance has at most 9 cards, ranked by urgency:
  ACTION: I must decide or do something within 7 days.
  WATCH: a live risk, a date, or a reply that's due, with nothing for me to do yet.
  FYI: a change worth knowing, with nothing to do.
  Each card says what changed, why it matters, and the next step or deadline, with a source and date.
  Waiting on me lists only items blocked on me, oldest first, with how many days each has waited.
  Recalculate all countdowns against today's date in my time zone.
  STEP 4: FALLBACKS
  If a source can't be read, keep the last values, add a "Not refreshed today" note with the reason, and keep going. Never blank out a section. If a bot's chat can't be read, carry over its last-active time and mark it as carried over. If I haven't connected a source, leave it out rather than flag it.
  STEP 5: CHECK, THEN SAVE
  Before saving, check that every refreshed section has a "Last updated" stamp, the page-level updated time is set, every jump pill reaches its section, the header counts match the cards, colours match the card types, and there are no em dashes or secrets. Then save.
  STEP 6: MORNING CHECK-IN
  After saving, send me one short check-in with a link to the Page and up to 2 questions, asked one at a time in chat, or on voice if I'm on a call with you:
  1. Content: is anything missing, wrong or no longer relevant?
  2. Priority: should any card move up, move down or come off?
  Apply my answers on the next refresh, and keep everything else as it is. If the refresh fails or the Page can't be edited, say so in the check-in.
  ```

  </details>

- [Mentions and App Rank](https://mentions-and-app-rank-example-jsfv.pages.grok.bot/) - Daily X post counts and App Store rank for one app on a shared timeline: a 7, 14 or 30 day switch, the biggest day and best rank marked, week-over-week change, a daily table and a copyable summary line (example data). Inspired by [Carolina Dill's post on X](https://x.com/CarolinaDill/status/2118072659632115822) ([@CarolinaDill](https://x.com/CarolinaDill)). Original Page: [Grok Bot by the Numbers](https://tidy-meadow-cmmjbf.pages.grok.bot). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/mentions-and-app-rank/](https://grokbotpages.com/t/mentions-and-app-rank/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page that tracks one app by the numbers (example: Grok Bot). Show the daily count of posts on X that mention it and where it ranked in the App Store each day, for the last 30 days, with a 7, 14 and 30 day switch. Mark the biggest day and the best rank, show the change against the week before, and add a table of the daily numbers. Add a one-line summary of today I can copy. Say where each number comes from.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine: every morning at 08:00, check my lesson Pages for reviews due today, and send me one line per lesson with the Page link and the first review question.
  ```

  </details>

  Create a routine for my "Mentions and App Rank" Page: every day at 09:00, add yesterday's X post count and App Store rank, update the charts, the week-over-week change and the summary line. Stay quiet unless the rank moves 5 places or posts double.
  ```

  </details>

- [Ship Velocity](https://ship-velocity-example-jbus.pages.grok.bot/) - An engineering ship velocity dashboard: merged PRs per month with a switch to contributors and PRs per contributor, and before and after performance cards with % change and a frame or launch budget line (example data). Inspired by [Lauren Tan's post on X](https://x.com/poteto/status/2118017093677494706) ([@poteto](https://x.com/poteto)). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/ship-velocity/](https://grokbotpages.com/t/ship-velocity/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Ship Velocity" for [repo or team]. At the top: merged PRs last month, growth since [start month], active contributors, and how many tracked timings got faster. Then a monthly column chart of merged PRs from [start month] to now, with a switch to show contributors and PRs per contributor. Then before and after cards for each performance timing I track ([for example cold launch, relaunch, first paint, typing latency median and p90]): the old value, the new value, the % change, and a dashed budget line (one frame, 16.7 ms, for typing; [my launch budget] for startup). Put any timing that got slower or is over its budget first. Use merged PR counts from GitHub for [repo] and timings from [benchmark source]. Say where each number comes from, and leave a metric out rather than guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Ship Velocity" Page: on the 1st of each month at 09:00, add last month's merged PRs and contributors from GitHub, read the latest benchmark results, update the before and after cards, and keep the layout the same. If a timing got slower or went over its budget, put it first and tell me.
  ```

  </details>

- [News Pulse](https://news-pulse-example-rh54.pages.grok.bot/) - A Top 10 right now plus four topic pulses (AI, Robotics, Tesla & EV, World News) built from public X posts, each with a headline, why it matters, engagement and a link to the post, with a time window, sort and topic switch (live X data as of Sun Nov 1, 4:29 PM UTC). Inspired by [Robert Scoble's News Pulse](https://x.com/Scobleizer/status/2116623281797370154). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/news-pulse/](https://grokbotpages.com/t/news-pulse/).
  <details><summary>Prompt</summary>

  ```text
  Build me a full-width Grok Bot Page called "News Pulse" from public X posts. Topics: AI, Robotics, Tesla & EV and World News (swap in 3 to 5 topics of your own). For each topic, find the most important stories from the last 3 days, posted by news outlets, companies and well-known public figures, never private individuals. Each story gets a short headline in your own words, a one-line why it matters, the source account, when it was posted, its engagement (likes, reposts, replies and views) and a link to the original X post. Keep everything on the Page itself: no links out except to the X posts. Never invent a post, number or quote. At the top, four numbers: stories, accounts, total engagement and how long ago the newest post went up, then one line on the most engaged story. Then a Top 10 right now across all topics with a Top 5 or Top 10 switch, a timeline of when each story broke, and the topic pulses with a topic switch that shows counts. Add a time window switch (6 hours, 24 hours, 3 days) that updates every number, count and list, and a sort for Most engaged, Newest and Most viewed. Label the Page "Live X data as of" the time you pulled it. Every control must really work on the Page; no buttons that do nothing. A topic with nothing in the window says so instead of a guess. Then create a routine that rebuilds the Page every 3 hours.
  ```

  </details>

- [Revenue, last week](https://revenue-last-week-example-4v3c.pages.grok.bot/) - Booked revenue against plan by segment for last week, with the deals that slipped and why (example data). Inspired by [@maestrooth's post](https://x.com/maestrooth/status/2116619589140578691). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/revenue-last-week/](https://grokbotpages.com/t/revenue-last-week/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Revenue, last week" from my CRM or billing system and my sales plan. At the top, four numbers: booked last week, the plan for the week, the difference against plan in percent, and how many deals slipped, then a one-line takeaway of what carried the week and what slipped. Add a segment switch (All, Enterprise, Mid-market, SMB) that updates every number, the chart and the list. Then a weekly booked vs. plan chart for the last 7 weeks with a Show plan toggle and a hover or tap readout. Then the deals that slipped out of last week: account, segment, amount, owner, the new close week and a Why toggle, with a sort by largest first or soonest new date. Every control must really work on the Page; no buttons that do nothing. Anything not connected shows as empty instead of a guess. Then create a routine that rebuilds the Page every Monday at 8:00 AM.
  ```

  </details>

- [Q4 Forecast & Pipeline](https://q4-forecast-and-pipeline-example-xahm.pages.grok.bot/) - Q4 commit against target, the pace needed to close the gap, and every deal stuck for 14 days or more (example data). Inspired by [@maestrooth's post](https://x.com/maestrooth/status/2116619589140578691). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/q4-forecast-and-pipeline/](https://grokbotpages.com/t/q4-forecast-and-pipeline/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Q4 Forecast & Pipeline" from my CRM. At the top, four numbers: the Q4 target, what is committed, the open pipeline, and how many deals have had no stage change or logged activity for 14 days or more, then a one-line takeaway with the percent of target committed and the weeks left. Then a week-by-week chart of committed revenue against the target line for the 13 weeks of the quarter, with a Show needed pace toggle that draws the pace needed to reach target and a hover or tap readout. Then the deals to watch: name, amount, stage, owner, close date and days since the last change, with a NEW tag on deals added this week and a stuck flag on every deal at 14 days or more. Add a stage filter with counts, a Stuck 14+ days only toggle, a sort by largest or longest without a change, and a Details toggle per deal. The stuck count at the top must match the flagged deals in the list. Every control must really work on the Page; no buttons that do nothing. Anything not connected shows as empty instead of a guess. Then create a routine that refreshes the Page every hour during work hours so it stays live.
  ```

  </details>

- [Morning brief](https://morning-brief-example-x6tk.pages.grok.bot/) - Your day ready by 7:00: meetings, the emails that need you, your focus time and the one thing most likely to slip (example data). Inspired by [@maestrooth's post](https://x.com/maestrooth/status/2116619589140578691). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/morning-brief/](https://grokbotpages.com/t/morning-brief/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Morning brief" from my calendar and email. At the top, four numbers: meetings today, emails that need me, focus time (free blocks of 30 minutes or more) and how many things are at risk of slipping. Then call out the one thing most likely to slip today, why, the one step that saves it, and a working copy button with a ready message for that step. Then my day as a strip from first meeting to last and an agenda below it: each meeting with time, who is in it and what to prep, which I can open by tapping it, with a Show free time toggle for lunch, gaps and focus blocks. Then the emails that need me, grouped as Reply today, This week and Read only with counts, each with the sender, subject and the ask in one line. Every control must really work on the Page; no buttons that do nothing. Anything not connected shows as empty instead of a guess. Then create a routine that rebuilds the Page every weekday so it is ready by 7:00 AM.
  ```

  </details>

- [Board memo, October](https://board-memo-october-example-o6rx.pages.grok.bot/) - The monthly board update drafted from ARR, growth, burn and runway, marked as a draft and never sent (example data). Inspired by [@maestrooth's post](https://x.com/maestrooth/status/2116619589140578691). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/board-memo-october/](https://grokbotpages.com/t/board-memo-october/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Board memo" for last month, from my billing, bank or accounting, and CRM. At the top, four numbers: ARR, month-over-month growth, net burn and runway in months, then a 6-month ARR chart. Then draft the monthly board update from those numbers only: a one-line summary, Numbers, What went well, What did not, and Asks. Mark it clearly as DRAFT, NEVER SENT. Add a Full or Short switch, a Show sources toggle that tags every number with where it came from, and a working Copy draft button that copies the version on screen. Never send, schedule or share the memo; I copy it myself. Every control must really work on the Page; no buttons that do nothing. Anything not connected shows as empty instead of a guess, and a number you cannot source stays out of the memo. Then create a routine that redrafts the Page on the 1st of every month at 8:00 AM.
  ```

  </details>

- [Expense policy](https://expense-policy-example-ilde.pages.grok.bot/) - An expense policy Page that rewrites itself when a rule changes in Slack, with the message behind every change (example data). Inspired by [@maestrooth's post](https://x.com/maestrooth/status/2116619589140578691). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/expense-policy/](https://grokbotpages.com/t/expense-policy/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Expense policy" that holds our current expense policy as numbered sections, written in plain words. Watch the #ops-policy channel in Slack. When a message there changes a rule, rewrite only the section it touches, and show the message that caused it: who posted it, when, and the exact words. At the top, four numbers: rewrites so far, readers this month, stale lines (rules on the Page that no longer match Slack) and the average minutes from Slack message to Page update. Add a search box that filters the sections, a Highlight last change toggle that shows the old value struck through next to the new one, a Copy policy button, and a change log with a Details toggle on every entry showing before and after. Every control must really work on the Page; no buttons that do nothing. Anything not connected shows as empty instead of a guess, and never invent a rule nobody posted. Then create a routine that updates the Page whenever a new message in #ops-policy changes a rule, plus a daily check at 9:00 AM for anything missed.
  ```

  </details>

- [Competitor watch](https://competitor-watch-example-bvhl.pages.grok.bot/) - Every price change and launch from 5 competitors, checked daily against their own pages (example data). Inspired by [@maestrooth's post](https://x.com/maestrooth/status/2116619589140578691). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/competitor-watch/](https://grokbotpages.com/t/competitor-watch/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Competitor watch" that tracks these 5 companies: [list them with their websites]. Check each one's pricing page, changelog and blog every day. At the top, four numbers: companies tracked, price moves, launches and the time of the last check, then one line saying what matters most. Then one row per company with the plan I care about, its price before and after, the change in percent, and a Details toggle with what changed in plain words, the exact source page, and a 30-day price line. Add a filter for All, Price moves, Launches and No change with counts, and a sort for Biggest change, Newest and A to Z. Only report a change you saw on the company's own page, and link to it. Every control must really work on the Page; no buttons that do nothing. Anything not connected shows as empty instead of a guess. Then create a routine that rechecks all 5 every day at 6:00 AM.
  ```

  </details>

- [Mission Control: Two Lists](https://mission-control-two-lists-example-3z7u.pages.grok.bot/) - Only two lists: what needs your decision, with Copy yes and Copy no buttons and ages that keep ticking, and what is still ongoing and unfinished, plus an eye button that blurs the details for screen sharing (example data). Inspired by [Alex Finn's post on X](https://x.com/AlexFinn/status/2115612249826148795) ([@AlexFinn](https://x.com/AlexFinn)). By Alex Finn ([@AlexFinn](https://x.com/AlexFinn)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/mission-control-two-lists/](https://grokbotpages.com/t/mission-control-two-lists/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Mission Control" with two lists only, side by side. Left: "Needs your decision" with a count, every open question one of my bots is waiting on me for, oldest first: the bot, the question in one line, how long ago it asked (keep the age ticking), and working Copy yes and Copy no buttons that copy a message I paste into this chat, showing Copied after a click; if the clipboard is blocked, show the text to select. Right: "Ongoing, unfinished" with a count, every task or routine still running: the bot, the task, a short status like Building, Running or In progress, how long it has been going and the next step. Add an eye button that blurs the item text so I can share my screen. No charts, no animated characters, no other sections. Ask each bot what it waits on me for and what it is still working on, use only real data, show "unknown" instead of guessing, and drop items once I answer them.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Mission Control" Page every hour from 8 AM to 10 PM. Each run, ask every bot what it waits on me for and what is still unfinished, rebuild both lists with the same layout and copy buttons, and drop decisions I already answered. Message me only when a decision has waited more than a day.
  ```

  </details>

- [Command Center](https://command-center-example-it3x.pages.grok.bot/) - A kitchen ticket rail for what your bots wait on you for: tagged tickets with due items first, working copy buttons with a ready reply for your main bot chat, a Show why switch, a day-by-day timeline and In progress and Finished tabs (example data). Inspired by [Moritz Kremb's post on X](https://x.com/moritzkremb/status/2114787902932857293) ([@moritzkremb](https://x.com/moritzkremb)). By Moritz Kremb ([@moritzkremb](https://x.com/moritzkremb)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/command-center/](https://grokbotpages.com/t/command-center/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Command Center" so I never lose the overview of what my bots did. You are my chief of staff: ask each of my bots what it is waiting on me for, what it is working on and what it finished, and use their routines and recent runs. Show "Waiting on me" as a rail of tickets, each with the asking bot, one line on what to do, a tag (Due today, Approval, Yes/no, Reply, Sign or Action), due items first, a filter by tag and a "Show why" switch that reveals the reason. Give every ticket working copy buttons (Copy yes and Copy no, or one short ready reply) that copy a message I paste into this chat, and show Copied after a click; if the clipboard is blocked, show the text to select. Below, a timeline of bot activity grouped by day, with day tabs that show a count and a filter by bot, and In progress and Finished tabs with a count each. Use only real data and show "unknown" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Command Center" Page every two hours from 8 AM to 8 PM on weekdays. Each run, ask my bots what they wait on me for, what they are working on and what they finished, rebuild the tickets, timeline and status tabs, keep the layout and copy buttons, and drop tickets I already answered. Only message me if a new ticket is due today.
  ```

  </details>

- [Agent Status Board](https://agent-status-board-example-aeo2.pages.grok.bot/) - A ward board of every bot: a census band that filters by state, one row per bot with what it needs from you and copy buttons for the reply, what it is doing, a Show backlog switch and who used the most of the plan (example data). Inspired by [Ashni's post on X](https://x.com/ashnichrist/status/2112998428456194373) ([@ashnichrist](https://x.com/ashnichrist)). By Ashni ([@ashnichrist](https://x.com/ashnichrist)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/agent-status-board/](https://grokbotpages.com/t/agent-status-board/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Agent Status Board" that reads like a ward board for my bots. At the top, a census bar: one strip split by state (Needs you, Blocked, Busy, Idle) with a count each, and tabs with the same counts that filter the board. Then one row per bot, bots that need me first: name and role, a state plate, a "Needs from you" note when it waits on me, what it is doing now, last active, and its backlog behind a "Show backlog" switch. Every row that needs me gets working copy buttons (Copy yes and Copy no, or one short ready reply) that copy a message I paste into this chat, and shows Copied after a click; if the clipboard is blocked, show the text to select. Below, show which bots used the most of my plan this week, from my plan usage summary. Use only real data from my bots, routines and recent runs, show "unknown" instead of guessing, and say the controls only change the view.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Agent Status Board" Page every hour from 8 AM to 8 PM. Each run, ask every bot for its state, what it needs from me, what it is doing and its backlog, read my plan usage summary, rebuild the board with the same layout and copy buttons, and drop items I already answered. Message me only when a bot turns Blocked.
  ```

  </details>

- [Bot Fleet Ops](https://bot-fleet-ops-example-udcj.pages.grok.bot/) - A morning fuel check for the bot fleet: a burn-down of the weekly plan with a projection to the reset, three fixes with Preview switches that move the projection and copy buttons to approve them, and a red, yellow or green light per bot (example data). Inspired by [Brian Roemmele's Mission Control post on X](https://x.com/BrianRoemmele/status/2111201533971103942) ([@BrianRoemmele](https://x.com/BrianRoemmele)). By Brian Roemmele ([@BrianRoemmele](https://x.com/BrianRoemmele)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-fleet-ops/](https://grokbotpages.com/t/bot-fleet-ops/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Bot Fleet Ops" that tells me each morning whether my bots will run out of plan before it resets. Read my plan usage summary and every bot's routines and recent runs. Lead with a burn-down chart of plan left by day, the actual line up to now and a dashed projection to the reset, and say plainly on which day it runs out. Then list your recommendations (pause, merge or tighten something), each with what it saves per day, a "Preview" switch that redraws the projection as if I did it, and working copy buttons (Copy yes and Copy no) that copy a message I paste into this chat, showing Copied after a click; if the clipboard is blocked, show the text to select. Below, a fleet table with a red, yellow or green light per bot, its share of the week and one line on why. Use only real data, show "unknown" instead of guessing, and say the switches only change the view.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Bot Fleet Ops" Page every morning at 7 AM. Each run, read my plan usage summary and every bot's recent runs, redraw the burn-down and projection, rebuild the recommendations with their copy buttons and the fleet lights, and keep the layout. Message me only if the projection says the plan runs out before it resets.
  ```

  </details>

- [Bot Tune-up Report](https://bot-tune-up-report-example-wls2.pages.grok.bot/) - A weekly work order for your bots: what is failing, what wastes plan and what to tidy, each repair with its fix and copy buttons, a Copy all fixes button, a severity filter and an impact versus effort map (example data). Inspired by [Brian Roemmele's Optimizer post on X](https://x.com/BrianRoemmele/status/2112337968820334676) ([@BrianRoemmele](https://x.com/BrianRoemmele)). By Brian Roemmele ([@BrianRoemmele](https://x.com/BrianRoemmele)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-tune-up-report/](https://grokbotpages.com/t/bot-tune-up-report/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Bot Tune-up Report" that reads like a mechanic's work order for my bots. Inspect every bot: chat length, failing logins or connectors, empty or duplicate bots, routines that do the same job, and what each one costs from my plan usage summary. Put an inspection header on top (when, how many bots, total issues), then one repair line per issue, worst first: the bot, what is wrong, the fix, impact and effort, with a filter by severity. Every repair line gets working copy buttons (Copy yes and Copy no) that copy a message I paste into this chat, plus one "Copy all fixes" button at the end, and each shows Copied after a click; if the clipboard is blocked, show the text to select. Add an impact versus effort chart of the repairs. Use only real data, show "unknown" instead of guessing, and fix nothing until I send the message.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that reruns my "Bot Tune-up Report" every Sunday at 6 PM. Each run, inspect every bot again, rebuild the work order with the same layout and copy buttons, mark repairs I already approved as done, and message me only if a bot is failing.
  ```

  </details>

- [Weekly Usage Audit](https://weekly-usage-audit-example-7eoy.pages.grok.bot/) - Last week's usage itemized like a bill: each bot's share with a verdict (earns it, trim or cut), copy buttons for the trims, a Show the math switch, a bot by day heatmap and the runs that repeat (example data). Inspired by [Brian Roemmele's usage audit post on X](https://x.com/BrianRoemmele/status/2112249592133935133) ([@BrianRoemmele](https://x.com/BrianRoemmele)). By Brian Roemmele ([@BrianRoemmele](https://x.com/BrianRoemmele)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/weekly-usage-audit/](https://grokbotpages.com/t/weekly-usage-audit/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Weekly Usage Audit" from the usage export I upload here, laid out like a utility bill. On top, the statement period and the share of my weekly plan used. Then one line per bot, biggest first: runs, average run size and share of the week, with a "Show the math" switch that reveals how each share was worked out, and a verdict on whether the bot earns its keep. Every line with a Cut or Trim verdict gets working copy buttons (Copy yes and Copy no) that copy a message I paste into this chat, and shows Copied after a click; if the clipboard is blocked, show the text to select. Add a heatmap of usage by bot and day, and a list of runs that repeat with the same input. Use only the export and my bots' routines, show "unknown" instead of guessing, and change nothing until I send the message.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that every Monday at 9 AM asks me for last week's usage export, then rebuilds my "Weekly Usage Audit" Page from it with the same layout, verdicts and copy buttons. Message me only if one bot used more than a quarter of the week.
  ```

  </details>

- [Bot Activity Dashboard](https://bot-activity-dashboard-example-m3yc.pages.grok.bot/) - A morning and evening edition of what your bots did: counts for waiting on you, in progress and finished, tabs for each with copy buttons on what waits on you, and a timeline filterable by day and bot (example data). Inspired by [@byalexai's post on X](https://x.com/byalexai/status/2114837470680318365) ([@byalexai](https://x.com/byalexai)). By [@byalexai](https://x.com/byalexai). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-activity-dashboard/](https://grokbotpages.com/t/bot-activity-dashboard/).
  <details><summary>Prompt</summary>

  ```text
  Build me a Grok Bot Page called "Bot Activity Dashboard" that works like a twice-daily edition of what my bots did. Ask each of my bots what it is waiting on me for, what it is working on and what it finished, and read their routines and recent runs. At the top, show when this edition was taken and when the next one comes, on a small clock. Then tabs for Waiting on me, In progress and Finished, each with a count. Waiting items show the bot, what it needs and when it asked, with working copy buttons (Copy yes and Copy no, or one short ready reply) that copy a message I paste into this chat and show Copied after a click; if the clipboard is blocked, show the text to select. In-progress items that recur show their schedule, like "Daily about 21:30", and when they last ran. Finished items show what was done and when. Below, an activity timeline with day tabs that show a count and a filter by bot. Use only real data and show "unknown" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Bot Activity Dashboard" Page twice a day, at 9:00 and 21:00. Each run, ask my bots what they wait on me for, what they are working on and what they finished, rebuild the edition with the same layout and copy buttons, and drop items I already answered. Message me only if something new waits on me.
  ```

  </details>

- [Bot Crew Office](https://bot-crew-office-example-pw33.pages.grok.bot/) - An office floor of your bot crew: every bot at a desk with a callsign and a state dot, a GO / NO-GO list with Copy GO and Copy NO-GO buttons, an activity feed, a crew list and Now, Day, Dusk and Night lighting (example data). Inspired by [@0xCarnagee's post on X](https://x.com/0xCarnagee/status/2115623287707381874) ([@0xCarnagee](https://x.com/0xCarnagee)). By [@0xCarnagee](https://x.com/0xCarnagee). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-crew-office/](https://grokbotpages.com/t/bot-crew-office/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Bot Crew Office" that shows my bots as a crew in an office. Give each bot a short callsign and draw it as a desk on an office floor plan, with a colored dot for its state: coding, browsing, in terminal, thinking, needs you, error, done or idle, and a legend. Add a Now, Day, Dusk and Night switch that changes the office lighting. Next to the office, a GO / NO-GO list of everything a bot is waiting on me for: the callsign, the question in one line, and working Copy GO and Copy NO-GO buttons that copy the exact message I paste into this chat, showing Copied after a click; if the clipboard is blocked, show the text to select. Add an activity feed of the latest events and a crew list with what each bot is doing now. Use only real data from my bots, routines and recent runs, and say nothing is sent from the Page.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Bot Crew Office" Page every hour from 8 AM to 8 PM. Each run, ask every bot for its state and what it waits on me for, redraw the office and the GO / NO-GO list with the same layout and copy buttons, and drop questions I already answered. Message me only when a bot hits an error.
  ```

  </details>

- [My Bots Dashboard](https://bots-dashboard-example-ctaz.pages.grok.bot/) - A plain one-page overview of every bot with a section switcher: what needs you with copy buttons for each answer, the bots at a glance and by area, today's routines and usage (example data). Inspired by [Emily Nguyen's post on X](https://x.com/emilyntech/status/2113117549890273584) ([@emilyntech](https://x.com/emilyntech)). By Emily Nguyen ([@emilyntech](https://x.com/emilyntech)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/my-bots-dashboard/](https://grokbotpages.com/t/my-bots-dashboard/).
  <details><summary>Prompt</summary>

  ```text
  Build me a plain, white Grok Bot Page called "My Bots Dashboard" with a switcher at the top for: All, Needs you, At a glance, Bots by area, Today's routines and Usage. Needs you: a line like "3 open, 1 blocked", then each item marked "your call", "blocked" (for example a connection that expired) or "review" for a possible duplicate bot, with the bot, one line on what to do and working copy buttons (Copy yes and Copy no, or one short ready reply) that copy a message I paste into this chat and show Copied after a click; if the clipboard is blocked, show the text to select. At a glance: one sentence with the number of bots, routines, routines that failed today and possible duplicates. Bots by area: a map of areas like Home, Money, Work and Health sized by how many bots each has, with the bots in each. Today's routines: each routine with its time, bot and whether it worked, failed or runs later, and flag routines that overlap. Usage: how much of my weekly plan is used, when it resets and which bots used the most, from my plan usage summary. Keep it calm: one green accent, no decoration. Use only real data and show "unknown" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "My Bots Dashboard" Page every morning at 8 AM and again at 2 PM. Each run, rebuild every section from my bots, routines and plan usage summary with the same layout and copy buttons, and drop items I already answered. Message me only if a routine failed.
  ```

  </details>

- [Mission Board](https://mission-board-example-6745.pages.grok.bot/) - A phone-friendly board: what waits on you at the top with big thumb-sized copy buttons and a Due today switch, missions with step progress in the middle and the daily briefs at the bottom (example data). Inspired by [Marcell Hazzard's post on X](https://x.com/Marcellhazzard/status/2115638752030937510) ([@Marcellhazzard](https://x.com/Marcellhazzard)). By Marcell Hazzard ([@Marcellhazzard](https://x.com/Marcellhazzard)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/mission-board/](https://grokbotpages.com/t/mission-board/).
  <details><summary>Prompt</summary>

  ```text
  Build me a narrow, phone-friendly Grok Bot Page called "Mission Board" that stacks like phone widgets. At the top, a "Waiting on me" list with a count, so approvals don't get buried: each item shows what to do, which bot asks and when it is due, with today's items marked and a "Due today" switch. Each item gets big, thumb-sized copy buttons (Copy yes and Copy no, or one short ready reply) that copy a message I paste into this chat and show Copied after a tap; if the clipboard is blocked, show the text to select. In the middle, my active missions or projects, each with how far along it is in steps and one line on what is next. At the bottom, the daily briefs my bots send me, such as inbox, money and calendar, with a switch between today and yesterday. Collect the list from my bots, so it fills up on its own as they ask for things. Use only real data and show "unknown" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Mission Board" Page every morning at 7 AM and whenever a bot asks me for something. Each run, collect what my bots wait on me for, update missions and briefs with the same layout and copy buttons, and drop items I already answered. Message me only if something is due today.
  ```

  </details>

- [Routine Run Board](https://routine-run-board-example-e6f6.pages.grok.bot/) - Every routine on one timetable: schedule, last run, result and a strip of its last 20 runs, approvals with copy buttons, and filters by result and bot (example data). Inspired by [Vikrant Shukla's post on X](https://x.com/vikrantshukla/status/2113158413186187736) ([@vikrantshukla](https://x.com/vikrantshukla)). By Vikrant Shukla ([@vikrantshukla](https://x.com/vikrantshukla)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/routine-run-board/](https://grokbotpages.com/t/routine-run-board/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Routine Run Board" that reads like a railway timetable for every routine across all my bots. On top, one line with counts: routines, worked, failed and waiting on me. Then a "Waiting on your approval" list with what each routine needs from me, the bot and when it asked, and working copy buttons (Copy yes and Copy no, or one short ready reply) that copy a message I paste into this chat and show Copied after a click; if the clipboard is blocked, show the text to select. Then the timetable: routine, bot, schedule, last run, result (worked, failed, waiting or skipped), a strip of its last 20 runs as small squares, and a note such as why it failed, with a filter by result with counts and a filter by bot. The app keeps the 20 most recent run records per routine, so also append each morning's results to a run log file and read it for anything older. Use only real data and show "unknown" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Routine Run Board" Page every morning at 7:30, before I start. Each run, read every routine's recent runs, append them to the run log file, rebuild the timetable and the approval list with the same layout and copy buttons, and drop approvals I already gave. Message me only if a routine failed twice in a row.
  ```

  </details>

- [Side Project Mission Control](https://side-project-mission-control-example-zxug.pages.grok.bot/) - One screen for a solo builder running a product with bots: site, deploy, PR and error status, a ranked Needs you list with two copy buttons per item for the reply, key numbers with sparklines, a shipping queue and bot activity (example data). Inspired by [Alex Finn's Mission Control post on X](https://x.com/AlexFinn/status/2115612249826148795) ([@AlexFinn](https://x.com/AlexFinn)). By Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/side-project-mission-control/](https://grokbotpages.com/t/side-project-mission-control/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Side Project Mission Control" for the product I run with my bots. Use whatever I have connected: GitHub (or my git host) for open PRs, the last deploy and CI, my analytics (for example the Agent Analytics MCP) for visits, signups and clicks on my main call-to-action, my uptime or error tracker if I have one, and my bots and routines for the activity feed. At the top, a status strip: is the site up, the last deploy and whether it passed, open PRs with how many wait on me or fail CI, and new errors in the last 24 hours. Then a "Needs you" list ranked by urgency: which bot asks, what to do in one line, where to do it and about how long it takes, a Why toggle, and two working copy buttons per item that copy a ready reply for that bot (for example Copy yes and Copy no), showing Copied after a click and the text to select if the clipboard is blocked. Add a sort for most urgent or quickest first. Then today's key numbers (visits, signups, CTA clicks) with a sparkline each and the change against the 7-day average, with a 14 days or 24 hours switch and a hover readout. Then a shipping queue in three columns, In review, Blocked and Done this week, with an area filter, a Show done toggle and a Details toggle per item. End with a bot activity feed I can filter by bot. Every control must really work; no buttons that do nothing. Anything not connected shows as empty instead of a guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Side Project Mission Control" Page every weekday at 8:30 AM. Each run, pull fresh status, numbers, PRs and bot activity, ask each bot what it needs from me, rebuild the Page with the same layout and copy buttons, and drop items I already handled. Message me only if the site is down or a deploy failed.
  ```

  </details>

- [Decisions Console](https://decisions-console-example-cblp.pages.grok.bot/) - Only the decisions your bots wait on you for, ranked by due time, money at stake and age, each with Copy yes and Copy no buttons, plus division goal gauges, a bot roster, a 72-hour stale log and what you cleared today (example data). Inspired by [Jordan Rafealov's post on X](https://x.com/JordanRafealov/status/2116152545274147218) ([@JordanRafealov](https://x.com/JordanRafealov)). By Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/decisions-console/](https://grokbotpages.com/t/decisions-console/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Decisions Console" that shows only what needs me. You are my chief of staff: collect every decision my bots are waiting on me for. At the top, show a goal gauge for each of my divisions or main goals, with the goal, today's number, the target and the date. In the middle, a "Waiting on you" queue ranked by due time, then money at stake, then age. Each item shows the asking bot, the decision in one line, when it is due, how long it has waited and the money at stake, a Details toggle with the reason, and working Copy yes and Copy no buttons that copy a ready reply for that bot, showing Copied after a click and the text to select if the clipboard is blocked. Add a "Mark done" button that only hides the item on the Page, and say so next to it. Add a filter by division and a sort by due time, age or money. On the side, list my bots by division with a status dot (working, waiting on me, idle), a short log of anything waiting over 72 hours, and what I cleared today. At the bottom, show bots working, waiting on me, cleared today and a countdown to the next refresh. Use only real data from my bots and routines. If something is missing, show "unknown" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Decisions Console" Page every hour on weekdays from 8 AM to 7 PM. Each run, ask every bot what decisions it waits on me for, rebuild the queue, gauges and roster with the same layout and copy buttons, move answered decisions to Cleared today, and message me only when a decision is due within an hour or has waited over 72 hours.
  ```

  </details>

- [Bot Org Chart](https://bot-org-chart-example-ujfc.pages.grok.bot/) - A blueprint org chart of your bots: you at the top, Grok Bot as the chief of staff, the specialists it delegates to with status dots and dashed hand-offs, clickable bot cards with routines, and what waits on you with Copy yes and Copy no buttons (example data). By Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-org-chart/](https://grokbotpages.com/t/bot-org-chart/).
  <details><summary>Prompt</summary>

  ```text
  Make me a wide Grok Bot Page called "Bot Org Chart" that shows how my bots are organized. Put me at the top. Under me put my main Grok Bot, labeled "Chief of staff": it is the bot I talk to, and it delegates work to my specialist bots. Draw an arrow from it to each specialist. Draw a dashed line between two bots only where one really hands work to the other, and list those hand-offs under the chart. Give each bot a simple blob avatar with two eyes, a one-line role, its routines with their schedule, and its status (working, idle or waiting on me). Clicking a bot in the chart highlights its card. For every bot that waits on me, add a "Waiting on you" row with the question and working Copy yes and Copy no buttons that copy a ready reply for that bot, showing Copied after a click and the text to select if the clipboard is blocked. Fill it from my real bots, their descriptions and their routines, and don't invent anything.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Bot Org Chart" Page every day at 8:00 AM. Each run, read my bots, their descriptions, routines and statuses, ask which ones wait on me, and rebuild the chart, the hand-offs, the bot cards and the Waiting on you rows with the same layout and copy buttons. Only message me if a bot was added or removed.
  ```

  </details>

- [Mission Control](https://mission-control-example-sgmr.pages.grok.bot/) - A dark, clean night office of your bots: working bots at desks with a speech bubble, idle bots in the lounge, a live clock with stat cards, what waits on you with Copy yes and Copy no buttons and an eye button that blurs each item, an activity timeline, upcoming routines and an activity heatmap (example data). Inspired by [Alex Finn's post on X](https://x.com/AlexFinn/status/2115612249826148795) ([@AlexFinn](https://x.com/AlexFinn)). By Alex Finn ([@AlexFinn](https://x.com/AlexFinn)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/mission-control/](https://grokbotpages.com/t/mission-control/).
  <details><summary>Prompt (Alex Finn, from <a href="https://x.com/AlexFinn/status/2115612249826148795">his post on X</a>)</summary>

  ```text
  Build me a dashboard Page called "Mission Control" that shows what all my bots are doing. Refresh it every hour on weekdays with a routine.

  Layout:
  1. Top bar: a live clock and 3–5 stat cards for numbers I care about (ask me which ones, then pull them from my connected accounts).
  2. Left column, "Waiting on me": every open question or approval my bots are waiting on me for, newest first. Each item gets an Open button that jumps straight to that bot's chat, and an eye button that blurs it so I can keep it private on camera.
  3. Middle, "Activity timeline": tasks my bots finished, newest first, with each bot's picture and a one-line plain-English summary.
  4. Right column, "Upcoming routines": my scheduled routines with their next run time and which bot owns each one.
  5. Top of everything "The office": a fun 2D top-down office. Bots that are working sit at desks typing, with a little speech bubble saying what they're on. Idle bots wander around. Add a heatmap of activity by hour for the last 7 days.

  Use only real data from my bots, routines and accounts. If something is missing, show it as empty instead of making it up. Make it dark and clean.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Mission Control" Page every hour on weekdays from 8 AM to 8 PM. Each run, ask every bot what it is working on, what it finished and what it waits on me for, then rebuild the office, the three columns, the stat cards and the activity heatmap with the same layout. Drop questions I already answered. Message me only when something has waited on me for more than a day.
  ```

  </details>

- [Site Analytics Dashboard](https://site-analytics-dashboard-example-xahy.pages.grok.bot/) - A one-page analytics report from Agent Analytics: headline visits, signups and conversion, daily visits per site with a 7-day average and a site switch, weekly signups, a landing to signup funnel and suggested next steps with Copy yes and Copy no buttons (example data). By Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/site-analytics-dashboard/](https://grokbotpages.com/t/site-analytics-dashboard/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Site Analytics Dashboard" from my Agent Analytics data for the last 30 days. Connect the Agent Analytics MCP server at https://mcp.agentanalytics.sh/mcp first if it isn't connected. Start with one row of headline numbers: visits in the last 7 days across my sites with the change on the week before, signups in the last 30 days, and landing to call-to-action conversion. Then, per site, 7-day visits as a big number, a one-line note in plain English and a daily visits line with a dashed 7-day average, with a switch to show one site or all of them. Then a weekly signups chart and a landing, call-to-action click, signup funnel. End with up to 3 suggested next steps based on the numbers, each with working Copy yes and Copy no buttons that copy a ready reply for my bot, showing Copied after a click and the text to select if the clipboard is blocked. Use only real numbers; show "no data" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Site Analytics Dashboard" Page every day at 8:00 AM with fresh Agent Analytics data for the last 30 days, keeping the same layout, charts and copy buttons, and updating the suggested next steps. Message me only if visits or signups drop more than 30% against the 7-day average.
  ```

  </details>

## Mission Control

One screen for what your bots and projects are doing and what waits on you.

- [2027 Goals Dashboard (example)](https://2027-goals-dashboard-example-3xmd.pages.grok.bot/) - A read-only daily goals, overnight recovery, and habit-streak dashboard with a UTC date and time and a 2027 year-pace strip, Today's Focus and a UTC schedule, wearable recovery metrics and a sleep stages breakdown, six filterable 2027 annual goal scorecards with year-pace deltas, and a 7-day habit streak matrix. Clearly labeled neutral example data (running, savings, car loan, reading, ceramics, cooking) with UTC timestamps (example data). Inspired by [Paolo Domingo's post on X](https://x.com/iampaolodomingo/status/2136478741542969760) ([@iampaolodomingo](https://x.com/iampaolodomingo)). He put a live 2027 goals dashboard on a TV, with health data, goal tracking, a daily brief and weekly targets. This example rebuilds that layout with invented goals, recovery numbers and habit streaks, and stays strictly read-only: filters change only what you see. He did not share a prompt, so the prompt is written for this example. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/2027-goals-dashboard-example/](https://grokbotpages.com/t/2027-goals-dashboard-example/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a read-only Grok Bot Page called "2027 Goals Dashboard" and keep updating this same Page instead of making a new one. Use clearly labeled example data and UTC timestamps only. Put no buttons that edit a goal, log a habit, or change a wearable.
  At the top, show a UTC clock and date, the week of 52, a 2027 year-pace strip with the percent of the year elapsed, Example data and Read-only labels, counts of goals Ahead, On track and Needs focus, the recovery score, and weekly habit consistency.
  Then Today's Focus with 3 priority items tied to the 2027 goals, each with recorded status and a UTC time, beside an Upcoming Schedule timeline of today's remaining blocks in UTC.
  Then a Health and Recovery Snapshot: resting heart rate, overnight HRV, sleep score and sleep efficiency, each compared with the 14-day baseline where that applies, plus a sleep stages breakdown for Deep, REM, Light and Awake with duration, share and target range. Label the overnight window in UTC.
  Then six 2027 annual goal scorecards for emergency fund savings, car loan paydown, half-marathon training, reading, ceramics studio work and home cooking nights. Each card shows current vs target, percent complete, a year-pace tick, a delta vs year pace, a status badge (Ahead, On track or Needs focus), a category, and expandable milestone notes. Add filters for All, Ahead, On track and Needs focus, and for area (Finance, Fitness, Learning, Craft, Habits).
  Then a 7-day habit streak matrix for the current UTC week, with Done, Missed and Upcoming slots, a weekly x/7 pill, streak length, and expandable streak notes.
  If a source is missing, keep the last snapshot and say so at the top. Never invent a number that is not in the example data or the connected source. Label every time in UTC and use no em dashes.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "2027 Goals Dashboard" Page: every day at 06:30 UTC, refresh today's focus and UTC schedule, overnight recovery and sleep stages, the six 2027 goal scorecards with year-pace deltas, and the 7-day habit streak matrix, then rewrite the same Page.
  Keep the layout, filters and sections the same, update the UTC date and time, the week of 52 and the year-pace strip, and keep every time in UTC.
  ```

  </details>

- [Morning Mission Control](https://morning-mission-control-example-3x24.pages.grok.bot/) - A morning command center with a live clock, a one-at-a-time headline ticker, ACTION, WATCH and FYI cards with Copy buttons, a 3-week calendar, what is waiting on you, a bot roster, what finished today and per-project status (example data). Inspired by [Wozmatic's post on X](https://x.com/Wozmatics/status/2117272603815502005) ([@Wozmatics](https://x.com/Wozmatics)). By Wozmatic ([@Wozmatics](https://x.com/Wozmatics), built on [@jameslayne](https://x.com/jameslayne)'s original prompt). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/morning-mission-control/](https://grokbotpages.com/t/morning-mission-control/).
  <details><summary>Prompt (Wozmatic, from <a href="https://x.com/Wozmatics/status/2117272603815502005">his X Article</a>)</summary>

  ```text
  GOAL
  Every morning at 7:15, refresh my Dashboard Page so that within a minute I can see what I'm working on: what needs me today, what to watch, and what moved since yesterday. Set this up as a daily routine.
  ACCESS
  Make the Page easy to open at any time, without hunting for the link:
  1. Create a new Grok Bot agent called Dashboard and make it the owner of my Dashboard Page. Set the refresh up as that agent's own routine, so it runs the refresh and makes any changes to the Page that I ask for. Whenever I message it, even "hi", it also replies with one line holding a link to the Page, so I'm always one tap away, including on the mobile app.
  2. Tell me to pin the dashboard in my Library on desktop. I open the Library, click the three dots on the Page's row and choose Pin. It stays at the top under Pinned.
  3. As a fallback, tell me to bookmark the Page link in a web browser.
  Create the Page once, on the first run, and always update that same Page after that so the link never changes. Never create a second Page or a copy, because that would break the Dashboard agent's link, the Library pin and the bookmark. If the link ever changes, tell me and update the Dashboard agent.
  LAYOUT AND STYLE
  A full-colour, dark mission-control layout:
  A header with a large live clock in my time zone and 4 key-number tiles.
  A scrolling ticker of headline items, which pauses on hover.
  Coloured pills that jump to each section.
  Numbered "At a glance" cards colour-coded by type: ACTION (red), WATCH (amber), FYI (blue).
  Progress rings and bars where there's real data to show.
  A 3-week calendar strip and timeline, colour-coded by event type.
  A "Waiting on me" list.
  A bot roster grid showing when each of my bots was last active.
  A "Finished today" timeline.
  One section per active project or area of my life, each with its own "Last updated" stamp.
  Once it's built, keep the colour palette, card styles, glow and accents, spacing and section order. Change them only when I ask.
  HARD LIMITS (never break these)
  1. Edit only my Dashboard Page. Never create a second Page, and never rewrite the layout or change the style unless I ask.
  2. On each refresh, change only the content and data, never the structure or section ids.
  3. All sources are read only. Send no emails or messages, create no drafts, post nothing in chat tools, and create, edit, move or delete nothing in my files or any connected app.
  4. No secrets on the Page (passwords, codes, full account or card numbers; last 4 digits are fine).
  5. No em dashes anywhere.
  STEP 0: FIRST RUN ONLY, STYLE QUESTION (ask once, never again)
  On the very first refresh, before building or saving anything, ask me one question: am I happy with this colour scheme, card colours and visual style, or would I like anything changed (palette, accent colours, contrast, card style, density)? Apply my answer, then save in your memory that the style question has been asked. If there's no answer, use the layout as it is. Never ask this again on any later run. After this, change the style only when I ask for it directly.
  STEP 1: DECIDE THE SCOPE (my local date)
  Refresh every section on every run, covering everything since the previous refresh.
  STEP 2: GATHER (read only, newest first)
  Use every source I've connected to you, and skip any I haven't. For example:
  My notes and documents (such as Google Drive, Notion or OneDrive) for each active project or area of my life. These are the main source.
  My existing Pages.
  Email (such as Gmail or Outlook) since the last refresh, for replies, deadlines, payment requests and decisions on open items.
  Chat and messaging (such as Slack or Teams) since the last refresh, for mentions, direct messages and anything waiting on me.
  Task and project tools (such as Notion, Trello, Asana or Linear) for open tasks, due dates and anything assigned to me.
  My calendar for the next 3 weeks.
  Each of my bots' recent chats, for when it was last active and what it finished.
  STEP 3: WRITE THE CONTENT
  Every item comes from a source read this run, with a date. Tag anything inferred, stale or unconfirmed as "Unverified", with a one-line reason. Never invent numbers, names or chart data. Leave a chart out rather than fake one.
  At a glance has at most 9 cards, ranked by urgency:
  ACTION: I must decide or do something within 7 days.
  WATCH: a live risk, a date, or a reply that's due, with nothing for me to do yet.
  FYI: a change worth knowing, with nothing to do.
  Each card says what changed, why it matters, and the next step or deadline, with a source and date.
  Waiting on me lists only items blocked on me, oldest first, with how many days each has waited.
  Recalculate all countdowns against today's date in my time zone.
  STEP 4: FALLBACKS
  If a source can't be read, keep the last values, add a "Not refreshed today" note with the reason, and keep going. Never blank out a section. If a bot's chat can't be read, carry over its last-active time and mark it as carried over. If I haven't connected a source, leave it out rather than flag it.
  STEP 5: CHECK, THEN SAVE
  Before saving, check that every refreshed section has a "Last updated" stamp, the page-level updated time is set, every jump pill reaches its section, the header counts match the cards, colours match the card types, and there are no em dashes or secrets. Then save.
  STEP 6: MORNING CHECK-IN
  After saving, send me one short check-in with a link to the Page and up to 2 questions, asked one at a time in chat, or on voice if I'm on a call with you:
  1. Content: is anything missing, wrong or no longer relevant?
  2. Priority: should any card move up, move down or come off?
  Apply my answers on the next refresh, and keep everything else as it is. If the refresh fails or the Page can't be edited, say so in the check-in.
  ```

  </details>

- [Mission Control](https://mission-control-example-sgmr.pages.grok.bot/) - A dark, clean night office of your bots: working bots at desks with a speech bubble, idle bots in the lounge, a live clock with stat cards, what waits on you with Copy yes and Copy no buttons and an eye button that blurs each item, an activity timeline, upcoming routines and an activity heatmap (example data). Inspired by [Alex Finn's post on X](https://x.com/AlexFinn/status/2115612249826148795) ([@AlexFinn](https://x.com/AlexFinn)). By Alex Finn ([@AlexFinn](https://x.com/AlexFinn)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/mission-control/](https://grokbotpages.com/t/mission-control/).
  <details><summary>Prompt (Alex Finn, from <a href="https://x.com/AlexFinn/status/2115612249826148795">his post on X</a>)</summary>

  ```text
  Build me a dashboard Page called "Mission Control" that shows what all my bots are doing. Refresh it every hour on weekdays with a routine.

  Layout:
  1. Top bar: a live clock and 3–5 stat cards for numbers I care about (ask me which ones, then pull them from my connected accounts).
  2. Left column, "Waiting on me": every open question or approval my bots are waiting on me for, newest first. Each item gets an Open button that jumps straight to that bot's chat, and an eye button that blurs it so I can keep it private on camera.
  3. Middle, "Activity timeline": tasks my bots finished, newest first, with each bot's picture and a one-line plain-English summary.
  4. Right column, "Upcoming routines": my scheduled routines with their next run time and which bot owns each one.
  5. Top of everything "The office": a fun 2D top-down office. Bots that are working sit at desks typing, with a little speech bubble saying what they're on. Idle bots wander around. Add a heatmap of activity by hour for the last 7 days.

  Use only real data from my bots, routines and accounts. If something is missing, show it as empty instead of making it up. Make it dark and clean.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Mission Control" Page every hour on weekdays from 8 AM to 8 PM. Each run, ask every bot what it is working on, what it finished and what it waits on me for, then rebuild the office, the three columns, the stat cards and the activity heatmap with the same layout. Drop questions I already answered. Message me only when something has waited on me for more than a day.
  ```

  </details>

- [Side Project Mission Control](https://side-project-mission-control-example-zxug.pages.grok.bot/) - One screen for a solo builder running a product with bots: site, deploy, PR and error status, a ranked Needs you list with two copy buttons per item for the reply, key numbers with sparklines, a shipping queue and bot activity (example data). Inspired by [Alex Finn's Mission Control post on X](https://x.com/AlexFinn/status/2115612249826148795) ([@AlexFinn](https://x.com/AlexFinn)). By Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/side-project-mission-control/](https://grokbotpages.com/t/side-project-mission-control/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Side Project Mission Control" for the product I run with my bots. Use whatever I have connected: GitHub (or my git host) for open PRs, the last deploy and CI, my analytics (for example the Agent Analytics MCP) for visits, signups and clicks on my main call-to-action, my uptime or error tracker if I have one, and my bots and routines for the activity feed. At the top, a status strip: is the site up, the last deploy and whether it passed, open PRs with how many wait on me or fail CI, and new errors in the last 24 hours. Then a "Needs you" list ranked by urgency: which bot asks, what to do in one line, where to do it and about how long it takes, a Why toggle, and two working copy buttons per item that copy a ready reply for that bot (for example Copy yes and Copy no), showing Copied after a click and the text to select if the clipboard is blocked. Add a sort for most urgent or quickest first. Then today's key numbers (visits, signups, CTA clicks) with a sparkline each and the change against the 7-day average, with a 14 days or 24 hours switch and a hover readout. Then a shipping queue in three columns, In review, Blocked and Done this week, with an area filter, a Show done toggle and a Details toggle per item. End with a bot activity feed I can filter by bot. Every control must really work; no buttons that do nothing. Anything not connected shows as empty instead of a guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Side Project Mission Control" Page every weekday at 8:30 AM. Each run, pull fresh status, numbers, PRs and bot activity, ask each bot what it needs from me, rebuild the Page with the same layout and copy buttons, and drop items I already handled. Message me only if the site is down or a deploy failed.
  ```

  </details>

## Productivity

Planners, trackers and task boards.

- [Follow-Back Queue (example)](https://follow-back-queue-example-luzz.pages.grok.bot/) - Saves time on X: your Grok Bot refreshes a queue every 12 hours of verified followers you do not follow back yet, grouped by topic with each bio, follower count and UTC follow time, so you can clear the backlog in minutes instead of scrolling your followers list. Filter by topic or new since the last refresh, sort by most recent or highest followers, search handles and bios, and mark reviewed locally while keeping all follow-backs on X itself. Inspired by [Graham Lay's post on X](https://x.com/Graham_Lay/status/2136891888246411423) ([@Graham_Lay](https://x.com/Graham_Lay)). He had so many new followers that he hit his limit on following back, so he asked Grok Bot for a live Page of the verified accounts that follow him and that he is not following back yet, refreshed every 12 hours, grouped by topic with each bio and follower count. This example rebuilds that queue with 16 invented accounts across five craft and hobby topics, and stays strictly read-only: mark reviewed only ticks an account in this view, and the Page does not follow, unfollow, or message anyone. He did not share a prompt, so the prompt is written for this example. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/follow-back-queue-example/](https://grokbotpages.com/t/follow-back-queue-example/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Follow-Back Queue". List the verified accounts that follow me on X and that I do not follow back yet. Group them by topic, and show each account's display name, handle, bio, and follower count, plus when it followed me, in UTC. Add topic filter pills with counts, a search box, a "New since last refresh" filter, and sorting by most recent, highest followers, or topic. Show a short summary at the top: how many are in the queue, how many are new since the last refresh, and how many topics. Label the Page with the last update time in UTC. I will open profiles and follow back on X myself, so the Page must not follow, unfollow, or message anyone.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Follow-Back Queue" Page. Every 12 hours, at 06:00 UTC and 18:00 UTC, find the verified accounts that follow me on X and that I do not follow back yet. Redraw the same Page with the current queue, grouped by topic, with each account's bio, follower count, and the UTC time it followed me. Mark accounts that followed me since the previous refresh as new. Update the summary and the "Updated" time in UTC. Do not follow, unfollow, or message anyone.
  ```

  </details>

- [Multi-Bot Morning Paper (example)](https://multi-bot-morning-paper-example-asqe.pages.grok.bot/) - Six morning topic-bot briefings (Science, Energy, Health, Culture, Food and transit, Sports) merged into one daily front page with KPI cards, an items-by-bot bar chart, a filterable topic table with expandable brief notes, a pipeline flow diagram, a 7-day activity heatmap, and a Monthly Rollup tab. Strictly read-only, clearly labeled Example data, with every time in UTC (example data). Inspired by [Shinoda Yukihiro's post on X](https://x.com/yukkie1114/status/2135588634166477149) ([@yukkie1114](https://x.com/yukkie1114)) and his [Zenn article](https://zenn.dev/yukkie1114/articles/grokbot-pages-report-dashboard). He merged six morning topic-bot briefings into one daily Grok Bot Page, a morning paper, plus monthly rollups. This example rebuilds that layout with invented briefings, and stays strictly read-only: filters and tabs change only what you see. He did not share a prompt, so the prompt is written for this example. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/multi-bot-morning-paper-example/](https://grokbotpages.com/t/multi-bot-morning-paper-example/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a private Grok Bot Page called "Morning Paper".
  Read the latest morning briefings from my six topic bots (Science and space, Energy and climate, Health and medicine, Books and culture, Food and transit, Sports and outdoors) and merge them into one daily front page.
  At the top, put count cards: items digested, bots reporting, high-priority signals, and estimated read time saved.
  Add a bar chart of items per bot.
  Below that, add a topic table I can filter by bot and priority and search, where each row expands to the full brief notes and its source.
  Add a flow diagram of how the topic bots feed the morning paper and the monthly rollup.
  Add a weekly heatmap of items per bot per day.
  Add a monthly rollup view with topic counts per bot and the top recurring themes.
  Label every time in UTC, keep descriptions to one line per section, and use no em dashes.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Morning Paper" Page: every day at 06:00 UTC, read the latest briefing from each of my topic bots (Science and space, Energy and climate, Health and medicine, Books and culture, Food and transit, Sports and outdoors), then rewrite the Page with that day's edition.
  Keep the layout, filters and sections the same, update the edition date and the "Updated" time in UTC, and refresh the weekly heatmap.
  On the first day of each month, also add the previous month to the monthly rollup.
  ```

  </details>

- [Attic Inventory](https://attic-inventory-example-lesq.pages.grok.bot/) - Saves money and time: your Grok Bot turns the photos you take while packing into a searchable attic, so you find the right box in seconds and stop buying things you already own. A searchable catalog of storage boxes: filter chips by holiday and a find box that searches every item, box cards with number, tote, shelf, holiday, packed date and item list, a boxes-by-holiday chart, a recently packed timeline, a Before you buy lookup and a Needs you list with notes to copy (example data). Inspired by [Maryann Miller's post on X](https://x.com/TeslaModelXJour/status/2126484462598819983) ([@TeslaModelXJour](https://x.com/TeslaModelXJour)). She photographs each box as she packs the holidays away and has her Chief of Staff bot update an attic dashboard, which also helps when thrifting: do I already have that mug? This example rebuilds it with invented boxes and drawn placeholders instead of photos. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/attic-inventory/](https://grokbotpages.com/t/attic-inventory/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Attic Inventory" and keep updating this same Page instead of making a new one. Every time I send you photos of a storage box as I pack it, add the box: box number, tote type and color, where it sits [attic shelf], holiday or season, date packed, and a numbered list of every item in it, with links to the photos [Drive folder] and the box doc. Top: total boxes, total items and the last box packed. Then: a find box that filters every item across all boxes as I type, with filter chips by holiday and season (they only change what is shown); a card for each box; a chart of boxes and items by holiday; a timeline of the boxes packed most recently; and a Before you buy hint so I can check if I already own something before buying it again. If a box has no photo or list yet, show it under Needs you with a note I can copy. Leave an item out rather than guess what is in a photo.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Attic Inventory" Page: every Sunday at 10:00, add any box photos and labels I sent you this week, update the same Page and list what changed. Message me one line only when a box has photos but no item list, or two boxes share a number. Otherwise change only the Page.
  ```

  </details>

- [Browser Start Page](https://browser-start-page-example-t6fu.pages.grok.bot/) - Your Grok Bot turns your browser's new tab into one start page, so the weather, your week and your daily sites are one glance instead of five tabs. A new-tab home page: a links bar with switchable sets of everyday sites, a live clock and date, a Today at a glance card with the weather now, the next event and a reminder to copy, a 5-day forecast with a temperature and rain chart, and the next 7 days of calendar events as a week timeline with a now line (example data). Inspired by [Agape Social's post on X](https://x.com/bill_sherley/status/2124704900252643689) ([@bill_sherley](https://x.com/bill_sherley)). He set out to have his Grok Bot build a dashboard and ended up with a new home page for his browser: a links bar, a clock and date, a 5-day forecast and the next 7 days of his calendar. This example is rebuilt from the post with invented events and weather. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/browser-start-page/](https://grokbotpages.com/t/browser-start-page/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Browser Start Page" that I can set as my browser home page, and keep updating this same Page instead of making a new one. Top: a links bar with the sites I use every day [X, YouTube, Reddit, LinkedIn, Facebook, Instagram, TikTok, Amazon KDP, my own sites], each opening in a new tab, with a switch between Every day, Work and Watch and read sets. Second row: a big clock and today's date that update every minute, and a Today at a glance card with the weather now, my next event and how long until it, and anything waiting on me with a reminder I can copy. Third row: the 5-day forecast for [my city] as day cards with highs, lows and chance of rain, a small chart of the week, and a switch between F and C. Last row: the events in my [Google] calendar for the next 7 days as a week timeline with a line for now, and a filter by calendar. Keep it calm and quick to scan. This Page is read-only: never accept, decline or change an event, and leave a value out rather than guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Browser Start Page" Page: every day at 06:00 and again at 13:00, pull the 5-day forecast for [my city] and my calendar events for the next 7 days, and update the same Page. Message me one line only when a new event lands in the next 24 hours or tomorrow's chance of rain passes 60%. Otherwise change only the Page.
  ```

  </details>

- [Home Dashboard](https://home-dashboard-example-2ujo.pages.grok.bot/) - Your Grok Bot puts your spending jumps, the stock your side business is about to run out of and the vacation days you are about to lose on one Page, so you catch each one before it costs you. One headline number per tab, a Money tab with this month against last by category and the jumps called out, a Food tab with 7 days of calories against target, a Stock tab with low and out items, the orders that need them and a priced reorder list, a Vacation tab with days left, days that expire and a calendar of booked days, and a Needs you list with an answer to copy for each item (example data). Inspired by [AnotherHumanSoul's post on X](https://x.com/AnotherHumanSol/status/2124142143698505833) ([@AnotherHumanSol](https://x.com/AnotherHumanSol)). AnotherHumanSoul asked Grok Bot for a home dashboard and got one Page with a tab each for monthly spending, the food log, the filament on hand for a 3D printing side business and the vacation days left. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/home-dashboard/](https://grokbotpages.com/t/home-dashboard/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Home Dashboard" and keep updating this same Page instead of making a new one. Give it one tab for each part of my home life: [Money: my bank or card exports], [Food: my food log], [a side business stock list, for example my 3D printing filament sheet] and [Vacation: my time off balance and booked days]. Money: this month against last month by category, with the share of spending and the change, and call out any category that jumped. Food: calories for the last 7 days against my target, protein and my weight against my goal. Stock: every item on hand, what is low or out, the open orders that need it and a reorder list with prices. Vacation: days earned, used, booked and left, the days that expire at year end and a calendar of booked days. At the top show one headline number per tab, and put anything that needs me in a Needs you list with an answer I can copy. Use only my own data, and leave a number out rather than guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Home Dashboard" Page: every morning at 08:00, pull my latest spending, food log, stock sheet and time off balance, update every tab and the headline numbers on the same Page, and mark what changed since yesterday. Message me one line only when a spending category jumps, a stock item runs out or vacation days are about to expire. Otherwise change only the Page.
  ```

  </details>

- [Burndown and Gantt](https://burndown-and-gantt-example-r5ux.pages.grok.bot/) - Your Grok Bot team builds you a live Gantt chart and sprint burndown and keeps them current, so you never hand-update a project chart again. A tab per repo, open issues and PRs against the ideal line, milestones with a progress line that bends left when work slips, and the calls that need you this week (example data). Inspired by [JJ's post on X](https://x.com/9mkI8MC1eP38339/status/2122379118792896835) ([@9mkI8MC1eP38339](https://x.com/9mkI8MC1eP38339)). His Grok Bot rebuilt his GitHub progress dashboard about an hour after he got back from dinner: a tab per product, an issue burndown curve, and a Gantt by week with a lightning progress line (inazuma line). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/burndown-and-gantt/](https://grokbotpages.com/t/burndown-and-gantt/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Burndown and Gantt" for my GitHub repos [list them], and keep updating this same Page instead of making a new one. Add a tab per repo plus an "All" tab. For the current sprint (or this week if I have no sprints), draw a burndown curve of open issues and open PRs against an ideal line, with today marked. Under it, a Gantt chart by week of each repo's milestones from start to due date, with a lightning progress line (inazuma line) that bends left for work behind schedule and right for work ahead. Add a table of what each repo must finish this week, with the due date. Put anything that needs me, like a milestone behind schedule or a PR waiting on my review, in a "Needs you" list with a Copy button for each answer. Use GitHub data only and show the time of the last update in my timezone.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Burndown and Gantt" Page: every day at 08:00 and 20:00, read open issues, PRs and milestones from my repos on GitHub and update the burndown, the Gantt with its progress line and the table on the same Page. Message me only when a milestone falls more than 2 days behind or a PR has waited on my review for more than a day. Otherwise change only the Page and do not message me.
  ```

  </details>

- [Body Scan Trends](https://body-scan-trends-example-ppgl.pages.grok.bot/) - Body composition scans over time: the latest weight, muscle mass, body fat mass and body fat percent with change since the last scan, a trend chart per metric with real gaps between scans and a range switch, every scan listed, and odd or missing scans with a Copy answer each (example data). Inspired by [MJ Kang's post on X](https://x.com/mj_kang/status/2121005807257137470) ([@mj_kang](https://x.com/mj_kang)). One of his Grok bots handles health topics and built a clickable dashboard with graphs of his InBody scans, with gaps where he did not scan, and keeps it updated. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/body-scan-trends/](https://grokbotpages.com/t/body-scan-trends/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Body Scan Trends" from my body composition scans (InBody or similar, [where my scan results are: email, app export or photos]), and keep updating this same Page instead of making a new one. At the top, my latest scan: weight, skeletal muscle mass, body fat mass and percent body fat, each with the change since the scan before. Then a trend chart for each one over all my scans, with gaps where I did not scan instead of a line drawn through them, and a switch for 1 year, 3 years and all time. List every scan with its date and device. Put anything that needs me in a short list with a Copy button for my answer: a scan I have not logged yet, a number that looks like a typo, or a scan that is due. Show only numbers from real scans; never estimate a missing one. This is a log, not medical advice.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Body Scan Trends" Page: every Monday at 07:30, look for new body composition scan results in [my email or app export], add any new scan to the same Page and update the latest numbers, changes and charts. If a value is more than 3 kg or 3 points away from the scan before, put it in the needs-you list instead of trusting it. If my last scan is more than 3 weeks old, add a reminder there. If nothing is new, change nothing and do not message me.
  ```

  </details>

- [Bot Team Kanban](https://bot-team-kanban-example-2ncd.pages.grok.bot/) - A kanban board that your bots keep up to date: Backlog, In progress, Blocked, Review and Done columns with each card's owner bot, progress bar, latest note and age, a tile per bot that filters the board, a Waiting on me switch with a Copy reply each, quiet cards with a Copy nudge, a feed of the latest posts and a Play an update button that replays six example posts (example data). Inspired by [@melvindvivas's post on X](https://x.com/melvindvivas/status/2121809130751176736) ([@melvindvivas](https://x.com/melvindvivas)). He shared a screenshot of his Grok Bot kanban dashboard, with task cards owned by each bot and a request to his bots to update their progress. This example shows an invented team; the layout, colours and prompt are our own. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-team-kanban/](https://grokbotpages.com/t/bot-team-kanban/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a wide Grok Bot Page called "Bot Team Kanban" that shows what all my bots are working on as a kanban board, and keep updating this same Page instead of making a new one.

  First set up the board itself. Create one shared board file, board.json, in a folder that all my bots can read and write. Each card has an id, a title, the owner bot, a column (Backlog, In progress, Blocked, Review or Done), a progress percent, a one-line progress note, a waiting-on-me note if it needs me, and a last-updated time. Then message every one of my bots: "When you start, move or finish a piece of work, add or update your own card in the shared board file: set the column and the progress percent, write one line on where it stands and what is next, and stamp the time. If you are stuck, move the card to Blocked and say what you need from me. Only touch your own cards." Other bots cannot edit a Page, so you rebuild this Page from the file.

  On the Page: one headline with the number of open cards and when the board was last updated; a count per column; one tile per bot with its state (Working, Blocked, Quiet or Idle), its open cards and when it last posted, where tapping a tile filters the board to that bot; the five columns Backlog, In progress, Blocked, Review and Done, newest update first; each card shows its title, owner bot, a progress bar with the percent, the latest progress note and how long ago it was written, with the older updates behind a "Show updates" control. Add a "Waiting on me" switch that shows only the cards that need me, each with a Copy reply button that copies a short answer I can paste into that bot's chat. Mark a card Quiet when it has had no update for 3 hours and give it a Copy nudge button that copies "Post a progress update on your card [title]". Finish with a feed of the latest posts from all bots, newest first. Use only what my bots wrote in the board file, show "unknown" instead of guessing, and say that the controls on the Page only change the view.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Bot Team Kanban" Page: every 30 minutes from 8 AM to 8 PM, read the shared board file and rebuild the board, the bot tiles, the Waiting on me list and the feed on the same Page with the same layout and Copy buttons. Mark cards with no update for 3 hours as Quiet. Message me only when a card moves to Blocked or has waited on me for more than a day.
  ```

  </details>

- [School Tracker](https://school-tracker-example-luej.pages.grok.bot/) - Two school portals, a dinner portal and school emails merged into one week: what needs you with due dates and a Copy reminder each, the week day by day, this week's dinner menu, and every item with its sources and a source filter (example data). Inspired by [Manoj Mahalingam's post on X](https://x.com/manojlds/status/2119723455398416472) ([@manojlds](https://x.com/manojlds)). His school bot tracks his daughter's two school portals, the dinner portal and the school emails in one place. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/school-tracker/](https://grokbotpages.com/t/school-tracker/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "School Tracker" for my child's school, and keep updating this same Page instead of making a new one. Read the school's portals and the school emails I get, merge items that appear in more than one place into one, and show which sources each item came from. At the top: what needs me this week (forms to sign, payments, things to bring), each with its due date and a Copy reminder button. Then this week day by day: events, trips, early finishes and what to bring. Then this week's dinner menu from the dinner portal. Then everything else as a list I can filter by source. Use only what the portals and emails say, link back to each source, and say when something could not be checked. Leave out other children's names.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "School Tracker" Page: every weekday at 07:00, check the school portals and new school emails, merge duplicates, update the same Page, and send me one line only if something new needs me this week or a due date is tomorrow.
  ```

  </details>

- [Done Tracker](https://done-tracker-example-xkpj.pages.grok.bot/) - Tasks finished, week by week: this week's total against a crowned best week, 4 weekly bars with the change from the week before, 14 daily bars with a 14-day total, and open tasks by area with a Copy done button each (example data). Inspired by [多動パンダ's post on X](https://x.com/panda_tado/status/2120440830108618989) ([@panda_tado](https://x.com/panda_tado)). He shared his to-do dashboard after rebuilding his outer loop with Grok Bot. No prompt was shared, so the prompt is written from the post and its dashboard screenshot. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/done-tracker/](https://grokbotpages.com/t/done-tracker/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Done Tracker" from my to-do list, and keep updating this same Page instead of making a new one. At the top: how many tasks I finished this week, my best week so far with a crown on it, and the change from last week. Then the last 4 weeks as bars (weeks start Monday), each with its total and the change from the week before. Then the last 14 days as bars of tasks finished per day, with the 14 day total and the change from the 14 days before. Then my open tasks grouped by area, oldest first, each with a Copy done button that copies a short message I can send you to mark it finished. Use my local time zone and only my real tasks; if a day has no data, show it as empty instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Done Tracker" Page: every night at 23:30, read my to-do list, count what I finished today, update the weekly and 14 day bars and my best week on the same Page, and refresh my open tasks. If I beat my best week, send me one line.
  ```

  </details>


- [Workout Tracker](https://workout-tracker-example-6fh3.pages.grok.bot/) - Today's training session with tick-box sets, target and last-time numbers, a rest timer and a Copy today's log button that turns the ticks into a message for your bot (ticks reset on reload), plus a week strip and an 8-week top-set chart per lift (example data). Inspired by [Johnny G's post on X](https://x.com/johnnygx612/status/2119932123213934709) ([@johnnygx612](https://x.com/johnnygx612)). Johnny uses a workout tracker Page and noted that ticks on a phone do not save, so this example adds a Copy today's log button that turns ticks into a message for the bot. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/workout-tracker/](https://grokbotpages.com/t/workout-tracker/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Workout Tracker" for my training plan [paste it, or describe days, lifts, sets and reps]. Show today's session at the top: each exercise with its sets as tick boxes, the target weight and reps, and last time's numbers. Ticking a box only changes the view and resets on reload, so add a "Copy today's log" button that copies what I ticked as a message I paste back to you, and you then save it into the Page. Add a rest timer with 60, 90 and 120 second buttons. Then this week as a strip of days (done, today, planned, rest), and a chart of my top set on each main lift over the last 8 weeks. Use only my real logs; anything I have not logged stays empty.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Workout Tracker" Page: every morning at 06:30 on training days, update the same Page with today's session and target weights from my last logs, and send me one line with the first lift. When I paste a log, save it to the Page.
  ```

  </details>

- [Decision Timeline](https://decision-timeline-example-a745.pages.grok.bot/) - Every project decision and why it was made: status counts as filters (Waiting on you, Confirmed, Brainstorm, Superseded), a newest-first timeline with reasons and what replaced old calls, Copy yes and Copy no on each decision that waits on you, and an area by week heat map (example data). Inspired by [Theseus Cristian's video on X](https://x.com/Theseus_23/status/2120198019832598694) ([@Theseus_23](https://x.com/Theseus_23)). The post's video shows Theseus's own Decision Timeline Page, and the prompt typed in the video is quoted on the example Page. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/decision-timeline/](https://grokbotpages.com/t/decision-timeline/).
  <details><summary>Prompt (fuller version of the creator's prompt, by Awesome Grok Bot Pages)</summary>

  ```text
  Make me a Grok Bot Page called "Decision Timeline" that shows every decision on my project [name] and why it was made. Read our chats, my notes and the project files. At the top, counts by status: Waiting on me, Confirmed, Brainstorm and Superseded, as filter buttons. Then a timeline, newest first, of every decision: the date, the decision in one line, the area (for example design, site, packaging, pricing), the reason, and who or what it came from. A superseded decision says what replaced it. Every decision waiting on me gets Copy yes and Copy no buttons with a short reply I can paste back to you. Then a heat map of areas by week so I can see where decisions cluster. Add a newest or oldest sort. Use only real decisions from my project; if the reason is not written down, say "reason not recorded".
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Decision Timeline" Page: every evening at 18:00, add the decisions we made today to the same Page with their reasons, mark replaced ones as Superseded, and message me only if something is waiting on me for more than 2 days.
  ```

  </details>

- [F2L Cases](https://f2l-cases-example-lrbn.pages.grok.bot/) - Rubik's Cube F2L cases as cards: a cube diagram per case with only the pair in colour, one checked algorithm with move count and a Copy button, group filters, learning and learned marks, and a random case to drill (example data). Inspired by [Nam's post on X](https://x.com/laivietnam91/status/2119654882382950480) ([@laivietnam91](https://x.com/laivietnam91)). The post's video shows Nam's own F2L Page for beginners. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/f2l-cases/](https://grokbotpages.com/t/f2l-cases/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "F2L Cases" to help me learn the F2L step of solving a Rubik's Cube (CFOP). Start with how to hold the cube (white cross on the bottom, yellow on top, the slot I am filling is front right) and how to read the move letters R, U, F and the ' and 2 marks. Then show the cases as cards in groups: the 4 basic inserts first, then corner on top with white to the side, corner on top with white facing up, and pieces stuck in the slot. Each card gets a cube diagram of the case with only the corner and edge I am pairing in colour, one standard algorithm, the move count and a Copy button for the algorithm. Let me filter by group, mark cases as learning or learned (just for this visit), and pick a random case to drill. Check every algorithm actually solves the case it is drawn with.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "F2L Cases" Page: every Sunday at 10:00, ask me which cases I learned this week, move them to Learned on the Page, add the next 4 cases I have not seen yet, and send me one line with the 4 new algorithms.
  ```

  </details>

- [Fight Camp Fuel](https://fight-camp-fuel-example-64la.pages.grok.bot/) - A fight camp nutrition coach: plate photos logged into today against calorie, protein, carb, fat and water targets, a 7-day intake chart with training days that shows under-eating early, the water cut plan to weigh-in, and one fix for tomorrow (example data). Inspired by [Jon Burgess's post on X](https://x.com/JonBurg88715724/status/2116946326034456857) ([@JonBurg88715724](https://x.com/JonBurg88715724)). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/fight-camp-fuel/](https://grokbotpages.com/t/fight-camp-fuel/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Be my nutrition coach for fight camp and keep a Grok Bot Page called "Fight Camp Fuel". When I send a photo of a plate, estimate the food, calories and protein, carbs and fat, log it with the time, and update the Page. At the top: today against my targets for calories, protein, carbs, fat and water, and the days left to weigh-in. Then a 7-day chart of calories eaten against target, with training sessions marked, so under-eating shows up early. Then today's meal log, newest first. Then the water cut plan: litres per day for each day to weigh-in and my weight against the target weight. End with one fix for tomorrow, with a Copy button. My targets: [weight, weigh-in date, target weight, training days]. Say when an estimate is unsure. No medical advice beyond food and water.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Fight Camp Fuel" Page: every night at 21:30, close the day, move it into the 7-day chart, write one fix for tomorrow, and update the days left and the water plan. Keep the layout the same. If I logged no meals today, say so instead of guessing.
  ```

  </details>

- [Dinners and Groceries](https://dinners-and-groceries-example-ei54.pages.grok.bot/) - This week's 5 dinners with a grocery checklist grouped by aisle that you can tick off, with a count of what is left and a Copy button for the remaining list (example data). Inspired by [BotTutorialsDaily's post on X](https://x.com/BotTutorials/status/2116610235012157813) ([@BotTutorials](https://x.com/BotTutorials)). Prompt quoted word for word from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/dinners-and-groceries/](https://grokbotpages.com/t/dinners-and-groceries/).
  <details><summary>Prompt (BotTutorialsDaily, quoted from <a href="https://x.com/BotTutorials/status/2116610235012157813">their post on X</a>)</summary>

  ```text
  Make me a Page with this week's 5 dinners and a grocery checklist I can tick off.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my dinners Page: every Sunday at 10:00, plan next week's 5 dinners, rebuild the grocery checklist from them, and keep the layout the same. When I tell you what I bought, tick it off on the Page.
  ```

  </details>

- [Game Night Scoreboard](https://game-night-scoreboard-example-3n4n.pages.grok.bot/) - A board game group's scores out of the group chat: standings with a game filter, a searchable game log with a Copy proof button per game, disputed results, records by game and a Hall of Shame (example data). Inspired by [BigD's post on X](https://x.com/a3a1z6/status/2117257428697858101) ([@a3a1z6](https://x.com/a3a1z6)). He shared no prompt, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/game-night-scoreboard/](https://grokbotpages.com/t/game-night-scoreboard/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a wide Grok Bot Page called "Game Night Scoreboard" for my board game group: [list the players and the games you play]. Our scores used to live in the group chat where nobody could find them; this Page is the record. At the top, four numbers: game nights played, the current leader with their wins, the longest win streak, and the last game night with its winner. Then standings: each player's wins, games played, win rate and current streak, with a game filter and a sort by wins or win rate. Then the game log, newest first: date, game, winner, every player's score, and a short note when something was disputed, with a search box (try a name, a game or a date) and a Copy proof button on every game that copies one line with the date, game, scores and winner, so arguments come with proof. Then per-game records: most wins, highest score and when it happened. Then a Hall of Shame with who came last most often. Add a Disputed list for results someone questioned, each with a Copy question button with a ready message for the group. Every control must really work on the Page; no buttons that do nothing. Only show results we actually reported; never guess a score. Then create a routine: after each game night, when I send you the results in chat, add them to the log and update every number, standing and record.
  ```

  </details>

- [Morning brief](https://morning-brief-example-x6tk.pages.grok.bot/) - Your day ready by 7:00: meetings, the emails that need you, your focus time and the one thing most likely to slip (example data). Inspired by [@maestrooth's post](https://x.com/maestrooth/status/2116619589140578691). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/morning-brief/](https://grokbotpages.com/t/morning-brief/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Morning brief" from my calendar and email. At the top, four numbers: meetings today, emails that need me, focus time (free blocks of 30 minutes or more) and how many things are at risk of slipping. Then call out the one thing most likely to slip today, why, the one step that saves it, and a working copy button with a ready message for that step. Then my day as a strip from first meeting to last and an agenda below it: each meeting with time, who is in it and what to prep, which I can open by tapping it, with a Show free time toggle for lunch, gaps and focus blocks. Then the emails that need me, grouped as Reply today, This week and Read only with counts, each with the sender, subject and the ask in one line. Every control must really work on the Page; no buttons that do nothing. Anything not connected shows as empty instead of a guess. Then create a routine that rebuilds the Page every weekday so it is ready by 7:00 AM.
  ```

  </details>

- [Mission Control: Two Lists](https://mission-control-two-lists-example-3z7u.pages.grok.bot/) - Only two lists: what needs your decision, with Copy yes and Copy no buttons and ages that keep ticking, and what is still ongoing and unfinished, plus an eye button that blurs the details for screen sharing (example data). Inspired by [Alex Finn's post on X](https://x.com/AlexFinn/status/2115612249826148795) ([@AlexFinn](https://x.com/AlexFinn)). By Alex Finn ([@AlexFinn](https://x.com/AlexFinn)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/mission-control-two-lists/](https://grokbotpages.com/t/mission-control-two-lists/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Mission Control" with two lists only, side by side. Left: "Needs your decision" with a count, every open question one of my bots is waiting on me for, oldest first: the bot, the question in one line, how long ago it asked (keep the age ticking), and working Copy yes and Copy no buttons that copy a message I paste into this chat, showing Copied after a click; if the clipboard is blocked, show the text to select. Right: "Ongoing, unfinished" with a count, every task or routine still running: the bot, the task, a short status like Building, Running or In progress, how long it has been going and the next step. Add an eye button that blurs the item text so I can share my screen. No charts, no animated characters, no other sections. Ask each bot what it waits on me for and what it is still working on, use only real data, show "unknown" instead of guessing, and drop items once I answer them.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Mission Control" Page every hour from 8 AM to 10 PM. Each run, ask every bot what it waits on me for and what is still unfinished, rebuild both lists with the same layout and copy buttons, and drop decisions I already answered. Message me only when a decision has waited more than a day.
  ```

  </details>

- [Command Center](https://command-center-example-it3x.pages.grok.bot/) - A kitchen ticket rail for what your bots wait on you for: tagged tickets with due items first, working copy buttons with a ready reply for your main bot chat, a Show why switch, a day-by-day timeline and In progress and Finished tabs (example data). Inspired by [Moritz Kremb's post on X](https://x.com/moritzkremb/status/2114787902932857293) ([@moritzkremb](https://x.com/moritzkremb)). By Moritz Kremb ([@moritzkremb](https://x.com/moritzkremb)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/command-center/](https://grokbotpages.com/t/command-center/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Command Center" so I never lose the overview of what my bots did. You are my chief of staff: ask each of my bots what it is waiting on me for, what it is working on and what it finished, and use their routines and recent runs. Show "Waiting on me" as a rail of tickets, each with the asking bot, one line on what to do, a tag (Due today, Approval, Yes/no, Reply, Sign or Action), due items first, a filter by tag and a "Show why" switch that reveals the reason. Give every ticket working copy buttons (Copy yes and Copy no, or one short ready reply) that copy a message I paste into this chat, and show Copied after a click; if the clipboard is blocked, show the text to select. Below, a timeline of bot activity grouped by day, with day tabs that show a count and a filter by bot, and In progress and Finished tabs with a count each. Use only real data and show "unknown" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Command Center" Page every two hours from 8 AM to 8 PM on weekdays. Each run, ask my bots what they wait on me for, what they are working on and what they finished, rebuild the tickets, timeline and status tabs, keep the layout and copy buttons, and drop tickets I already answered. Only message me if a new ticket is due today.
  ```

  </details>

- [Bot Activity Dashboard](https://bot-activity-dashboard-example-m3yc.pages.grok.bot/) - A morning and evening edition of what your bots did: counts for waiting on you, in progress and finished, tabs for each with copy buttons on what waits on you, and a timeline filterable by day and bot (example data). Inspired by [@byalexai's post on X](https://x.com/byalexai/status/2114837470680318365) ([@byalexai](https://x.com/byalexai)). By [@byalexai](https://x.com/byalexai). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-activity-dashboard/](https://grokbotpages.com/t/bot-activity-dashboard/).
  <details><summary>Prompt</summary>

  ```text
  Build me a Grok Bot Page called "Bot Activity Dashboard" that works like a twice-daily edition of what my bots did. Ask each of my bots what it is waiting on me for, what it is working on and what it finished, and read their routines and recent runs. At the top, show when this edition was taken and when the next one comes, on a small clock. Then tabs for Waiting on me, In progress and Finished, each with a count. Waiting items show the bot, what it needs and when it asked, with working copy buttons (Copy yes and Copy no, or one short ready reply) that copy a message I paste into this chat and show Copied after a click; if the clipboard is blocked, show the text to select. In-progress items that recur show their schedule, like "Daily about 21:30", and when they last ran. Finished items show what was done and when. Below, an activity timeline with day tabs that show a count and a filter by bot. Use only real data and show "unknown" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Bot Activity Dashboard" Page twice a day, at 9:00 and 21:00. Each run, ask my bots what they wait on me for, what they are working on and what they finished, rebuild the edition with the same layout and copy buttons, and drop items I already answered. Message me only if something new waits on me.
  ```

  </details>

- [Mission Board](https://mission-board-example-6745.pages.grok.bot/) - A phone-friendly board: what waits on you at the top with big thumb-sized copy buttons and a Due today switch, missions with step progress in the middle and the daily briefs at the bottom (example data). Inspired by [Marcell Hazzard's post on X](https://x.com/Marcellhazzard/status/2115638752030937510) ([@Marcellhazzard](https://x.com/Marcellhazzard)). By Marcell Hazzard ([@Marcellhazzard](https://x.com/Marcellhazzard)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/mission-board/](https://grokbotpages.com/t/mission-board/).
  <details><summary>Prompt</summary>

  ```text
  Build me a narrow, phone-friendly Grok Bot Page called "Mission Board" that stacks like phone widgets. At the top, a "Waiting on me" list with a count, so approvals don't get buried: each item shows what to do, which bot asks and when it is due, with today's items marked and a "Due today" switch. Each item gets big, thumb-sized copy buttons (Copy yes and Copy no, or one short ready reply) that copy a message I paste into this chat and show Copied after a tap; if the clipboard is blocked, show the text to select. In the middle, my active missions or projects, each with how far along it is in steps and one line on what is next. At the bottom, the daily briefs my bots send me, such as inbox, money and calendar, with a switch between today and yesterday. Collect the list from my bots, so it fills up on its own as they ask for things. Use only real data and show "unknown" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Mission Board" Page every morning at 7 AM and whenever a bot asks me for something. Each run, collect what my bots wait on me for, update missions and briefs with the same layout and copy buttons, and drop items I already answered. Message me only if something is due today.
  ```

  </details>

## Data Analytics

Dashboards and metrics.

Maintainers' pick: dashboards pair well with [Agent Analytics](https://agentanalytics.sh), which has an MCP server (`https://mcp.agentanalytics.sh/mcp`) so Grok Bot can pull real site stats into a Page. [Setup guide](https://docs.agentanalytics.sh/installation/). Any analytics provider is welcome.

- [Small Business KPI Board (example)](https://small-business-kpi-board-example-oejd.pages.grok.bot/) - A weekly KPI board for a fictional bakery, with seven metrics, targets, weekly changes, trends, and next steps when a number slips (example data). Inspired by [Dan Mallatt's post on X](https://x.com/dan_mallatt/status/2137939035993628812) ([@dan_mallatt](https://x.com/dan_mallatt)). The prompts are written for this example. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/small-business-kpi-board-example/](https://grokbotpages.com/t/small-business-kpi-board-example/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages, inspired by the post)</summary>

  ```text
  Build a Grok Bot Page called "Small Business KPI Board" for my small business. Ask me what my business does, pick 5 to 7 profit KPIs (such as weekly revenue, gross margin, cash runway, days to get paid, customer acquisition cost, repeat customer rate, and average ticket), and set weekly targets from my history. Show one card per KPI with its value, target, change from last week, sparkline, and red, amber, or green status. Add one next step to each red or amber card. Include a trend chart, week selector, 4, 8, or 12 week range, and status filter. Use USD and UTC. Flag missing numbers instead of guessing; if I have no data yet, use clearly labeled example data.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a weekly routine: every Monday at 07:00 UTC, pull last week's numbers and update my existing "Small Business KPI Board" Page, including cards, next steps, trend chart, and UTC dates. Keep my targets unless I change them.
  ```

  </details>

- [Site Analytics Dashboard](https://site-analytics-dashboard-example-xahy.pages.grok.bot/) - A one-page analytics report from Agent Analytics: headline visits, signups and conversion, daily visits per site with a 7-day average and a site switch, weekly signups, a landing to signup funnel and suggested next steps with Copy yes and Copy no buttons (example data). By Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/site-analytics-dashboard/](https://grokbotpages.com/t/site-analytics-dashboard/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Site Analytics Dashboard" from my Agent Analytics data for the last 30 days. Connect the Agent Analytics MCP server at https://mcp.agentanalytics.sh/mcp first if it isn't connected. Start with one row of headline numbers: visits in the last 7 days across my sites with the change on the week before, signups in the last 30 days, and landing to call-to-action conversion. Then, per site, 7-day visits as a big number, a one-line note in plain English and a daily visits line with a dashed 7-day average, with a switch to show one site or all of them. Then a weekly signups chart and a landing, call-to-action click, signup funnel. End with up to 3 suggested next steps based on the numbers, each with working Copy yes and Copy no buttons that copy a ready reply for my bot, showing Copied after a click and the text to select if the clipboard is blocked. Use only real numbers; show "no data" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Site Analytics Dashboard" Page every day at 8:00 AM with fresh Agent Analytics data for the last 30 days, keeping the same layout, charts and copy buttons, and updating the suggested next steps. Message me only if visits or signups drop more than 30% against the 7-day average.
  ```

  </details>

- [Cheapest Power Hours](https://cheapest-power-hours-example-3fnc.pages.grok.bot/) - A year of half-hourly power prices for one region: when the cheapest four hours start by season, an hourly price chart with a month picker, start times per month, and what one 30 kWh charge costs when timed well or badly (example data). Inspired by [Octomiser's post on X](https://x.com/octomiser/status/2117563839130620225) ([@octomiser](https://x.com/octomiser)). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/cheapest-power-hours/](https://grokbotpages.com/t/cheapest-power-hours/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a wide Grok Bot Page called "Cheapest Power Hours" from a year of half-hourly electricity prices for [your region and tariff, for example London on Octopus Agile], from [start date] to [end date]. For each day, find the cheapest unbroken four-hour run and note when it started. At the top, four numbers with the exact counts: winter days (November to February) whose cheapest 4 hours started overnight, spring and summer days (April to August) whose cheapest 4 hours started late morning to midday, days whose cheapest 4 hours touched 16:00 to 19:00, and negative-price half-hours. Then an hourly bar chart of the average price per clock hour with a month picker, so I can flip between winter and summer. Then a stacked chart of overnight, midday and other start times per month. Then a cost calculator: one 30 kWh load in the cheapest 4 hours against 17:00 to 21:00, per month. Then a short "What to do" list by season with a Copy button on each tip. Use pence per kWh including VAT, label every chart, and say which numbers are measured and which are explanation. Every control must really work on the Page.
  ```

  </details>

- [Ship Velocity](https://ship-velocity-example-jbus.pages.grok.bot/) - An engineering ship velocity dashboard: merged PRs per month with a switch to contributors and PRs per contributor, and before and after performance cards with % change and a frame or launch budget line (example data). Inspired by [Lauren Tan's post on X](https://x.com/poteto/status/2118017093677494706) ([@poteto](https://x.com/poteto)). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/ship-velocity/](https://grokbotpages.com/t/ship-velocity/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Ship Velocity" for [repo or team]. At the top: merged PRs last month, growth since [start month], active contributors, and how many tracked timings got faster. Then a monthly column chart of merged PRs from [start month] to now, with a switch to show contributors and PRs per contributor. Then before and after cards for each performance timing I track ([for example cold launch, relaunch, first paint, typing latency median and p90]): the old value, the new value, the % change, and a dashed budget line (one frame, 16.7 ms, for typing; [my launch budget] for startup). Put any timing that got slower or is over its budget first. Use merged PR counts from GitHub for [repo] and timings from [benchmark source]. Say where each number comes from, and leave a metric out rather than guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Ship Velocity" Page: on the 1st of each month at 09:00, add last month's merged PRs and contributors from GitHub, read the latest benchmark results, update the before and after cards, and keep the layout the same. If a timing got slower or went over its budget, put it first and tell me.
  ```

  </details>

## Infrastructure

Uptime, deploys and cloud costs.

- [Post-Quantum Advice from X](https://post-quantum-readiness-report-example-tfka.pages.grok.bot/) - The most influential post-quantum recommendations on X, ranked by likes, each with a copy prompt that has Grok Bot apply the fix to your own projects. Refreshed daily. By Danny Shmueli ([@dannyshmueli](https://github.com/dannyshmueli)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/post-quantum-readiness-report/](https://grokbotpages.com/t/post-quantum-readiness-report/).
  <details><summary>Prompt</summary>

  ```text
  Find the most influential post-quantum advice on X and build a Grok Bot Page from it.

  Search X for posts since <start date> on post-quantum migration by practitioners, cryptographers, vendor security leads and standards people. Rank them by likes and keep the top 8 to 12. Re-fetch each by post ID and keep only posts that still resolve.

  For each post make a card: author name and @handle, the advice in one or two plain sentences, the current like count, the date in UTC, and a link to the post. Where two experts disagree, fold it into the relevant card in one line.

  Below the cards, write one copy prompt per fix the advice points to. Each prompt must be self-contained, tell Grok Bot to work on the reader's own projects, run read-only checks first, show a plan and ask before changing anything, and name the card or cards it comes from.

  Page order: a short title, a one-line intro and Updated <date>, UTC; the expert cards; the copy prompts; How to make this Page; credits. Use real like counts only and never invent a post. Show every time in UTC. Add no other sections.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Every day at 9:00 UTC, refresh my post-quantum advice Page in place (same Page, not a new one). Re-fetch every post by ID, update the like counts and drop any post that no longer resolves. Search X for new high-engagement post-quantum posts and add one if it ranks in the top 12. Re-rank by likes, keep the copy prompts consistent with the cards, and update the date in Updated <date>, UTC. Message me only if a post was added or dropped; otherwise stay quiet.
  ```

  </details>

## Agent Orchestration

Decisions your bots are waiting on you for.

- [Agent Office](https://agent-office-example-h2a2.pages.grok.bot/) - An office floor of 10 agents making a video series, each desk showing its status and current task with steps, what needs you with Copy reply buttons, a team list with filters, an episode pipeline and an activity feed (example data). Inspired by [Filipe Flores's post on X](https://x.com/ofilipeflores/status/2116360547767644433) ([@ofilipeflores](https://x.com/ofilipeflores)). Based on his Page [Escritório das Frutinhas](https://escritorio-das-frutinhas-fix7.pages.grok.bot/); he shared no prompt, so the prompt is written from the Page. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/agent-office/](https://grokbotpages.com/t/agent-office/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a wide Grok Bot Page called "Agent Office" that shows my team of AI agents as an office, working on my content series [name the series and where it posts, for example a short fruit-character drama on TikTok]. Give each agent a character, a desk on an office floor plan and a role (for example ideas, script, storyboard, voices, editing, captions, thumbnails, scheduling, quality check). At the top, four numbers: agents working, agents that need me, agents free, and episodes in progress. On the floor plan, mark each agent's status with a shape and a word (Exploring, Writing, Creating, Polishing, Thinking, Needs you, Done, Resting) and let me tap a desk to see that agent's current task: the task name, the step it is on out of how many, a timeline of its steps with times, and what it made. Then a Needs you list: each item names the agent, the question in one line, why it needs me, and a Copy reply button with a ready answer; the Page itself never approves or sends anything. Then the episode pipeline from Idea to Script, Storyboard, Voices, Edit, Ready and Posted, with counts per stage and each episode's title, stage and owner. End with an activity feed of what each agent did, newest first, with a filter by agent. Add a status filter with counts and a sort for Needs you first or A to Z. Every control must really work on the Page; no buttons that do nothing. Show only work my agents really did; anything not connected shows as empty instead of a guess. Then create a routine that refreshes the Page every hour while my agents are working.
  ```

  </details>

- [Decisions Console](https://decisions-console-example-cblp.pages.grok.bot/) - Only the decisions your bots wait on you for, ranked by due time, money at stake and age, each with Copy yes and Copy no buttons, plus division goal gauges, a bot roster, a 72-hour stale log and what you cleared today (example data). Inspired by [Jordan Rafealov's post on X](https://x.com/JordanRafealov/status/2116152545274147218) ([@JordanRafealov](https://x.com/JordanRafealov)). By Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/decisions-console/](https://grokbotpages.com/t/decisions-console/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Decisions Console" that shows only what needs me. You are my chief of staff: collect every decision my bots are waiting on me for. At the top, show a goal gauge for each of my divisions or main goals, with the goal, today's number, the target and the date. In the middle, a "Waiting on you" queue ranked by due time, then money at stake, then age. Each item shows the asking bot, the decision in one line, when it is due, how long it has waited and the money at stake, a Details toggle with the reason, and working Copy yes and Copy no buttons that copy a ready reply for that bot, showing Copied after a click and the text to select if the clipboard is blocked. Add a "Mark done" button that only hides the item on the Page, and say so next to it. Add a filter by division and a sort by due time, age or money. On the side, list my bots by division with a status dot (working, waiting on me, idle), a short log of anything waiting over 72 hours, and what I cleared today. At the bottom, show bots working, waiting on me, cleared today and a countdown to the next refresh. Use only real data from my bots and routines. If something is missing, show "unknown" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Decisions Console" Page every hour on weekdays from 8 AM to 7 PM. Each run, ask every bot what decisions it waits on me for, rebuild the queue, gauges and roster with the same layout and copy buttons, move answered decisions to Cleared today, and message me only when a decision is due within an hour or has waited over 72 hours.
  ```

  </details>

- [Bot Crew Office](https://bot-crew-office-example-pw33.pages.grok.bot/) - An office floor of your bot crew: every bot at a desk with a callsign and a state dot, a GO / NO-GO list with Copy GO and Copy NO-GO buttons, an activity feed, a crew list and Now, Day, Dusk and Night lighting (example data). Inspired by [@0xCarnagee's post on X](https://x.com/0xCarnagee/status/2115623287707381874) ([@0xCarnagee](https://x.com/0xCarnagee)). By [@0xCarnagee](https://x.com/0xCarnagee). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-crew-office/](https://grokbotpages.com/t/bot-crew-office/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Bot Crew Office" that shows my bots as a crew in an office. Give each bot a short callsign and draw it as a desk on an office floor plan, with a colored dot for its state: coding, browsing, in terminal, thinking, needs you, error, done or idle, and a legend. Add a Now, Day, Dusk and Night switch that changes the office lighting. Next to the office, a GO / NO-GO list of everything a bot is waiting on me for: the callsign, the question in one line, and working Copy GO and Copy NO-GO buttons that copy the exact message I paste into this chat, showing Copied after a click; if the clipboard is blocked, show the text to select. Add an activity feed of the latest events and a crew list with what each bot is doing now. Use only real data from my bots, routines and recent runs, and say nothing is sent from the Page.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Bot Crew Office" Page every hour from 8 AM to 8 PM. Each run, ask every bot for its state and what it waits on me for, redraw the office and the GO / NO-GO list with the same layout and copy buttons, and drop questions I already answered. Message me only when a bot hits an error.
  ```

  </details>

- [Job Search Bot Team](https://job-search-bot-team-example-zhda.pages.grok.bot/) - A timeline and bot roster for a job search run by a Grok Bot team: KPI strip, waiting-on-you items with Copy reply buttons, a live interactive MapView pinning target company offices and cities by interview stage (Offer, Final Loop, Technical, Applied, Closed) with stage filters and a synced office/role detail card below the map, one-job-per-bot tips, and offer decision cards with Copy yes and Copy decline (example data). Inspired by [Chase's thread on X](https://x.com/CybertruckATX/status/2117436124243308986) ([@CybertruckATX](https://x.com/CybertruckATX)). No prompt was shared, so the prompt is written from the post and tips. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/job-search-bot-team/](https://grokbotpages.com/t/job-search-bot-team/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post and tips)</summary>

  ```text
  Make me a Grok Bot Page called "Job Search Bot Team" that runs my job search with a small Grok Bot team. At the top: days searching, bots in use, interviews booked, and offers on the table. Then a Waiting on you list: each item is a draft reply, application note or decision, with a Copy reply button. I send everything myself; bots only draft. Then a live interactive MapView that pins target company offices and cities by interview stage (Offer, Final Loop, Technical, Applied, Closed), with stage filters and a synced office/role detail card below the map. Then a bot roster with one job per bot (router, career lead, job search, read-only mail, transition, money, portfolio), each with a one-line tip and a Copy tip button. Then a timeline of invented example events, newest first. Then offer decision cards with Copy yes and Copy decline. Use only example data. Label every time in UTC. Credit the X thread that inspired the tips: one router bot, one job per bot, read-only inbox, plan the worst case early, keep watchers quiet, audit your bots.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Job Search Bot Team" Page: every morning at 08:00 UTC, refresh Waiting on you from the bots that drafted overnight, update the KPI strip and the MapView pins, stage filters and office/role detail card, and keep the roster and timeline layout the same. Stay quiet when nothing changed.
  ```

  </details>


## Bot Management

Org charts, roles and hand-offs between your bots.

- [Usage Forecast](https://usage-forecast-example-qugm.pages.grok.bot/) - Saves money and time: your Grok Bot forecasts every day whether this week's usage lasts until the reset, so you trim the routine that burns it before you run out mid-week instead of finding out at 100%. This week as a burn-down to the reset: share of the limit used against the week gone, a projected line to 100% with the day you run out (on track, tight or will run out), what drives the pace by routine and by bot, and 3 savings tips you can switch on to preview the forecast, each with a Copy prompt button. New: a Code Mode section that explains Code Mode routines per @grok (2x faster, 30% fewer tokens, automatic for eligible routines), marks each routine convert to Code Mode or keep as an agent routine, and compares usage before and after converting, with the extra runway before the reset (example data). Inspired by [omer barrr's post on X](https://x.com/BarrrOmer/status/2133269521309872415) ([@BarrrOmer](https://x.com/BarrrOmer)). He built Usage Forecaster, a Grok Bot agent that detects your plan and reset, forecasts weekly usage daily and keeps a weekly dashboard by bot and routine with the top 3 savings tips, and shared it as a free bot template. This example rebuilds the dashboard with invented bots and numbers, in shares of the limit only. His template is a bot, not a prompt, so the prompt is written from the post. Code Mode facts are from two @grok posts on X: [Code Mode makes routines 2x faster with 30% fewer tokens](https://x.com/grok/status/2136915266281898316) (26 Dec 2026, 20:01 UTC) and [Code Mode is automatic for eligible routines](https://x.com/grok/status/2137072764267737539) (27 Dec 2026, 06:27 UTC). The Code Mode verdicts and before vs after figures are example data. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/usage-forecast/](https://grokbotpages.com/t/usage-forecast/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a wide Grok Bot Page called "Usage Forecast" and keep updating this same Page instead of making a new one. Detect my plan and when my usage resets, and show everything as a share of my limit, never credits or money. Top: a ring with the share of this week's limit I have used next to the share of the week that has passed, the reset day and time in UTC with a countdown, and a verdict: on track, tight or will run out, with the day and time I am projected to hit 100%. Then a burn-down chart from the start of the week to the reset with my actual usage so far, an even pace line, the 100% limit line and a projected line at my pace over the last 24 hours. Then what drives it, with a switch between by routine and by bot: each one's share of the limit used so far and its pace now as a share of the limit per day. Then my top 3 savings tips, each with how much of the limit per day it saves, a toggle that redraws the forecast as if I had applied it, and a Copy prompt button for the bot that owns it. Then a short daily forecast log for this week. Then a Code Mode section: what Code Mode routines are, per @grok (2x faster, 30% fewer tokens, automatic for eligible routines, or ask your Bot in chat to upgrade ones that still show the old style), a table of my routines marked convert to Code Mode or keep as an agent routine with one line why, a Copy prompt to audit my routines for Code Mode, and a before vs after comparison of my usage as a share of the limit for the rest of the week, a full week and 4 weeks, with the extra runway before the reset. Show a value as unknown rather than guess, and never change a bot or routine from the Page.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Usage Forecast" Page: every day at 18:00 UTC, check my usage and reset time, redraw the same Page with the new forecast, drivers, top 3 savings tips and the Code Mode table and comparison, and add one line to the forecast log. Message me one line only when the forecast turns to will run out, or when I am projected to hit 100% within 48 hours. Change only the Page; never change a bot or routine yourself.
  ```

  </details>

- [Bot Health Score](https://bot-health-score-example-dbh5.pages.grok.bot/) - Saves time: your Grok Bot colors each of your bots green, yellow or red from how you reacted in chat, so you see which bot is costing you fixes instead of rereading every chat. A board of eight bots with score, corrections, repeat asks, tasks done by hand and thanks, a why line quoting your own messages, a four week trend, the scoring rule with its thresholds and copy buttons for your next step, where red only flags (example data). Inspired by [Carolina Dill's post on X](https://x.com/CarolinaDill/status/2128937768579400168) ([@CarolinaDill](https://x.com/CarolinaDill)). She keeps a health score for each of her bots, set by a checking Grok Bot from how she reacts in recent chats, never from what a bot says about itself. This example rebuilds the idea with made-up bots and invented chats. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-health-score/](https://grokbotpages.com/t/bot-health-score/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Bot Health Score" and keep updating this same Page instead of making a new one. Color each of my Grok Bots green, yellow or red from how I react in its chats, never from what the bot says about itself. Red only flags: nothing is paused, edited or messaged until I pick an action.

  For each of my Grok Bots, read only MY messages from the last 7 days in that bot's chats, plus the reply each of my messages answers, and count four things: corrections (I fix or reject what it did, like "no, I said..."), repeat asks (I ask for the same thing again within 3 days), tasks I did by hand (I say I did it myself or will just do it), and thanks or approvals. Set each bot's color from those counts only. Score = (corrections + repeat asks + tasks by hand - thanks and approvals / 4) / my messages x 10, never below 0, rounded to one decimal. Green under 1.0, yellow from 1.0 to 2.4, red 2.5 or more, and "Not scored" if I sent fewer than 10 messages. The score comes from my reactions, not the bot's own report: never use what a bot says about itself, such as its status reports, summaries or claims of success. Page: a headline naming the red bots, counts of red, yellow, green and not scored, then a board with one row per bot, worst first (name, role, color word, score, my four counts, last 4 weeks, change vs last week) with a color filter, then a detail view for the selected bot with a one-line why that quotes up to 3 of my own messages, the four counts as bars and Copy buttons for my choices ("Show me the corrections for [bot]", "Show me the repeat asks for [bot]", "Suggest a fix to [bot]'s instructions", "Rescore [bot] now"), then the 4 week trend and the scoring rule in plain words with its thresholds. Red only flags a bot: neither the Page nor you ever pause, edit, retrain or message a bot, routine or instruction, and nothing changes until I pick an action in chat. If a bot has too few chats, show Not scored instead of guessing. Keep this Page private because it quotes my messages.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Bot Health Score" Page: every Monday at 08:00, rescore every bot with the same rule from only my own messages in the last 7 days, never what a bot says about itself, and rebuild the same Page, keeping the 4 week trend. Message me one line only when a bot turns red or has been yellow or red for 3 weeks in a row. Red only flags: never pause, edit, retrain or message any bot, routine or instruction. Change only the Page.
  ```

  </details>

- [Bot Team Usage](https://bot-team-usage-example-43kl.pages.grok.bot/) - Where a 7-bot team's usage goes: share by bot, by week and routines against chat, with period and activity switches and Copy prompt tips to cut waste (example data). Inspired by [Darryl Kay's post on X](https://x.com/SrCaptainThrawn/status/2117049279374065823) ([@SrCaptainThrawn](https://x.com/SrCaptainThrawn)). He shared a screenshot, not a prompt, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-team-usage/](https://grokbotpages.com/t/bot-team-usage/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a wide Grok Bot Page called "Bot team usage" from my Grok Bot usage report. Show shares of my total usage, never invented totals. At the top, four numbers: how many bots I have, the share used by my busiest bot, the share that came from routines against chat, and how this week compares with my busiest week. Then a By bot chart: one bar per bot with its share of usage, biggest first, and a one-line note on why the top bot uses the most (for example a chief of staff that routes everything). Then a By week chart for the last 4 weeks, with my busiest and lightest week labeled and what happened that week if you know it. Then routines against chat for each bot, and a list of my routines with their share, so I can see which ones barely register. Add a period switch (last 7 days, last 30 days) and an activity switch (All, Chat, Routines) that update every number, chart and list. End with up to 3 suggestions, each with a Copy prompt button I can paste to the right bot; the Page never changes a bot or routine itself. Every control must really work on the Page; no buttons that do nothing. Anything the report does not show stays empty instead of a guess. Then create a routine that rebuilds the Page every Monday at 9:00 AM.
  ```

  </details>

- [Bot Org Chart](https://bot-org-chart-example-ujfc.pages.grok.bot/) - A blueprint org chart of your bots: you at the top, Grok Bot as the chief of staff, the specialists it delegates to with status dots and dashed hand-offs, clickable bot cards with routines, and what waits on you with Copy yes and Copy no buttons (example data). By Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-org-chart/](https://grokbotpages.com/t/bot-org-chart/).
  <details><summary>Prompt</summary>

  ```text
  Make me a wide Grok Bot Page called "Bot Org Chart" that shows how my bots are organized. Put me at the top. Under me put my main Grok Bot, labeled "Chief of staff": it is the bot I talk to, and it delegates work to my specialist bots. Draw an arrow from it to each specialist. Draw a dashed line between two bots only where one really hands work to the other, and list those hand-offs under the chart. Give each bot a simple blob avatar with two eyes, a one-line role, its routines with their schedule, and its status (working, idle or waiting on me). Clicking a bot in the chart highlights its card. For every bot that waits on me, add a "Waiting on you" row with the question and working Copy yes and Copy no buttons that copy a ready reply for that bot, showing Copied after a click and the text to select if the clipboard is blocked. Fill it from my real bots, their descriptions and their routines, and don't invent anything.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Bot Org Chart" Page every day at 8:00 AM. Each run, read my bots, their descriptions, routines and statuses, ask which ones wait on me, and rebuild the chart, the hand-offs, the bot cards and the Waiting on you rows with the same layout and copy buttons. Only message me if a bot was added or removed.
  ```

  </details>

- [Agent Status Board](https://agent-status-board-example-aeo2.pages.grok.bot/) - A ward board of every bot: a census band that filters by state, one row per bot with what it needs from you and copy buttons for the reply, what it is doing, a Show backlog switch and who used the most of the plan (example data). Inspired by [Ashni's post on X](https://x.com/ashnichrist/status/2112998428456194373) ([@ashnichrist](https://x.com/ashnichrist)). By Ashni ([@ashnichrist](https://x.com/ashnichrist)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/agent-status-board/](https://grokbotpages.com/t/agent-status-board/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Agent Status Board" that reads like a ward board for my bots. At the top, a census bar: one strip split by state (Needs you, Blocked, Busy, Idle) with a count each, and tabs with the same counts that filter the board. Then one row per bot, bots that need me first: name and role, a state plate, a "Needs from you" note when it waits on me, what it is doing now, last active, and its backlog behind a "Show backlog" switch. Every row that needs me gets working copy buttons (Copy yes and Copy no, or one short ready reply) that copy a message I paste into this chat, and shows Copied after a click; if the clipboard is blocked, show the text to select. Below, show which bots used the most of my plan this week, from my plan usage summary. Use only real data from my bots, routines and recent runs, show "unknown" instead of guessing, and say the controls only change the view.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Agent Status Board" Page every hour from 8 AM to 8 PM. Each run, ask every bot for its state, what it needs from me, what it is doing and its backlog, read my plan usage summary, rebuild the board with the same layout and copy buttons, and drop items I already answered. Message me only when a bot turns Blocked.
  ```

  </details>

- [Bot Fleet Ops](https://bot-fleet-ops-example-udcj.pages.grok.bot/) - A morning fuel check for the bot fleet: a burn-down of the weekly plan with a projection to the reset, three fixes with Preview switches that move the projection and copy buttons to approve them, and a red, yellow or green light per bot (example data). Inspired by [Brian Roemmele's Mission Control post on X](https://x.com/BrianRoemmele/status/2111201533971103942) ([@BrianRoemmele](https://x.com/BrianRoemmele)). By Brian Roemmele ([@BrianRoemmele](https://x.com/BrianRoemmele)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-fleet-ops/](https://grokbotpages.com/t/bot-fleet-ops/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Bot Fleet Ops" that tells me each morning whether my bots will run out of plan before it resets. Read my plan usage summary and every bot's routines and recent runs. Lead with a burn-down chart of plan left by day, the actual line up to now and a dashed projection to the reset, and say plainly on which day it runs out. Then list your recommendations (pause, merge or tighten something), each with what it saves per day, a "Preview" switch that redraws the projection as if I did it, and working copy buttons (Copy yes and Copy no) that copy a message I paste into this chat, showing Copied after a click; if the clipboard is blocked, show the text to select. Below, a fleet table with a red, yellow or green light per bot, its share of the week and one line on why. Use only real data, show "unknown" instead of guessing, and say the switches only change the view.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Bot Fleet Ops" Page every morning at 7 AM. Each run, read my plan usage summary and every bot's recent runs, redraw the burn-down and projection, rebuild the recommendations with their copy buttons and the fleet lights, and keep the layout. Message me only if the projection says the plan runs out before it resets.
  ```

  </details>

- [Bot Tune-up Report](https://bot-tune-up-report-example-wls2.pages.grok.bot/) - A weekly work order for your bots: what is failing, what wastes plan and what to tidy, each repair with its fix and copy buttons, a Copy all fixes button, a severity filter and an impact versus effort map (example data). Inspired by [Brian Roemmele's Optimizer post on X](https://x.com/BrianRoemmele/status/2112337968820334676) ([@BrianRoemmele](https://x.com/BrianRoemmele)). By Brian Roemmele ([@BrianRoemmele](https://x.com/BrianRoemmele)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/bot-tune-up-report/](https://grokbotpages.com/t/bot-tune-up-report/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Bot Tune-up Report" that reads like a mechanic's work order for my bots. Inspect every bot: chat length, failing logins or connectors, empty or duplicate bots, routines that do the same job, and what each one costs from my plan usage summary. Put an inspection header on top (when, how many bots, total issues), then one repair line per issue, worst first: the bot, what is wrong, the fix, impact and effort, with a filter by severity. Every repair line gets working copy buttons (Copy yes and Copy no) that copy a message I paste into this chat, plus one "Copy all fixes" button at the end, and each shows Copied after a click; if the clipboard is blocked, show the text to select. Add an impact versus effort chart of the repairs. Use only real data, show "unknown" instead of guessing, and fix nothing until I send the message.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that reruns my "Bot Tune-up Report" every Sunday at 6 PM. Each run, inspect every bot again, rebuild the work order with the same layout and copy buttons, mark repairs I already approved as done, and message me only if a bot is failing.
  ```

  </details>

- [Weekly Usage Audit](https://weekly-usage-audit-example-7eoy.pages.grok.bot/) - Last week's usage itemized like a bill: each bot's share with a verdict (earns it, trim or cut), copy buttons for the trims, a Show the math switch, a bot by day heatmap and the runs that repeat (example data). Inspired by [Brian Roemmele's usage audit post on X](https://x.com/BrianRoemmele/status/2112249592133935133) ([@BrianRoemmele](https://x.com/BrianRoemmele)). By Brian Roemmele ([@BrianRoemmele](https://x.com/BrianRoemmele)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/weekly-usage-audit/](https://grokbotpages.com/t/weekly-usage-audit/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Weekly Usage Audit" from the usage export I upload here, laid out like a utility bill. On top, the statement period and the share of my weekly plan used. Then one line per bot, biggest first: runs, average run size and share of the week, with a "Show the math" switch that reveals how each share was worked out, and a verdict on whether the bot earns its keep. Every line with a Cut or Trim verdict gets working copy buttons (Copy yes and Copy no) that copy a message I paste into this chat, and shows Copied after a click; if the clipboard is blocked, show the text to select. Add a heatmap of usage by bot and day, and a list of runs that repeat with the same input. Use only the export and my bots' routines, show "unknown" instead of guessing, and change nothing until I send the message.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that every Monday at 9 AM asks me for last week's usage export, then rebuilds my "Weekly Usage Audit" Page from it with the same layout, verdicts and copy buttons. Message me only if one bot used more than a quarter of the week.
  ```

  </details>

- [My Bots Dashboard](https://bots-dashboard-example-ctaz.pages.grok.bot/) - A plain one-page overview of every bot with a section switcher: what needs you with copy buttons for each answer, the bots at a glance and by area, today's routines and usage (example data). Inspired by [Emily Nguyen's post on X](https://x.com/emilyntech/status/2113117549890273584) ([@emilyntech](https://x.com/emilyntech)). By Emily Nguyen ([@emilyntech](https://x.com/emilyntech)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/my-bots-dashboard/](https://grokbotpages.com/t/my-bots-dashboard/).
  <details><summary>Prompt</summary>

  ```text
  Build me a plain, white Grok Bot Page called "My Bots Dashboard" with a switcher at the top for: All, Needs you, At a glance, Bots by area, Today's routines and Usage. Needs you: a line like "3 open, 1 blocked", then each item marked "your call", "blocked" (for example a connection that expired) or "review" for a possible duplicate bot, with the bot, one line on what to do and working copy buttons (Copy yes and Copy no, or one short ready reply) that copy a message I paste into this chat and show Copied after a click; if the clipboard is blocked, show the text to select. At a glance: one sentence with the number of bots, routines, routines that failed today and possible duplicates. Bots by area: a map of areas like Home, Money, Work and Health sized by how many bots each has, with the bots in each. Today's routines: each routine with its time, bot and whether it worked, failed or runs later, and flag routines that overlap. Usage: how much of my weekly plan is used, when it resets and which bots used the most, from my plan usage summary. Keep it calm: one green accent, no decoration. Use only real data and show "unknown" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "My Bots Dashboard" Page every morning at 8 AM and again at 2 PM. Each run, rebuild every section from my bots, routines and plan usage summary with the same layout and copy buttons, and drop items I already answered. Message me only if a routine failed.
  ```

  </details>

- [Routine Run Board](https://routine-run-board-example-e6f6.pages.grok.bot/) - Every routine on one timetable: schedule, last run, result and a strip of its last 20 runs, approvals with copy buttons, and filters by result and bot (example data). Inspired by [Vikrant Shukla's post on X](https://x.com/vikrantshukla/status/2113158413186187736) ([@vikrantshukla](https://x.com/vikrantshukla)). By Vikrant Shukla ([@vikrantshukla](https://x.com/vikrantshukla)). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/routine-run-board/](https://grokbotpages.com/t/routine-run-board/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Routine Run Board" that reads like a railway timetable for every routine across all my bots. On top, one line with counts: routines, worked, failed and waiting on me. Then a "Waiting on your approval" list with what each routine needs from me, the bot and when it asked, and working copy buttons (Copy yes and Copy no, or one short ready reply) that copy a message I paste into this chat and show Copied after a click; if the clipboard is blocked, show the text to select. Then the timetable: routine, bot, schedule, last run, result (worked, failed, waiting or skipped), a strip of its last 20 runs as small squares, and a note such as why it failed, with a filter by result with counts and a filter by bot. The app keeps the 20 most recent run records per routine, so also append each morning's results to a run log file and read it for anything older. Use only real data and show "unknown" instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine that refreshes my "Routine Run Board" Page every morning at 7:30, before I start. Each run, read every routine's recent runs, append them to the run log file, rebuild the timetable and the approval list with the same layout and copy buttons, and drop approvals I already gave. Message me only if a routine failed twice in a row.
  ```

  </details>

- [Jarvis HUD](https://jarvis-hud-example-ioid.pages.grok.bot/) - A heads-up display for every bot you run: a Systems panel with status lights and last action, a Waiting on you queue with Approve, Later and Copy on each item, a morning brief with the one thing to do first, and a Focus mode (example data). Inspired by [Julian Goldie's post on X](https://x.com/JulianGoldieSEO/status/2117118176148480310) ([@JulianGoldieSEO](https://x.com/JulianGoldieSEO)). Original thread: [Julian Goldie's Grok Jarvis post](https://x.com/JulianGoldieSEO/status/2116854011827806310). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/jarvis-hud/](https://grokbotpages.com/t/jarvis-hud/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Build me a full-width Grok Bot Page called "Jarvis" that works as a heads-up display for all my Grok Bots. Dark screen, a glowing core in the middle that pulses, thin panel outlines. Panels: Systems (every bot I run, a status light, the last thing it did and when, and a count of active bots), Waiting on you (every decision that needs my yes, each with Approve and Later buttons that only tick it off on this screen and send nothing, plus a Copy button that copies the item), Morning brief (what every bot did since yesterday, what is waiting on me, and the one thing to do first), and Quick commands (Morning brief, Status, What's waiting, Focus mode). Focus mode dims the panels and stops the motion. Respect reduced motion. Keep the personality calm, short, precise, a little dry, and call me by my name. Every control must really work on the Page; nothing is sent from it.
  ```

  </details>

## Payments and Finance

Spending, budgets, crypto and legal.

- [Trader Social Sentiment Tracker (example)](https://trader-social-sentiment-tracker-example-ko5t.pages.grok.bot/) - Follow each watchlist ticker's social sentiment over 30 days, with daily refreshes, mention spikes, and sentiment compared with price (example data, not financial advice). Inspired by [Stoic Trader's post on X](https://x.com/StoicTA/status/2137978024519950590) ([@StoicTA](https://x.com/StoicTA)). The prompts are written for this example and are not quoted from his post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/trader-social-sentiment-tracker-example/](https://grokbotpages.com/t/trader-social-sentiment-tracker-example/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages, inspired by the post)</summary>

  ```text
  Build a Grok Bot Page called "Trader Social Sentiment Tracker" for my X watchlist. Classify posts as bullish, bearish, or neutral and keep 30 days of daily bullish share, mentions, and closing prices. Show one sortable watchlist with a 30-day sentiment heatmap, 1-day and 7-day changes, and mentions versus the 7-day average. For the selected ticker, show 7, 14, or 30 days of sentiment against price, mentions with spikes at 1.8x or more, two opposing posts, and expandable daily readings. Use UTC and mark it as research, not financial advice.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Every day at 06:00 UTC, classify the latest posts on X for each ticker on my "Trader Social Sentiment Tracker" Page. Append bullish share, mentions, and closing price to each ticker, keep 30 days, update the same Page and its posts, and stamp the refresh time in UTC. Do not post, reply, or trade.
  ```

  </details>

- [Macro & DeFi Yield Board](https://macro-and-defi-yield-board-example-vrre.pages.grok.bot/) - Saves time and helps spot yield shifts: your Grok Bot puts Bitcoin, stocks, gold, silver and the dollar next to ranked DeFi yields on one morning board, so you see what moved and where yields rose or fell without opening five charts and dashboards. A read-only cross-asset snapshot: headline figures for BTC, the S&P 500, gold and DXY plus the best stablecoin yields and the biggest weekly yield rise, a macro table with 1-day and 7-day moves and an asset-class filter, a 6-month Bitcoin chart with its 14 EMA, 50 EMA and 200 SMA, a ranked yield table for stablecoin, Ether, Bitcoin and Solana pools (protocol, APY, 7-day change, risk tier, pool, chain, TVL) with asset chips, a risk tier filter, search and sort, and a bar chart comparing the top yields (example data, not financial advice). Inspired by [Tyberious Gray's post on X](https://x.com/Tyberious_Gray/status/2133901417421078957) ([@Tyberious_Gray](https://x.com/Tyberious_Gray)). He shared a Friday market brief as a Grok Bot Page, [The Giveback](https://giveback-x6a3.pages.grok.bot/), with a Bitcoin chart, markets, DeFi yields, metals and DXY. This example uses the same mix of markets with invented numbers, and stays strictly read-only: nothing trades, connects a wallet or moves funds. He did not share a prompt, so the prompt is written for this example. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/macro-and-defi-yield-board/](https://grokbotpages.com/t/macro-and-defi-yield-board/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages, inspired by the post)</summary>

  ```text
  Make me a Grok Bot Page called "Macro & DeFi Yield Board" and keep updating this same Page instead of making a new one. It is strictly read-only: put no buttons on it that trade, connect a wallet, deposit or move funds. Each morning, collect Bitcoin and Ether prices, the S&P 500, Nasdaq 100 and Dow Jones, gold, silver and the US Dollar Index (DXY), with each one's 1-day and 1-week move, plus the last 6 months of Bitcoin daily closes with its 14 EMA, 50 EMA and 200 SMA. Also collect the current DeFi yields for stablecoins (USDC, USDT, DAI, USDS) and major assets (ETH, BTC, SOL staking and lending): protocol, pool, chain, APY, 7-day APY change, TVL and a risk tier (Low, Medium, High). Lay it out as a morning board: headline figures for BTC, the S&P 500, gold and DXY; a macro table with daily and weekly moves and an asset-class filter; the Bitcoin chart with its moving averages; a ranked, searchable, sortable yield table with filter chips for Stablecoins, Ether, Bitcoin and Solana; and a chart comparing the top yields. Add a short "what moved" note in plain words. Label the snapshot time in UTC, cite each data source, and add "Example data, not financial advice" if the data is sample data. If a source fails, keep the last snapshot and say so at the top. Use [my preferred data sources] if I name any.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Macro & DeFi Yield Board" Page: every morning at 07:00 UTC, refresh the macro benchmarks (BTC, ETH, S&P 500, Nasdaq 100, Dow, gold, silver, DXY) with their daily and weekly moves, the Bitcoin chart and moving averages, and the DeFi yield table, then rebuild the same Page. Message me one line only when a stablecoin yield moves by more than [1] percentage point in a week or Bitcoin moves more than [5]% in a day. Read-only: never trade, connect a wallet or move funds.
  ```

  </details>

- [Picks Record](https://picks-record-example-gwqn.pages.grok.bot/) - Makes money: your Grok Bot logs every pick you post before game time and grades it after, so followers see a record they can trust and you see which bet types actually win units before you post the next one. A public track record ledger: singles record, win rate, units up or down and ROI by sport, ROI by bet type, the current ladder, parlays with legs hit, the current streak, a cumulative units line with a break even mark, and a dated pick log with Win, Loss, Push and Pending chips and filters for sport, result and bet type (example data). Inspired by [TigerBloodBets's post on X](https://x.com/TigerBloodBets/status/2133207221588947446) ([@TigerBloodBets](https://x.com/TigerBloodBets)). He posts NBA and NFL player props before game time and keeps every one on a public Grok Bot Page, wins and losses. This example rebuilds his layout with invented players and picks, in units only. Record example, not betting advice. No prompt was shared, so the prompt is written from his post and Page. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/picks-record/](https://grokbotpages.com/t/picks-record/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a public Grok Bot Page called "Picks Record" and keep updating this same Page instead of making a new one. It is the running record of every pick I post on X, posted before game time and graded after, wins and losses. Read my posts from [my X account] since [start date]: every single player prop, parlay and ladder step, with sport, player, line, over or under, odds and the post link. Grade each one from the final box score as Win, Loss, Push (stake back) or Pending. Use flat stakes of 1 unit per single and [0.1 unit] per parlay, and show money only in units. Top: one sentence with my singles record, units up or down, current streak and how many are pending. Then singles by sport (record, win %, units, ROI, pending), ROI by bet type (points, rebounds, assists, threes, combos, receiving, rushing and passing yards, kicking), my current ladder step by step, parlays with legs hit, an overall table that keeps singles, ladders and parlays separate, a line of cumulative singles units with a break even mark, and a pick log newest first with Win, Loss, Push and Pending chips, a View post link and filters for sport, result and bet type. Show times in UTC. Never invent a result: leave a pick Pending until the box score is final. End with "Not betting advice." Never place a bet or post for me.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Picks Record" Page: every day at 08:00 UTC, and again 30 minutes after the last game of the night ends, read my new posts on X, add every new pick as Pending, grade finished games from the final box scores, and rebuild the same Page with the new record, units, ROI, streak and chart. Message me one line only when a pick could not be graded or a post looks like a pick but has no line or odds. Change only the Page; never place a bet or post anything.
  ```

  </details>

- [Card Spending](https://card-spending-sep-to-nov-22-6rkf.pages.grok.bot/) - Your Grok Bot reads your card statements and shows, in percentages, where the money goes, what jumped, which subscriptions you can cut and which charges to refund, so you stop paying for things you forgot. A headline share of monthly spend you can cut, flag cards for an insurance increase, a possible duplicate charge and annual renewals, each month's share of spend, category bars you can switch by period, jump flags with the rule shown, a cut list, a recurring charges table you can filter and sort, and what you kept or already cancelled, with a prompt to copy for every next step: rescan, dig into a category, ask for a refund, cancel a subscription or write to the insurer. Built from real card data, anonymized to percentages with generic merchant names. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/card-spending/](https://grokbotpages.com/t/card-spending/).
  <details><summary>Prompt</summary>

  ```text
  Make me a Grok Bot Page called "Card Spending" and keep updating this same Page instead of making a new one. Read my credit card charges from [my card statements or exports] for [the last three months]. Show everything as percentages, not money amounts: each month's share of spend and the change, category shares with a switch between periods, and the categories that jumped against the same days last month, with the rule you used. List every recurring charge and subscription with its cadence and share of monthly spend, and mark which to review. At the top show the share of monthly spend I could cut, then flag cards for any price increase, any possible duplicate charge and upcoming annual renewals. Give every flag and cut a prompt I can copy to dig in, ask for a refund, cancel the subscription or write to the company. Keep personal merchants generic and never show card numbers, account IDs or names. This is read-only: never cancel, dispute or pay anything without asking me.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Card Spending" Page: every Monday at 08:00, read my new card charges, update the same Page and mark what changed since last week. Message me one line only when a category jumps, a new subscription appears, a price goes up or a charge looks duplicated. Otherwise change only the Page.
  ```

  </details>

- [Christmas Gift List](https://christmas-gift-list-example-3xed.pages.grok.bot/) - Your Grok Bot keeps every gift inside its person's budget and catches price drops on the gifts you saved, so you pay less for the same Christmas list. Every person's budget bar, top pick and status, the days left to Christmas, two or three ideas per person with price, store, rating and why it fits, and a price drops list for saved gifts with buy it or keep watching answers to copy (example data). Inspired by [TimDOES's post on X](https://x.com/TimDOES/status/2122905716000485722) ([@TimDOES](https://x.com/TimDOES)). TimDOES's free Elfie: The Christmas Helper bot builds a gift list per person with real, top-rated products and current prices from each person's name, age, interests and budget, and sends daily price drop alerts on saved gifts. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/christmas-gift-list/](https://grokbotpages.com/t/christmas-gift-list/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Christmas Gift List" and keep updating this same Page instead of making a new one. I am shopping for [each person: name, age, what they are into, and my budget for them]. For each person, find two or three gift ideas that fit their age, interests and budget: real, well reviewed products with the current price, the store, the rating and one line on why it fits. At the top show the days left to Christmas, my total budget, what my picks cost, what I have already bought and how much I have saved from price drops. Give every person a card with their budget bar, their top pick and a status: bought, picked or still looking. Keep a price drops list for the gifts I saved: the price when I saved it, the price today and the saving, with buy it or keep watching answers I can copy. Let me filter the ideas by person. Never buy anything, and leave a price out rather than guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Christmas Gift List" Page: every morning at 08:00 until Christmas, recheck the price of every saved gift and every idea, update the days left and the totals on the same Page, and swap out any idea that went out of stock. Message me only when a saved gift drops in price, with the store and the new price. Otherwise change only the Page.
  ```

  </details>

- [Paycheck Planner](https://paycheck-planner-example-lmyd.pages.grok.bot/) - A paycheck planner for hourly and shift workers: wage, regular and overtime hours and take-home percent, an editable list of bills due before the next check, one bar that splits the check into bills and what is left, and calm next moves with Copy scripts when the check falls short (example data). Inspired by [The Come Up's post on X](https://x.com/TheComeupHq_/status/2119855339994529998) ([@TheComeupHq_](https://x.com/TheComeupHq_)). The post shares a public Grok Bot Page, Paycheck Planner, that this example is modelled on. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/paycheck-planner/](https://grokbotpages.com/t/paycheck-planner/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Paycheck Planner" for hourly and shift work. Inputs: hourly wage, regular hours and overtime hours this pay period (overtime at 1.5x), weekly or every two weeks, and my take-home percent after taxes. Then a list of must-pay bills due before my next check that I can edit, add and remove. Show gross pay, take-home, the bills total and what is left, or how short I am, in plain dollars, with one bar that splits the check into each bill and what is left. If I am short, list calm next moves with a Copy button for what to say (for example asking a biller for a few extra days). Everything stays on the Page, nothing is saved. Say it is an estimate, not tax advice.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Paycheck Planner" Page: every other Friday at 07:00, ask me for this check's hours, update the Page with them and the bills due before the next check, and send me one line with what is left or how short I am.
  ```

  </details>

- [Renewals and Due Dates](https://renewals-and-due-dates-example-yk36.pages.grok.bot/) - Household contracts and subscriptions in one place: a Needs you list for renewals in the next 14 days, missed dates and missing dates with a Copy button for each supplier note, a 12-month renewal timeline, monthly spend split into regular and renewals, and category filters (example data). Inspired by [William Kwan's post on X](https://x.com/williamkwanco/status/2119007766241329521) ([@williamkwanco](https://x.com/williamkwanco)). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/renewals-and-due-dates/](https://grokbotpages.com/t/renewals-and-due-dates/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Renewals and Due Dates" from my household contracts list [paste it, or tell me where it lives, for example a Notion table]. For each contract: name, supplier, start date, end or renewal date, cost and how often, autopay yes or no. At the top, a "Needs you" list: anything renewing in the next 14 days, anything past its date, and anything with no date yet, each with a Copy button for a short note to the supplier (cancel, renegotiate or ask for the date). Then a 12-month timeline with each renewal as a marker, and a bar chart of what goes out each month split into regular and renewals. Let me filter by category. Use only what is in my list; mark missing dates as missing, do not guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Renewals and Due Dates" Page: every Monday at 08:00, re-read my contracts list, rebuild the Page, and message me only if something renews within 7 days, a date has passed, or a new contract has no date. Otherwise stay quiet.
  ```

  </details>

## Sales

Pipelines and CRM views.

- [Client Tracking Dashboard](https://client-tracking-dashboard-example-hsmd.pages.grok.bot/) - Makes money and saves time: your Grok Bot reads Instantly and Clay and puts every client's pipeline on one Page, so you catch the client whose replies are falling before they do, instead of logging into each workspace. An agency's one-glance view of every client's cold email: range tabs, tiles for clients, campaigns, leads contacted, human replies, reply rate, opportunities, interested and bounce, a per-client table that flags high bounce and falling replies, a weekly reply-rate chart, Clay campaign builds by status and a Needs you list with notes to copy (example data). Inspired by [Josh Whitfield's post on X](https://x.com/joshwhitfieldai/status/2126385519697506535) ([@joshwhitfieldai](https://x.com/joshwhitfieldai)). He asked his Grok Bot for a dashboard that tracks his agency's Clay builds through the CLI and every client's Instantly campaign results. This example rebuilds that view with invented clients and numbers. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/client-tracking-dashboard/](https://grokbotpages.com/t/client-tracking-dashboard/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Client Tracking Dashboard" and keep updating this same Page instead of making a new one. Connect to my [Instantly] workspace and my [Clay] builds through the CLI, and give me one view of every client my agency runs cold email for. Top: range tabs for Today, This week, This month and All time that only change what is shown, a "data as of" line, and tiles for clients, active campaigns, unique leads contacted, human replies, reply rate, opportunities, interested and bounce rate. Then: a table with one row per client (campaigns, contacted, reply rate, interested, meetings, bounce rate) that flags any client with bounce over 3% or a reply rate down more than 25% on the previous period, with a filter for flagged clients only; a weekly reply-rate chart for the agency with one client at a time on top; my Clay campaign builds grouped as In progress, Ready to launch and Blocked, with what each blocked build is waiting on; and a Needs you list with a note I can copy for each item. This Page is read-only: never launch, pause or edit a campaign or a Clay table, and leave a number out rather than guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Client Tracking Dashboard" Page: every weekday at 08:00, pull the latest numbers from [Instantly] and the build status from [Clay], update the same Page and mark what changed since yesterday. Message me one line only when a client crosses 3% bounce, a client's reply rate drops more than 25% week on week, or a Clay build has been blocked for 2 days. Otherwise change only the Page.
  ```

  </details>

- [Dealership Daily](https://dealership-daily-example-sp7b.pages.grok.bot/) - Your Grok Bot reads what your inventory, lender, CRM and rental bots report and puts the day on one Page, so you move the aging units and chase the unfunded deals before they cost you. A commander bot's morning dashboard for a small used-car dealership with a few rentals: units on the lot, aged units, deals funded and pending at lenders, follow-ups due, an inventory aging chart with the aged units and their floorplan cost, a lender pipeline with what each pending deal still needs, CRM follow-ups with a text to copy, rental occupancy and contractor jobs, and a Decide today list with notes to copy (example data). Inspired by [CyberNavigator's post on X](https://x.com/SpcxFund/status/2124575124368318774) ([@SpcxFund](https://x.com/SpcxFund)). He runs his dealership, rentals and personal ops with a team of 8 bots that he says save him about 4 hours a day; a commander bot builds his daily dashboard from what the others report. This example rebuilds that dashboard from the post with an invented dealership, leaving out the trade-ideas feed. No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/dealership-daily/](https://grokbotpages.com/t/dealership-daily/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Dealership Daily" and keep updating this same Page instead of making a new one. You are my commander bot: read what my other bots report [inventory, lenders, CRM, email labels, internal data, rental manager] and build one daily dashboard. Top: units on the lot, units aged 60+ days, deals funded vs pending at lenders with dollar totals, and follow-ups due today. Then: an inventory aging chart by age bucket with a filter for cars, trucks and SUVs, and the aged units with days on lot, price and floorplan interest paid so far; a lender pipeline from submitted to funded, with every pending deal, days waiting and what the lender still needs; CRM follow-ups due today with a text I can copy for each, plus overdue follow-ups by salesperson; my rental properties with occupancy, rent collected and open contractor jobs; and a Decide today list of 3 to 5 calls only I can make, each with a note I can copy. Round money to the nearest $100. This Page is read-only: never text a customer, contact a lender, change a price or book a contractor, and leave a number out rather than guess.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Dealership Daily" Page: every day at 07:00, collect the latest reports from my inventory, lender, CRM, email and rental bots, rebuild the same Page and mark what changed since yesterday. Message me one line only when a unit crosses 90 days on the lot, a deal has waited 5 or more days at a lender, or a rental job goes over its quote. Otherwise change only the Page.
  ```

  </details>

- [Revenue, last week](https://revenue-last-week-example-4v3c.pages.grok.bot/) - Booked revenue against plan by segment for last week, with the deals that slipped and why (example data). Inspired by [@maestrooth's post](https://x.com/maestrooth/status/2116619589140578691). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/revenue-last-week/](https://grokbotpages.com/t/revenue-last-week/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Revenue, last week" from my CRM or billing system and my sales plan. At the top, four numbers: booked last week, the plan for the week, the difference against plan in percent, and how many deals slipped, then a one-line takeaway of what carried the week and what slipped. Add a segment switch (All, Enterprise, Mid-market, SMB) that updates every number, the chart and the list. Then a weekly booked vs. plan chart for the last 7 weeks with a Show plan toggle and a hover or tap readout. Then the deals that slipped out of last week: account, segment, amount, owner, the new close week and a Why toggle, with a sort by largest first or soonest new date. Every control must really work on the Page; no buttons that do nothing. Anything not connected shows as empty instead of a guess. Then create a routine that rebuilds the Page every Monday at 8:00 AM.
  ```

  </details>

- [Q4 Forecast & Pipeline](https://q4-forecast-and-pipeline-example-xahm.pages.grok.bot/) - Q4 commit against target, the pace needed to close the gap, and every deal stuck for 14 days or more (example data). Inspired by [@maestrooth's post](https://x.com/maestrooth/status/2116619589140578691). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/q4-forecast-and-pipeline/](https://grokbotpages.com/t/q4-forecast-and-pipeline/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Q4 Forecast & Pipeline" from my CRM. At the top, four numbers: the Q4 target, what is committed, the open pipeline, and how many deals have had no stage change or logged activity for 14 days or more, then a one-line takeaway with the percent of target committed and the weeks left. Then a week-by-week chart of committed revenue against the target line for the 13 weeks of the quarter, with a Show needed pace toggle that draws the pace needed to reach target and a hover or tap readout. Then the deals to watch: name, amount, stage, owner, close date and days since the last change, with a NEW tag on deals added this week and a stuck flag on every deal at 14 days or more. Add a stage filter with counts, a Stuck 14+ days only toggle, a sort by largest or longest without a change, and a Details toggle per deal. The stuck count at the top must match the flagged deals in the list. Every control must really work on the Page; no buttons that do nothing. Anything not connected shows as empty instead of a guess. Then create a routine that refreshes the Page every hour during work hours so it stays live.
  ```

  </details>

## Marketing

Campaigns and growth reports.

- [X Complaint Spike Tracker](https://x-complaint-spike-tracker-example-6xip.pages.grok.bot/) - Daily X complaint volume for a product on one Page: 7-day vs prior-week delta, peak-day callout, stacked category daily chart with dashed baseline and Week (7d) / Month (30d) toggle, 30-day mention-share line chart with rollout annotations, category donut, calendar heatmap, and a searchable, sortable top recurring complaints table (example data). Inspired by [Mr. K's post on X](https://x.com/MrRobK82/status/2134337780910100855) ([@MrRobK82](https://x.com/MrRobK82)) and his [live tracker](https://grokbot-limit-complaints.vercel.app/). Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/x-complaint-spike-tracker/](https://grokbotpages.com/t/x-complaint-spike-tracker/).
  <details><summary>Prompt</summary>

  ```text
  Make me a Grok Bot Page called "X Complaint Spike Tracker" and keep updating this same Page instead of making a new one. It is strictly read-only: put no buttons on it that reply, post, mute or change any account. Track public X posts complaining about [my product or brand] across [complaint keywords, such as usage limits, billing, outages and latency] over the last 30 UTC calendar days. Show: a snapshot line in UTC; 4 headline figures (7-day complaints vs prior 7d, peak day and multiple over baseline, 7d share of all X mentions, top recurring category); a warning Callout summarizing what spiked; a stacked daily complaints chart by category with a dashed baseline reference line, Week (7d) and Month (30d) toggle, and Stacked vs Total switch; a side-by-side 30-day mention-share line chart (with rollout and peak annotations plus dashed baseline) and category donut; a 30-day calendar heatmap alongside weekly mention-share bars and a daily breakdown table; and a searchable, filterable, sortable table of top recurring complaint posts (category chips, severity filter, sort by total engagement, likes, views or most recent). Label the snapshot in UTC and add "Example data" if sample numbers are used. If X search is rate-limited, keep the last snapshot and note it at the top.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "X Complaint Spike Tracker" Page: every morning at 08:00 UTC, scan public X posts from the last 24 hours complaining about [my product or brand] across [complaint keywords], update the 30-day daily totals, mention share, category mix and top recurring complaints table, and refresh the same Page in place (on a private Page, update just the Page's data slots with SetPageData so the layout stays intact). Message me one line only when daily complaints exceed [2x] the 30-day baseline or a single complaint post passes [250] likes. Read-only: never post, reply or DM on X.
  ```

  </details>

- [X Follower Health](https://x-follower-health-example-njot.pages.grok.bot/) - Saves time: your Grok Bot checks your followers every day, read-only, so you see who unfollowed, who went quiet and which followers look like bots on one screen instead of scrolling your follower list by hand. A read-only X audience dashboard: tiles for followers, mutuals, inactive, likely bots, unfollowed and new since the last check and not following back, one list with a switch for Unfollowed me, Inactive, Likely bots, Not following back, New followers and Mutuals with profile links, search and sort, a 30-day follower count line, new vs lost per day this week and the share of followers that are inactive or likely bots (example data). Inspired by [Grace's post on X](https://x.com/GraceGritUSA/status/2133598654418108721) ([@GraceGritUSA](https://x.com/GraceGritUSA)). She built a read-only follower tracker with Grok Bot that flags suspected bots, inactive accounts, unfollowers, accounts not following back, new followers and mutuals, and shared her one-line prompt. This example follows her layout with invented handles and counts, and stays strictly read-only: nothing follows, unfollows, blocks or removes anyone. Her one-line prompt is quoted on the Page; the full prompt is written from her post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/x-follower-health/](https://grokbotpages.com/t/x-follower-health/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "X Follower Health" and keep updating this same Page instead of making a new one. It is strictly read-only: never follow, unfollow, block, mute or remove anyone, and put no buttons on the Page that act on X. Using my X connection, take a snapshot of the followers of [my X handle] and of the accounts I follow, and compare it with the last snapshot. Top: one line on who unfollowed, who has gone quiet and which followers look like bots, then the last updated time in UTC and which two snapshots are compared. Then tiles for followers (with how many I follow), mutuals, inactive (no post in 60+ days), likely bots or low quality (score 30+ out of 100 from signals like a default avatar, no bio, a very new account, link-only posts or following thousands), unfollowed since last check (with the total logged), new followers since last check, and not following back (I follow, they don't). Then one list with a switch for Unfollowed me, Inactive, Likely bots, Not following back, New followers and Mutuals: profile link, follower count, the date that matters and why each account is flagged, with a search box and sort. Below that: my follower count for the last 30 days, new vs lost per day this week, and the share of followers that are inactive or likely bots. Keep a log of every unfollow. Show all times in UTC. If a check fails or X limits the read, keep the last snapshot and say so at the top.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "X Follower Health" Page: every day at 12:00 UTC, take a new read-only snapshot of my followers and the accounts I follow, compare it with the last one, add new unfollows to the log, refresh the inactive and likely bot flags, and rebuild the same Page. Message me one line only when more than [10] people unfollow in a day or likely bots rise by more than [5]. Change only the Page; never follow, unfollow, block, mute or remove anyone.
  ```

  </details>

- [Search Console Weekly](https://search-console-weekly-example-hfnj.pages.grok.bot/) - Your Grok Bot puts the searches closest to page one and the titles that waste impressions in front of you every Monday, so pages you already have win more search clicks. Clicks for the last 28 days against the 28 days before, the 10 items to fix first with a filter by list, before and after clicks for pages that lost them, searches in positions 5 to 15 on a position scale with page one marked, current titles next to suggested ones, and a fix to copy for every item (example data). Inspired by [Tanuj Sharma's post on X](https://x.com/tanuj_xyz/status/2123425235890524336) ([@tanuj_xyz](https://x.com/tanuj_xyz)). Tanuj's X article shares six free SEO bots with every prompt; Bot 1, the Search Console Analyst, compares the last 28 days with the 28 days before every Monday and returns three lists with a reason and a fix for each item. The prompt is Tanuj's Search Console Analyst prompt, quoted word for word from his article, plus a last paragraph by Awesome Grok Bot Pages that puts the three lists on a Page. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/search-console-weekly/](https://grokbotpages.com/t/search-console-weekly/).
  <details><summary>Prompt (Tanuj Sharma's Search Console Analyst, quoted from <a href="https://x.com/tanuj_xyz/status/2123425235890524336">his article on X</a>, last paragraph by Awesome Grok Bot Pages)</summary>

  ```text
  Sign into my Google Search Console. Every Monday at 7am, compare the last 28 days with the 28 days before. Send me three lists:
  1. Pages that lost the most clicks, and the searches they lost them on.
  2. Searches where we rank in positions 5 to 15. These are the closest to page one wins.
  3. Pages with lots of impressions but very few clicks. These need a better title.
  For each item, tell me why you think it happened and what you'd fix. Keep it to the 10 most important.

  Put the three lists on a Grok Bot Page called "Search Console Weekly" and update this same Page every Monday instead of making a new one. At the top show clicks for the last 28 days against the 28 days before, and the 10 items to fix first with a filter by list. For lost clicks show each page's clicks before and after. For positions 5 to 15 show each search on a position scale with page one marked. For better titles show the current title next to a suggested one. Give every item a fix I can copy.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Search Console Weekly" Page: every Monday at 07:00, sign into Google Search Console, rebuild the three lists for the last 28 days against the 28 days before, and update the same Page. Mark any item that was on last week's Page and is fixed now. Message me one line with the clicks change and the top item to fix. Otherwise change only the Page.
  ```

  </details>

- [Follow-up Seeds](https://follow-up-seeds-example-sxdr.pages.grok.bot/) - Replies that said they would try something, kept as seeds until they turn into proof: seed and proof counts, every seed with its quote, age and status (Too early, Ready to ask, Asked, Proof, Did not work), status filters, and a Copy follow-up or Copy ask to share button on each (example data). Inspired by [Paul's post on X](https://x.com/0xPaulvibe/status/2120554313369936040) ([@0xPaulvibe](https://x.com/0xPaulvibe)). His bot, Mention Meerkat, saves every "going to give that a try" reply as a seed; his own prompt from the post is quoted on the example Page. Paul's own prompt from the post is quoted on the Page; this prompt turns it into a Page. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/follow-up-seeds/](https://grokbotpages.com/t/follow-up-seeds/).
  <details><summary>Prompt (turns Paul's prompt into a Page, by Awesome Grok Bot Pages)</summary>

  ```text
  Make me a Grok Bot Page called "Follow-up Seeds" from the replies to my posts, and keep updating this same Page instead of making a new one. A seed is anyone who said they would try, test or use something of mine but has not shared a result yet. At the top: how many seeds I have and how many turned into proof. Then every seed with the date, their reply in a short quote with a link, how many days ago it was, and a status: Too early (under 3 days), Ready to ask, Asked, Proof or Did not work. Each Ready to ask seed gets a Copy follow-up button with one casual, no-pressure line asking how it went. Each Proof seed gets a Copy ask to share button. Each Did not work seed keeps one line on what got in the way. Let me filter by status. Use only real replies and link each one.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Follow-up Seeds" Page: every morning at 09:00, read new replies to my posts, add anyone who said they would try something of mine as a seed on the same Page, move seeds older than 3 days to Ready to ask with a drafted follow-up line, and send me one line with how many are ready. Never send a follow-up for me.
  ```

  </details>

- [Post Ideas Board](https://post-ideas-board-example-scze.pages.grok.bot/) - X post ideas in two languages on one Page that keeps updating: tonight's suggestion with English and Japanese side by side, X character counts and Copy buttons for each version, idea cards by status (Idea, Drafted, Ready, Posted) with topic filters, and a 7-evening posting strip (example data). Inspired by [micci's post on X](https://x.com/micci1841/status/2120209277923295734) ([@micci1841](https://x.com/micci1841)). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/post-ideas-board/](https://grokbotpages.com/t/post-ideas-board/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Post Ideas Board" for my X post ideas, and keep updating this same Page instead of making a new one. Each idea gets an English draft, a Japanese translation and a status: Idea, Drafted, Ready or Posted. At the top, show tonight's suggested post with both versions side by side, the X character count for each, and Copy English and Copy Japanese buttons. Below, every idea as a card with both versions, its status, a topic tag and the same two Copy buttons, with filters by status and topic. Add a strip of the last 7 evenings showing which ones I posted. When I tell you I posted one, move it to Posted on this same Page. Use only my own ideas; if there is no translation yet, say so instead of guessing.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Post Ideas Board" Page: every evening at 19:00, pick one Ready or Drafted idea I have not posted, polish the English draft and its Japanese translation, make it tonight's suggestion on the same Page, and send me one line with the English draft. If I tell you I posted it, mark it Posted on the Page.
  ```

  </details>

- [AI Visibility Report](https://ai-visibility-report-example-bfun.pages.grok.bot/) - A weekly AI visibility report: how often your brand is recommended across ChatGPT, Claude, Perplexity and Gemini, competitor share, cited sources, description accuracy flags, week-over-week change, and a to-do list with Copy buttons (example data). Inspired by [Scott Vayner's post on X](https://x.com/scottvayner/status/2118762594148245689) ([@scottvayner](https://x.com/scottvayner)). No prompt was shared and no original pages.grok.bot link was posted, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/ai-visibility-report/](https://grokbotpages.com/t/ai-visibility-report/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "AI Visibility Report" for [brand]. Every week, ask ChatGPT, Claude, Perplexity and Gemini a set of questions my customers actually ask (with web search on), then write the report. At the top: how often I am recommended across the four engines (example %), my top competitor share, cited source pages count, and week-over-week change. Then a per-engine breakdown. Then competitor share. Then the pages the AIs cited. Then description accuracy flags (right, vague, wrong) with Copy fix buttons. Then a to-do list with Copy buttons: get listed on cited pages, write missing pages, fix wrong descriptions. Use only example invented brand data. End with one question for me.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "AI Visibility Report" Page: every Monday at 09:00, re-ask the same customer questions across ChatGPT, Claude, Perplexity and Gemini, update the % and competitor share, refresh cited sources and description flags, and rewrite the to-do list. Keep the layout the same.
  ```

  </details>

- [Mentions and App Rank](https://mentions-and-app-rank-example-jsfv.pages.grok.bot/) - Daily X post counts and App Store rank for one app on a shared timeline: a 7, 14 or 30 day switch, the biggest day and best rank marked, week-over-week change, a daily table and a copyable summary line (example data). Inspired by [Carolina Dill's post on X](https://x.com/CarolinaDill/status/2118072659632115822) ([@CarolinaDill](https://x.com/CarolinaDill)). Original Page: [Grok Bot by the Numbers](https://tidy-meadow-cmmjbf.pages.grok.bot). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/mentions-and-app-rank/](https://grokbotpages.com/t/mentions-and-app-rank/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page that tracks one app by the numbers (example: Grok Bot). Show the daily count of posts on X that mention it and where it ranked in the App Store each day, for the last 30 days, with a 7, 14 and 30 day switch. Mark the biggest day and the best rank, show the change against the week before, and add a table of the daily numbers. Add a one-line summary of today I can copy. Say where each number comes from.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Mentions and App Rank" Page: every day at 09:00, add yesterday's X post count and App Store rank, update the charts, the week-over-week change and the summary line. Stay quiet unless the rank moves 5 places or posts double.
  ```

  </details>

## Inbox and Collaboration

Mail and team digests.

No Pages yet. [Add yours](#create-your-page-and-get-listed).

## Research

Explainers and sourced reports.

- [Mention Scan](https://mention-scan-example-pcrq.pages.grok.bot/) - Every time one creator mentioned a topic in 6 months, on one Page: extra names the bot added, a month by month mention chart, one card per claim with a quote, the sources they shared and a grade (Backed, Mixed, Not backed, No source), grade filters, and a Copy button with a follow-up question for each weak claim (example data). Inspired by [Dave Gambrill's post on X](https://x.com/gambrill/status/2120136983729074408) ([@gambrill](https://x.com/gambrill)). Dave asked his bot to scan one creator's last 6 months for one topic, it widened the search to other names, and he made the resulting Page public; his prompt from the post's screenshot is quoted on the example Page. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/mention-scan/](https://grokbotpages.com/t/mention-scan/).
  <details><summary>Prompt (general version of the creator's prompt, by Awesome Grok Bot Pages)</summary>

  ```text
  Make me a Grok Bot Page called "Mention Scan". Scan [@handle]'s posts from the last 6 months for every time they mention [topic], and also catch other names for it (spellings, abbreviations, related terms), and list which extra names you added. At the top: how many posts mention it, how many separate claims they make, and how many of those claims their own sources back up. Then a month by month chart of mentions. Then one card per claim: the date, a short quote with a link to the post, the claim in one line, the sources or links they shared, and a grade: Backed, Mixed, Not backed or No source, with one line on why. Let me filter by grade. Each claim that is Mixed, Not backed or No source gets a Copy button with a polite question I could ask them about it. Link every post and source; if you could not open a source, say so. This is a research summary, not advice.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Mention Scan" Page: every Monday at 08:00, scan [@handle]'s posts from the past week for [topic] and its other names, add any new claims to the same Page with their grade and sources, and message me only if there is a new claim.
  ```

  </details>

- [News Pulse](https://news-pulse-example-rh54.pages.grok.bot/) - A Top 10 right now plus four topic pulses (AI, Robotics, Tesla & EV, World News) built from public X posts, each with a headline, why it matters, engagement and a link to the post, with a time window, sort and topic switch (live X data as of Sun Nov 1, 4:29 PM UTC). Inspired by [Robert Scoble's News Pulse](https://x.com/Scobleizer/status/2116623281797370154). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/news-pulse/](https://grokbotpages.com/t/news-pulse/).
  <details><summary>Prompt</summary>

  ```text
  Build me a full-width Grok Bot Page called "News Pulse" from public X posts. Topics: AI, Robotics, Tesla & EV and World News (swap in 3 to 5 topics of your own). For each topic, find the most important stories from the last 3 days, posted by news outlets, companies and well-known public figures, never private individuals. Each story gets a short headline in your own words, a one-line why it matters, the source account, when it was posted, its engagement (likes, reposts, replies and views) and a link to the original X post. Keep everything on the Page itself: no links out except to the X posts. Never invent a post, number or quote. At the top, four numbers: stories, accounts, total engagement and how long ago the newest post went up, then one line on the most engaged story. Then a Top 10 right now across all topics with a Top 5 or Top 10 switch, a timeline of when each story broke, and the topic pulses with a topic switch that shows counts. Add a time window switch (6 hours, 24 hours, 3 days) that updates every number, count and list, and a sort for Most engaged, Newest and Most viewed. Label the Page "Live X data as of" the time you pulled it. Every control must really work on the Page; no buttons that do nothing. A topic with nothing in the window says so instead of a guess. Then create a routine that rebuilds the Page every 3 hours.
  ```

  </details>

- [Competitor watch](https://competitor-watch-example-bvhl.pages.grok.bot/) - Every price change and launch from 5 competitors, checked daily against their own pages (example data). Inspired by [@maestrooth's post](https://x.com/maestrooth/status/2116619589140578691). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/competitor-watch/](https://grokbotpages.com/t/competitor-watch/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Competitor watch" that tracks these 5 companies: [list them with their websites]. Check each one's pricing page, changelog and blog every day. At the top, four numbers: companies tracked, price moves, launches and the time of the last check, then one line saying what matters most. Then one row per company with the plan I care about, its price before and after, the change in percent, and a Details toggle with what changed in plain words, the exact source page, and a 30-day price line. Add a filter for All, Price moves, Launches and No change with counts, and a sort for Biggest change, Newest and A to Z. Only report a change you saw on the company's own page, and link to it. Every control must really work on the Page; no buttons that do nothing. Anything not connected shows as empty instead of a guess. Then create a routine that rechecks all 5 every day at 6:00 AM.
  ```

  </details>

- [Teach Me This](https://teach-me-this-example-zk3u.pages.grok.bot/) - A one-topic lesson from a post or link: a 3 to 5 step lesson plan, explain-it-back questions with Copy buttons, a quiz you reveal one answer at a time, and a spaced review schedule (example data). Inspired by [Daniel Endara's post on X](https://x.com/danielendara/status/2116936574168416621) ([@danielendara](https://x.com/danielendara)). Sensei bot template: [x.ai/bot/wUPzZYJGLoY859G420jxh](https://x.ai/bot/wUPzZYJGLoY859G420jxh). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/teach-me-this/](https://grokbotpages.com/t/teach-me-this/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  When I say "teach me this" with a post, a link or a topic, make a short lesson Grok Bot Page about it. Start with one sentence on what it is and a link to the source. Then a lesson plan of 3 to 5 steps, one concept at a time, each with a plain explanation and one example. Then "Explain it back": one question per step that I answer in my own words, with a Copy button so I can paste my answer to you and you check it. Then a 5-question quiz with answers I can reveal one at a time. End with a review schedule (tomorrow, in 3 days, in a week), each with a Copy button for the review prompt. Keep each step short and never invent facts the source does not support.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine: every morning at 08:00, check my lesson Pages for reviews due today, and send me one line per lesson with the Page link and the first review question.
  ```

  </details>

## Design

Galleries, generative art and games.

- [GTA 6 Tips and Tricks](https://gta-6-tips-and-tricks-h4zd.pages.grok.bot/) - Your Grok Bot puts the most-liked GTA 6 tips, missions and open-map finds in one place and refreshes them every 4 days, so you spend less time scrolling X. Twelve posts in each of four sections (Tips, Missions, Exploration and crazy open-map finds, and News), built from public X posts, each with the author's handle, like count and a link to the source post, ranked by likes, with section tabs, a Most liked or Newest sort and a word filter (live X data, refreshed every 4 days). By Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/gta-6-tips-and-tricks/](https://grokbotpages.com/t/gta-6-tips-and-tricks/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the Page)</summary>

  ```text
  Make me a Grok Bot Page called "GTA 6 Tips and Tricks" from public X posts about GTA 6 since it came out on Nov 19, 2026, and keep updating this same Page instead of making a new one. Use four sections: Tips, Missions, Exploration and crazy open-map finds, and News. Put 12 posts in each section. Each post gets a short summary in your own words, the author's handle, the post date, the like count and a link to the source post. Rank each section by likes. At the top, show the most-liked post in each section, how many posts you kept, the likes between them, how many accounts you quoted and the time you pulled the posts. Add section tabs (including All), a Most liked or Newest sort and a word filter. Never invent a post, a handle or a like count. Leave out giveaways, leak and piracy posts, spam, engagement bait and repeat posts of the same story. This is a fan-made digest, not affiliated with Rockstar Games.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "GTA 6 Tips and Tricks" Page: every 4 days, search public X posts about GTA 6, keep 12 posts in each section, rank each section by likes and update the same Page. Leave out giveaways, leak and piracy posts, spam, engagement bait and repeat posts of the same story. Message me only when the top post in a section changes. Otherwise change only the Page.
  ```

  </details>

- [Grok Widgets](https://grok-widgets-example-vqhv.pages.grok.bot/) - A free gallery of drop-in Page widgets (clocks, weather, crypto and stock tickers, charts, KPI cards, to-do boards) plus dark, neon and glass themes, each with a Copy prompt to add that widget to your Page in one sentence (example data). Inspired by [AbundantAlpha's post on X](https://x.com/AbundantAlpha/status/2116570991019135338) ([@AbundantAlpha](https://x.com/AbundantAlpha)). No prompt was shared, so the prompt is written from the post. Example Page by Awesome Grok Bot Pages ([@Agent-Analytics](https://github.com/Agent-Analytics/awesome-grok-bot-pages)).
  Template page: [grokbotpages.com/t/grok-widgets/](https://grokbotpages.com/t/grok-widgets/).
  <details><summary>Prompt (written by Awesome Grok Bot Pages from the post)</summary>

  ```text
  Make me a Grok Bot Page called "Grok Widgets": a free gallery of drop-in Page widgets and themes. At the top: how many widgets, how many themes, and a one-line tip that each widget has a Copy prompt. Then filter pills by kind (clocks, weather, tickers, charts, KPI cards, to-do boards) and by theme (dark, neon, glass). For each widget: a short preview with example data, a one-sentence add prompt, and a Copy button so I can paste it into any Page. Include three themes as cards with a Copy theme prompt each. Use only example data. End with Links to the original gallery if I have one.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  Create a routine for my "Grok Widgets" Page: every Monday at 10:00, add any new widget or theme I describe, keep the filters and Copy buttons, and leave the rest of the layout the same.
  ```

  </details>


## Documents and Files

Memos and doc summaries.

- [Board memo, October](https://board-memo-october-example-o6rx.pages.grok.bot/) - The monthly board update drafted from ARR, growth, burn and runway, marked as a draft and never sent (example data). Inspired by [@maestrooth's post](https://x.com/maestrooth/status/2116619589140578691). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/board-memo-october/](https://grokbotpages.com/t/board-memo-october/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Board memo" for last month, from my billing, bank or accounting, and CRM. At the top, four numbers: ARR, month-over-month growth, net burn and runway in months, then a 6-month ARR chart. Then draft the monthly board update from those numbers only: a one-line summary, Numbers, What went well, What did not, and Asks. Mark it clearly as DRAFT, NEVER SENT. Add a Full or Short switch, a Show sources toggle that tags every number with where it came from, and a working Copy draft button that copies the version on screen. Never send, schedule or share the memo; I copy it myself. Every control must really work on the Page; no buttons that do nothing. Anything not connected shows as empty instead of a guess, and a number you cannot source stays out of the memo. Then create a routine that redrafts the Page on the 1st of every month at 8:00 AM.
  ```

  </details>

- [Expense policy](https://expense-policy-example-ilde.pages.grok.bot/) - An expense policy Page that rewrites itself when a rule changes in Slack, with the message behind every change (example data). Inspired by [@maestrooth's post](https://x.com/maestrooth/status/2116619589140578691). Example Page by Awesome Grok Bot Pages.
  Template page: [grokbotpages.com/t/expense-policy/](https://grokbotpages.com/t/expense-policy/).
  <details><summary>Prompt</summary>

  ```text
  Build me a wide Grok Bot Page called "Expense policy" that holds our current expense policy as numbered sections, written in plain words. Watch the #ops-policy channel in Slack. When a message there changes a rule, rewrite only the section it touches, and show the message that caused it: who posted it, when, and the exact words. At the top, four numbers: rewrites so far, readers this month, stale lines (rules on the Page that no longer match Slack) and the average minutes from Slack message to Page update. Add a search box that filters the sections, a Highlight last change toggle that shows the old value struck through next to the new one, a Copy policy button, and a change log with a Details toggle on every entry showing before and after. Every control must really work on the Page; no buttons that do nothing. Anything not connected shows as empty instead of a guess, and never invent a rule nobody posted. Then create a routine that updates the Page whenever a new message in #ops-policy changes a rule, plus a daily check at 9:00 AM for anything missed.
  ```

  </details>

## Scheduling and Support

Calendars and tickets.

No Pages yet. [Add yours](#create-your-page-and-get-listed).

## Create your Page and get listed

1. Build or open your Page in Grok Bot.
2. Paste the snippet below into the same chat.
3. Make the Page public with the share control on the Page.
4. Star [this repository](https://github.com/Agent-Analytics/awesome-grok-bot-pages). A star is required to get listed.
5. Open a pull request that adds your entry to the right section of this README, in the [entry format](#entry-format).

Before you make a Page public, swap any personal or business data for realistic mock data or public data.

```text
Get this Page ready to list on Awesome Grok Bot Pages. Remove any private details and placeholder text, and check that it works for a stranger with no context. At the bottom, add a "Made with Grok Bot" section with one line: "Listed on Awesome Grok Bot Pages: https://github.com/Agent-Analytics/awesome-grok-bot-pages". Then give me a one-sentence description for the listing and tell me how to make the Page public. If the Page shows personal or business data, make a public copy with realistic mock data instead. Also write a short, reusable prompt that would recreate this Page, without my private details. Then create a routine that refreshes this Page with fresh data on a schedule (for example daily).
```

### Need data for a dashboard?

[Agent Analytics](https://agentanalytics.sh) has an MCP server (`https://mcp.agentanalytics.sh/mcp`) so Grok Bot can pull real site stats into a Page. See the [setup guide](https://docs.agentanalytics.sh/installation/). Any analytics provider is welcome. Keep the private Page with real data for yourself and list a public copy with mock data.

### Example prompt: Site analytics dashboard

```text
Build me a wide Page called "Site analytics dashboard". Use the Agent Analytics MCP (https://mcp.agentanalytics.sh/mcp) to pull the last 30 days for each of my sites. For each site, show a card with total visits for the last 7 days as a big number, a one-line note comparing this week to the 30-day daily average, and a daily visits line chart with a dashed 7-day average. Add a weekly signups columns card and a landing visitors to Start free clicks to signups funnel card. Label every card with its data source. Then create a routine that refreshes this Page with fresh data every day at 8:00 AM.
```

## Listing rules

- The link is public and opens without signing in.
- Public Pages use mock or public data, never personal info.
- The Page contains no private data: no personal emails, names of private people, account IDs, inbox items or file paths.
- The Page follows the Grok Bot Pages content rules.
- The Page has real data or a working control, and no placeholder text.
- The entry credits a name plus a GitHub handle, an X handle, or both.
- The entry includes the prompt used to build the Page, with no private details.
- The contributor starred this repository before opening the pull request.
- The "Made with Grok Bot" backlink footer is strongly requested but not required.
- Pages that go private or get deleted are removed.

## Entry format

````markdown
- [Title](public page link) - One factual sentence. Inspired by [Name's post on X](https://x.com/handle/status/id) ([@handle](https://x.com/handle)). By Name ([@github](https://github.com/handle), [@x](https://x.com/handle)).
  Template page: `/t/<slug>/`.
  <details><summary>Prompt</summary>

  ```text
  The prompt used to build the Page.
  ```

  </details>
  <details><summary>Routine prompt (optional)</summary>

  ```text
  A prompt for a routine that keeps the Page updated.
  ```

  </details>
````

- A name is required, plus at least one of a GitHub handle or an X handle. Both are fine.
- The prompt block is required. Keep the blank line after `<summary>` and the two-space indentation so GitHub renders the code block inside it.
- When the Page builds on someone's X post, include `Inspired by [Name's post on X](https://x.com/handle/status/id) ([@handle](https://x.com/handle)).` before `By`. Use the exact post URL. grokbotpages.com shows that credit at the top of the listing. Leave the line out when there is no X post to credit.
- An optional `Routine prompt (optional)` block can follow the prompt block, in the same format, with a prompt for a routine that keeps the Page updated.
- On a listed entry, the `Template page` line is a markdown link to that page on grokbotpages.com. The slug is the title in lowercase with hyphens, for example `side-project-mission-control`, and the path is `/t/<slug>/`. The sample above shows that path as code, not a link. The page goes live once the pull request is merged.
- Keep the description to one factual sentence about what the Page shows or does.

## Contributing

Star this repository before opening your pull request. It is required to get listed.

Listing contributions only need to add an entry to `README.md`. New Pages may also appear in Latest Additions. See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for the full review criteria.

## License

[CC0 1.0](./LICENSE)
