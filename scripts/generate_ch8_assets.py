"""
Generate Chapter 8 neural MP3 audio (40 files: 12 dialogue lines + 8 vocab x UK/US)
with clean TTS pronunciation normalization, AND fetch/grade Chapter 8's unique
high-voltage grid commissioning cover image.
"""
import asyncio
import io
import json
import os
import re
import urllib.parse
import urllib.request
import edge_tts
from PIL import Image, ImageEnhance, ImageOps

BASE_DIR = r"d:\Antigravity_space"
CH8_JS = os.path.join(BASE_DIR, "data", "chapter-8.js")
AUDIO_DIR = os.path.join(BASE_DIR, "assets", "audio")
COVER_OUT = os.path.join(BASE_DIR, "assets", "images", "scene-ch8-commissioning.jpg")
UA = "SinoPowerAcademy/1.0 (https://github.com/cfg20100241-2026/overseas-engineer-academy)"

FOREIGN_SPEAKERS = {
    "dr_khalid_rashid": ("en-ZA-LukeNeural", "-4%", "-3Hz"),
    "eng_saeed_harbi":  ("en-IE-ConnorNeural", "-3%", "+0Hz"),
    "al_qahtani":       ("en-ZA-LukeNeural", "-3%", "+2Hz"),
}

VOICE_MAP = {
    "uk": {
        "zhang_dongmei": ("en-GB-SoniaNeural",  "-2%", "+0Hz"),
        "chen_haifeng":  ("en-GB-OliverNeural", "-2%", "-1Hz"),
        "li_wen":        ("en-GB-ThomasNeural", "-2%", "-3Hz"),
        "vocab":         ("en-GB-SoniaNeural",  "-5%", "+0Hz"),
    },
    "us": {
        "zhang_dongmei": ("en-US-AvaNeural",    "-2%", "+0Hz"),
        "chen_haifeng":  ("en-US-BrianNeural",  "-2%", "-1Hz"),
        "li_wen":        ("en-US-GuyNeural",    "-2%", "-3Hz"),
        "vocab":         ("en-US-AvaNeural",    "-5%", "+0Hz"),
    },
}

TTS_RULES = [
    (r"\bAl Shuaibah\b", "Al Shoo-eye-bah"),
    (r"\bAl-Qahtani\b", "Al-Kah-tah-nee"),
    (r"\bAl-Harbi\b", "Al-Har-bee"),
    (r"\bSPPC\b", "S P P C"),
    (r"\bSCADA\b", "Skah-dah"),
    (r"\bO&M\b", "O and M"),
    (r"\bPAC\b", "P A C"),
    (r"\bFAC\b", "F A C"),
    (r"\bMCC\b", "M C C"),
]

def normalize_tts(text: str) -> str:
    out = text
    for pat, repl in TTS_RULES:
        out = re.sub(pat, repl, out)
    return out

def extract_ch8():
    with open(CH8_JS, "r", encoding="utf-8") as f:
        t = f.read()
    items = []
    for m in re.finditer(r'\{\s*id:\s*"(ch8_s1_\d+)",\s*speaker:\s*"([^"]+)",\s*step:\s*"[^"]*",\s*text:\s*"((?:[^"\\]|\\.)*)"', t):
        items.append((m.group(1), m.group(2), m.group(3).replace('\\"', '"')))
    for m in re.finditer(r'\{\s*id:\s*"(v8_\d+)",\s*en:\s*"((?:[^"\\]|\\.)*)"', t):
        items.append((m.group(1), "vocab", m.group(2)))
    return items

async def synth_one(sem, accent, item_id, speaker, raw_text):
    out_dir = os.path.join(AUDIO_DIR, accent)
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, f"{item_id}.mp3")
    spoken = normalize_tts(raw_text)
    if speaker in FOREIGN_SPEAKERS:
        voice, rate, pitch = FOREIGN_SPEAKERS[speaker]
    else:
        voice, rate, pitch = VOICE_MAP[accent].get(speaker, VOICE_MAP[accent]["vocab"])
    async with sem:
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(text=spoken, voice=voice, rate=rate, pitch=pitch)
                await comm.save(out_path)
                if os.path.exists(out_path) and os.path.getsize(out_path) > 500:
                    return True
            except Exception as e:
                if attempt == 2:
                    print(f"[ERR] {accent}/{item_id}: {e}")
                await asyncio.sleep(1.0 * (attempt + 1))
    return False

def fetch_ch8_cover():
    queries = [
        "electrical substation sunset power grid",
        "power plant control room SCADA",
        "high voltage substation transformer",
    ]
    for q in queries:
        url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
            "action": "query", "format": "json", "generator": "search",
            "gsrnamespace": "6", "gsrsearch": f"{q} filetype:bitmap",
            "gsrlimit": "8", "prop": "imageinfo", "iiprop": "url|size|mime",
            "iiurlwidth": "1400"
        })
        data = json.loads(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=20).read().decode())
        cands = []
        for p in data.get("query", {}).get("pages", {}).values():
            ii = (p.get("imageinfo") or [{}])[0]
            w, h, mime = ii.get("width", 0), ii.get("height", 0), ii.get("mime", "")
            u = ii.get("thumburl") or ii.get("url")
            if u and "jpeg" in mime and w >= 1000 and h >= 550 and 1.25 <= w / h <= 2.2:
                cands.append((abs(w / h - 1.77), p.get("title", ""), u))
        cands.sort()
        if cands:
            _, title, img_url = cands[0]
            raw = urllib.request.urlopen(urllib.request.Request(img_url, headers={"User-Agent": UA}), timeout=30).read()
            img = ImageOps.fit(Image.open(io.BytesIO(raw)).convert("RGB"), (1280, 720), method=Image.Resampling.LANCZOS)
            img = ImageEnhance.Contrast(img).enhance(1.12)
            img = ImageEnhance.Color(img).enhance(1.08)
            img = ImageEnhance.Brightness(img).enhance(0.92)
            img.save(COVER_OUT, "JPEG", quality=88, optimize=True)
            print(f"[COVER OK] {title} -> {COVER_OUT} ({os.path.getsize(COVER_OUT)} bytes)")
            return True
    return False

async def main():
    fetch_ch8_cover()
    items = extract_ch8()
    print(f"Found {len(items)} Ch8 audio items -> generating {len(items)*2} MP3 files...")
    sem = asyncio.Semaphore(6)
    tasks = [synth_one(sem, acc, iid, spk, txt) for acc in ("uk", "us") for iid, spk, txt in items]
    res = await asyncio.gather(*tasks)
    print(f"Completed: {sum(1 for r in res if r)}/{len(res)} Ch8 neural MP3 files generated.")

if __name__ == "__main__":
    asyncio.run(main())
