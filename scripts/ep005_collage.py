"""EP005 문서 콜라주 — Is trade school better than college now? 숏 목록만. 부품은 scripts/collage_kit.py.

사용: python3 -I scripts/ep005_collage.py [final] → output/005/03_work/collage/ 에서 npx hyperframes render
숫자: 전부 episodes/005/02_research.md 번호(주석 #N).
썸네일 구간: s1_03 제목 숏 — 제목 문장 뒤 2.967초 정지(episodes/005/pauses.json). 스튜디오 '동영상에서 선택'으로 고른다.
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from golden_kit import fill, fit_size, no_break_hyphen
from collage_kit import NYFED, bars, fork, note, pair, single, stamp, strip, tags, timing, trio, write

L, END, G2 = timing("005")
S = lambda k: L[k]
T = lambda k, d: round(L[k] + d, 3)   # 줄 시작 + d초
BLS = "Source: U.S. Bureau of Labor Statistics (2026)"
CB = "Source: College Board, Trends in College Pricing 2026"
BRITE = "Source: Britebound, Youth Career Readiness Outlook: Parent Views 2025"
NSC = "Source: National Student Clearinghouse Research Center (Nov 2025)"
MSR = "Source: Microsoft Research, Tomlinson et al., &ldquo;Working with AI&rdquo; (Oct 2026)"
ANT = "Source: Anthropic, Massenkoff &amp; McCrory, &ldquo;Labor market impacts of AI&rdquo; (Mar 2026)"
HHD = "Source: NY Fed, Household Debt and Credit (Nov 2026)"
# 시간 구조: T 311.4초 · 0.382T 119.0(4절 비용 끝) · 0.618T 192.4 = 클라이맥스(6절 s6_02 "SOLAR TOPS THE LIST" 도장)

GCFG = {"title": "IS TRADE SCHOOL<br/>BETTER THAN<br/>COLLEGE NOW?", "kicker": "FOR PARENTS", "number": "35%",
        "caption": "of parents now say career-tech<br/>fits top students (13% in 2019)"}   # #24 — WHY: $109,910은 숫자 칸(3~4자)에 넘쳤다
TITLE = fill("thumbnail", title=no_break_hyphen(GCFG["title"]), title_size=fit_size(GCFG["title"], 1187 - 2 * 89, by="word"),
             kicker=GCFG["kicker"], number=GCFG["number"], number_color="var(--g-good)", caption=GCFG["caption"])

SHOTS = {   # 줄 id → (화면, 출처)
    "s1_01": (pair(S("s1_01"), ("$109,910", "pay", "ELEVATOR INSTALLERS", "high school diploma &middot; median, 2025"),
                   ("$96,480", "neutral", "BACHELOR&rsquo;S-LEVEL JOBS", "median, 2025"), gap=6.0), BLS),   # #6 #1
    "s1_02": (pair(S("s1_02"), ("13%", "neutral", "PARENTS, 2019", "CTE is best for high achievers"),
                   ("35%", "good", "PARENTS, 2025", "CTE is best for high achievers"), gap=3.0), BRITE),   # #24
    "s1_03": (f'<div class="pop full" data-t="{S("s1_03")}" data-r="0">{TITLE}</div>', ""),
    "s2_01": (single(T("s2_01", 1.5), "1,900", "bad", "OPENINGS A YEAR", "elevator installers, 2025&ndash;35")
              + note("This compares jobs, not schools.", T("s2_01", 6.0)), BLS),   # #6
    "s2_02": (strip("PAY. COST. AI.", S("s2_02")), ""),
    "s3_01": (bars(S("s3_01"), [("BACHELOR&rsquo;S", "$1,578", 1578, "good"), ("ASSOCIATE", "$1,135", 1135, "neutral"),
                                ("HIGH SCHOOL", "$966", 966, "neutral")], "MEDIAN WEEKLY PAY, AGE 25+, 2025",
                   times=[T("s3_01", 4.0), T("s3_01", 6.0), T("s3_01", 8.0)]), BLS),   # #2
    "s3_02": (pair(S("s3_02"), ("$96,480", "pay", "BACHELOR&rsquo;S-LEVEL JOBS", "median, 2025"),
                   ("$48,050", "neutral", "HIGH SCHOOL-LEVEL JOBS", "median, 2025"), gap=4.0), BLS),   # #1
    "s3_03": (bars(S("s3_03"), [("BACHELOR&rsquo;S", "$1,578", 1578, "good"), ("SOME COLLEGE", "$1,062", 1062, "bad"),
                                ("HIGH SCHOOL", "$966", 966, "neutral")], "WEEKLY PAY: SOME COLLEGE, NO DEGREE, 2025",
                   times=[T("s3_03", 2.0), T("s3_03", 5.0), T("s3_03", 8.0)]), BLS),   # #2
    "s3_04": (pair(S("s3_04"), ("5.2%", "bad", "RECENT GRADS", "unemployed, ages 22&ndash;27"),
                   ("42.5%", "bad", "UNDEREMPLOYED", "recent grads, 2026"), gap=4.0)
              + stamp("$60,000 TYPICAL PAY", T("s3_04", 9.0), 520, 680, color="var(--g-ink)"), NYFED),   # #13 #14
    "s4_01": (bars(S("s4_01"), [("2-YEAR PUBLIC", "$4,210", 4210, "good"), ("4-YEAR PUBLIC", "$12,290", 12290, "neutral"),
                                ("4-YEAR PRIVATE", "$46,350", 46350, "bad")], "STICKER TUITION &amp; FEES, 2026&ndash;27",
                   times=[T("s4_01", 4.0), T("s4_01", 7.0), T("s4_01", 10.0)]), CB),   # #15
    "s4_02": (single(T("s4_02", 0.5), "$1.66T", "bad", "STUDENT LOAN DEBT", "U.S., Q3 2026"), HHD),   # #16
    "s5_01": (trio(S("s5_01"), [("$63,190", "pay", "ELECTRICIANS", "+9% &middot; 72,700 openings a year"),
                                ("$63,800", "pay", "PLUMBERS", "+7%"), ("$61,010", "pay", "HVAC TECHNICIANS", "+11%")]), BLS),   # #3 #4 #5
    "s5_02": (bars(S("s5_02"), [("BACHELOR&rsquo;S JOBS", "$96,480", 96480, "neutral"), ("ELECTRICIANS", "$63,190", 63190, "good"),
                                ("HIGH SCHOOL JOBS", "$48,050", 48050, "neutral")], "MEDIAN PAY, 2025")
              + stamp("4&ndash;5 YEAR APPRENTICESHIP", T("s5_02", 6.0), 377, 700, color="var(--g-ink)", rot=6), BLS),   # #1 #3 #25
    "s5_03": (pair(S("s5_03"), ("$98,100", "pay", "DENTAL HYGIENISTS", "associate degree"),
                   ("$82,280", "pay", "RESPIRATORY THERAPISTS", "associate degree"), gap=5.0), BLS),   # #10 #11
    "s5_04": (bars(S("s5_04"), [("CERTIFICATE JOBS", "+5.7%", 5.7, "good"), ("BACHELOR&rsquo;S JOBS", "+5.6%", 5.6, "neutral"),
                                ("HIGH SCHOOL JOBS", "+2.0%", 2.0, "neutral")], "PROJECTED JOB GROWTH, 2025&ndash;35",
                   times=[T("s5_04", 2.0), T("s5_04", 6.0), T("s5_04", 8.0)]), BLS),   # #1
    "s6_01": (bars(S("s6_01"), [("OFFICE &amp; ADMIN", "&minus;4.0%", 4.0, "bad"), ("ALL JOBS", "+3.5%", 3.5, "neutral")],
                   "PROJECTED JOB GROWTH, 2025&ndash;35")
              + note("AI-powered automation named as one reason.", T("s6_01", 7.0), y=556), BLS),   # #12
    "s6_02": (bars(S("s6_02"), [("SOLAR INSTALLERS", "+37%", 37, "good"), ("WIND TECHNICIANS", "+30%", 30, "good"),
                                ("DATA SCIENTISTS", "+34.6%", 34.6, "good")], "FASTEST-GROWING JOBS, 2025&ndash;35",
                   times=[T("s6_02", 2.0), T("s6_02", 4.5), T("s6_02", 11.0)])
              + stamp("SOLAR TOPS THE LIST", G2, 560, 540, color="var(--g-good)")
              + note("Small fields: about 31,100 solar and 11,800 wind workers.", T("s6_02", 7.0), y=820), BLS),   # #7 #8 #12 — 0.618T 클라이맥스
    "s6_03": (bars(S("s6_03"), [("FORESTRY", "0.03", 0.03, "good"), ("PLANT OPERATORS", "0.04", 0.04, "good"),
                                ("GROUNDSKEEPING", "0.04", 0.04, "good"), ("HOME HEALTH AIDES", "0.04", 0.04, "good"),
                                ("MEDIA &amp; COMMS", "0.38", 0.38, "bad")], "AI APPLICABILITY SCORE, BY JOB GROUP",
                   times=[T("s6_03", 3.0 + i * 1.5) for i in range(4)] + [T("s6_03", 1.0)]), MSR),   # #19
    "s6_04": (pair(S("s6_04"), ("+47%", "bad", "MOST AI-EXPOSED QUARTER", "higher earnings"),
                   ("30%", "good", "OF ALL WORKERS", "no AI use seen: cooks, mechanics"), gap=6.0), ANT),   # #20
    "s6_05": (strip("AI EXPOSURE CLIMBS WITH EDUCATION.", S("s6_05")), ANT),   # #20
    "s7_01": (pair(S("s7_01"), ("+2%", "bad", "WELDERS", "projected, 2025&ndash;35"),
                   ("1,032", "bad", "WORK DEATHS", "construction &amp; extraction, 2024"), gap=5.0), BLS),   # #9 #23
    "s7_02": (strip("WHO CHOOSES MATTERS TOO.", S("s7_02"))
              + note("Part of the pay gap may come from who picks each path.", T("s7_02", 3.0)), NYFED),   # #26
    "s8_01": (bars(S("s8_01"), [("CERTIFICATES", "+6.6%", 6.6, "good"), ("MECHANIC &amp; REPAIR", "+10.4%", 10.4, "good"),
                                ("2-YR COMP. SCIENCE", "&minus;5.8%", 5.8, "bad")], "ENROLLMENT CHANGE, FALL 2025 (PRELIMINARY)",
                   times=[T("s8_01", 4.0), T("s8_01", 7.0), T("s8_01", 9.5)]), NSC),   # #18
    "s8_02": (pair(S("s8_02"), ("74%", "neutral", "PARENTS, 2019", "prefer their kid go to college"),
                   ("58%", "neutral", "PARENTS, 2025", "prefer their kid go to college"), gap=5.0), BRITE),   # #24
    "s9_01": (fork(S("s9_01"), '<div class="fk">COLLEGE</div>', '<div class="fk">TRADES</div>')
              + stamp("WHICH JOB?", T("s9_01", 7.0), 760, 700), ""),
    "s9_02": (pair(S("s9_02"), ("$98,100", "pay", "DENTAL HYGIENISTS", "associate degree"),
                   ("42.5%", "bad", "UNDEREMPLOYED", "recent bachelor&rsquo;s grads"), gap=5.0), BLS),   # #10 #13
    "s9_03": (tags(T("s9_03", 2.0), ["WHAT JOB?", "HOW MANY OPENINGS?", "CAN AI DO IT?", "WHAT WILL IT COST?"], y=377, seed=130, step=1.5), ""),
}

if __name__ == "__main__":
    write("005", L, END, SHOTS, "final" in sys.argv)
