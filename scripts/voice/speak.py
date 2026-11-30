"""Records the host lines listed by lines.ts with Kokoro, a free open-source voice (Apache 2.0).

    python scripts/voice/speak.py voice-jobs.json

Each line becomes a small MP3 in public/voice/<voice>/. Needs: pip install kokoro, plus ffmpeg and espeak-ng.
The GitHub Action in .github/workflows/voice.yml installs these and runs it for you.
"""

import json
import os
import subprocess
import sys
import time

import numpy as np
from kokoro import KPipeline

RATE = 24000
# Trim silence at both ends, so pieces join up without long gaps.
TRIM = (
    "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.02,"
    "areverse,"
    "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.04,"
    "areverse"
)


def to_numpy(audio):
    if audio is None:
        return None
    if hasattr(audio, "detach"):
        audio = audio.detach().cpu().numpy()
    return np.asarray(audio, dtype=np.float32).reshape(-1)


def record(pipe, text, voice, speed):
    parts = []
    for result in pipe(text, voice=voice, speed=speed):
        audio = getattr(result, "audio", None)
        if audio is None and isinstance(result, tuple) and len(result) >= 3:
            audio = result[2]
        audio = to_numpy(audio)
        if audio is not None and audio.size:
            parts.append(audio)
            parts.append(np.zeros(int(RATE * 0.12), dtype=np.float32))
    if not parts:
        return None
    return np.concatenate(parts[:-1])


def save_mp3(audio, path):
    pcm = (np.clip(audio, -1.0, 1.0) * 32767).astype("<i2").tobytes()
    subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(RATE), "-ac", "1", "-i", "-",
         "-af", TRIM, "-c:a", "libmp3lame", "-b:a", "32k", path],
        input=pcm,
        check=True,
    )


def main(path):
    with open(path) as f:
        jobs = json.load(f)
    if not jobs:
        print("Nothing to record.")
        return
    # Big batches (thousands of new questions) take hours. Stop before the job's time limit so what's
    # recorded gets saved; the next run (the Action runs every hour) carries on from there.
    budget = float(os.environ.get("FF_VOICE_MINUTES", "0") or 0) * 60
    began = time.time()
    voices = {}
    for job in jobs:
        voices.setdefault(job["voice"], []).append(job)
    # take turns between hosts, so every show gets some new recordings in each run
    queue = []
    pending = {v: list(items) for v, items in voices.items()}
    while any(pending.values()):
        for v in list(pending):
            queue.extend(pending[v][:200])
            pending[v] = pending[v][200:]
    pipes = {}
    failed = done = 0
    for job in queue:
        if budget and time.time() - began > budget:
            print(f"Out of time for this run: {len(jobs) - done - failed} lines left for the next one.", flush=True)
            break
        voice = job["voice"]
        # Voice ids start with their accent: a = American English, b = British English.
        pipe = pipes.get(voice[0]) or pipes.setdefault(voice[0], KPipeline(lang_code=voice[0], repo_id="hexgrad/Kokoro-82M"))
        try:
            audio = record(pipe, job["say"], voice, float(job.get("speed", 1.0)))
            if audio is None:
                raise RuntimeError("no audio")
            save_mp3(audio, job["file"])
            done += 1
        except Exception as e:  # keep going: a missing line just isn't read aloud
            failed += 1
            print(f"  could not record {job['say']!r}: {e}", flush=True)
        if (done + failed) % 250 == 0:
            print(f"{done + failed}/{len(jobs)} lines, {time.time() - began:.0f}s", flush=True)
    print(f"Done for now. {done} recorded, {failed} failed, {len(jobs) - done - failed} still to do.")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "voice-jobs.json")
