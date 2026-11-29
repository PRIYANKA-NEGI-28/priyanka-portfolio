"""
Pre-extracts 64 crisp, zero-ghosting directional WebP frames (0..63, ~5.625 deg apart)
plus center.webp from public/character.mp4 using OpenCV, composited onto a seamless
Wine Red (#8F1728) & Deep Burgundy (#2A0509) luxury studio backdrop.
"""

import glob
import json
import os
import cv2
import numpy as np

VIDEO_PATH = "public/character.mp4"
OUT_DIR = "public/frames"
SCRATCH_DIR = "/Users/priyankanegi2728/.gemini/antigravity/brain/006cf1a4-017e-4f21-9874-431e9949a935/scratch"

DEEP_BURGUNDY_HEX = "#2a0509"
WINE_RED_HEX = "#8f1728"
DEEP_BURGUNDY_BGR = np.array([9.0, 5.0, 42.0], dtype=np.float32)   # #2A0509 -> RGB(42, 5, 9)
WINE_RED_BGR = np.array([40.0, 23.0, 143.0], dtype=np.float32)     # #8F1728 -> RGB(143, 23, 40)

os.makedirs(OUT_DIR, exist_ok=True)
for old_file in glob.glob(os.path.join(OUT_DIR, "frame_*.webp")):
    os.remove(old_file)

cap = cv2.VideoCapture(VIDEO_PATH)
if not cap.isOpened():
    raise RuntimeError(f"Could not open {VIDEO_PATH}")

fps = cap.get(cv2.CAP_PROP_FPS)
width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

raw_frames = []
while True:
    ret, frame = cap.read()
    if not ret:
        break
    raw_frames.append(frame)
cap.release()

print(f"Loaded {len(raw_frames)} frames ({width}x{height} @ {fps:.2f}fps)")

# Precompute smooth luxury studio backdrop: Wine Red (#8F1728) center spotlight -> Deep Burgundy (#2A0509)
yy, xx = np.mgrid[0:height, 0:width].astype(np.float32)
cx, cy = width * 0.50, height * 0.46
rx, ry = width * 0.56, height * 0.62
dist_sq = ((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2
glow = np.exp(-1.75 * dist_sq)[:, :, None]
STUDIO_BACKDROP_BGR = (1.0 - glow) * DEEP_BURGUNDY_BGR[None, None, :] + glow * WINE_RED_BGR[None, None, :]


def apply_wine_burgundy_backdrop(frame_bgr: np.ndarray) -> np.ndarray:
    """
    Replace original #d3090d studio red with the Wine Red (#8F1728) & Deep Burgundy (#2A0509)
    studio backdrop while preserving every hair wisp, skin tone, lip color, and pink shirt.
    """
    img = frame_bgr.copy()
    # Heal bottom-right generator sparkle over backdrop
    img[850:950, 1690:1790] = img[750:850, 1690:1790]

    f = img.astype(np.float32)
    b, g, r = f[:, :, 0], f[:, :, 1], f[:, :, 2]

    max_gb = np.maximum(g, b)
    red_excess = r - 1.35 * max_gb

    bg_alpha = np.clip((red_excess - 24.0) / (148.0 - 24.0), 0.0, 1.0)
    rg_ratio = r / np.maximum(g, 1.0)
    fg_protect = np.clip((2.25 - rg_ratio) / (2.25 - 1.85), 0.0, 1.0)
    fg_protect = np.maximum(fg_protect, np.clip((np.minimum(g, b) - 52.0) / 18.0, 0.0, 1.0))
    bg_alpha = bg_alpha * (1.0 - fg_protect)
    bg_alpha = np.clip((bg_alpha - 0.02) / (0.88 - 0.02), 0.0, 1.0)

    local_old_r = np.maximum(212.0, r)
    old_bg = np.stack(
        [
            np.full_like(b, 12.0),
            np.full_like(g, 8.0),
            local_old_r,
        ],
        axis=2,
    )

    fg_unmixed = np.maximum(0.0, f - bg_alpha[:, :, None] * old_bg)
    recolored = fg_unmixed + bg_alpha[:, :, None] * STUDIO_BACKDROP_BGR
    return np.clip(np.round(recolored), 0, 255).astype(np.uint8)


def interp_indices(start_f: int, end_f: int, count: int) -> list[int]:
    return [int(round(start_f + (end_f - start_f) * (i / count))) for i in range(count)]


# Exact original 64-frame lookup table (0..63), 100% unblended for zero ghosting
oct_0 = interp_indices(52, 65, 8)
oct_1 = interp_indices(65, 73, 8)
oct_2 = [73, 73, 74, 74, 22, 22, 21, 21]
oct_3 = interp_indices(20, 8, 8)
oct_4 = interp_indices(8, 0, 8)
oct_5 = [0, 0, 27, 28, 28, 29, 30, 30]
oct_6 = interp_indices(31, 43, 8)
oct_7 = interp_indices(43, 52, 8)

frame_64_map = oct_0 + oct_1 + oct_2 + oct_3 + oct_4 + oct_5 + oct_6 + oct_7
assert len(frame_64_map) == 64

# Cache unique processed source frames so identical indices aren't recomputed
unique_indices = set(frame_64_map + [85])
processed_cache: dict[int, np.ndarray] = {}
for s_idx in sorted(unique_indices):
    processed_cache[s_idx] = apply_wine_burgundy_backdrop(raw_frames[s_idx])

WEBP_PARAMS = [cv2.IMWRITE_WEBP_QUALITY, 90]

for idx, src_idx in enumerate(frame_64_map):
    out_path = os.path.join(OUT_DIR, f"frame_{idx:02d}.webp")
    cv2.imwrite(out_path, processed_cache[src_idx], WEBP_PARAMS)

center_src_idx = 85
center_path = os.path.join(OUT_DIR, "center.webp")
cv2.imwrite(center_path, processed_cache[center_src_idx], WEBP_PARAMS)

# Save preview JPG in scratch for visual verification
preview_path = os.path.join(SCRATCH_DIR, "wine_burgundy_hero_preview.jpg")
cv2.imwrite(preview_path, cv2.resize(processed_cache[center_src_idx], (1280, 720)), [cv2.IMWRITE_JPEG_QUALITY, 93])

meta = {
    "videoWidth": width,
    "videoHeight": height,
    "fps": fps,
    "totalSourceFrames": len(raw_frames),
    "extractedDirectionalFrames": 64,
    "backgroundHex": DEEP_BURGUNDY_HEX,
    "spotlightHex": WINE_RED_HEX,
    "faceCenterNorm": {"x": 0.495, "y": 0.418},
    "frameMap": frame_64_map,
}
with open(os.path.join(OUT_DIR, "metadata.json"), "w") as f:
    json.dump(meta, f, indent=2)

print("Extracted 64 Wine Red & Deep Burgundy frames + center.webp")
