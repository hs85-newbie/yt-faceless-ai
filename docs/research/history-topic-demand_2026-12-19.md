# Which history to cover first: demand, competition and fit for a "history for sleep" channel

Date of research: 2026-12-19. Scope: English-language, faceless, 1–3 h calm narration over slow paper-diorama visuals, plus Shorts.

## Bottom line

1. **First series: Britain, told through daily life (Victorian London first, then other periods).** It is the one area where several *small* sleep channels (7k–40k subscribers) already reach 200k–1M views on a single long video, so demand is larger than the existing supply. Its settings (fog, gaslight, terraces, the Thames, markets) suit calm paper dioramas, and most of it is not graphic.
2. **Second series: World War I, 1914–1918, one episode per season or front.** General interest is very large and the war splits cleanly into years. The look is distinctive (trenches at night, candles, letters, snow at the 1914 truce), and the Christmas Truce is a proven Shorts topic. It needs a firm non-graphic rule.
3. **Close alternative to WWI: US history (colonial to frontier).** Within-channel data shows US topics doing better than each channel's own average more consistently than WWI does. Pick this instead of WWI if you want lower sensitivity risk.
4. **Korean history is not a good first series in English.** Supply is thin, but demand is thin too. Korea videos on established sleep channels land at about each channel's typical view count, and none of the Korea or Joseon sleep videos found broke out. It would work later as a differentiated sub-series inside a broader channel.

An important risk for every option: YouTube autocomplete now suggests "history for sleep **no ai**", "**not ai**", "no ads no ai" and "fall asleep to history no ai", and top videos put "[No AI]" or "Human Voiced" in their titles. See §6.

---

## 1. Method and what each number means

- **YouTube autocomplete.** Pulled from `suggestqueries.google.com` (`ds=yt`, `hl=en`, `gl=us`) on 2026-12-19. It shows phrasings people type, but not how many people type them.
- **Search-result sample.** For each query, `yt-dlp "ytsearch40:<query>" --flat-playlist` (2026-12-19) took the top 40 results YouTube returned to an unauthenticated US-located client, with view counts and durations. "Long sleep" means duration ≥ 60 min and a title containing sleep/bedtime/boring/relax/calm. Medians are taken over those long sleep videos. YouTube's ranking is personalised and changes over time, so these are snapshots, not market sizes.
- **Within-channel comparison.** Four sleep-history channels' full upload lists were pulled with `yt-dlp --flat-playlist` on 2026-12-19. Topic medians were compared with the same channel's overall median, which controls for channel size. Topic tagging is a keyword regex on titles, so it is crude. Flat-list view counts are rounded by YouTube (e.g. "131K").
- **Single-video facts** (upload date, subscriber count) come from `yt-dlp -j <url>` on 2026-12-19.
- **Google Trends: UNVERIFIED.** The Trends API returned HTTP 429 (rate-limited) to scripted requests on 2026-12-19, and no Trends numbers were obtained. Nothing in this document relies on Trends.

---

## 2. Demand signals by area

### 2.1 Autocomplete (YouTube, 2026-12-19)

| Seed typed | Suggestions returned (abridged) |
|---|---|
| history for sleep | …not ai, no ai, no ads no ai, **ww2**, black screen, **egypt**, with rain, **pirates** |
| boring history for sleep | …**medieval**, no ai, **victorian**, **vikings**, winter, podcast, **titanic** |
| british history for sleep | …no ads, **medieval history for sleep**, english history for sleep, uk history for sleep |
| victorian era for sleep | victorian era history for sleep, victorian era sleep story, victorian england sleep, **victorian london sleep story**, victorian era rain sounds |
| american history for sleep | …no ads, us history for sleep, native american history for sleep, early american history for sleep, **history for sleep american revolution** |
| ww1 for sleep | ww1 sounds for sleeping, **ww1 stories for sleep**, ww1 ambience for sleep, ww1 history for sleep, ww1 documentary for sleep, **ww1 sleeping in the trenches**, ww1 sleep sounds rain |
| ww1 | …documentary, oversimplified, **ww1 christmas truce**, ww1 trenches, ww1 ambience |
| ww2 for sleep | …no ads, ww2 history for sleep, ww2 stories for sleep no ads, ww2 sleepy historian |
| samurai for sleep / life in medieval japan | samurai history for sleep, samurai stories for sleep; life in feudal japan, daily life in feudal japan, your life in ancient japan |
| life in edo | life in edo japan, daily life in edo japan |
| korean history for sleep | korean history for sleep, korean story for sleep (only 2 suggestions) |
| life in joseon | life in joseon dynasty, life in joseon (2 relevant suggestions) |
| chinese history for sleep | chinese history for sleep, ancient chinese history for sleep (only 2) |
| india history for sleep | indian history for sleep, ancient indian history for sleep (only 2) |
| korean war | korean war movies, explained, documentary, map… (no "for sleep" suggestion) |
| what life was like | …in the 1800s, during the black plague, in medieval castles, in medieval times, **as a samurai in feudal japan** |

Reading: the number of distinct suggestions is a rough proxy for how many different phrasings people search. Britain/medieval, US, WWI and WWII each return a full set of 8–10 sleep phrasings. Korea, China and India return two each.

### 2.2 Search-result sample (top 40 per query, YouTube, 2026-12-19)

| Query | Long sleep videos in top 40 | Median views of those | Long (≥60 min) videos ≥100k views in top 40 | Biggest sleep-format result (views, channel, URL) |
|---|---|---|---|---|
| medieval history for sleep | 33 | 208,666 | 28 | 1,448,138 Sleepless Historian, https://www.youtube.com/watch?v=vxvTjrsNtxA |
| british history for sleep | 28 | 127,688 | 25 | 1,069,062 Sleepy History ("Sleepy History of London"), https://www.youtube.com/watch?v=v_9omSEaMr0 |
| ancient egypt for sleep | 25 | 105,410 | 26 | 1,960,221 Real History, https://www.youtube.com/watch?v=XDuAbQaW3e8 |
| american history for sleep | 32 | 100,464 | 22 | 3,721,109 Beginning To Now, https://www.youtube.com/watch?v=hxdSr03ULdM |
| ww2 history for sleep | 28 | 90,014 | 23 | 12,949,656 Timeline, https://www.youtube.com/watch?v=HA-iJ7sB7m4 |
| vikings history for sleep | 24 | 86,340 | 17 | 1,171,598 Chronicle, https://www.youtube.com/watch?v=KerdusDp5P8 |
| indian history for sleep | 34 | 83,363 | 18 | *Results were mostly generic sleep-history videos, not India; see note* |
| ancient rome history for sleep | 23 | 64,234 | 21 | 3,553,831 The French Whisperer ASMR, https://www.youtube.com/watch?v=_gfF0TRrMOI |
| victorian era history for sleep | 29 | 51,427 | 12 | 500,205 Sleepy History Channel, https://www.youtube.com/watch?v=EZrLWf5lunU |
| ww1 history for sleep | 30 | 18,226 | 13 | 2,294,620 Old Britannia, https://www.youtube.com/watch?v=v6uZp45pDMU |
| japanese history for sleep | 30 | 3,679 | 11 | 613,893 Sleepless Historian (feudal Japan), https://www.youtube.com/watch?v=jeE69cF478M |
| chinese history for sleep | 28 | 1,808 | 9 | 1,951,740 Beginning To Now, https://www.youtube.com/watch?v=i_G7pd5eHSo |
| korean war history for sleep | 24 | 503 | 4 | 31,461 World War I Archives (Korean War), https://www.youtube.com/watch?v=ZghtZ2a1eII |
| korean history for sleep | 29 | 202 | 3 | 131,778 Bedtime & Historian, https://www.youtube.com/watch?v=UfBm6Mt3rjY |
| joseon dynasty history for sleep | 24 | 77 | 1 | 131,778 (same video) |
| edo period japan for sleep | 28 | 59 | 7 | Top results were ambient music, not narration |

Notes:
- The **India** row is contaminated. YouTube filled the results with general sleep-history hits (early humans, medieval dating), so its median says nothing about India. Within-channel data (§3.2) is the better signal for India.
- **Japan and Edo** medians are dragged down by many tiny new uploads and by ambient-music videos. The best narrated Japan videos still do well: Sleepless Historian feudal Japan 613,893 and Bedtime & Historian samurai 275,783 (https://www.youtube.com/watch?v=OUX1FF6vuO4).
- **The low WWI median** sits next to a very large general audience (next table), so the gap between general interest and sleep-format supply is widest here.

### 2.3 General documentary interest (not sleep format), same method

| Query | Largest results (views, channel, URL) |
|---|---|
| ww1 documentary | 58,276,212 OverSimplified (6 min), https://www.youtube.com/watch?v=dHSQAEam2yc; 24,913,038 Epic History "World War 1 (All Parts)" 64 min, https://www.youtube.com/watch?v=G1p6rlDCxq0 |
| ww1 christmas truce | 27,083,411 Sainsbury's ad, https://www.youtube.com/watch?v=NWF2JBb1bvM; 20,931,629 Sabaton, https://www.youtube.com/watch?v=HPdHkHslFIU; 6,539,430 Extra History, https://www.youtube.com/watch?v=WUlPNWDvk-c |
| american history documentary | 15,090,006 PBS American Experience "The Gilded Age", https://www.youtube.com/watch?v=yjpYzFtxfjU |
| ww2 documentary | 17,570,784 WELT "The Pacific War", https://www.youtube.com/watch?v=RHvh2ly1-18 |
| ancient china documentary | 12,100,781 Nat Geo Asia, https://www.youtube.com/watch?v=quLhkqwtOg8; 10,628,240 Historically "ENTIRE History of CHINA [No AI]", https://www.youtube.com/watch?v=fXuWQg7uJKg |
| korean war documentary | 12,198,675 mapsinanutshell, https://www.youtube.com/watch?v=lJx6M7SqkvI; 5,154,264 Real Time History, https://www.youtube.com/watch?v=CoZexC7M4hM |
| history of india documentary | 11,346,507 StudyIQ IAS (UPSC exam prep), https://www.youtube.com/watch?v=eHEv5aF5td8 |
| life in edo japan documentary | 2,664,242 Voices of the Past, https://www.youtube.com/watch?v=nQY3dbUsVgE; 1,822,463 Simple History "Life in Edo Japan", https://www.youtube.com/watch?v=wIygLo_W1Sw |
| joseon dynasty documentary | 2,079,855 "History of Korea: Every Year" (9 min), https://www.youtube.com/watch?v=0H3aqJ6w-aE; 554,405 CNA Insider (46 min), https://www.youtube.com/watch?v=Qj7O6CvncEk |

### 2.4 Shorts sample (top 30 results for "<topic> #shorts", ≤180 s, YouTube, 2026-12-19)

This is a weak signal. Results mix ads, music and comedy.

| Query | Shorts found | Median views | Top result |
|---|---|---|---|
| christmas truce 1914 #shorts | 11 | 530,719 | 6,199,340 "A Truce To Remember", https://www.youtube.com/watch?v=JBtGltSuwgE |
| medieval life #shorts | 5 | 392,700 | top hit is a dinner-theatre ad |
| ww1 trench #shorts | 11 | 31,700 | 331,822 game trailer |
| edo japan #shorts | 17 | 2,127 | mostly unrelated |
| chinese history #shorts | 4 | 5,310 | 15,264 |
| korean history #shorts | 11 | 327 | 697,622 comedy clip |
| joseon dynasty #shorts | 7 | 216 | 197,026 comedy clip |
| victorian london #shorts | 3 | 895 | 8,275 |
| korean war #shorts | 15 | 29 | 1,001,174 mapsinanutshell |
| american history #shorts | 21 | 9 | 583 |

The only clear Shorts hook is the Christmas Truce. It is seasonal. Today is 2026-12-19, too late to build a Christmas 2026 Short properly, so target December 2027.

---

## 3. Competition

### 3.1 Who occupies each area (channels with long sleep videos in the top-40 sample, 2026-12-19)

| Area | Main occupants (count in top 40) | Notes |
|---|---|---|
| Medieval | Sleepless Historian (15), ASMR Historian (5), Sleepy History Channel (3) | One channel dominates: Sleepless Historian, 720,000 subs (yt-dlp, 2026-12-19). |
| Britain / London | Sleepy History Channel (7), Sleepy Old World (4), Sleepy History (2), ASMR Historian (2) | Spread across many mid-size channels. |
| Victorian | Sleepy Old World (8), others with 1–2 | |
| US | Sleepy History Channel (6), ASMR Historian (4), Sleepy Old World (3), Sleepy America Tales (2) | |
| WWII | Pillows of the Past (4), Timeline (4), war historian sleepy (4+4) | Timeline has 5,920,000 subs and holds the three largest videos. |
| WWI | war historian sleepy (5), Sleepy History Channel (3), others with 1 | 24 distinct channels, none dominant. |
| Japan | Sleepless Historian (4), History & Sleep (4) | |
| China | 24 distinct channels, at most 2 each | |
| Korea | Korea Before Now (3), Millennial Legacy (2), Stories of Korea (2), History by Moonlight (2) | Many small channels, low views (median 202). |
| Joseon | Soft Historian (4), Korea Before Now (3), "JOSEON SLUMBER" (1) | Soft Historian's top Joseon sleep video: 938 views, https://www.youtube.com/watch?v=xhkCosnVFek |
| Korean War | The Prairie Sleep Historian (6), History For Lunatics by Daniel (4) | Largest sleep-format Korean War video: 31,461. |

### 3.2 How the same channel's topics perform (controls for channel size; flat-list counts, rounded; 2026-12-19)

| Channel (subs) | Channel median | Korea | Japan | China | India | WWI | WWII | US | Britain | Medieval | Egypt |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Bedtime & Historian (129,000) | 80,000 | 82,500 (n=2) | 120,000 (4) | 63,000 (11) | 307,500 (2)* | – | 259,000 (2) | 45,500 (14) | 103,000 (16) | 121,000 (14) | 125,000 (7) |
| Historian Sleepy (218,000) | 42,000 | – | 20,500 (2) | 65,000 (3) | – | 116,000 (2) | 56,000 (4) | 72,000 (33) | 42,000 (59) | 36,000 (35) | 86,500 (2) |
| Sleepy History Channel (73,800) | 72,500 | – | 88,000 (1) | 66,500 (2) | 72,000 (1) | 58,000 (1) | 201,500 (2) | 145,000 (4) | 117,000 (7) | 44,500 (4) | 185,000 (5) |
| The Quiet Conquest (63,000) | 5,400 | 3,700 (2) | 8,700 (3) | 14,000 (7) | 12,000 (3) | 17,000 (1) | 2,300 (4) | 7,650 (6) | 5,250 (14) | 16,000 (5) | 2,500 (9) |

\* Bedtime & Historian's India figure is driven by "The Rise and Fall of the East India Company" (567,846 views, uploaded 2026-09-11, https://www.youtube.com/watch?v=3t4EMQ6NGQk), which is a British-empire story. Their "Partition of India" got 48,000.

Channel URLs: Bedtime & Historian https://www.youtube.com/channel/UC6LYB8YhQKo2H6EK3q6U6kw · Historian Sleepy https://www.youtube.com/channel/UCajYzp_LvHDF58OlHE5lYow · Sleepy History Channel https://www.youtube.com/channel/UC32Km2_H8Lo5Ulop6Nhzwug · The Quiet Conquest https://www.youtube.com/channel/UCESDXNqEx3uqCSI0ez76Zxg

What this shows:
- **Korea is neither punished nor rewarded.** Bedtime & Historian's "ENTIRE History of Korea" (uploaded 2026-09-06) had 131,743 views against a channel median of 80,000. Their "House of Yi" (uploaded 2026-11-02) had 34,681 at about 7 weeks. The Quiet Conquest's Korea video got 5,460, matching its median of 5,400. So Korea gets a normal result on an established channel, but it does not produce outliers.
- **US is above the channel's own median in 3 of 4 channels**, and n=33 at Historian Sleepy makes that the most reliable cell in the table.
- **WWI is above median in 2 of 3 channels**, but n is 1–2, so the signal is weak.
- **Britain sits near the channel median overall**, which fits a crowded area. The breakouts come from specific daily-life angles (§3.3).

### 3.3 Small channels breaking out (evidence that demand exceeds supply)

| Video | Channel subs | Views | Uploaded | URL |
|---|---|---|---|---|
| Fall Asleep to The ENTIRE History of Medieval England | 7,400 (History Nobody Asked For) | 446,703 | 2025-07-18 | https://www.youtube.com/watch?v=RlDcxB58O0c |
| What Rich Victorian Women REALLY Did All Day | 7,080 (Dozing Through History) | 280,587 | 2026-01-17 | https://www.youtube.com/watch?v=H98Usq0-urk |
| Hidden Life Inside London Houses in the 1850s | 39,200 (Sleepy Old World) | 217,190 | 2026-06-23 | https://www.youtube.com/watch?v=dfp-OH5B1vc |
| Sleepy History of London: What lies beneath Trafalgar Square? | 36,400 (Sleepy History) | 1,069,088 | 2025-08-10 | https://www.youtube.com/watch?v=v_9omSEaMr0 |
| How Did Germany Get So Strong After Losing WW1? | 16,900 (war historian sleepy) | 670,105 | 2025-11-05 | https://www.youtube.com/watch?v=j2H9hcTJf-8 |
| What Did Early Humans ACTUALLY Do All Day? | 177 (Sleepy Time Historian, per yt-dlp) | 3,045,194 | 2026-01-01 | https://www.youtube.com/watch?v=AHTEnwz0bL4 |

No comparable small-channel breakout was found for Korea, Joseon, the Korean War, or China. The largest China sleep result from a small channel was Historian Sleepy's opium video (458,131), but that channel has 218,000 subscribers.

The subscriber count of 177 for "Sleepy Time Historian" is what yt-dlp returned. It may be a collab or renamed channel. **UNVERIFIED** as an organic small-channel result.

---

## 4. Visual fit for paper dioramas

| Area | Calm, recognisable settings (good) | Mostly violent or abstract (poor) | Fit |
|---|---|---|---|
| Britain | Foggy gaslit streets, terraced houses, the Thames and its docks, markets, a country manor, coaching inns, a rainy London night, Tudor half-timber towns | Executions, plague pits, slums if dwelt on | High |
| WWI | Trenches at night with candles, dugouts, letters home, a snowy no-man's-land at the 1914 truce, field hospitals at a distance, a home-front kitchen, poppy fields after the war | Battles (Somme, Verdun) shown as combat; gas attacks | High if framed as "life in", low if framed as battles |
| US | Colonial villages, harbours, a frontier homestead, prairie at night, riverboats, a Gilded Age street, a lighthouse | Civil War battles, frontier massacres | High |
| Japan (Edo) | Edo streets, canals, inns on the Tōkaidō road, tea houses, rice terraces, snowy temples | Sengoku battles, seppuku | High |
| Korea (Joseon) | Hanok villages, Gyeongbokgung palace, markets, scholars' studies, ondol-heated rooms, seasonal rites | Imjin War (1592–1598), Manchu invasions (1627, 1636–1637), 1910–1945 occupation | High visually, low demand |
| China | Canal towns, tea fields, Silk Road caravanserais, imperial courts | Dynastic wars, Opium Wars, Taiping, Nanjing | Medium; scope is huge |
| India | Mughal gardens, river ghats, monsoon villages | Partition violence, colonial famines | Medium; sensitivity is high (§5) |
| WWII | Home front, blackout London, rationing kitchens | Holocaust, Nanjing, atomic bombings, most battle content | Low for calm visuals; the market is dominated by archival footage (Timeline) |
| Korean War | Very few calm settings | Almost entirely combat, refugees and atrocities | Low |

---

## 5. Sensitivity

YouTube advertiser-friendly guidelines (https://support.google.com/youtube/answer/6162278, fetched 2026-12-19; the page shows no "last updated" date):
- Can earn ads: "Non-graphic educational coverage or discussion of war and/or conflict."
- Limited ads: "Dead bodies with obvious injury or damage in educational or documentary settings (such as a history learning channel)."
- No ads: "Footage of war with graphic depictions of injury, death, or suffering in any context."
- Can earn ads: "Discussions involving the loss of life or tragedy that are not exploitative or dismissive." No ads: content that "profits from or exploits a sensitive event."

Per-area risk:
- **WWI.** Medium risk. Paper dioramas avoid graphic footage by default, which removes the biggest ad risk. Narration should describe conditions, not wounds. Observed handling: sleep WWI titles favour "life in the trenches", "stories", "explained calmly" (e.g. Sleepy History Channel "World War I Explained Calmly"). The Christmas Truce is the calmest anchor: about 100,000 British and German troops took part, 24–26 December 1914 (https://en.wikipedia.org/wiki/Christmas_truce, fetched 2026-12-19).
- **WWII.** High risk. It includes the Holocaust and Nanjing, and the market is held by archival-footage channels. Not suited to an early series.
- **Korean War.** High risk. The war is still technically unresolved, North–South politics are live, and the content is mostly combat and civilian suffering. The sleep-format supply is small and gets few views (median 503).
- **Korea 1910–1945, China (Nanjing, Opium Wars), India (Partition, famines), Japan (colonial rule).** These touch national memory in several countries, and the comment sections of large videos are likely to be contested. That is an expectation from common knowledge: **UNVERIFIED**, comments were not sampled. Sleep channels in the sample handle these periods by covering whole-dynasty or whole-country arcs and passing quickly over atrocities. For example, Bedtime & Historian's Korea title is framed as "How One Nation Became Two". This is an observation from titles only; scripts were not reviewed.
- **Britain, US, Edo Japan, Joseon daily life.** Low risk when framed as daily life. Empire and slavery episodes need care and should not be in the first episodes.

---

## 6. Platform risk common to all areas: AI-made sleep content

- Autocomplete for "history for sleep" includes "not ai", "no ai" and "no ads no ai". "History to fall asleep to" and "fall asleep to history" also return "no ai" variants (YouTube autocomplete, 2026-12-19).
- High-performing titles advertise human or non-AI production: Historically "[No AI]" (10,628,240 views), Beginning To Now "(NO AI)" (1,476,392), ASMR Historian "Human Voiced, No Ads".
- Wccftech (2025-09-03, https://wccftech.com/people-are-going-to-sleep-while-listening-to-ai-generated-trash-on-youtube/) criticises AI-generated sleep-history channels and names Sleepless Historian, Boring History Bites, History Before Sleep, The Snoozetorian, Historian Sleepy and Dreamoria. Its example is a Sleepless Historian video that jumps topics mid-way.
- YouTube renamed its "repetitious content" monetisation rule to "inauthentic content" from 2025-07-15. YouTube called it a clarification, but enforcement against mass-produced, repetitive videos is the stated aim (TechCrunch 2025-07-09, https://techcrunch.com/2025/07/09/youtube-prepares-crackdown-on-mass-produced-and-repetitive-videos-as-concern-over-ai-slop-grows; Search Engine Journal, https://www.searchenginejournal.com/youtube-targets-mass-produced-content-in-monetization-update/550337/).

Implication for topic choice: hand-built paper dioramas and a tightly scoped series with real sources help separate the channel from the "AI slop" these viewers are filtering out. This argues for a finite, well-researched series (WWI 1914–1918, or one city in one century) rather than open-ended "100 facts" compilations. Whether the narration voice will be synthetic is a decision for the owner. The demand data above does not settle it.

---

## 7. Natural series structure and proposed episode lists (top 3 areas)

Dates for Joseon were checked against https://en.wikipedia.org/wiki/Joseon (fetched 2026-12-19). Dates in the lists below are standard textbook dates and were **not individually re-verified** for this document. Check each one at the script stage.

### 7.1 Britain: "A Quiet History of Britain" (start with Victorian London; 12 episodes)

| # | Title | Period |
|---|---|---|
| 1 | A Winter Night in Victorian London | 1840s–1890s (one night, one street) |
| 2 | Inside a London Terrace House, Room by Room | 1850s |
| 3 | The Thames at Night: Watermen, Docks and Lamplighters | 1830s–1880s |
| 4 | The Great Exhibition: A Glass Palace in Hyde Park | 1851 |
| 5 | A Year in a Victorian Market Town | 1860s |
| 6 | Below Stairs: A Day with the Servants of a Country House | 1870s–1900s |
| 7 | The Railway Comes to the Village | 1830s–1860s |
| 8 | Christmas in Victorian England | 1840s–1890s |
| 9 | Life on a Medieval English Manor | c. 1100–1350 |
| 10 | A Tudor Market Town Through the Seasons | 1500s |
| 11 | Georgian Bath: Spa Days and Assembly Rooms | c. 1720–1820 |
| 12 | Edwardian Summer: The Last Long Afternoon | 1901–1914 (leads into the WWI series) |

Why this shape: the breakout titles in §3.3 are all "life inside a place or time", not reigns and battles. Episode 12 hands viewers over to the WWI series.

### 7.2 World War I: "The Great War, Gently" (12 episodes, by year and setting)

| # | Title | Period / front |
|---|---|---|
| 1 | The Last Summer: Europe Before the War | June–July 1914 |
| 2 | Marching Out: The Autumn of 1914 | Aug–Nov 1914, Western Front |
| 3 | The Christmas Truce | 24–26 Dec 1914 |
| 4 | A Night in the Trenches | 1915, Western Front daily life |
| 5 | Gallipoli: The Beaches and the Cliffs | Apr 1915 – Jan 1916 |
| 6 | Letters Home: The Post That Crossed the Channel | 1914–1918 |
| 7 | 1916: The Long Year (Verdun and the Somme, told from the rear lines) | 1916 |
| 8 | The Home Front: Kitchens, Factories and Ration Books | 1914–1918, Britain |
| 9 | War at Sea: Scapa Flow and the Quiet Fleets | 1914–1918 |
| 10 | The Eastern Front and the Russian Winter | 1914–1917 |
| 11 | 1918: The Last Hundred Days | Aug–Nov 1918 |
| 12 | The Eleventh Hour, and After: Armistice and Remembrance | 11 Nov 1918 – 1920s |

Shorts: one 30–60 s piece per episode, plus a Christmas Truce Short scheduled for December 2027.

### 7.3 US (alternate second series): "Early America, Slowly" (12 episodes)

| # | Title | Period |
|---|---|---|
| 1 | A Year in Plymouth Colony | 1620–1621 |
| 2 | Life in a New England Village | 1690s–1750s |
| 3 | Colonial Philadelphia by Lamplight | 1750s–1770s |
| 4 | The American Revolution, Told Gently | 1775–1783 |
| 5 | Lighthouses and Harbours of the Early Republic | 1790s–1830s |
| 6 | Down the Mississippi on a Steamboat | 1820s–1850s |
| 7 | The Oregon Trail: Six Months to the Pacific | 1840s–1860s |
| 8 | A Prairie Homestead Through the Seasons | 1862–1890s |
| 9 | Gold Rush California | 1848–1855 |
| 10 | Life in the Wild West Town | 1870s–1880s |
| 11 | Ellis Island and the Tenements of New York | 1892–1920s |
| 12 | The Gilded Age: Mansions and Mill Towns | 1870s–1900 |

### 7.4 For later reference: Korea (Joseon) as a future sub-series

Structure by era: founding and Hanseong (1392–1418) → Sejong and Hunminjeongeum (1418–1450; promulgated 1446) → early Joseon village life → Imjin War aftermath (post-1598) → Yeongjo and Jeongjo (1724–1800) → late Joseon markets and seasons → Gojong, opening ports and the Treaty of Ganghwa (1876) → Korean Empire (1897–1910). Dates are from Wikipedia "Joseon", fetched 2026-12-19. Recommendation: introduce it inside an established channel as a "daily life" strand ("A Year in a Joseon Village", "Inside Gyeongbokgung"), not as the launch series.

---

## 8. Ranking

| Rank | Area | Demand | Competition | Visual fit | Sensitivity | Verdict |
|---|---|---|---|---|---|---|
| 1 | Britain (daily life, Victorian first) | High (median 127,688 for "british history for sleep"; 25 long videos ≥100k) | Crowded, but small channels still break out (§3.3) | High | Low | **First series** |
| 2 | WWI | Very high general demand (Epic History 24.9M); sleep median only 18,226 | 24 channels, none dominant | High if "life in" framing | Medium | **Second series** |
| 3 | US (colonial–frontier) | High (median 100,464; above channel median in 3 of 4 channels) | Moderate | High | Low–medium | Close alternate to #2 |
| 4 | Edo / feudal Japan | Medium (narrated hits 275k–614k; median low) | Moderate | High | Low | Good third series |
| 5 | Medieval (pan-European) | Highest (median 208,666) | Dominated by Sleepless Historian (15 of 40) | High | Low | Hard to stand out |
| 6 | Ancient Egypt / Rome | High | Crowded | Medium (needs monumental sets) | Low | Not on the owner's list; noted |
| 7 | WWII | High, but held by Timeline (5.9M subs) | Very strong | Low | High | Avoid early |
| 8 | China | Low in sleep format (median 1,808) | Fragmented | Medium | Medium–high | Later |
| 9 | Korea / Joseon | Low (median 77–202) | Many tiny channels | High | Medium (colonial period) | Later sub-series |
| 10 | India | Signal unclear; East India Co. angle strong | Unclear | Medium | High | Later, via British-empire angle |
| 11 | Korean War | Low in sleep format (median 503) | Small | Low | High | Avoid |

---

## 9. Unverified or open items

- **Google Trends.** No data. The API returned HTTP 429 on 2026-12-19.
- **Search volumes.** Autocomplete shows that phrasings exist, not how many people search them.
- **Search sample bias.** The top-40 ranking comes from an unauthenticated US client on one day and is personalised and volatile.
- **India median.** Contaminated by generic results.
- **Topic tagging in §3.2.** Done by keyword regex on titles, with small n in many cells. Flat-list view counts are rounded by YouTube.
- **"Sleepy Time Historian" (177 subs, 3.0M views).** Possibly a renamed or collab channel; not checked.
- **Comment-section hostility** on Korea, China, India and Japan colonial topics. Not sampled.
- **Revenue and RPM by topic.** Not researched. No figures are given.
- **Episode dates** in §7.1–7.3. Not individually re-verified; check at the script stage.
- **Shorts data.** Noisy; only the Christmas Truce signal is clear.
- Raw data (search JSONL, autocomplete) was kept in `/tmp/histresearch/` on the research machine, which is temporary and was not copied into the repository.
