import os
from PIL import Image, ImageOps

SRC   = r"C:\Users\Baderr\Documents\t3lem\_pdf_analysis\pages"
NOTES = r"C:\Users\Baderr\Documents\t3lem\assets\notes"
THUMB = r"C:\Users\Baderr\Documents\t3lem\assets\thumbs"
os.makedirs(NOTES, exist_ok=True); os.makedirs(THUMB, exist_ok=True)

FULL_MAX = 1280   # long edge for readable lightbox
TH_MAX   = 480    # thumbnail long edge

def fit(im, mx):
    w,h = im.size
    s = mx/max(w,h)
    if s < 1:
        im = im.resize((round(w*s), round(h*s)), Image.LANCZOS)
    return im

files = sorted(f for f in os.listdir(SRC) if f.lower().endswith(".png"))
total_full = total_th = 0
for f in files:
    page = int(f[1:4])
    im = Image.open(os.path.join(SRC,f))
    im = ImageOps.exif_transpose(im).convert("RGB")
    full = fit(im, FULL_MAX)
    fp = os.path.join(NOTES, f"p{page:03d}.jpg")
    full.save(fp, "JPEG", quality=86, optimize=True, progressive=True)
    total_full += os.path.getsize(fp)
    th = fit(im, TH_MAX)
    tp = os.path.join(THUMB, f"p{page:03d}.jpg")
    th.save(tp, "JPEG", quality=80, optimize=True)
    total_th += os.path.getsize(tp)
print(f"DONE {len(files)} images")
print(f"notes total: {total_full/1024/1024:.1f} MB")
print(f"thumbs total: {total_th/1024/1024:.1f} MB")
