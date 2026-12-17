"""EP008 문서 콜라주 — Why Is My Electric Bill So High? 숏 목록만. 부품은 scripts/collage_kit.py.

사용: python3 -I scripts/ep008_collage.py [final|test] → output/008/03_work/collage/ 에서 npx hyperframes render
숫자: 전부 episodes/008/02_research.md 번호(주석 #N). 시장감시인 수치는 ESTIMATE, 전망은 PROJECTION 표시.
오프닝: papercraft 클립(output/008/03_work/papercraft/frames/opener.mp4, 0~8초)이 있으면 맨 위에 깐다.
썸네일 구간: s1_03 제목 숏 — 제목 문장 뒤 2.967초 정지(episodes/008/pauses.json).
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from golden_kit import fill, fit_size, no_break_hyphen
from collage_kit import bars, note, pair, single, stamp, strip, tags, timing, word, write

L, END, G2 = timing("008")
S = lambda k: L[k]
T = lambda k, d: round(L[k] + d, 3)   # 줄 시작 + d초
OPENER = Path(__file__).resolve().parent.parent / "output/008/03_work/papercraft/frames/opener.mp4"
NJ = "Source: New Jersey Board of Public Utilities, Feb 12, 2025"
NJ26 = "Source: New Jersey Board of Public Utilities, Feb 12, 2026"
EIA = "Source: U.S. EIA, Electric Power Monthly, Table 5.3"
EIA2 = "Source: U.S. EIA, Short-Term Energy Outlook, Dec 2026"
PJM = "Source: PJM Inside Lines, capacity auction results (2024&ndash;2026)"
IMM = "Source: Monitoring Analytics (PJM market monitor), Oct 30, 2026 &middot; estimate"
IMMQ = "Source: Monitoring Analytics, Q3 2026 State of the Market &middot; projection"
OCC = "Source: Ohio Consumers' Counsel, Quick Facts: Data Centers in Ohio"
LBNL = "Source: Berkeley Lab &amp; Brattle, Retail Electricity Price Trends, 2026 Edition"
LBNL21 = "Source: Berkeley Lab, U.S. Data Center Energy Usage Report, 2025 Update"
DOM = "Source: Dominion Energy Q1 2026 earnings call (transcript)"
OHIO = "Source: Utility Dive, Jul 10, 2025; Ohio Consumers' Counsel"
VA = "Source: Virginia SCC Final Order, PUR-2025-00058, Nov 25, 2025"

GCFG = {"title": "DATA<br/>CENTERS", "kicker": "PJM CAPACITY PRICE", "number": "9.3&times;",
        "caption": "2024 &rarr; 2025<br/>13 states + DC"}   # #4
TITLE = fill("thumbnail", title=no_break_hyphen(GCFG["title"]), title_size=fit_size(GCFG["title"], 1187 - 2 * 89, by="word"),
             kicker=GCFG["kicker"], number=GCFG["number"], number_color="var(--g-bad)", caption=GCFG["caption"])

SHOTS = {   # 줄 id → (화면, 출처)
    "s1_01": (strip("A HIDDEN CHARGE. UP 9&times;.", S("s1_01")), PJM),   # #4 (오프닝 클립 아래 깔림)
    "s1_02": (word(233, "EASTERN GRID", "partly data centers", S("s1_02"), 21)
              + word(1077, "ELSEWHERE", "mostly wires &amp; gas", T("s1_02", 4.0), 22, rot=1.618), ""),
    "s1_03": (f'<div class="pop full" data-t="{S("s1_03")}" data-r="0">{TITLE}</div>', PJM),
    "s2_01": (single(T("s2_01", 1.5), "+$25", "bad", "A MONTH, NEW JERSEY", "avg. home, from June 1, 2025 (+$22.67 to +$28.02)"), NJ),   # #14
    "s2_02": (stamp("&ldquo;THE MAIN DRIVER&rdquo;", T("s2_02", 1.0), 520, 420)
              + note("NJ regulators on PJM's capacity auction results.", T("s2_02", 2.5), y=700), NJ),   # #14
    "s2_03": (bars(S("s2_03"), [("2021", "13.66&cent;", 13.66, "neutral"), ("2025", "17.23&cent;", 17.23, "bad")],
                   "U.S. AVERAGE HOME PRICE PER KWH", times=[T("s2_03", 3.0), T("s2_03", 6.0)]), EIA),   # #1
    "s2_04": (strip("SO WHAT IS THIS AUCTION?", S("s2_04")), ""),
    "s3_01": (strip("THE HOTTEST DAY, 3 YEARS FROM NOW.", S("s3_01")), ""),
    "s3_02": (word(233, "PJM", "runs the grid for 13 states + DC", T("s3_02", 1.0), 31)
              + word(1077, "CAPACITY PRICE", "paid to plants for a promise to be there", T("s3_02", 6.0), 32, rot=1.618), PJM),   # #4
    "s3_03": (single(T("s3_03", 0.5), "$28.92", "neutral", "PER MW, PER DAY", "delivery year from June 2024"), PJM),   # #4
    "s3_04": (single(T("s3_04", 0.2), "$269.92", "bad", "PER MW, PER DAY", "delivery year from June 2025"), PJM),   # #4
    "s3_05": (bars(S("s3_05"), [("25/26", "$269.92", 269.92, "bad"), ("26/27", "$329.17", 329.17, "bad"),
                                ("27/28", "$333.44", 333.44, "bad"), ("28/29", "$325", 325, "bad")],
                   "PJM CAPACITY PRICE, $/MW-DAY &middot; LAST 3 = MAX ALLOWED (CAP)", times=[T("s3_05", 2.0 + i * 0.8) for i in range(4)]), PJM),   # #4-#7
    "s3_06": (strip("SOMETHING ELSE CHANGED.", S("s3_06")), ""),
    "s4_01": (strip("THE FORECAST WENT UP. FAST.", S("s4_01")), ""),
    "s4_02": (bars(S("s4_02"), [("2024", "148,890 MW", 148.89, "neutral"), ("2026", "158,005 MW", 158.005, "bad")],
                   "PJM ACTUAL SUMMER PEAK", times=[T("s4_02", 1.0), T("s4_02", 3.0)])
              + note("A 2022 forecast expected about 0.5% a year.", T("s4_02", 6.0), y=760), IMM),   # #11
    "s4_03": (stamp("&ldquo;THE PRIMARY REASON&rdquo;", T("s4_03", 5.0), 480, 420)
              + note("Market monitor, on data center load growth.", T("s4_03", 6.5), y=700), IMM),   # #10
    "s4_04": (pair(S("s4_04"), ("1", "bad", "LARGE DATA CENTER", ""), ("100,000", "neutral", "HOMES", "same electricity, up to"), gap=1.5), OCC),   # #19
    "s4_05": (bars(S("s4_05"), [("ACTUAL", "$16.4B", 16.41, "neutral"), ("DATA CENTERS' PART", "$6.3B", 6.27, "bad")],
                   "2028/29 AUCTION &middot; ESTIMATE", times=[T("s4_05", 2.0), T("s4_05", 6.0)])
              + stamp("38%", T("s4_05", 9.0), 900, 620), IMM),   # #9
    "s4_06": (single(T("s4_06", 1.5), "$29.4B", "bad", "LAST 4 AUCTIONS", "data center load, market monitor estimate"), IMM),   # #8
    "s4_07": (tags(T("s4_07", 1.0), ["HOMES", "STORES", "OFFICES", "FACTORIES"], y=377, seed=130, step=0.6)
              + note("All customers share the cost.", T("s4_07", 3.5), y=700), ""),
    "s4_08": (strip("THE PART MOST PEOPLE MISS.", S("s4_08")), ""),
    "s5_01": (stamp("&ldquo;ALREADY BEEN CANCELED&rdquo;", T("s5_01", 2.5), 420, 420)
              + note("Included in the forecast used for the auction.", T("s5_01", 4.5), y=700), IMMQ),   # #12
    "s5_02": (bars(S("s5_02"), [("IN VARIOUS STAGES", "50+ GW", 50, "neutral"), ("SIGNED CONTRACTS", "&asymp;10.4 GW", 10.4, "bad")],
                   "ONE VIRGINIA UTILITY'S DATA CENTER DEMAND", times=[T("s5_02", 2.5), T("s5_02", 8.0)]), DOM),   # #29
    "s5_03": (strip("NO DATA CENTER FORECAST, NO SHORTAGE.", S("s5_03")), IMM),   # #9
    "s5_04": (stamp("PART GUESS", T("s5_04", 3.0), 560, 600), ""),
    "s5_05": (strip("WHAT ABOUT EVERYONE ELSE?", S("s5_05")), ""),
    "s6_01": (strip("IT GETS MORE COMPLICATED.", S("s6_01")), ""),
    "s6_02": (bars(S("s6_02"), [("CAPACITY", "+0.9&cent;", 0.9, "neutral"), ("FUEL", "+1.7&cent;", 1.7, "bad")],
                   "PJM WHOLESALE COST PER KWH, 2025", times=[T("s6_02", 4.0), T("s6_02", 9.0)]), LBNL),   # #25
    "s6_03": (single(T("s6_03", 0.8), "+36%", "bad", "NATURAL GAS FOR POWER", "2025 vs 2024"), LBNL),   # #24
    "s6_04": (tags(T("s6_04", 1.0), ["POLES", "LINES", "TRANSFORMERS"], y=300, seed=140, step=0.8)
              + stamp("THE WIRES", G2, 560, 640), EIA2),   # #2 · 0.618T 클라이맥스
    "s6_05": (strip("FASTEST DEMAND GROWTH &rarr; PRICES FELL", T("s6_05", 4.0))
              + note("Real (inflation-adjusted) retail prices, by state, 2019&ndash;2025.", T("s6_05", 6.0), y=700), LBNL),   # #23
    "s6_06": (word(233, "&ldquo;DO NOT APPEAR TO ALTER&rdquo;", "data centers, by state", T("s6_06", 0.5), 33)
              + word(1077, "&ldquo;PAST NEED NOT BE PRELUDE&rdquo;", "the exception: PJM", T("s6_06", 4.0), 34, rot=1.618), LBNL),   # #23
    "s6_07": (word(233, "OUTSIDE PJM", "AI: not the main reason", S("s6_07"), 37)
              + word(1077, "INSIDE PJM", "one real piece", T("s6_07", 3.0), 38, rot=1.618), ""),
    "s7_01": (pair(S("s7_01"), ("+$2.23", "neutral", "ONE NJ UTILITY", "June 2026"), ("&minus;$3.23", "good", "ANOTHER", "June 2026"), gap=3.0), NJ26),   # #15
    "s7_02": (stamp("PRICE CAP", T("s7_02", 0.5), 560, 420), NJ26),   # #15
    "s7_03": (single(T("s7_03", 5.0), "+$5&ndash;10B", "bad", "NEXT AUCTION", "data-center-related costs &middot; PROJECTION"), IMMQ),   # #12
    "s7_04": (bars(S("s7_04"), [("2024", "4.7%", 4.7, "neutral"), ("2030", "11.8%", 11.8, "bad")],
                   "DATA CENTERS' SHARE OF U.S. ELECTRICITY &middot; 2030 = PROJECTION (9.5&ndash;15.3%)", times=[T("s7_04", 1.0), T("s7_04", 4.0)]), LBNL21),   # #21
    "s7_05": (strip("WHO SHOULD PAY?", S("s7_05")), ""),
    "s8_01": (strip("SOME STATES ANSWERED.", S("s8_01")), ""),
    "s8_02": (single(T("s8_02", 1.5), "85%", "good", "OHIO: MINIMUM PAID", "new data centers over 25 MW, up to 12 years"), OHIO),   # #27
    "s8_03": (single(T("s8_03", 1.0), "14 YRS", "good", "VIRGINIA: NEW RATE CLASS", "from 2027 &middot; exit fees"), VA),   # #28
    "s8_04": (strip("CANCELED? NOT ON YOUR BILL.", S("s8_04")), ""),
    "s9_01": (strip("WHY IS YOUR BILL SO HIGH?", S("s9_01")), ""),
    "s9_02": (strip("EASTERN GRID: THE CAPACITY CHARGE", S("s9_02")), PJM),
    "s9_03": (tags(T("s9_03", 0.5), ["WIRES", "GAS", "DISASTER COSTS"], y=377, seed=150, step=0.7), EIA2),
    "s9_04": (strip("IS YOUR UTILITY IN PJM?", S("s9_04")), ""),
}

if __name__ == "__main__":
    clips = [(str(OPENER), 0, 8)] if OPENER.exists() else []
    if "test" in sys.argv:   # 모션 테스트: 오프닝·제목 정지·3장(용량 가격)까지, s4_01 직전에서 자른다
        cut = L["s4_01"]
        write("008", L, cut, {k: v for k, v in SHOTS.items() if L[k] < cut}, False, clips=clips)
    else:
        write("008", L, END, SHOTS, "final" in sys.argv, clips=clips)
