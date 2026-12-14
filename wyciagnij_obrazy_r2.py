"""
Skrypt wyciagajacy wszystkie rysunki ze stron rozdzialu 2 pliku miller.pdf
(strony 29-34 ksiazki = strony 28-33 pliku PDF) ta sama metoda co w rozdziale 1
(PyMuPDF Pixmap + automatyczna korekcja inwersji 1-bitowych masek CCITT/ImageMask).

Rysunki dwukolumnowe zapisane w PDF jako dwa osobne obiekty obok siebie
(Rys. 30 na str. 30 oraz Rys. 32 na str. 31) sa laczone w jeden kompletny plik PNG.

Wyniki sa zapisywane do:
  - interaktywna_ksiazka/public/obrazy/rys_2_1.png .. rys_2_8.png
  - nowa_wersja/obrazy/rys_2_1.png .. rys_2_8.png
"""

import os
import shutil
import sys
import pymupdf

sys.stdout.reconfigure(encoding="utf-8")

PDF_PATH = "miller.pdf"
PUBLIC_OUT_DIR = os.path.join("interaktywna_ksiazka", "public", "obrazy")
NOWA_OUT_DIR = os.path.join("nowa_wersja", "obrazy")
# Rozdzial 2: strony PDF 28..33 (strony ksiazki 29..34)
PDF_START = 28
PDF_END = 33


def pdf_to_book_page(pdf_pno: int) -> int:
    return pdf_pno + 1


def needs_inversion(doc: pymupdf.Document, xref: int, pix: pymupdf.Pixmap) -> bool:
    """Sprawdza, czy obraz jest 1-bitowa maska lub ma odwrocony /Decode (czarne tlo)."""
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
    """Wyciaga Pixmap z PDF z identyczna korekcja inwersji jak w wyciagnij_obrazy_r1.py."""
    pix = pymupdf.Pixmap(doc, xref)
    inverted = False
    if pix.colorspace is None:
        samples = bytes(255 - b for b in pix.samples)
        pix = pymupdf.Pixmap(pymupdf.csGRAY, pix.width, pix.height, samples, False)
        inverted = True
    else:
        if pix.n - pix.alpha > 3:
            pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
        if needs_inversion(doc, xref, pix):
            pix.invert_irect(pix.irect)
            inverted = True
    return pix, inverted


def to_rgb(pix: pymupdf.Pixmap) -> pymupdf.Pixmap:
    if pix.colorspace == pymupdf.csRGB and not pix.alpha:
        return pix
    return pymupdf.Pixmap(pymupdf.csRGB, pix)


def stitch_side_by_side(pix_left: pymupdf.Pixmap, pix_right: pymupdf.Pixmap, gap_px: int = 80) -> pymupdf.Pixmap:
    """Laczy dwa obrazy lezace obok siebie w poziomie na bialym tle (wyrownane do gory)."""
    left = to_rgb(pix_left)
    right = to_rgb(pix_right)
    out_w = left.width + gap_px + right.width
    out_h = max(left.height, right.height)
    canvas = pymupdf.Pixmap(pymupdf.csRGB, pymupdf.IRect(0, 0, out_w, out_h), False)
    canvas.set_rect(canvas.irect, (255, 255, 255))
    left.set_origin(0, 0)
    canvas.copy(left, left.irect)
    right.set_origin(left.width + gap_px, 0)
    canvas.copy(right, right.irect)
    return canvas


def main() -> None:
    os.makedirs(PUBLIC_OUT_DIR, exist_ok=True)
    os.makedirs(NOWA_OUT_DIR, exist_ok=True)

    doc = pymupdf.open(PDF_PATH)

    # Zbieramy obrazy ze wszystkich stron rozdzialu 2 w porzadku czytania (wiersz, x, y)
    page_images: dict[int, list[tuple[int, pymupdf.Rect, pymupdf.Pixmap, bool]]] = {}
    for pdf_pno in range(PDF_START, PDF_END + 1):
        book_pno = pdf_to_book_page(pdf_pno)
        page = doc[pdf_pno - 1]
        images = page.get_images(full=True)

        entries = []
        seen_xrefs = set()
        for img in images:
            xref = img[0]
            if xref in seen_xrefs:
                continue
            seen_xrefs.add(xref)
            rects = page.get_image_rects(xref)
            rect = rects[0] if rects else pymupdf.Rect(0, 0, 0, 0)
            row_bucket = int(rect.y0 // 40)
            entries.append((row_bucket, round(rect.x0, 1), round(rect.y0, 1), xref, rect))

        entries.sort(key=lambda item: (item[0], item[1], item[2]))
        page_images[book_pno] = []
        for _, _, _, xref, rect in entries:
            pix, inv = extract_corrected_pixmap(doc, xref)
            page_images[book_pno].append((xref, rect, pix, inv))

    # Mapowanie logicznych rysunkow Rys. 30 .. Rys. 37 -> rys_2_1.png .. rys_2_8.png
    # Strona 30: [0] + [1] tworza dwukolumnowy Rys. 30; [2] to Rys. 31
    # Strona 31: [0] + [1] tworza dwukolumnowy Rys. 32; [2] to Rys. 33
    # Strona 32: [0] to Rys. 34
    # Strona 33: [0] to Rys. 35; [1] to Rys. 36
    # Strona 34: [0] to Rys. 37
    figures = [
        ("rys_2_1.png", "Rys. 30 (str. 30)", stitch_side_by_side(page_images[30][0][2], page_images[30][1][2], gap_px=90)),
        ("rys_2_2.png", "Rys. 31 (str. 30)", page_images[30][2][2]),
        ("rys_2_3.png", "Rys. 32 (str. 31)", stitch_side_by_side(page_images[31][0][2], page_images[31][1][2], gap_px=90)),
        ("rys_2_4.png", "Rys. 33 (str. 31)", page_images[31][2][2]),
        ("rys_2_5.png", "Rys. 34 (str. 32)", page_images[32][0][2]),
        ("rys_2_6.png", "Rys. 35 (str. 33)", page_images[33][0][2]),
        ("rys_2_7.png", "Rys. 36 (str. 33)", page_images[33][1][2]),
        ("rys_2_8.png", "Rys. 37 (str. 34)", page_images[34][0][2]),
    ]

    for fname, label, pix in figures:
        pub_path = os.path.join(PUBLIC_OUT_DIR, fname)
        nowa_path = os.path.join(NOWA_OUT_DIR, fname)
        pix.save(pub_path)
        shutil.copy2(pub_path, nowa_path)
        print(f"{fname:14s} | {label:18s} | {pix.width:4d}x{pix.height:<4d} -> {pub_path}")

    print(f"\nZapisano lacznie {len(figures)} rysunkow w {PUBLIC_OUT_DIR}/ oraz {NOWA_OUT_DIR}/")


if __name__ == "__main__":
    main()
