# Audio tools for "history for sleep" videos: ACE Music v1 Flash, Mureka, self-made SFX

Research date: 2026-12-19. All URLs below were fetched on that date unless noted. Nothing was installed and no paid API was called. Items marked **UNVERIFIED** could not be confirmed from a primary source. This is a reading of licence text, not legal advice.

## TL;DR

- **"ACE Music v1 Flash" is a real, exact product name.** It is an open-weights text-to-song model from ACE Music (licensor: **TimeDomain, Inc.**, the company behind ACE Studio), with weights published on Hugging Face in December 2026 (GitHub repo created 2026-12-11). It is a different model from the older ACE-Step 1.5 (MIT, Jan 2026).
- **Monetized YouTube use: YES, allowed** under the "ACE Music v1 Flash Community License Agreement": "Commercial use is permitted under this Agreement, subject to this Section 4." and "We claim no rights in Outputs." No attribution is needed on individual audio files. Two strings: notify the licensor once your annual revenue (you + affiliates) passes USD 500,000, and never use the outputs to train another AI model.
- **Local on MacBook Pro M2 24 GB: probably yes, but tight, and slow-ish. Not tested on an M2.** Default Mac mode was measured at 7.9 GB + 17 GB (about 25 GB) on an M5 Max, which is more than 24 GB. Use `--staged` or `--backend cpp` (about 4.3 + 5.2 GB measured). M2 speed is not published.
- **Cost: $0 local** (electricity only). The hosted acemusic.ai Creator plan is $7.90/mo (up to 500 songs). Mureka paid plans average $7.17/mo or $21.59/mo on yearly billing.
- **Mureka:** only paid users own outputs. Free tier is "solely for your lawful, internal, and non-commercial purposes." Mureka's terms also oblige you to label AI output where platform policy requires it.
- **YouTube:** AI disclosure is required when AI "Creates music that's the main focus of the video." Background music under narration is not named in the list. Main risk is the July 2026 "inauthentic/repetitive content" monetization policy, not the music itself.
- **SFX:** a stdlib-only Python script (no third-party packages) makes rain, fire crackle and a distant bell. It was run and measured, but **not listened to**. Recipes are in §6.

---

## 1. What "ACE Music v1 Flash" is

| Item | Finding | Source |
|---|---|---|
| Name | ACE Music V1 Flash. The owner said the exact name; it is not ACE-Step. | https://huggingface.co/ACE-Music/ACE-Music-V1-Flash |
| Vendor / licensor | ACE Music; licence names the Licensor as **TimeDomain, Inc.** ("Copyright © 2026 TimeDomain, Inc."). acemusic.ai footer: "© 2026 Timedomain, Inc." Third-party press calls it "ACE Studio's ACE Music V1 Flash". | LICENSE: https://huggingface.co/ACE-Music/ACE-Music-V1-Flash/blob/main/LICENSE ; https://acemusic.ai ; https://alphasignal.ai/repo/ace-studio-s-ace-music-v1-flash-generates-full-songs-4x-faster-than-playback |
| Release date | GitHub repo created 2026-12-11T04:21:45Z (GitHub API). HF page showed weights "released 8 days ago" on 2026-12-19, which gives about 2026-12-11. Acceptable Use Policy "Last revised: 2026-12-08". Secondary sources give 2026-12-10 or 12-11. **Exact launch day UNVERIFIED** (±1 day). | https://api.github.com/repos/ACE-Music/ACE-Music-V1-Flash ; HF LICENSE page |
| Type | **Open weights, local inference.** Language model built on Qwen3.5-2B-Base (Apache 2.0), "modified into a looped transformer", plus a DiT and an audio decoder. Up to 10 min, 48 kHz stereo, 30 languages or instrumental. | HF model card; https://docs.comfy.org/tutorials/audio/ace-music/ace-music-v1-flash |
| Code licence | Apache-2.0 (GitHub API `spdx_id: Apache-2.0`) | https://github.com/ACE-Music/ACE-Music-V1-Flash |
| Weights licence | ACE Music v1 Flash Community License Agreement (custom, **not** OSI) | HF LICENSE |
| Model card | https://huggingface.co/ACE-Music/ACE-Music-V1-Flash ; ComfyUI repack: Comfy-Org/ACE-Music-V1-Flash (6.92 GB int8 checkpoint) | HF; Comfy docs |
| Hosted version | acemusic.ai runs a hosted "ACE Music" service and API. Artificial Analysis rankings cite the hosted ACE Music v1, which is a **different product from Flash** per secondary coverage. | https://acemusic.ai ; https://aiweekly.co/alerts/ace-music-v1-flash-tops-open-song-benchmark-on-8gb-vram |
| Not to confuse with | ACE-Step 1.5 (ACE Studio + StepFun, 2026-01-28, model card tag MIT). The Flash repo can also run ACE-Step 1.5 as an alternate model (docs/INSTALL.md). | https://huggingface.co/ACE-Step/acestep-v15-base ; https://arxiv.org/abs/2602.00744 |

Policy note for this owner: the weights licence is neither MIT nor Apache. The code is Apache-2.0. Adopting the model needs an explicit exception under the owner's MIT/Apache-only OSS rule, the same way earlier exceptions were granted. This is the owner's call.

## 2. Licence and commercial use

### 2a. ACE Music v1 Flash Community License (weights)

Source: https://huggingface.co/ACE-Music/ACE-Music-V1-Flash/blob/main/LICENSE (fetched 2026-12-19; the fetch tool capped quotes at short excerpts. Read the full file before relying on it.)

Key lines:
- Grant (§2): "a worldwide, non-exclusive, non-transferable, non-sublicensable, royalty-free, limited license"
- Commercial (§4): "Commercial use is permitted under this Agreement, subject to this Section 4."
- Revenue threshold (§4.2): Annual Revenue = "the total gross revenue of you and your affiliates" over the preceding 12 months. "When Annual Revenue first exceeds USD 500,000 … you must tell us in writing at support@acemusic.ai within 30 days." Use may continue for 90 days after notice. After that you need a separate written licence.
- Services (§4.3): offering "music generation services" "needs a separate written license from us, whatever your revenue." Exceptions per summary: music embedded in unrelated products, production services delivering only finished outputs, free non-monetized research demos. **A YouTube channel publishing finished videos is not a music-generation service.**
- Outputs (§6.2): "We claim no rights in Outputs." You are responsible for outputs, including not infringing others' rights.
- Attribution (§3): applies when you **distribute the Licensed Works** or ship a product others use, which must show an "ACE Music" link to https://acemusic.ai. "You do not have to add the link to individual Outputs such as audio files." **Result: no attribution needed in a YouTube video.** A credit line in the description is optional.
- Labelling (§4.4): "We encourage, but do not require, you to (a) label generated audio files as AI-generated"
- Training ban (§5.3): "You must not use the Licensed Works or their Outputs to train, distill or" improve any other AI model. The only exception is training for detection, watermark or provenance checks.
- Acceptable use (Exhibit A): no imitating "the voice, name or likeness of a real, identifiable singer or artist" "without their prior consent"; no deceptive election or public-health content.
- Termination (§8): breach lets the licensor end the licence. You must then stop using it and delete copies. The licence also ends if you sue claiming the Materials or Outputs infringe your IP.

**Verdict: YES for monetized YouTube.** Conditions: no artist-imitation prompts, outputs never used to train other models, and notice if revenue ever passes USD 500k.

Hosted acemusic.ai plans (https://acemusic.ai, 2026-12-19): Free $0 "No commercial use rights*" (footnote: ACE-Step v1.5 has "commercial use included"); Creator **$7.90/mo**, "1,000 credits/mo (up to 500 songs)", "Commercial use rights"; Artist **$16.58/mo**, 2,500 credits (up to 1,250 songs). "Each generation makes two songs and costs 4 credits." **Whether these prices assume yearly billing is UNVERIFIED.** The API price per minute is not published on that page: **UNVERIFIED**.

### 2b. Mureka

Sources: Terms https://www.mureka.ai/terms ("Release Date of this Terms of Service: November 20, 2026"; "Company Name: SKYWORK AI PTE. LTD."); FAQ https://www.mureka.ai/faq. Both fetched 2026-12-19.

- Paid users (§3(e)): "If you are a user who has purchased credits or subscribed to the paid tier of the service, the ownership, title and interest in and to the AI music and other audio content generated by mureka" belongs to the user. FAQ: subscription "including full commercial usage rights".
- Free users (§3(e)): "mureka owns all rights, title and interest in and to the Output made by you through the service." You get a licence "solely for your lawful, internal, and non-commercial purposes", and must "give attribution credit to mureka in each case." **Free tier cannot be used on a monetized channel.**
- All users (§3(e)): "you agree to comply with all applicable laws and platform policies to disclose, mark or label when any Output is AI-generated."
- Remix outputs (§3(f)): personal use only. FAQ: "remixes of other people's songs can't be used commercially, even with a paid subscription."
- Licence to Mureka (§4(b)): you grant "an unrestricted, assignable, sublicensable, irrevocable, royalty-free license throughout the universe" over User Content. Whether "User Content" covers your generated tracks as well as your uploads is **unclear**. Read it as: Mureka may reuse what you put in.
- Downloads: "Downloading is a subscription-only feature." "Individual song purchases aren't available."
- Price: FAQ says "$7.17/month" and "$21.59/month" are the "average monthly equivalent of our Yearly plan", charged once upfront. **Plan names, monthly-billing prices and song quotas UNVERIFIED.** The pricing page is JS-rendered and could not be fetched. Third-party figures: about 400 songs on Basic and about 1,600 on Pro (https://pasqualepillitteri.it/en/news/6641/mureka-ai-review-2026 , https://www.pricemyai.com/pricing/mureka/).
- Whether ownership survives cancelling the subscription is not stated: **UNVERIFIED**. Keep download receipts and generation dates.
- API: third-party reports give about $0.03–$0.045 per song (V7.6/V8/V9) and $0.15 (V9.5) on Mureka's own platform. Resellers charge $0.12–$0.225. **UNVERIFIED**, since the official page platform.mureka.ai/pricing is JS-only (https://apiframe.ai/blog/ai-music-api-pricing-2026 ; https://www.cometapi.com/ai-music-api-pricing/ ; https://wavespeed.ai/blog/audio-and-voice-models/mureka-v9-5-music-api/).
- Benchmark context (vendor numbers): WildSongBench overall gives Mureka 9 83.94 and ACE Flash 83.28 (https://huggingface.co/ACE-Music/ACE-Music-V1-Flash). The gap does not matter for sleep beds.

## 3. Running ACE Music v1 Flash on MacBook Pro M2, 24 GB

Sources: https://github.com/ACE-Music/ACE-Music-V1-Flash (README), `docs/INSTALL.md`, `docs/CLI.md`, `docs/RESULTS.md`, `docs/PROMPTING.md` (raw files fetched from `main` on 2026-12-19).

**Platform support.** "Mac with Apple silicon | MLX for all three models". It uses MLX, not PyTorch MPS. Optional `--lm-backend transformers` falls back to `mps`.

**Memory (measured by vendor, not on M2):**
- Default Mac path: "4-bit language model with draft model: 7.9 GB. DiT and audio decoder: 17 GB, which includes MLX's buffer cache. Read on an M5 Max after a song." That is **about 25 GB, above 24 GB of unified memory** (shared with macOS).
- `--backend cpp` (Metal/Vulkan/CPU) on M5 Max: LM "4.3 GB at 4-bit", "DiT and audio decoder 5.2 GB of their own, plus up to 4.5 GB of weight-file pages the system can drop."
- `--staged`: "Run the language model to the end before the audio models start". Troubleshooting for an OOM kill: "choose a smaller precision, or start with `--staged`".
- Disk: "about 13 GB for the four model directories".
- **Feasibility on M2 24 GB: likely with `--staged` and/or `--backend cpp --bits 4`. Not tested on an M2. UNVERIFIED.** Quit other model-holding apps (LM Studio etc.) first. The owner's earlier M2 24 GB tests already hit memory limits with two models loaded at once.

**Install (do not run yet; owner approval needed):**
```sh
# Option A: one-line installer (macOS Apple silicon)
curl -fsSL https://github.com/ACE-Music/ACE-Music-V1-Flash/releases/latest/download/install.sh | sh
# Option B: .dmg from the latest GitHub release (app is "not signed by Apple yet")
# Option C: from source (Python >= 3.12, Rust >= 1.89 for the CLI)
uv sync --extra mlx
acemusic download            # fetches the models this machine needs (~13 GB)
acemusic hardware            # shows the plan it picked for this Mac
acemusic service start --backend mlx --bits 4 --staged   # lowest-memory MLX start
acemusic run "…description…" --duration 300 --seed 1 -o bed01.flac
```
The first run starts a local service at http://127.0.0.1:23765. It has no auth, so keep it on loopback.

**Speed.** Vendor table (docs/RESULTS.md), Apple M5 Max 48 GB, MLX 4-bit: first audio 10.7 s, whole 220 s song 55.4 s, real-time factor 0.252. With `--whole-song`: 42.1 s, RTF 0.192. **M2 has not been measured.** The M2 GPU and memory bandwidth are several times lower than an M5 Max. Rough estimate: **RTF about 1 to 2, so 3–10 minutes per 5-minute track. UNVERIFIED; measure before planning a batch.** Staged mode adds load time.

**Max length.** "Up to 10 minutes"; `--duration` takes up to 600 seconds. "The model can end a song a little before the requested duration."

**Long seamless beds (1–3 h).** There is no loop or extend flag. Tools that exist: `retake ID --at N`, which keeps the first N seconds and regenerates the rest, and fixed plan values (`bpm`, `keyscale`, `timesignature`, `seed`) via the HTTP API or web page. Suggested pipeline:
1. Lock key, tempo and metre (e.g. `keyscale "D major"`, `bpm 60`), and keep one caption.
2. Generate 6–12 tracks of 8–10 min with different seeds. One 3-hour video needs about 18 × 10-min tracks if nothing repeats, or fewer if you loop a set.
3. Trim each track's intro and outro. Join with long equal-power crossfades in ffmpeg (`acrossfade=d=12:c1=qsin:c2=qsin`). The shared key makes the joins sound continuous.
4. Normalise the whole bed (`loudnorm`, e.g. I=-30 LUFS under narration) and duck under the voice.
5. Use `retake` to fix a track that drifts, for example one where drums appear late.

## 4. Prompting calm ambient/sleep beds

From docs/PROMPTING.md (vendor):
- "For an instrumental, say "instrumental" and leave the lyrics empty." Lyrics that are empty or contain only tags become `[Instrumental]`.
- Describe what is heard: genre, instruments, mood, production, tempo. Fix tempo and key with settings, not words: "Words in the description are suggestions to the plan."
- "Avoid contradictions such as "slow, high-energy dance track"."
- Instrumental structure through tag-only "lyrics", e.g. `[Intro - Solo Piano]`, `[Interlude - Strings Swell]`.
- "Try several seeds before rewriting a prompt that is nearly right." A lower music temperature gives "safer, more repetitive songs", which suits sleep beds.

Example caption (our draft, untested):
```
Beatless ambient instrumental for sleep. Slow, soft felt piano and warm sustained string pad,
distant low drone, gentle tape warmth, wide spacious reverb. Calm and steady from start to end,
no build, no climax, quiet dynamics, sparse notes with long silences between phrases.
```
Settings: `bpm 55–65`, a major or Dorian key, `timesignature 4` or `3`, `--duration 540`. Example tag-only lyrics: `[Intro - Piano and Pad]` `[Theme - Sparse Piano, Soft Strings]` `[Interlude - Drone Only]` `[Theme - Piano, Distant Choir Pad]` `[Outro - Pad Fades]`.

Likely failure modes (from vendor docs, plus general experience with text-to-music; the general items are **UNVERIFIED for this model**):
- Negations ("no drums") may be ignored or even prime drums. Phrase it positively ("beatless", "ambient drone", "no percussion" plus instrument names) and check every track for percussion. Retake from the point where drums enter.
- Pop-song shape: it may build to a climax or crescendo, since training was on songs. Use "no build, no climax" and section tags that stay quiet.
- Early ending ("can end a song a little before the requested duration") and fade-outs. Trim and crossfade.
- Stray vocalise or choir "aahs" if "choir" is named. Use "pad" instead.
- Sameness across seeds sounds repetitive over 3 h. Rotate 2–3 captions in the same key.
- Do not name real artists. That is weaker prompting and also an Exhibit A risk.

## 5. YouTube: disclosure and Content ID

Disclosure (https://support.google.com/youtube/answer/14328491?hl=en, no "last updated" date on the page):
- "Creators must disclose GenAI content that:" … "Creates music that's the main focus of the video." Core rule: "We require creators to disclose AI-generated or altered content that seems realistic."
- Background music under narration is **not mentioned**. For a narrated sleep video the music is arguably not "the main focus", so the policy does not clearly require disclosure. **Interpretation, UNVERIFIED with YouTube.** Mureka's terms tie labelling to "platform policies". ACE encourages labelling but does not require it. Ticking the box costs little; whether to tick it is the owner's decision.
- "For AI-generated music or content that is photorealistic, a label in the video player may also appear."
- A synthetic narration voice that is not the creator's own is not addressed on that page. Check separately if TTS is used.

Monetization risk (more important than the music). YouTube's July 2026 clarification of the inauthentic content policy lists "Generic or Repetitive Content" as non-monetizable, aimed at mass-produced, templated videos (https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/ ; https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/ ; policy page https://support.google.com/youtube/answer/2801973). Reusing the same music bed and template across many sleep videos could add to a "repetitive" signal. **Inference, UNVERIFIED.**

Content ID risks for AI music:
- Content ID matches uploaded audio against registered references (https://support.google.com/youtube/answer/6013276?hl=en). If someone else registers the same or similar AI track through a distributor, your video can be claimed. In 2026 a folk musician's own recordings were claimed through a distributor's Content ID access (https://musicbusinessworldwide.com/a-folk-musician-had-her-voice-cloned-by-ai-and-her-recordings-claimed-by-a-copyright-troll-welcome-to-2026).
- Local ACE outputs are unique to your seed and never leave your machine, so the risk is lower than with tracks from a hosted service that are published to a public feed. Mureka §3(e)(i) covers making content "available to other users", so keep Mureka tracks private.
- Mitigations: keep the generation log (prompt, seed, model version, date, file hash) per track as proof of origin. Do not upload the beds to music distributors. Mureka §3(h) says it "does not guarantee that your Output … can be used for copyright registration."

## 6. Self-made SFX: open options and recipes

Licence check (GitHub API, 2026-12-19). The owner's rule is MIT/Apache only, with listed exceptions.

| Tool | Licence | Fit |
|---|---|---|
| Python stdlib (`wave`, `math`, `random`, `struct`) | PSF | Used below. No install needed. Slow but fine for 30–120 s loops |
| Web Audio API (browser) / Tone.js | web standard / **MIT** | Good for prototyping, and fits HyperFrames/HTML pipelines |
| magenta/ddsp | **Apache-2.0** | Overkill for SFX |
| NumPy / SciPy / python-soundfile | BSD-3-Clause | 100× faster. Needs an owner exception (BSD) |
| librosa | ISC | Analysis only. Needs an exception |
| Pure Data | BSD-3 ("Standard Improved BSD") | Needs an exception |
| SuperCollider, pedalboard, DawDreamer | GPL-3.0 | Reference only under policy |
| pyo / Csound | LGPL | Reference only under policy |
| ffmpeg (already installed) | LGPL/GPL build | Used only as an external CLI for crossfade, loop and loudnorm. `anoisesrc` can make pink/brown noise beds directly |

Recipes. The script below was saved to `/tmp/sfxtest/sfx.py` and run with `python3 -I sfx.py 10 out`: 0.8 s CPU for 10 s of each sound. Measured with ffmpeg: rain RMS −28 dB, spectral centroid about 1.6 kHz (darkened after a first pass measured 6.3 kHz, too bright for sleep); fire RMS −25.7 dB, centroid about 0.9 kHz; bell peak −18 dB, centroid about 2.1 kHz. **I did not listen to them. Someone has to listen before use.**

```python
"""Stdlib-only procedural SFX (no third-party deps). Writes 48 kHz mono 16-bit WAV."""
import math, random, struct, wave, sys
SR = 48000

def write_wav(path, x, peak_db=-12.0):
    m = max(1e-9, max(abs(v) for v in x)); g = (10 ** (peak_db / 20)) / m
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(b"".join(struct.pack("<h", int(v * g * 32767)) for v in x))

def onepole_lp(x, fc):                      # 6 dB/oct lowpass; cascade for darker
    a = math.exp(-2 * math.pi * fc / SR); y = 0.0; out = []
    for v in x:
        y = (1 - a) * v + a * y; out.append(y)
    return out

def fade_edges(x, sec=2.0):                 # fades so loops/crossfades don't click
    n = int(sec * SR)
    for i in range(n):
        g = i / n; x[i] *= g; x[-1 - i] *= g
    return x

# 1) RAIN: dark noise bed + ~40 random droplets/s (2-8 ms decaying noise bursts)
def rain(sec, seed=1):
    rnd = random.Random(seed); n = int(sec * SR)
    bed = onepole_lp(onepole_lp([rnd.uniform(-1, 1) for _ in range(n)], 1500), 1500)
    out = [0.35 * v for v in bed]
    for _ in range(int(40 * sec)):
        t = rnd.randrange(n); L = int(rnd.uniform(0.002, 0.008) * SR); amp = rnd.uniform(0.05, 0.4)
        for k in range(min(L, n - t)):
            out[t + k] += amp * rnd.uniform(-1, 1) * math.exp(-6 * k / L)
    return fade_edges(onepole_lp(onepole_lp(out, 2500), 2500))

# 2) FIRE: brown-noise rumble + Poisson crackles (~6/s, 20% come in clusters of 2-5)
def fire(sec, seed=2):
    rnd = random.Random(seed); n = int(sec * SR); b = 0.0; rum = []
    for _ in range(n):
        b = 0.998 * b + 0.02 * rnd.uniform(-1, 1); rum.append(b)
    out = [0.6 * v for v in onepole_lp(rum, 200)]
    t = 0.0
    while True:
        t += rnd.expovariate(6.0)
        if t >= sec: break
        burst = 1 if rnd.random() < 0.8 else rnd.randint(2, 5)
        for j in range(burst):
            s = int((t + j * rnd.uniform(0.005, 0.03)) * SR); L = int(rnd.uniform(0.0005, 0.003) * SR)
            amp = rnd.uniform(0.1, 0.7)
            for k in range(min(L, n - s)):
                out[s + k] += amp * rnd.uniform(-1, 1) * math.exp(-8 * k / L)
    return fade_edges(onepole_lp(out, 5000))

# 3) DISTANT BELL: inharmonic partials (church-bell-like ratios), upper partials decay
#    faster; double lowpass = "far away". Layer with reverb/ffmpeg aecho for space.
def bell(f0=220.0, sec=8.0, distance_lp=1500.0):
    n = int(sec * SR); out = [0.0] * n
    partials = [(0.5, 1.0, 0.9), (1.0, 0.8, 1.6), (1.19, 0.5, 2.2), (1.5, 0.4, 2.8),
                (2.0, 0.35, 3.5), (2.74, 0.2, 5.0), (3.0, 0.15, 6.0)]   # (ratio, amp, decay/s)
    for ratio, amp, decay in partials:
        w = 2 * math.pi * f0 * ratio / SR
        for i in range(n):
            out[i] += amp * math.sin(w * i) * math.exp(-decay * i / SR)
    att = int(0.01 * SR)
    for i in range(att): out[i] *= i / att
    return onepole_lp(onepole_lp(out, distance_lp), distance_lp)

if __name__ == "__main__":
    sec = float(sys.argv[1]) if len(sys.argv) > 1 else 10
    outdir = sys.argv[2] if len(sys.argv) > 2 else "."
    write_wav(f"{outdir}/rain.wav", rain(sec))
    write_wav(f"{outdir}/fire.wav", fire(sec))
    write_wav(f"{outdir}/bell.wav", bell(), peak_db=-18)
```

Ideas for the other three (not implemented):
- **Wind:** pink or brown noise (`ffmpeg -f lavfi -i anoisesrc=c=brown`) through a band-pass whose centre moves on a slow random LFO (0.05–0.2 Hz). Add a little resonance for "whistle", and modulate amplitude with the same LFO for gusts.
- **Footsteps on snow:** per step, 150–300 ms of noise shaped by a quick-attack, slower-decay envelope. Add many tiny granular crackles (like the fire clicks but denser, lowpassed at about 4 kHz) for the "crunch". Space steps 0.5–0.7 s apart with ±10% jitter.
- **Paper rustle:** band-passed noise (1–6 kHz) with fast random amplitude flutter (20–60 Hz, irregular). Keep events short and sparse, since paper is bright and can wake listeners. Lowpass hard.

Making 1–3 h beds from short loops: generate 60–120 s with fades. Join with ffmpeg crossfades or `-stream_loop -1` and `acrossfade`. Then use a random seed per segment so the pattern never repeats exactly, and `loudnorm` the bed well below the narration.

## Open items / owner decisions

1. Approve an OSS-policy exception for the ACE Flash **weights** licence (custom; the code is Apache-2.0). Optionally also for NumPy (BSD-3) to speed up SFX.
2. Approve installing ACE Flash (about 13 GB of models, unsigned app) and a 1-track speed and memory test on the M2 using `--staged`.
3. Decide on YouTube AI disclosure for background music. Policy does not clearly require it; Mureka's terms point to platform policy.
4. If using Mureka: paid plan only, keep tracks private, and keep receipts. Confirm prices on the live pricing page (not fetchable here).
5. Listen to the SFX test renders in `/tmp/sfxtest/out/`, which have not been auditioned.
