"""
Skrypt wyciagajacy wszystkie 36 rysunkow rozdzialu 3 pliku miller.pdf
(Rys. 38-73, strony 35-67 ksiazki = strony 34-66 pliku PDF) ta sama metoda
co w rozdzialach 1 i 2 (PyMuPDF Pixmap + automatyczna korekcja inwersji
1-bitowych masek CCITT/ImageMask).

Rys. 64 (str. 54, PDF 53) znajduje sie na calostronicowym skanie bez warstwy
tekstowej i jest wycinany z pelnej rozdzielczosci oryginalnego obrazu.

Wyniki sa zapisywane do:
  - interaktywna_ksiazka/public/obrazy/rys_3_1.png .. rys_3_36.png
  - nowa_wersja/obrazy/rys_3_1.png .. rys_3_36.png
"""

import os
import shutil
import sys
import pymupdf

sys.stdout.reconfigure(encoding="utf-8")

PDF_PATH = "miller.pdf"
PUBLIC_OUT_DIR = os.path.join("interaktywna_ksiazka", "public", "obrazy")
NOWA_OUT_DIR = os.path.join("nowa_wersja", "obrazy")

INV_TABLE = bytes(255 - i for i in range(256))

# Dokladne mapowanie (nazwa_pliku, etykieta, xref, opcjonalny_crop_frac (x0,y0,x1,y1))
FIGURES = [
    ("rys_3_1.png",  "Rys. 38 (str. 37)", 191, None),
    ("rys_3_2.png",  "Rys. 39 (str. 38)", 196, None),
    ("rys_3_3.png",  "Rys. 40 (str. 38)", 198, None),
    ("rys_3_4.png",  "Rys. 41 (str. 38)", 200, None),
    ("rys_3_5.png",  "Rys. 42 (str. 39)", 207, None),
    ("rys_3_6.png",  "Rys. 43 (str. 39)", 205, None),
    ("rys_3_7.png",  "Rys. 44 (str. 40)", 212, None),
    ("rys_3_8.png",  "Rys. 45 (str. 40)", 214, None),
    ("rys_3_9.png",  "Rys. 46 (str. 41)", 221, None),
    ("rys_3_10.png", "Rys. 47 (str. 41)", 219, None),
    ("rys_3_11.png", "Rys. 48 (str. 42)", 226, None),
    ("rys_3_12.png", "Rys. 49 (str. 42)", 228, None),
    ("rys_3_13.png", "Rys. 50 (str. 43)", 233, None),
    ("rys_3_14.png", "Rys. 51 (str. 44)", 238, None),
    ("rys_3_15.png", "Rys. 52 (str. 45)", 243, None),
    ("rys_3_16.png", "Rys. 53 (str. 46)", 250, None),
    ("rys_3_17.png", "Rys. 54 (str. 46)", 248, None),
    ("rys_3_18.png", "Rys. 55 (str. 47)", 255, None),
    ("rys_3_19.png", "Rys. 56 (str. 47)", 257, None),
    ("rys_3_20.png", "Rys. 57 (str. 48)", 262, None),
    ("rys_3_21.png", "Rys. 58 (str. 48)", 264, None),
    ("rys_3_22.png", "Rys. 59 (str. 49)", 271, None),
    ("rys_3_23.png", "Rys. 60 (str. 49)", 269, None),
    ("rys_3_24.png", "Rys. 61 (str. 50)", 276, None),
    ("rys_3_25.png", "Rys. 62 (str. 51)", 281, None),
    ("rys_3_26.png", "Rys. 63 (str. 53)", 289, None),
    # Strona 54 (PDF 53) to calostronicowy skan: wycinamy sam Rys. 64 (a i b bez podpisu)
    ("rys_3_27.png", "Rys. 64 (str. 54)", 294, (0.14, 0.57, 0.90, 0.925)),
    ("rys_3_28.png", "Rys. 65 (str. 56)", 303, None),
    ("rys_3_29.png", "Rys. 66 (str. 59)", 314, None, 270),
    ("rys_3_30.png", "Rys. 67 (str. 60)", 319, None, 270),
    ("rys_3_31.png", "Rys. 68 (str. 62)", 327, None),
    ("rys_3_32.png", "Rys. 69 (str. 63)", 332, None),
    ("rys_3_33.png", "Rys. 70 (str. 64)", 337, None),
    ("rys_3_34.png", "Rys. 71 (str. 65)", 342, None),
    ("rys_3_35.png", "Rys. 72 (str. 66)", 347, None),
    ("rys_3_36.png", "Rys. 73 (str. 67)", 352, None),
]


def needs_inversion(doc: pymupdf.Document, xref: int, pix: pymupdf.Pixmap) -> bool:
    obj = doc.xref_object(xref)
    if "/ImageMask true" in obj or "/Decode [ 1 0 ]" in obj or "/Decode [1 0]" in obj:
        return True
    if pix.n <= 2:
        w, h = pix.width, pix.height
        corners = [
            pix.pixel(0, 0)[0],
            pix.pixel(w - 1, 0)[0],
            pix.pixel(0, h - 1)[0],
            pix.pixel(w - 1, h - 1)[0],
        ]
        if sum(1 for c in corners if c < 128) >= 3:
            return True
    return False


def extract_corrected_pixmap(doc: pymupdf.Document, xref: int) -> tuple[pymupdf.Pixmap, bool]:
    pix = pymupdf.Pixmap(doc, xref)
    inverted = False
    if pix.colorspace is None:
        samples = pix.samples.translate(INV_TABLE)
        pix = pymupdf.Pixmap(pymupdf.csGRAY, pix.width, pix.height, samples, False)
        inverted = True
    else:
        if pix.n - pix.alpha > 3:
            pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
        if needs_inversion(doc, xref, pix):
            pix.invert_irect(pix.irect)
            inverted = True
    return pix, inverted


def crop_pixmap(pix: pymupdf.Pixmap, frac_rect: tuple[float, float, float, float]) -> pymupdf.Pixmap:
    x0 = int(pix.width * frac_rect[0])
    y0 = int(pix.height * frac_rect[1])
    x1 = int(pix.width * frac_rect[2])
    y1 = int(pix.height * frac_rect[3])
    clip = pymupdf.IRect(x0, y0, x1, y1)
    out = pymupdf.Pixmap(pix.colorspace, clip, pix.alpha)
    out.copy(pix, clip)
    return out


def rotate_pixmap_ccw90(pix: pymupdf.Pixmap) -> pymupdf.Pixmap:
    """Obraca Pixmap o 90 stopni przeciwnie do ruchu wskazowek zegara (czysty PyMuPDF)."""
    tmp = pymupdf.open()
    # Strona o wymiarach obrazu w punktach (1:1), wstawiamy obraz i obracamy strone o 270 st. (90 CCW)
    page = tmp.new_page(width=pix.width, height=pix.height)
    page.insert_image(page.rect, pixmap=pix)
    page.set_rotation(270)
    out = page.get_pixmap(matrix=pymupdf.Identity, colorspace=pymupdf.csGRAY)
    tmp.close()
    return out


def main() -> None:
    os.makedirs(PUBLIC_OUT_DIR, exist_ok=True)
    os.makedirs(NOWA_OUT_DIR, exist_ok=True)

    doc = pymupdf.open(PDF_PATH)

    for entry in FIGURES:
        fname, label, xref, crop = entry[:4]
        rot = entry[4] if len(entry) > 4 else 0
        pix, inv = extract_corrected_pixmap(doc, xref)
        if crop is not None:
            pix = crop_pixmap(pix, crop)
        if rot == 270:
            pix = rotate_pixmap_ccw90(pix)

        pub_path = os.path.join(PUBLIC_OUT_DIR, fname)
        nowa_path = os.path.join(NOWA_OUT_DIR, fname)
        pix.save(pub_path)
        shutil.copy2(pub_path, nowa_path)
        print(f"{fname:14s} | {label:18s} | xref={xref:3d} | {pix.width:4d}x{pix.height:<4d} | inv={str(inv):5s} | rot={rot}")

    print(f"\nZapisano lacznie {len(FIGURES)} rysunkow w {PUBLIC_OUT_DIR}/ oraz {NOWA_OUT_DIR}/")


if __name__ == "__main__":
    main()
