import fitz  # PyMuPDF
import sys, json, os

PDF = r"C:\Users\Baderr\Downloads\Photo.pdf"
OUT = r"C:\Users\Baderr\Documents\t3lem\_pdf_analysis"

doc = fitz.open(PDF)
info = {}
info["page_count"] = doc.page_count
info["metadata"] = doc.metadata

# Table of contents / bookmarks
toc = doc.get_toc()
info["toc_len"] = len(toc)

# Sample page sizes + text presence across the doc
n = doc.page_count
sample_idx = sorted(set([0,1,2,3,4,5,10,50,100,200,500,1000,1500,2000,2500,3000, n-1]))
sample_idx = [i for i in sample_idx if i < n]
samples = []
for i in sample_idx:
    p = doc[i]
    txt = p.get_text("text")
    imgs = p.get_images(full=True)
    samples.append({
        "page": i+1,
        "w": round(p.rect.width,1),
        "h": round(p.rect.height,1),
        "text_chars": len(txt.strip()),
        "text_preview": txt.strip()[:200].replace("\n"," "),
        "n_images": len(imgs),
    })
info["samples"] = samples

with open(os.path.join(OUT,"info.json"),"w",encoding="utf-8") as f:
    json.dump(info, f, ensure_ascii=False, indent=2)

# Print TOC (first 60 entries)
print("PAGE COUNT:", info["page_count"])
print("METADATA:", json.dumps(info["metadata"], ensure_ascii=False))
print("TOC ENTRIES:", len(toc))
for t in toc[:60]:
    print("  TOC", t[0], "|", t[1], "| p", t[2])
print("---SAMPLES---")
for s in samples:
    print(f"p{s['page']:>4} {s['w']}x{s['h']} chars={s['text_chars']:>5} imgs={s['n_images']} :: {s['text_preview'][:120]}")
doc.close()
print("DONE")
