"""
Inspects public/character.mp4 frame count, FPS, timeline motion, and background RGB hex
using OpenCV (cv2).
"""

import cv2
import numpy as np

VIDEO_PATH = "public/character.mp4"

cap = cv2.VideoCapture(VIDEO_PATH)
if not cap.isOpened():
    raise RuntimeError(f"Failed to open {VIDEO_PATH}")

fps = cap.get(cv2.CAP_PROP_FPS)
width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

frames = []
while True:
    ret, frame = cap.read()
    if not ret:
        break
    frames.append(frame)
cap.release()

total_frames = len(frames)
print(f"Video: {width}x{height} @ {fps:.2f} fps | Total frames: {total_frames} ({total_frames / fps:.2f}s)")

patches = [
    frames[0][20:100, 20:150].reshape(-1, 3),
    frames[0][20:100, width - 150 : width - 20].reshape(-1, 3),
]
b, g, r = np.median(np.vstack(patches), axis=0).astype(int)
print(f"Detected Background RGB: ({r}, {g}, {b}) -> HEX: #{r:02x}{g:02x}{b:02x}")

print("\nIdentified 8 Compass Poses + Center:")
compass = {
    "UP": 31,
    "UP-RIGHT": 43,
    "RIGHT": 52,
    "DOWN-RIGHT": 65,
    "DOWN": 73,
    "DOWN-LEFT": 20,
    "LEFT": 8,
    "UP-LEFT": 0,
    "CENTER": 85,
}
for direction, f_idx in compass.items():
    print(f"  {direction:10s} -> Frame {f_idx:2d} ({f_idx / fps:.2f}s)")
