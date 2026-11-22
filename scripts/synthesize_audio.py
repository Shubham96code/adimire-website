import numpy as np
import wave
import subprocess
import imageio_ffmpeg

SAMPLE_RATE = 44100
DURATION = 60.0
total_samples = int(SAMPLE_RATE * DURATION)
t = np.linspace(0, DURATION, total_samples, endpoint=False)

audio = np.zeros(total_samples, dtype=np.float32)

# 1. Tanpura / Indian Drone (C# / 136.1 Hz Ohm fundamental + 5th at 204.1 Hz + harmonics)
f0 = 136.1
drone = (
    0.25 * np.sin(2 * np.pi * f0 * t) +
    0.18 * np.sin(2 * np.pi * (f0 * 1.5) * t) +
    0.12 * np.sin(2 * np.pi * (f0 * 2.0) * t) +
    0.08 * np.sin(2 * np.pi * (f0 * 3.0) * t)
)
# Modulation for gentle breathing effect
drone *= 0.8 + 0.2 * np.sin(2 * np.pi * 0.15 * t)
# Fade in at start, fade out at end
drone[:int(SAMPLE_RATE * 3)] *= np.linspace(0, 1, int(SAMPLE_RATE * 3))
audio += drone

# 2. Rhythmic Groove at 107 BPM (from 20.0s to 47.0s)
# 1 beat = 60 / 107 = 0.5607s
beat_interval = 60.0 / 107.0
groove_start = 20.0
groove_end = 47.0

current_time = groove_start
beat_index = 0
while current_time < groove_end:
    idx = int(current_time * SAMPLE_RATE)
    # Bass / kick hit
    hit_len = int(0.18 * SAMPLE_RATE)
    if idx + hit_len < total_samples:
        t_hit = np.linspace(0, 0.18, hit_len, endpoint=False)
        pitch_drop = 90 * np.exp(-t_hit * 25)
        kick = 0.35 * np.sin(2 * np.pi * pitch_drop * t_hit) * np.exp(-t_hit * 15)
        audio[idx:idx + hit_len] += kick

    # Snare / rim click on alternating beats
    if beat_index % 2 == 1:
        snare_len = int(0.1 * SAMPLE_RATE)
        if idx + snare_len < total_samples:
            noise = np.random.uniform(-0.08, 0.08, snare_len) * np.exp(-np.linspace(0, 1, snare_len) * 20)
            audio[idx:idx + snare_len] += noise

    current_time += beat_interval
    beat_index += 1

# 3. Riser from 47.0s to 51.0s
riser_start = int(47.0 * SAMPLE_RATE)
riser_end = int(51.0 * SAMPLE_RATE)
riser_samples = riser_end - riser_start
t_riser = np.linspace(0, 1, riser_samples)
freq_riser = 200 + 800 * (t_riser ** 2)
riser = 0.25 * (t_riser ** 2) * np.sin(2 * np.pi * freq_riser * t_riser)
audio[riser_start:riser_end] += riser

# 4. Silence / Breath at 51.0s to 51.5s
breath_start = int(51.0 * SAMPLE_RATE)
breath_end = int(51.5 * SAMPLE_RATE)
audio[breath_start:breath_end] *= 0.05

# 5. Bass Impact Drop at 51.5s
drop_start = int(51.5 * SAMPLE_RATE)
drop_len = int(2.5 * SAMPLE_RATE)
t_drop = np.linspace(0, 2.5, drop_len, endpoint=False)
sub_impact = 0.6 * np.sin(2 * np.pi * 55 * np.exp(-t_drop * 3) * t_drop) * np.exp(-t_drop * 1.8)
if drop_start + drop_len < total_samples:
    audio[drop_start:drop_start + drop_len] += sub_impact

# 6. Audio Signature Chime at 58.5s
chime_start = int(58.5 * SAMPLE_RATE)
chime_len = int(1.5 * SAMPLE_RATE)
t_chime = np.linspace(0, 1.5, chime_len, endpoint=False)
bell = (0.2 * np.sin(2 * np.pi * 1046.5 * t_chime) + 0.15 * np.sin(2 * np.pi * 1318.5 * t_chime)) * np.exp(-t_chime * 2.5)
if chime_start + chime_len <= total_samples:
    audio[chime_start:chime_start + chime_len] += bell

# Normalize
max_val = np.max(np.abs(audio))
if max_val > 0:
    audio = audio / max_val * 0.7

# Save to bg_music.wav (16-bit PCM)
audio_int16 = (audio * 32767).astype(np.int16)
with wave.open('public/bg_music.wav', 'w') as wf:
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(SAMPLE_RATE)
    wf.writeframes(audio_int16.tobytes())

print('Synthesized background music successfully!')

# Mix with voiceover using ffmpeg
ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
cmd = [
    ffmpeg, '-y',
    '-i', 'public/bg_music.wav',
    '-i', 'public/voiceover.mp3',
    '-filter_complex', '[0:a]volume=0.6[music];[1:a]volume=1.0[voice];[music][voice]amix=inputs=2:duration=first:dropout_transition=2[outa]',
    '-map', '[outa]',
    '-c:a', 'aac',
    '-b:a', '192k',
    'public/soundtrack.aac'
]
subprocess.run(cmd, check=True)
print('Mixed full cinematic soundtrack to public/soundtrack.aac!')
