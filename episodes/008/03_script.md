# EP008 — 3단계 대본 v1: Why Is My Electric Bill So High?

- 검색 질문(유튜브 자동완성 계열): why is my electric bill so high, why are electricity prices going up, are data centers raising electric bills, what is a capacity charge.
- 톤: `docs/voice.md`(2026-12-03). 장면으로 시작, 단락당 숫자 하나, 출처 이름은 화면 하단·설명란, 첫 10초 안에 답.
- 숫자는 전부 `02_research.md` 번호([#n]). 시장감시인 수치는 "estimate"(반사실 추정)로 말한다. 전망은 화면에 "PROJECTION" 표시.
- 쓰지 않는 숫자: "취소분 42%/4,017 MW"(원문 미확인), 펜실베이니아 요금(원문 미확인), $554.72(원문 미확인).
- 훅 채점(hookscore.py, 직전 편 EP007 41): **E 52 채택**, A 49 차점. 정확성 때문에 버린 안: "9x for electricity"(용량 가격이지 전기값이 아님), "$29B receipt"(가정 부담액이 아님), "$20 a month"(일부 전력사만).
- 화면: 오프닝 8초는 papercraft(종이 마을 + 접혀 올라오는 데이터센터 상자). 그 뒤 문서 콜라주. 썸네일 구간: 제목 문장 뒤 정지.

## 1. Hook

In thirteen states, you pay a hidden monthly charge that jumped nine times over. Data centers are the main reason. [#4, #10]

`[PAPERCRAFT] paper town at dusk; a long grey box folds up behind the houses, power lines tighten toward it`

So, is AI why your electric bill is so high? Partly. If you're on the eastern grid, it's a real piece of your bill. Everywhere else, the bigger reasons are the wires and the gas.

Here's how to tell which one you're paying for.

`[TITLE] WHY IS MY ELECTRIC BILL SO HIGH?`

## 2. The bill

Last June, families in New Jersey opened their electric bills and found them up about twenty-five dollars a month. In one go. [#14]

`[COLLAGE] torn bill corner: "+$22.67 to +$28.02 / month — effective June 1, 2025" · NJ BPU`

The state's regulators didn't blame the weather. They named something most people have never heard of: a power auction. "The main driver," they called it. [#14]

`[ARTICLE] NJ BPU, Feb 12 2025 — highlight "the main driver of these increases"`

It's not just New Jersey. Across the U.S., the average home paid just under fourteen cents per kilowatt-hour in 2021. By 2025, it was over seventeen. [#1]

`[CHART] line: 13.66¢ (2021) → 17.23¢ (2025) · EIA`

But that auction is the part almost nobody sees. So what is it?

## 3. The hidden charge

Picture the hottest afternoon of the year, three years from now. Every air conditioner is on. The grid has to be sure there are enough power plants ready that day.

So the grid operator in the East, called PJM, runs an auction years ahead. Power plants promise to be there, and get paid for the promise. That payment is called a capacity price, and it ends up inside your bill. [#4]

`[COLLAGE] paper map: 13 states + DC shaded · label "PJM"`

For the year starting June 2024, that price was about twenty-nine dollars per megawatt, per day. [#4]

For the next year, it was two hundred and seventy. [#4]

`[STAMP] $28.92 → $269.92 · 9.3×`

That's the jump that landed in New Jersey's bills. And it didn't come back down. The next three auctions all hit the maximum price allowed. [#5, #6, #7]

`[CHART] four torn bars: $269.92 · $329.17 · $333.44 · $325 — "CAP" tag on last three`

But a price doesn't jump nine times on its own. Something on the other side of the auction had to change.

## 4. Why it jumped

The grid's demand forecast went up. Fast.

PJM's actual summer peak rose by about nine thousand megawatts in two years. A forecast written in 2022 had expected growth of about half a percent a year. [#11]

`[CHART] peak load: 148,890 MW (2024) → 158,005 MW (2026)`

And what was pushing the forecast up? The grid's independent watchdog, the market monitor, has a one-word answer: data centers. Its words: data center growth is "the primary reason." [#10]

One large data center can use as much electricity as a hundred thousand homes. [#19]

`[CUTOUT] one grey warehouse vs a grid of 100,000 tiny houses · Ohio Consumers' Counsel`

So the monitor ran the numbers both ways. The latest auction cost about sixteen point four billion dollars. Take the data centers out of the forecast, and by its estimate, that bill drops by about six point three billion. Thirty-eight percent. [#9]

`[STAMP] $6.3B of $16.4B — ESTIMATE`

Add up the last four auctions, and the monitor's estimate is twenty-nine point four billion dollars. [#8]

That's not all on households. Stores, offices, and factories pay their share too. But it is real money, and it shows up in real bills.

And here's the part most people miss.

## 5. Paying for power that may never come

That forecast includes data centers that, in the monitor's words, have "already been canceled," or are unlikely to show up on time. [#12]

`[ARTICLE] Monitoring Analytics, Nov 12 2026 — highlight "already been canceled"`

Look at one utility in Virginia. It says it has more than fifty gigawatts of data center demand "in various stages of contracting." The part with signed power contracts is about ten. [#29]

`[CHART] two bars: 50+ GW "in various stages" · 10.4 GW signed`

About the latest auction, the monitor is blunt: without the forecast data center load, there would have been no shortage at all. [#9]

So if you live on this grid, part of your bill is paying for plants to serve demand that is still, partly, a guess.

But that's only one grid. What about everyone else?

## 6. The bigger reasons

Here's where the story gets more complicated.

Even inside PJM, the capacity price wasn't the biggest thing. In 2025, it added about nine-tenths of a cent per kilowatt-hour to wholesale costs. Higher fuel prices added almost twice that. [#25]

`[CHART] two bars, PJM 2025: capacity +0.9¢ · fuel +1.7¢ · LBNL`

Natural gas for power plants cost thirty-six percent more in 2025 than the year before. [#24]

And across the country, the bigger story is the wires: the poles, lines, and transformers that bring power to your street. The U.S. energy agency points to rising transmission and distribution costs. [#2]

`[COLLAGE] paper utility pole, tags: "WIRES" · "GAS" · "DISASTERS" · "DATA CENTERS" (smallest)`

Then there's a twist. Researchers at Berkeley Lab compared states from 2019 to 2025. The states where demand grew fastest generally saw prices fall, after inflation. More customers spread the fixed cost of the wires over more sales. [#23]

They found data centers "do not appear to alter" that. But they added a warning: "Past need not be prelude." And they named PJM as the exception. [#23]

`[ARTICLE] LBNL, Jul 2026 — highlight "Past need not be prelude"`

So, outside the eastern grid, AI is not the main reason your bill is up. Inside it, it's one real piece.

## 7. Did it stop?

In New Jersey, the next year's bill change was almost flat. One utility went up two dollars and twenty-three cents a month. Another went down. [#15]

`[CHART] NJ June 2026: −1.8% to +1.6%`

Partly because a price cap was agreed for these auctions. The spike happened once. It didn't keep climbing. [#15]

But the cap doesn't erase the step. Those higher prices are still in the bill. And for the next auction, the market monitor estimates another five to ten billion dollars in data-center-related costs. [#12]

`[STAMP] +$5–10B — PROJECTION`

Data centers used four point seven percent of all U.S. electricity in 2024. By 2030, the main projection is almost twelve. [#21]

`[CHART] 4.7% (2024) → 11.8% (2030, PROJECTION, range 9.5–15.3%)`

So who should pay for that?

## 8. Who pays next

Some states have started to answer.

In Ohio, new data centers over twenty-five megawatts now have to pay for at least eighty-five percent of the power they sign up for, used or not. [#27]

`[COLLAGE] paper contract stamp: "85% MINIMUM · UP TO 12 YEARS" · PUCO 2025`

Virginia created a new rate class for the biggest users, starting in 2027, with fourteen-year contracts and exit fees if they walk away. [#28]

The idea is simple. If a data center gets canceled, the bill for its power plant shouldn't land on you.

## 9. Close

So, why is your electric bill so high?

If you're on the eastern grid, part of it is a hidden capacity charge, and data centers are the main reason that charge jumped.

Everywhere else, it's mostly the wires, the gas, and disaster costs. [#2, #24]

To find out which one you're paying for, look up your utility. If it's in PJM, you're helping pay for the data center buildout. The question is whether you'll still be paying for the parts of it that never get built.

`[END] paper town; the grey box half-folded, lights on in the houses`
