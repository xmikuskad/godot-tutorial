"""Run with Python 3 to rebuild the WAV cues and the website download."""
from math import sin, tau
from pathlib import Path
from struct import pack
import wave
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parent
assets = root / "assets"
rate = 22050


def chirp(name, start, end, duration):
    samples = int(rate * duration)
    frames = bytearray()
    for i in range(samples):
        progress = i / samples
        phase = tau * (i / rate) * (start + (end - start) * progress / 2)
        envelope = min(1, i / 90) * (1 - progress) ** 2
        frames.extend(pack("<h", round(14000 * envelope * sin(phase))))
    with wave.open(str(assets / name), "wb") as cue:
        cue.setparams((1, 2, rate, samples, "NONE", "NONE"))
        cue.writeframes(frames)


chirp("pickup.wav", 700, 1600, 0.15)
chirp("hit.wav", 310, 65, 0.28)
with ZipFile(root.parents[1] / "site" / "arena.zip", "w") as archive:
    for name in ("player.svg", "enemy.svg", "pickup.svg", "pickup.wav", "hit.wav"):
        archive.writestr(ZipInfo(name), (assets / name).read_bytes(), ZIP_DEFLATED)
    archive.writestr(ZipInfo("CREDITS.md"), (root / "CREDITS.md").read_bytes(), ZIP_DEFLATED)
