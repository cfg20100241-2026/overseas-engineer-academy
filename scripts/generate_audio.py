"""
Generate authentic, non-robotic British (UK) and American (US) neural English audio
for all dialogue lines and vocabulary items in Overseas Engineer Academy (Chapters 1-3)
using Microsoft Edge Neural TTS (edge-tts).
"""
import asyncio
import json
import os
import re
import edge_tts

BASE_DIR = r"d:\Antigravity_space"
DATA_JS = os.path.join(BASE_DIR, "data", "course-data.js")
AUDIO_DIR = os.path.join(BASE_DIR, "assets", "audio")

# Distinct, natural neural voices per character for UK and US accents
VOICE_MAP = {
    "uk": {
        "li_wei":        ("en-GB-RyanNeural",   "+0%",  "+2Hz"),
        "ms_chen":       ("en-GB-SoniaNeural",  "+0%",  "+0Hz"),
        "dr_zhang":      ("en-GB-ThomasNeural", "-3%",  "-2Hz"),
        "director_wang": ("en-GB-RyanNeural",   "-5%",  "-6Hz"),
        "mr_liu":        ("en-GB-ThomasNeural", "-2%",  "-4Hz"),
        "mr_al_rashid":  ("en-GB-RyanNeural",   "-6%",  "-8Hz"),
        "zhang_wei":     ("en-GB-ThomasNeural", "-2%",  "-3Hz"),
        "li_ming":       ("en-GB-RyanNeural",   "+0%",  "+1Hz"),
        "mr_al_saud":    ("en-GB-RyanNeural",   "-1%",  "+0Hz"),
        "vocab":         ("en-GB-SoniaNeural",  "-5%",  "+0Hz"),
    },
    "us": {
        "li_wei":        ("en-US-AndrewNeural",      "+0%",  "+2Hz"),
        "ms_chen":       ("en-US-AvaNeural",         "+0%",  "+0Hz"),
        "dr_zhang":      ("en-US-ChristopherNeural", "-2%",  "-2Hz"),
        "director_wang": ("en-US-BrianNeural",       "-5%",  "-5Hz"),
        "mr_liu":        ("en-US-GuyNeural",         "-3%",  "-3Hz"),
        "mr_al_rashid":  ("en-US-SteffanNeural",     "-5%",  "-5Hz"),
        "zhang_wei":     ("en-US-BrianNeural",       "-2%",  "-2Hz"),
        "li_ming":       ("en-US-AndrewNeural",      "+0%",  "+1Hz"),
        "mr_al_saud":    ("en-US-GuyNeural",         "-1%",  "+0Hz"),
        "vocab":         ("en-US-AvaNeural",         "-5%",  "+0Hz"),
    }
}

def extract_items():
    with open(DATA_JS, "r", encoding="utf-8") as f:
        text = f.read()

    items = []
    # Extract dialogue lines: { id: "ch1_s1_01", speaker: "ms_chen", ... text: "...", cn: "..." }
    line_pattern = re.compile(
        r'\{\s*id:\s*"(ch\d_s\d_\d+)",\s*speaker:\s*"([^"]+)",\s*step:\s*"[^"]*",\s*text:\s*"((?:[^"\\]|\\.)*)"'
    )
    for m in line_pattern.finditer(text):
        line_id, speaker, content = m.group(1), m.group(2), m.group(3)
        content = content.replace('\\"', '"')
        items.append((line_id, speaker, content))

    # Extract vocab items: { id: "v1_01", en: "...", ... }
    vocab_pattern = re.compile(
        r'\{\s*id:\s*"(v\d_\d+)",\s*en:\s*"((?:[^"\\]|\\.)*)"'
    )
    for m in vocab_pattern.finditer(text):
        vid, term = m.group(1), m.group(2)
        items.append((vid, "vocab", term))

    return items

async def synth_one(sem, accent, item_id, speaker, text):
    out_dir = os.path.join(AUDIO_DIR, accent)
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, f"{item_id}.mp3")
    if os.path.exists(out_path) and os.path.getsize(out_path) > 1000:
        return True

    voice, rate, pitch = VOICE_MAP[accent].get(speaker, VOICE_MAP[accent]["vocab"])
    async with sem:
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
                await comm.save(out_path)
                if os.path.exists(out_path) and os.path.getsize(out_path) > 500:
                    return True
            except Exception as e:
                if attempt == 2:
                    print(f"[ERR] {accent}/{item_id}: {e}")
                await asyncio.sleep(1.0 * (attempt + 1))
    return False

async def main():
    items = extract_items()
    print(f"Found {len(items)} audio items -> generating {len(items)*2} MP3 files (UK + US)...")
    sem = asyncio.Semaphore(8)
    tasks = []
    for accent in ("uk", "us"):
        for item_id, speaker, content in items:
            tasks.append(synth_one(sem, accent, item_id, speaker, content))
    results = await asyncio.gather(*tasks)
    ok = sum(1 for r in results if r)
    print(f"Completed: {ok}/{len(results)} neural MP3 files generated successfully.")

if __name__ == "__main__":
    asyncio.run(main())
