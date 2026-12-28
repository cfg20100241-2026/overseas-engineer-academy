"""
Regenerate all dialogue and vocabulary MP3 files that had TTS pronunciation issues
(Arabic greetings, Middle-Eastern proper nouns/terms, engineering acronyms & units)
or updated standard English text, using phonetic TTS-only normalization while
keeping authentic textbook text on screen.
"""
import asyncio
import os
import re
import edge_tts

BASE_DIR = r"d:\Antigravity_space"
CORE_JS = os.path.join(BASE_DIR, "data", "course-data.js")
EXTRA_JS = os.path.join(BASE_DIR, "data", "chapters-4-7.js")
AUDIO_DIR = os.path.join(BASE_DIR, "assets", "audio")

FOREIGN_SPEAKERS = {
    "mr_al_rashid":    ("en-ZA-LukeNeural", "-5%", "-3Hz"),
    "mr_al_saud":      ("en-ZA-LukeNeural", "-2%", "+2Hz"),
    "sheikh_alfaisal": ("en-ZA-LukeNeural", "-6%", "-5Hz"),
    "dr_alharbi":      ("en-IE-ConnorNeural", "-4%", "-2Hz"),
    "eng_almutairi":   ("en-ZA-LukeNeural", "-3%", "+0Hz"),
    "al_otaibi":       ("en-ZA-LukeNeural", "-4%", "-2Hz"),
    "ahmed_site":      ("en-ZA-LukeNeural", "-2%", "+1Hz"),
    "fatima_hse":      ("en-ZA-LeahNeural", "-3%", "+0Hz"),
    "john_smith":      ("en-GB-OliverNeural", "-2%", "-2Hz"),
}

VOICE_MAP = {
    "uk": {
        "li_wei":         ("en-GB-RyanNeural",   "+0%", "+2Hz"),
        "ms_chen":        ("en-GB-SoniaNeural",  "+0%", "+0Hz"),
        "dr_zhang":       ("en-GB-ThomasNeural", "-3%", "-2Hz"),
        "director_wang":  ("en-GB-RyanNeural",   "-5%", "-6Hz"),
        "mr_liu":         ("en-GB-ThomasNeural", "-2%", "-4Hz"),
        "zhang_wei":      ("en-GB-OliverNeural", "-2%", "-1Hz"),
        "li_ming":        ("en-GB-RyanNeural",   "+0%", "+1Hz"),
        "wang_feng":      ("en-GB-RyanNeural",   "+0%", "+1Hz"),
        "ms_zhang_legal": ("en-GB-HollieNeural", "-2%", "+0Hz"),
        "sun_qiang":      ("en-GB-ThomasNeural", "-2%", "-5Hz"),
        "vocab":          ("en-GB-SoniaNeural",  "-5%", "+0Hz"),
    },
    "us": {
        "li_wei":         ("en-US-AndrewNeural",      "+0%", "+2Hz"),
        "ms_chen":        ("en-US-AvaNeural",         "+0%", "+0Hz"),
        "dr_zhang":       ("en-US-ChristopherNeural", "-2%", "-2Hz"),
        "director_wang":  ("en-US-BrianNeural",       "-5%", "-5Hz"),
        "mr_liu":         ("en-US-GuyNeural",         "-3%", "-3Hz"),
        "zhang_wei":      ("en-US-BrianNeural",       "-2%", "-1Hz"),
        "li_ming":        ("en-US-AndrewNeural",      "+0%", "+1Hz"),
        "wang_feng":      ("en-US-AndrewNeural",      "+0%", "+1Hz"),
        "ms_zhang_legal": ("en-US-EmmaNeural",        "-2%", "+0Hz"),
        "sun_qiang":      ("en-US-ChristopherNeural", "-2%", "-4Hz"),
        "vocab":          ("en-US-AvaNeural",         "-5%", "+0Hz"),
    },
}

# TTS-only pronunciation normalization rules (applied in order)
TTS_RULES = [
    # Arabic greetings & expressions
    (r"\bWa alaykumu as-salam\b", "Wah ah-lay-koo-moo ah-sah-lahm"),
    (r"\bMa'a as-salamah\b", "Maa ah-sah-lah-mah"),
    (r"\bAs-salamu alaykum\b", "Ah-sah-lah-moo ah-lay-koom"),
    (r"\bFi amanillah\b", "Fee ah-mah-nil-lah"),
    (r"\bInshallah\b", "In-shah-lah"),
    (r"\bShukran\b", "Shook-rahn"),
    (r"\bAl-Qassim\b", "Al-Kah-seem"),
    (r"\bIqama\b", "Ee-kah-mah"),
    (r"\bWasta\b", "Wah-stah"),
    # Engineering acronyms, brands, currencies & units
    (r"\bGHEDC's\b", "G H E D C's"),
    (r"\bGHEDC\b", "G H E D C"),
    (r"\bPVsyst\b", "P-V-sist"),
    (r"\bLONGi\b", "Long-gee"),
    (r"\bIELTS\b", "eye-elts"),
    (r"\bBoQ\b", "B-O-Q"),
    (r"\b550 W\b", "550-watt"),
    (r"\b500 kW(?=\s+(?:campus|project))", "500-kilowatt"),
    (r"\b110 kW(?=\s+string)", "110-kilowatt"),
    (r"\bSAR 2 million\b", "2 million Saudi riyals"),
    (r"\bSAR 1\.2 billion\b", "1.2 billion Saudi riyals"),
]

# Explicit list of IDs whose text or pronunciation changed
TARGET_IDS = {
    # Ch 1 (text & pronunciation fixes)
    "ch1_s1_02", "ch1_s1_03", "ch1_s1_04", "ch1_s1_06",
    "ch1_s1_12", "ch1_s1_14", "ch1_s1_16", "ch1_s2_12",
    # Ch 2 (text & Arabic vocab pronunciation fixes)
    "ch2_s1_13", "ch2_s2_04", "ch2_s2_05", "v2_04", "v2_06",
    # Ch 3 (Arabic greetings & GHEDC pronunciation fixes)
    "ch3_s1_03", "ch3_s1_04", "ch3_s1_05", "ch3_s1_08",
    "ch3_s1_14", "ch3_s1_15", "ch3_s1_16",
    # Ch 4-7 (BoQ, SAR, GHEDC, Shukran pronunciation fixes)
    "v4_02", "ch4_s1_09", "ch5_s1_01", "ch5_s1_03", "ch5_s1_06",
    "ch6_s1_09", "ch7_s1_10",
}

def normalize_for_tts(text: str) -> str:
    out = text
    for pattern, repl in TTS_RULES:
        out = re.sub(pattern, repl, out)
    return out

def extract_targets():
    items = []
    for path in (CORE_JS, EXTRA_JS):
        with open(path, "r", encoding="utf-8") as f:
            text = f.read()
        line_rx = re.compile(
            r'\{\s*id:\s*"(ch\d_s\d_\d+)",\s*speaker:\s*"([^"]+)",\s*step:\s*"[^"]*",\s*text:\s*"((?:[^"\\]|\\.)*)"'
        )
        for m in line_rx.finditer(text):
            lid, spk, txt = m.group(1), m.group(2), m.group(3).replace('\\"', '"')
            if lid in TARGET_IDS:
                items.append((lid, spk, txt))
        vocab_rx = re.compile(r'\{\s*id:\s*"(v\d_\d+)",\s*en:\s*"((?:[^"\\]|\\.)*)"')
        for m in vocab_rx.finditer(text):
            vid, term = m.group(1), m.group(2)
            if vid in TARGET_IDS:
                items.append((vid, "vocab", term))
    return items

async def synth_one(sem, accent, item_id, speaker, raw_text):
    out_dir = os.path.join(AUDIO_DIR, accent)
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, f"{item_id}.mp3")
    spoken = normalize_for_tts(raw_text)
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

async def main():
    items = extract_targets()
    print(f"Found {len(items)} target items -> regenerating {len(items)*2} MP3 files (UK + US)...")
    for lid, spk, txt in items:
        norm = normalize_for_tts(txt)
        if norm != txt:
            print(f"  [{lid}] TTS normalized: {norm[:110]}")
    sem = asyncio.Semaphore(6)
    tasks = []
    for accent in ("uk", "us"):
        for item_id, speaker, raw_text in items:
            tasks.append(synth_one(sem, accent, item_id, speaker, raw_text))
    res = await asyncio.gather(*tasks)
    print(f"Completed: {sum(1 for r in res if r)}/{len(res)} neural MP3 files regenerated.")

if __name__ == "__main__":
    asyncio.run(main())
