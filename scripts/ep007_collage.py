"""EP007 문서 콜라주 — Is Kalshi Gambling? 숏 목록만. 부품은 scripts/collage_kit.py.

사용: python3 -I scripts/ep007_collage.py [final] → output/007/03_work/collage/ 에서 npx hyperframes render
숫자: 전부 episodes/007/02_research.md 번호(주석 #N). 새 톤(2026-12-03): 화면에 숫자, 나레이션은 이야기.
썸네일 구간: s1_06 제목 숏 — 제목 문장 뒤 2.967초 정지(episodes/007/pauses.json).
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from golden_kit import fill, fit_size, no_break_hyphen
from collage_kit import bars, card, fork, note, pair, single, stamp, strip, tags, timing, word, write

L, END, G2 = timing("007")
S = lambda k: L[k]
T = lambda k, d: round(L[k] + d, 3)   # 줄 시작 + d초
FORT = "Source: Fortune, Jan 5, 2026"
KAL = "Source: Kalshi Help; Kalshi fee schedule filed with the CFTC"
POLY = "Source: Polymarket Docs, Fees"
ROB = "Source: Robinhood Help; Decrypt (Q3 2026 results)"
FF = "Source: FinanceFeeds, Dec 1, 2026 (Artemis data) &middot; notional volume"
PEW = "Source: Pew Research Center, Sep 23, 2026 (data from The Block)"
CFTC = "Source: CFTC Press Release 9281-26 (Aug 11, 2026)"
COURT = "Source: CNBC; Lawfold case tracker"
SCOTUS = "Source: SCOTUSblog, Flaherty v. KalshiEX (No. 26-299)"
CFTC22 = "Source: CFTC Press Release 8478-22 (Jan 3, 2022); The Block"
ENF = "Source: CFTC Press Release 9185-26 (Feb 25, 2026); CNBC"
WASH = "Source: Fortune, Nov 7, 2025 (Columbia study, not peer reviewed)"
AGE = "Source: Robinhood Help; Fortune, Aug 31, 2026 (CNN analysis)"
NCPG = "National Council on Problem Gambling"

GCFG = {"title": "IS KALSHI<br/>GAMBLING?", "kicker": "PREDICTION MARKETS", "number": "10&times;",
        "caption": "more traded than a year<br/>ago (Nov 2026)"}   # #18
TITLE = fill("thumbnail", title=no_break_hyphen(GCFG["title"]), title_size=fit_size(GCFG["title"], 1187 - 2 * 89, by="word"),
             kicker=GCFG["kicker"], number=GCFG["number"], number_color="var(--g-bad)", caption=GCFG["caption"])

SHOTS = {   # 줄 id → (화면, 출처)
    "s1_01": (strip("JANUARY 3: MADURO IS ARRESTED.", S("s1_01")), FORT),   # #26
    "s1_02": (single(T("s1_02", 0.5), "5.5%", "bad", "THE ODDS, AT ONE POINT", "Maduro out by Jan 31")
              + stamp("$30,000+ BET", T("s1_02", 2.0), 520, 680, color="var(--g-ink)"), FORT),   # #26
    "s1_03": (pair(S("s1_03"), ("$30K+", "neutral", "PUT IN", "days before"), ("$436K", "good", "TAKEN HOME", "net, after the arrest"), gap=1.5), FORT),   # #26
    "s1_04": (word(233, "POLYMARKET", "where the Maduro bet was", T("s1_04", 0.3), 31)
              + word(1077, "KALSHI", "$121.3B traded in Nov 2026", T("s1_04", 2.5), 32, rot=1.618), FF),   # #18
    "s1_05": (tags(T("s1_05", 1.5), ["GAMBLING? SORT OF.", "LEGAL? DEPENDS WHERE.", "RIGGED? NOT BY THE HOUSE."], y=377, seed=120, step=1.3), ""),
    "s1_06": (f'<div class="pop full" data-t="{S("s1_06")}" data-r="0">{TITLE}</div>', ""),
    "s2_01": (strip("WILL THE CHIEFS WIN ON SUNDAY?", S("s2_01")), ""),
    "s2_02": (pair(S("s2_02"), ("YES", "good", "$1 IF RIGHT", "$0 if wrong"), ("NO", "bad", "$1 IF RIGHT", "$0 if wrong"), gap=1.0), ROB),   # #1
    "s2_03": (pair(S("s2_03"), ("62&cent;", "good", "YES", "&asymp; a 62% chance"), ("38&cent;", "neutral", "NO", "example prices"), gap=1.0), ""),
    "s2_04": (fork(S("s2_04"), '<div class="fk">YOU</div>', '<div class="fk">A STRANGER</div>')
              + stamp("NOT THE APP", T("s2_04", 3.0), 700, 700), ""),
    "s2_05": (strip("SO HOW DOES THE APP GET RICH?", S("s2_05")), ""),
    "s3_01": (strip("FEES. ON EVERY TRADE.", S("s3_01")), KAL),   # #2
    "s3_02": (bars(S("s3_02"), [("AT 10&cent;", "0.6&cent;", 0.63, "neutral"), ("AT 30&cent;", "1.5&cent;", 1.47, "neutral"),
                                ("AT 50&cent;", "1.75&cent;", 1.75, "bad"), ("AT 70&cent;", "1.5&cent;", 1.47, "neutral"),
                                ("AT 90&cent;", "0.6&cent;", 0.63, "neutral")], "KALSHI FEE PER CONTRACT = 0.07 &times; P &times; (1&minus;P)",
                   times=[T("s3_02", 3.0 + i * 0.8) for i in range(5)]), KAL),   # #3
    "s3_03": (single(T("s3_03", 0.5), "$1.25", "bad", "IN FEES", "100 sports shares at 50&cent;, Polymarket"), POLY),   # #4
    "s3_04": (single(T("s3_04", 2.0), "$173M", "good", "ROBINHOOD", "event-contract revenue, one quarter (Q3 2026)"), ROB),   # #6
    "s3_05": (strip("YOU WIN OR LOSE. THE EXCHANGE GETS PAID.", S("s3_05")), ""),
    "s4_01": (bars(S("s4_01"), [("NOV 2025", "$14.9B", 14.9, "neutral"), ("NOV 2026", "$147.7B", 147.7, "bad")],
                   "TRADED IN ONE MONTH, ALL PREDICTION MARKETS", times=[T("s4_01", 3.0), T("s4_01", 5.0)]), FF),   # #18
    "s4_02": (strip("BIGGER THAN THE CASH PUT IN.", S("s4_02"))
              + note("Every contract counts at its $1 face value, even a 5&cent; long shot.", T("s4_02", 1.0)), PEW),   # #19
    "s4_03": (bars(S("s4_03"), [("SPORTS", "$31.4B", 31.4, "bad"), ("EVERYTHING ELSE", "$8.7B", 8.7, "neutral")],
                   "KALSHI, JULY 2026", times=[T("s4_03", 2.5), T("s4_03", 4.0)]), PEW),   # #29
    "s4_04": (pair(S("s4_04"), ("$40B", "neutral", "SPORTSBOOKS", "legal US bets, Q1 2026"),
                   ("&asymp;$40B", "bad", "PREDICTION MARKETS", "sports traded, Q1 2026"), gap=4.0), PEW),   # #20
    "s4_05": (strip("SO WHY ISN'T IT SPORTS BETTING?", S("s4_05")), ""),
    "s5_01": (word(233, "CFTC", "federal regulator of futures", T("s5_01", 1.5), 33)
              + word(1077, "NOT STATE GAMING BOARDS", "", T("s5_01", 4.0), 34, rot=1.618), CFTC),   # #16
    "s5_02": (stamp("NICE TRY.", T("s5_02", 0.3), 600, 400), ""),
    "s5_03": (tags(T("s5_03", 2.5), ["3RD CIRCUIT: KALSHI", "9TH CIRCUIT: NEVADA", "6TH CIRCUIT: OHIO, TENNESSEE"], y=377, seed=130, step=1.6)
              + note("Most rulings are early-stage, not final.", T("s5_03", 6.0), y=700), COURT),   # #11 #12 #13
    "s5_04": (single(T("s5_04", 0.5), "$36B+", "bad", "NEW YORK SUES KALSHI", "July 31, 2026"), CFTC),   # #16
    "s5_05": (word(233, "EMERGENCY ORDER", "CFTC to Kalshi: keep operating", T("s5_05", 1.0), 35)
              + word(1077, "9 STATES SUED", "AZ &middot; CT &middot; IL &middot; KY &middot; MN &middot; NM &middot; NY &middot; RI &middot; WI", T("s5_05", 3.5), 36, rot=1.618)
              + note("&ldquo;&hellip;a patchwork of state gaming laws.&rdquo; &mdash; CFTC Chair Selig", T("s5_05", 6.5), y=600), CFTC),   # #16 #17
    "s5_06": (word(656, "SUPREME COURT?", "New Jersey asks the justices to step in", T("s5_06", 0.5), 37)
              + stamp("KALSHI REPLY DUE DEC 7", T("s5_06", 3.5), 380, 640), SCOTUS),   # #15
    "s5_07": (pair(S("s5_07"), ("YES", "good", "FEDERALLY", ""), ("?", "bad", "IN YOUR STATE", "still being fought"), gap=2.0)
              + stamp("THAT'S THE FIGHT", G2, 560, 680), ""),   # 0.618T 클라이맥스
    "s6_01": (single(T("s6_01", 1.0), "$1.4M", "bad", "2022 FINE, POLYMARKET", "for running unregistered markets"), CFTC22),   # #7
    "s6_02": (single(T("s6_02", 2.0), "$112M", "neutral", "BUYS A US EXCHANGE", "then returns to the US"), CFTC22),   # #8
    "s6_03": (bars(S("s6_03"), [("JAN 2026", "4%", 4, "neutral"), ("JUL 2026", "39%", 39, "good")],
                   "SHARE OF POLYMARKET TRADING VIA ITS US APP", times=[T("s6_03", 1.0), T("s6_03", 2.5)]), PEW),   # #9
    "s6_04": (strip("LEGAL NOW. BUT IS IT RIGGED?", S("s6_04")), ""),
    "s7_01": (strip("NOT BY THE HOUSE.", S("s7_01")), ""),
    "s7_02": (fork(S("s7_02"), '<div class="fk">YOU</div>', '<div class="fk">WHO KNOWS?</div>'), ""),
    "s7_03": (single(T("s7_03", 0.5), "5 YRS", "bad", "BANNED", "3 congressional candidates bet on their own races"), ENF),   # #25
    "s7_04": (single(T("s7_04", 1.0), "$20K+", "bad", "YOUTUBE EDITOR PENALTY", "plus a 2-year ban &middot; insider rules apply"), ENF),   # #24
    "s7_05": (single(T("s7_05", 1.0), "~25%", "bad", "LOOKED LIKE WASH TRADING", "Polymarket, over 3 years"), WASH),   # #23
    "s7_06": (strip("NO EVIDENCE OF INSIDE INFO. JUST TIMING.", S("s7_06")), FORT),   # #26
    "s8_01": (pair(S("s8_01"), ("21", "neutral", "SPORTSBOOKS", "minimum age, most states"), ("18", "bad", "THESE APPS", "minimum age"), gap=3.0), AGE),   # #1 #21
    "s8_02": (single(T("s8_02", 0.5), "$5.4B", "bad", "AGES 18&ndash;21 ON KALSHI", "traded this year"), AGE),   # #21
    "s9_01": (strip("GAMBLING? THE COURTS ARE STILL DECIDING.", S("s9_01")), ""),
    "s9_02": (stamp("REGULATED. NOT A SCAM.", T("s9_02", 0.3), 300, 420, color="var(--g-good)"), ""),
    "s9_03": (strip("RIGGED? NOT BY THE APP.", S("s9_03")), ""),
    "s9_04": (strip("THE EXCHANGE WINS EVERY TRADE.", S("s9_04")), ""),
    "s9_05": (single(T("s9_05", 0.3), "HELP", "neutral", "1-800-MY-RESET", NCPG), ""),   # #28
}

if __name__ == "__main__":
    write("007", L, END, SHOTS, "final" in sys.argv)
