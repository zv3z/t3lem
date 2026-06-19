import os, json
from PIL import Image, ImageStat
import math

SRC = r"C:\Users\Baderr\Documents\t3lem\_pdf_analysis\pages"
OUT = r"C:\Users\Baderr\Documents\t3lem\_pdf_analysis"

def colorfulness(im):
    # Hasler-Süsstrunk colorfulness metric
    im = im.convert("RGB").resize((128, int(128*im.height/im.width)))
    r, g, b = [list(c) for c in zip(*list(im.getdata()))]
    import statistics as st
    rg = [r[i]-g[i] for i in range(len(r))]
    yb = [0.5*(r[i]+g[i])-b[i] for i in range(len(r))]
    srg, syb = st.pstdev(rg), st.pstdev(yb)
    mrg, myb = abs(sum(rg)/len(rg)), abs(sum(yb)/len(yb))
    return math.sqrt(srg**2+syb**2) + 0.3*math.sqrt(mrg**2+myb**2)

rows=[]
files = sorted(f for f in os.listdir(SRC) if f.lower().endswith(".png"))
for f in files:
    p = os.path.join(SRC, f)
    im = Image.open(p)
    w,h = im.size
    g = im.convert("L")
    bright = ImageStat.Stat(g).mean[0]
    cf = colorfulness(im)
    page = int(f[1:4])
    rows.append({"page":page,"file":f,"w":w,"h":h,"bright":round(bright,1),"colorful":round(cf,1)})

# Classify
for r in rows:
    if r["bright"] < 95:
        r["type"]="cover"          # dark laptop photos = class covers
    elif r["colorful"] < 28:
        r["type"]="screenshot"     # bright but low color = tool/website screenshots
    else:
        r["type"]="note"           # colorful infographic notes
rows.sort(key=lambda x:x["page"])

with open(os.path.join(OUT,"manifest.json"),"w",encoding="utf-8") as fp:
    json.dump(rows, fp, ensure_ascii=False, indent=1)

covers=[r["page"] for r in rows if r["type"]=="cover"]
shots=[r["page"] for r in rows if r["type"]=="screenshot"]
print("TOTAL", len(rows))
print("COVERS", len(covers), covers)
print("SCREENSHOTS", len(shots), shots)
print("NOTES", sum(1 for r in rows if r["type"]=="note"))
print("--- borderline (bright 90-110 or cf 24-34) ---")
for r in rows:
    if 88<r["bright"]<112 or 24<r["colorful"]<34:
        print(f"  p{r['page']:>3} b={r['bright']} cf={r['colorful']} -> {r['type']}")
