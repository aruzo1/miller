"""
Skrypt wyciagajacy wszystkie obrazy ze stron rozdzialu 1 pliku miller.pdf
(strony 7-28 ksiazki = strony 6-27 pliku PDF) do folderu nowa_wersja/obrazy/.
Automatycznie poprawia inwersje 1-bitowych masek CCITT/ImageMask, dzieki czemu
wszystkie rysunki maja czarne linie na bialym tle.
"""

import os
import sys
import pymupdf

sys.stdout.reconfigure(encoding="utf-8")

PDF_PATH = "miller.pdf"
OUT_DIR = os.path.join("nowa_wersja", "obrazy")
# Rozdzial 1: strony PDF 6..27 (strony ksiazki 7..28)
PDF_START = 6
PDF_END = 27


def pdf_to_book_page(pdf_pno: int) -> int:
    return pdf_pno + 1


def needs_inversion(doc: pymupdf.Document, xref: int, pix: pymupdf.Pixmap) -> bool:
    """Sprawdza, czy obraz jest 1-bitowa maska lub ma odwrocony /Decode (czarne tlo)."""
    obj = doc.xref_object(xref)
    if "/ImageMask true" in obj or "/Decode [ 1 0 ]" in obj or "/Decode [1 0]" in obj:
        return True
    # Dodatkowa kontrola: dla obrazow czarno-bialych sprawdz, czy tlo (narozniki) jest czarne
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


def main() -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    # Wyczysc stare pliki, gdyby zmienila sie kolejnosc
    for old in os.listdir(OUT_DIR):
        if old.endswith(".png"):
            os.remove(os.path.join(OUT_DIR, old))

    doc = pymupdf.open(PDF_PATH)

    total = 0
    for pdf_pno in range(PDF_START, PDF_END + 1):
        book_pno = pdf_to_book_page(pdf_pno)
        page = doc[pdf_pno - 1]
        images = page.get_images(full=True)

        img_entries = []
        seen_xrefs = set()
        for img in images:
            xref = img[0]
            if xref in seen_xrefs:
                continue
            seen_xrefs.add(xref)
            rects = page.get_image_rects(xref)
            rect = rects[0] if rects else pymupdf.Rect(0, 0, 0, 0)
            # Grupowanie wierszy (tolerancja 40 pt) -> najpierw z gory na dol, potem z lewej do prawej
            row_bucket = int(rect.y0 // 40)
            img_entries.append((row_bucket, round(rect.x0, 1), round(rect.y0, 1), xref, rect))

        img_entries.sort(key=lambda item: (item[0], item[1], item[2]))

        for idx, (_, _, _, xref, rect) in enumerate(img_entries, start=1):
            pix = pymupdf.Pixmap(doc, xref)
            inverted = False
            if pix.colorspace is None:
                # 1-bitowa maska (stencil): 0 = tlo (biale), 255 = tusz (czarny)
                samples = bytes(255 - b for b in pix.samples)
                pix = pymupdf.Pixmap(pymupdf.csGRAY, pix.width, pix.height, samples, False)
                inverted = True
            else:
                if pix.n - pix.alpha > 3:
                    pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
                if needs_inversion(doc, xref, pix):
                    pix.invert_irect(pix.irect)
                    inverted = True

            fname = f"strona_{book_pno:02d}_img_{idx}.png"
            out_path = os.path.join(OUT_DIR, fname)
            pix.save(out_path)
            total += 1
            print(
                f"{fname:24s} | str.{book_pno:2d} (PDF {pdf_pno:2d}) | "
                f"{pix.width:4d}x{pix.height:<4d} | inv={str(inverted):5s} | "
                f"rect=({rect.x0:.0f},{rect.y0:.0f},{rect.x1:.0f},{rect.y1:.0f})"
            )

    print(f"\nWyciagnieto lacznie {total} obrazow do {OUT_DIR}/")


if __name__ == "__main__":
    main()
