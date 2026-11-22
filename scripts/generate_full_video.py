import os
import math
import subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import imageio_ffmpeg

# Configuration
WIDTH, HEIGHT = 1280, 720
FPS = 24
DURATION = 60.0
TOTAL_FRAMES = int(FPS * DURATION) # 1440 frames

print(f"Generating 60-second video ({TOTAL_FRAMES} frames @ {FPS} fps, {WIDTH}x{HEIGHT})...")

# Load existing assets if available
logo_img = None
if os.path.exists('public/adimire-logo.jpg'):
    try:
        raw_logo = Image.open('public/adimire-logo.jpg').convert('RGBA')
        logo_img = raw_logo.resize((180, 180), Image.Resampling.LANCZOS)
    except Exception as e:
        print("Logo load note:", e)

# Load real photo assets
images_map = {}
for name in ['team-engineering', 'modern-architecture', 'logistics-industry', 'enterprise-partnership', 'collaboration-meeting', 'cloud-technology', 'showcase-feature']:
    path = f'public/images/{name}.webp'
    if os.path.exists(path):
        try:
            im = Image.open(path).convert('RGBA')
            images_map[name] = im.resize((640, 400), Image.Resampling.LANCZOS)
        except Exception as e:
            pass

# Set up fonts using default or basic system fonts
try:
    font_large = ImageFont.truetype("arial.ttf", 46)
    font_title = ImageFont.truetype("arial.ttf", 36)
    font_sub = ImageFont.truetype("arial.ttf", 24)
    font_small = ImageFont.truetype("arial.ttf", 18)
    font_mono = ImageFont.truetype("consola.ttf", 20)
    font_kicker = ImageFont.truetype("arialbd.ttf", 22)
except Exception:
    font_large = ImageFont.load_default()
    font_title = ImageFont.load_default()
    font_sub = ImageFont.load_default()
    font_small = ImageFont.load_default()
    font_mono = ImageFont.load_default()
    font_kicker = ImageFont.load_default()

# Colors from blueprint
NAVY = (11, 16, 32)
SAFFRON = (255, 153, 51)
EMERALD = (19, 136, 8)
GOLD = (212, 175, 55)
WHITE = (255, 255, 255)
MUTED = (160, 170, 190)

# Pre-generate 120 particles for background ambient animation
np.random.seed(42)
particles_x = np.random.uniform(100, WIDTH - 100, 150)
particles_y = np.random.uniform(80, HEIGHT - 80, 150)
particles_speed = np.random.uniform(0.3, 1.8, 150)
particles_size = np.random.uniform(1.5, 4.0, 150)

# Start ffmpeg process to pipe frames into mp4
ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
output_video = 'public/adimire-brand-film.mp4'

cmd = [
    ffmpeg_exe, '-y',
    '-f', 'rawvideo',
    '-vcodec', 'rawvideo',
    '-s', f'{WIDTH}x{HEIGHT}',
    '-pix_fmt', 'rgb24',
    '-r', str(FPS),
    '-i', '-', # read video from stdin
    '-i', 'public/soundtrack.aac', # read mixed audio
    '-c:v', 'libx264',
    '-preset', 'fast',
    '-crf', '22',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    output_video
]

process = subprocess.Popen(cmd, stdin=subprocess.PIPE)

def draw_mandala(draw, cx, cy, radius, progress, color=GOLD):
    rings = 4
    for r_idx in range(1, rings + 1):
        cur_r = radius * (r_idx / rings) * progress
        if cur_r > 2:
            draw.ellipse([cx - cur_r, cy - cur_r, cx + cur_r, cy + cur_r], outline=color, width=2)
            # Petals
            petals = 8 * r_idx
            for p in range(petals):
                angle = (2 * math.pi * p) / petals
                px = cx + cur_r * math.cos(angle)
                py = cy + cur_r * math.sin(angle)
                draw.line([cx, cy, px, py], fill=(*color[:3], 40), width=1)

def draw_rim_lights(draw, saffron_alpha=1.0, emerald_alpha=1.0):
    # Left Saffron rim
    s_col = (int(SAFFRON[0] * saffron_alpha), int(SAFFRON[1] * saffron_alpha), int(SAFFRON[2] * saffron_alpha))
    draw.rectangle([0, 0, 16, HEIGHT], fill=s_col)
    draw.rectangle([16, 0, 32, HEIGHT], fill=(s_col[0]//2, s_col[1]//2, s_col[2]//2))
    # Right Emerald rim
    e_col = (int(EMERALD[0] * emerald_alpha), int(EMERALD[1] * emerald_alpha), int(EMERALD[2] * emerald_alpha))
    draw.rectangle([WIDTH - 16, 0, WIDTH, HEIGHT], fill=e_col)
    draw.rectangle([WIDTH - 32, 0, WIDTH - 16, HEIGHT], fill=(e_col[0]//2, e_col[1]//2, e_col[2]//2))

def draw_particles(draw, t):
    for i in range(150):
        px = (particles_x[i] + t * particles_speed[i] * 20) % (WIDTH - 100) + 50
        py = (particles_y[i] + math.sin(t * 1.5 + i) * 15) % (HEIGHT - 100) + 50
        sz = particles_size[i]
        draw.ellipse([px - sz, py - sz, px + sz, py + sz], fill=(240, 200, 120))

services_list = [
    ("Website Development", "Websites that perform.", "team-engineering"),
    ("Software Development", "Software that scales.", "collaboration-meeting"),
    ("Mobile App Development", "Mobile apps, made effortless.", "showcase-feature"),
    ("UI/UX Design", "Design with clarity.", "modern-architecture"),
    ("AI & Automation", "AI that automates.", "cloud-technology"),
    ("Cloud Computing & DevOps", "Cloud that stays resilient.", "logistics-industry"),
    ("E-commerce Solutions", "Commerce that converts.", "enterprise-partnership"),
    ("Digital Transformation", "Transformation that lasts.", "team-engineering")
]

industries_list = [
    ("Agriculture", "KisanSetu™ (Farmer Connect)", "logistics-industry"),
    ("Healthcare", "MedPulse™ EHR & Hospital OS", "collaboration-meeting"),
    ("Real Estate", "PropSpace™ Smart Real Estate", "modern-architecture"),
    ("Retail & Dining", "DineFlow™ Cloud POS", "showcase-feature"),
    ("Education", "Spatial Learning Platform", "cloud-technology"),
    ("Enterprise", "CoreSync™ ERP & Suite", "enterprise-partnership")
]

for frame in range(TOTAL_FRAMES):
    t = frame / FPS # exact time in seconds
    img = Image.new('RGB', (WIDTH, HEIGHT), NAVY)
    draw = ImageDraw.Draw(img)

    # Ambient particles
    draw_particles(draw, t)

    # ========================================================
    # SCENE 1 (0:00 - 0:06): INDIA'S DIGITAL AWAKENING
    # ========================================================
    if t < 6.0:
        draw_rim_lights(draw, saffron_alpha=min(1.0, t / 2.0), emerald_alpha=min(1.0, t / 2.0))
        # Central glowing orb
        orb_r = 70 + 15 * math.sin(t * 3.0)
        draw.ellipse([WIDTH//2 - orb_r, HEIGHT//2 - orb_r, WIDTH//2 + orb_r, HEIGHT//2 + orb_r], outline=GOLD, width=3)
        draw.ellipse([WIDTH//2 - orb_r//2, HEIGHT//2 - orb_r//2, WIDTH//2 + orb_r//2, HEIGHT//2 + orb_r//2], fill=(220, 170, 70))
        
        draw.text((WIDTH//2, 140), "INDIA'S DIGITAL AWAKENING", fill=GOLD, font=font_mono, anchor="mm")
        draw.text((WIDTH//2, HEIGHT - 110), "“India. Where heritage and ambition move as one.”", fill=WHITE, font=font_title, anchor="mm")
        draw.text((WIDTH//2, HEIGHT - 60), "ADIMIRE CINEMATIC INTRODUCTION • 60 SECONDS", fill=MUTED, font=font_small, anchor="mm")

    # ========================================================
    # SCENE 2 (0:06 - 0:12): BRAND INTRODUCTION
    # ========================================================
    elif t < 12.0:
        draw_rim_lights(draw, saffron_alpha=0.8, emerald_alpha=0.8)
        scene_t = t - 6.0
        # Mandala expansion
        mandala_prog = min(1.0, scene_t / 3.5)
        draw_mandala(draw, WIDTH//2, HEIGHT//2 - 20, 220, mandala_prog, GOLD)

        # Shockwave at 10.0s (scene_t = 4.0s)
        if scene_t > 4.0:
            sw_r = 180 + (scene_t - 4.0) * 160
            draw.ellipse([WIDTH//2 - sw_r, HEIGHT//2 - 20 - sw_r, WIDTH//2 + sw_r, HEIGHT//2 - 20 + sw_r], outline=SAFFRON, width=4)

        # Central Logo Plate
        if logo_img:
            img.paste(logo_img, (WIDTH//2 - 90, HEIGHT//2 - 110), logo_img)

        draw.text((WIDTH//2, HEIGHT//2 + 100), "ADIMIRE ENT®", fill=WHITE, font=font_large, anchor="mm")
        draw.text((WIDTH//2, HEIGHT//2 + 155), "Made in India. Built for the Future.", fill=SAFFRON, font=font_title, anchor="mm")
        draw.text((WIDTH//2, HEIGHT - 60), "“This is Adimire. Made in India. Built for the Future.”", fill=MUTED, font=font_sub, anchor="mm")

    # ========================================================
    # SCENE 3 (0:12 - 0:20): COMPANY INTRODUCTION
    # ========================================================
    elif t < 20.0:
        draw_rim_lights(draw, saffron_alpha=0.5, emerald_alpha=0.5)
        scene_t = t - 12.0
        # Floating glass panels
        draw.rectangle([180, 120, WIDTH - 180, HEIGHT - 140], fill=(18, 25, 48), outline=GOLD, width=2)
        
        # Header inside glass panel
        draw.text((WIDTH//2, 170), "ENTERPRISE DIGITAL ARCHITECTURE", fill=GOLD, font=font_mono, anchor="mm")
        draw.text((WIDTH//2, 230), "“Transforming Ideas Into Intelligent Digital Solutions.”", fill=WHITE, font=font_title, anchor="mm")

        # 3 Floating Glass Cards
        card_w, card_h = 260, 160
        y_card = 310
        cards = [
            ("Core Engineering", "High-performance full-stack architectures & sub-second execution."),
            ("Intelligent AI Pods", "Autonomous workflows & enterprise machine intelligence."),
            ("Spatial Product UX", "Glassmorphic interfaces & human-centered systems.")
        ]
        for i, (ctitle, cdesc) in enumerate(cards):
            cx = 240 + i * 290
            draw.rectangle([cx, y_card, cx + card_w, y_card + card_h], fill=(28, 38, 70), outline=(255, 153, 51), width=1)
            draw.text((cx + 15, y_card + 25), ctitle, fill=SAFFRON, font=font_kicker)
            # Simple text wrap
            draw.text((cx + 15, y_card + 65), cdesc[:35], fill=WHITE, font=font_small)
            draw.text((cx + 15, y_card + 90), cdesc[35:70], fill=WHITE, font=font_small)

        draw.text((WIDTH//2, HEIGHT - 80), "“At Adimire Ent, we turn ideas into intelligent digital solutions that help businesses move forward.”", fill=MUTED, font=font_sub, anchor="mm")

    # ========================================================
    # SCENE 4 (0:20 - 0:38): OUR SERVICES (8 rhythmic shots, 2.25s each)
    # ========================================================
    elif t < 38.0:
        draw_rim_lights(draw, saffron_alpha=0.7, emerald_alpha=0.7)
        srv_idx = int((t - 20.0) / 2.25)
        srv_idx = min(7, max(0, srv_idx))
        s_title, s_vo, s_img_key = services_list[srv_idx]

        # Draw Header
        draw.text((WIDTH//2, 70), f"SERVICE {srv_idx + 1:02d} / 08 • ADIMIRE CORE CAPABILITIES", fill=GOLD, font=font_mono, anchor="mm")

        # Display service image if present
        if s_img_key in images_map:
            sim = images_map[s_img_key]
            img.paste(sim, (WIDTH//2 - 320, 120))

        # Glass Lower-Third Pill
        pill_y = 550
        draw.rectangle([WIDTH//2 - 380, pill_y, WIDTH//2 + 380, pill_y + 110], fill=(16, 24, 46), outline=GOLD, width=2)
        # Gold underline
        draw.line([WIDTH//2 - 340, pill_y + 55, WIDTH//2 + 340, pill_y + 55], fill=GOLD, width=2)

        draw.text((WIDTH//2, pill_y + 30), s_title, fill=WHITE, font=font_title, anchor="mm")
        draw.text((WIDTH//2, pill_y + 80), f"“{s_vo}”", fill=SAFFRON, font=font_sub, anchor="mm")

    # ========================================================
    # SCENE 5 (0:38 - 0:47): INDIAN INDUSTRY TRANSFORMATION (6 shots, 1.5s each)
    # ========================================================
    elif t < 47.0:
        draw_rim_lights(draw, saffron_alpha=0.9, emerald_alpha=0.9)
        ind_idx = int((t - 38.0) / 1.5)
        ind_idx = min(5, max(0, ind_idx))
        i_sector, i_prod, i_img_key = industries_list[ind_idx]

        # Header
        draw.text((WIDTH//2, 70), f"INDUSTRY TRANSFORMATION • {i_sector.upper()}", fill=SAFFRON, font=font_mono, anchor="mm")

        if i_img_key in images_map:
            sim = images_map[i_img_key]
            img.paste(sim, (WIDTH//2 - 320, 120))

        # Translucent Product Overlay
        ov_y = 540
        draw.rectangle([WIDTH//2 - 360, ov_y, WIDTH//2 + 360, ov_y + 110], fill=(14, 20, 40), outline=EMERALD, width=2)
        draw.text((WIDTH//2, ov_y + 35), f"Flagship Suite: {i_prod}", fill=WHITE, font=font_title, anchor="mm")
        draw.text((WIDTH//2, ov_y + 80), "Technology built around business ambition.", fill=GOLD, font=font_kicker, anchor="mm")

    # ========================================================
    # SCENE 6 (0:47 - 1:00): CINEMATIC BRAND FINALE
    # ========================================================
    else:
        scene_t = t - 47.0
        # 47.0 - 51.0: Rapid montage
        if scene_t < 4.0:
            sub_shot = int(scene_t * 2) % len(services_list)
            st, sv, sik = services_list[sub_shot]
            if sik in images_map:
                img.paste(images_map[sik], (WIDTH//2 - 320, 160))
            draw.text((WIDTH//2, 100), "ACCELERATING DIGITAL MOMENTUM", fill=GOLD, font=font_mono, anchor="mm")
            draw.text((WIDTH//2, HEIGHT - 100), "One vision. Multiple possibilities.", fill=WHITE, font=font_title, anchor="mm")

        # 51.0 - 51.5: Navy Breath
        elif scene_t < 4.5:
            pass # Pure deep navy silence

        # 51.5 - 60.0: Grand Tricolour Drop & Final Logo Reveal
        else:
            finale_t = scene_t - 4.5
            # Tricolour light sweep
            draw_rim_lights(draw, saffron_alpha=1.0, emerald_alpha=1.0)
            draw_mandala(draw, WIDTH//2, HEIGHT//2 - 50, 240, 1.0, GOLD)

            # Central Logo
            if logo_img:
                img.paste(logo_img, (WIDTH//2 - 90, HEIGHT//2 - 140), logo_img)

            draw.text((WIDTH//2, HEIGHT//2 + 70), "ADIMIRE ENT®", fill=WHITE, font=font_large, anchor="mm")
            draw.text((WIDTH//2, HEIGHT//2 + 125), "One Vision. Multiple Possibilities.", fill=SAFFRON, font=font_title, anchor="mm")
            draw.text((WIDTH//2, HEIGHT//2 + 175), "“Let's build the future together.”", fill=GOLD, font=font_sub, anchor="mm")

            # Closing Live URL
            draw.rectangle([WIDTH//2 - 280, HEIGHT - 85, WIDTH//2 + 280, HEIGHT - 40], fill=(20, 30, 56), outline=GOLD, width=1)
            draw.text((WIDTH//2, HEIGHT - 62), "adimire-website.vercel.app  •  www.adimire.com", fill=WHITE, font=font_mono, anchor="mm")

    # Pipe frame bytes into ffmpeg
    process.stdin.write(img.tobytes())

    if (frame + 1) % 240 == 0:
        print(f"Rendered {frame + 1}/{TOTAL_FRAMES} frames ({(frame + 1)/FPS:.1f}s / {DURATION}s)...")

process.stdin.close()
process.wait()

print(f"\nSUCCESS! 60-second video successfully exported to {output_video}!")
