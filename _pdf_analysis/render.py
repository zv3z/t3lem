import fitz, sys, os

PDF = r"C:\Users\Baderr\Downloads\Photo.pdf"
OUT = r"C:\Users\Baderr\Documents\t3lem\_pdf_analysis\pages"
os.makedirs(OUT, exist_ok=True)

# Pages to render passed as CLI args (1-based), e.g. python render.py 1 2 3 50 100
pages = [int(x) for x in sys.argv[1:]] if len(sys.argv) > 1 else list(range(1, 13))
doc = fitz.open(PDF)
zoom = 1.6  # ~115 dpi, enough to read text, keeps PNG small
mat = fitz.Matrix(zoom, zoom)
for pno in pages:
    if pno < 1 or pno > doc.page_count:
        continue
    p = doc[pno-1]
    pix = p.get_pixmap(matrix=mat)
    path = os.path.join(OUT, f"page_{pno:04d}.png")
    pix.save(path)
    print("saved", path, pix.width, "x", pix.height)
doc.close()
print("RENDER DONE")
