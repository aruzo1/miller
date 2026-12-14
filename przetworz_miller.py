"""
Skrypt sprawdzajacy plik miller.pdf (warstwa tekstowa vs skan),
dekodujacy niestandardowe kodowanie czcionek (PageMaker 5 / CP437->CP1250 oraz Symbol),
wyodrebniajacy spis tresci i tnacy ksiazke na rozdzialy w folderze oryginal/.
Na koniec tworzy pusty folder nowa_wersja/.
"""

import os
import re
import sys
import pymupdf

sys.stdout.reconfigure(encoding="utf-8")

PDF_PATH = "miller.pdf"
ORYGINAL_DIR = "oryginal"
STRONY_TEST_DIR = "strony_test"
NOWA_WERSJA_DIR = "nowa_wersja"

# Podzbiory czcionki TrueType Symbol osadzone jako MSTT31... (zweryfikowane po metrykach i zawartosci)
SYMBOL_MSTT_FONTS = {
    "MSTT31c953", "MSTT31c97a", "MSTT31c9ae", "MSTT31c9bb", "MSTT31caa0",
    "MSTT31caad", "MSTT31cb22", "MSTT31cb2f", "MSTT31cb79", "MSTT31cb86",
    "MSTT31cb93", "MSTT31cba8", "MSTT31cbcc", "MSTT31cc3a", "MSTT31cc47",
    "MSTT31cc85", "MSTT31cc92", "MSTT31ccc0", "MSTT31cccd", "MSTT31cd50",
    "MSTT31cd5d", "MSTT31d100", "MSTT31d10d",
}

# Standardowe mapowanie bajtow Adobe Symbol Encoding -> Unicode
ADOBE_SYMBOL_MAP = {
    0x20: " ",
    0x21: "!",
    0x22: "∀",
    0x23: "#",
    0x24: "∃",
    0x25: "%",
    0x26: "&",
    0x27: "∋",
    0x28: "(",
    0x29: ")",
    0x2A: "∗",
    0x2B: "+",
    0x2C: ",",
    0x2D: "−",
    0x2E: ".",
    0x2F: "/",
    0x30: "0", 0x31: "1", 0x32: "2", 0x33: "3", 0x34: "4",
    0x35: "5", 0x36: "6", 0x37: "7", 0x38: "8", 0x39: "9",
    0x3A: ":", 0x3B: ";", 0x3C: "<", 0x3D: "=", 0x3E: ">", 0x3F: "?",
    0x40: "≅",
    0x41: "Α", 0x42: "Β", 0x43: "Χ", 0x44: "Δ", 0x45: "Ε", 0x46: "Φ",
    0x47: "Γ", 0x48: "Η", 0x49: "Ι", 0x4A: "ϑ", 0x4B: "Κ", 0x4C: "Λ",
    0x4D: "Μ", 0x4E: "Ν", 0x4F: "Ο", 0x50: "Π", 0x51: "Θ", 0x52: "Ρ",
    0x53: "Σ", 0x54: "Τ", 0x55: "Υ", 0x56: "ς", 0x57: "Ω", 0x58: "Ξ",
    0x59: "Ψ", 0x5A: "Ζ",
    0x5B: "[", 0x5C: "∴", 0x5D: "]", 0x5E: "⊥", 0x5F: "_", 0x60: "‾",
    0x61: "α", 0x62: "β", 0x63: "χ", 0x64: "δ", 0x65: "ε", 0x66: "φ",
    0x67: "γ", 0x68: "η", 0x69: "ι", 0x6A: "φ", 0x6B: "κ", 0x6C: "λ",
    0x6D: "μ", 0x6E: "ν", 0x6F: "ο", 0x70: "π", 0x71: "θ", 0x72: "ρ",
    0x73: "σ", 0x74: "τ", 0x75: "υ", 0x76: "ϖ", 0x77: "ω", 0x78: "ξ",
    0x79: "ψ", 0x7A: "ζ",
    0x7B: "{", 0x7C: "|", 0x7D: "}", 0x7E: "~",
    0xA2: "′", 0xA3: "≤", 0xA4: "⁄", 0xA5: "∞", 0xA6: "ƒ",
    0xAB: "↔", 0xAC: "←", 0xAD: "↑", 0xAE: "→", 0xAF: "↓",
    0xB0: "°", 0xB1: "±", 0xB2: "″", 0xB3: "≥", 0xB4: "×",
    0xB5: "∝", 0xB6: "∂", 0xB7: "•", 0xB8: "÷", 0xB9: "≠",
    0xBA: "≡", 0xBB: "≈", 0xBC: "…", 0xC5: "⊕", 0xC6: "∅",
    0xD7: "⋅", 0xE5: "∑", 0xF2: "∫",
}

# Prywatne znaki Adobe PUA z czcionki Type1 Symbol (wieloczesciowe nawiasy)
PUA_BRACKET_MAP = {
    "\uf8eb": "⎛",
    "\uf8ec": "⎜",
    "\uf8ed": "⎝",
    "\uf8ee": "⎡",
    "\uf8ef": "⎢",
    "\uf8f0": "⎣",
    "\uf8f6": "⎞",
    "\uf8f7": "⎟",
    "\uf8f8": "⎠",
    "\uf8f9": "⎤",
    "\uf8fa": "⎥",
    "\uf8fb": "⎦",
}

# Definicja podzialu ksiazki na pliki rozdzialow (zakresy stron PDF 1-indeksowane, wlacznie)
CHAPTERS = [
    ("00_wstep.txt", "Wstęp", 4, 5),
    ("01_pojecia_podstawowe.txt", "I. Struktura – 1. Pojęcia podstawowe", 6, 27),
    ("02_klasyfikacja_mechanizmow.txt", "2. Klasyfikacja mechanizmów", 28, 33),
    ("03_metody_graficzne.txt", "II. Kinematyka – 3. Metody graficzne", 34, 66),
    ("04_metody_analityczne.txt", "4. Metody analityczne", 67, 76),
    ("05_metody_numeryczne.txt", "5. Metody numeryczne", 77, 78),
    ("06_analiza_i_przeglad_wybranych_grup_mechanizmow.txt", "6. Analiza i przegląd wybranych grup mechanizmów", 79, 125),
    ("07_analiza_dokladnosci.txt", "7. Analiza dokładności", 126, 132),
    ("08_wprowadzenie_dynamika.txt", "III. Dynamika – 8. Wprowadzenie", 133, 133),
    ("09_sily_i_ich_przeglad.txt", "9. Siły i ich przegląd", 134, 140),
    ("10_kinetostatyka.txt", "10. Kinetostatyka", 141, 159),
    ("11_tarcie_w_parach_kinematycznych.txt", "11. Tarcie w parach kinematycznych", 160, 176),
    ("12_bilans_energetyczny_maszyny.txt", "12. Bilans energetyczny maszyny", 177, 187),
    ("13_badanie_ruchu_maszyn.txt", "13. Badanie ruchu maszyn", 188, 208),
    ("14_wywazanie.txt", "14. Wyważanie", 209, 229),
    ("15_dynamika_mechanizmow_z_czlonami_podatnymi.txt", "15. Dynamika mechanizmów z członami podatnymi", 230, 243),
    ("16_literatura.txt", "Literatura", 244, 244),
]


def pdf_to_book_page(pdf_pno: int) -> int:
    """Przelicza numer strony w PDF (1..244) na drukowany numer strony ksiazki (1..246)."""
    if pdf_pno == 1:
        return 1
    if pdf_pno <= 66:
        return pdf_pno + 1
    # Miedzy str. 67 a 69 w ksiazce byla pusta strona 68 (pominieta w PDF)
    return pdf_pno + 2


def decode_span(text: str, font_name: str) -> str:
    """Dekoduje fragment tekstu w zaleznosci od czcionki w PDF."""
    short_font = font_name.split("+")[-1] if "+" in font_name else font_name

    if short_font in SYMBOL_MSTT_FONTS:
        out = []
        for ch in text:
            try:
                b = ch.encode("cp437")[0]
                out.append(ADOBE_SYMBOL_MAP.get(b, ch))
            except Exception:
                out.append(ch)
        return "".join(out)

    if short_font == "Symbol":
        return "".join(PUA_BRACKET_MAP.get(ch, ch) for ch in text)

    if short_font.startswith("MSTT"):
        out = []
        for ch in text:
            if ord(ch) > 127:
                try:
                    b = ch.encode("cp437")
                    decoded = b.decode("cp1250")
                    # Znak 0xA8 ('¨') po zmiennej oznacza druga pochodna po czasie (dwie kropki nad litera)
                    if decoded == "¨":
                        out.append("\u0308")
                    else:
                        out.append(decoded)
                except Exception:
                    out.append(ch)
            else:
                out.append(ch)
        return "".join(out)

    return text


def extract_page_text(page: pymupdf.Page, book_pno: int) -> str:
    """Wyodrebnia i dekoduje tekst ze strony PDF, usuwajac zduplikowany numer strony w naglowku."""
    d = page.get_text("dict")
    lines_out = []
    for block in d["blocks"]:
        if block["type"] != 0:
            continue
        block_lines = []
        for line in block["lines"]:
            decoded = "".join(decode_span(span["text"], span["font"]) for span in line["spans"])
            decoded = decoded.rstrip()
            if decoded.strip():
                block_lines.append(decoded)
        if block_lines:
            lines_out.append("\n".join(block_lines))

    full_text = "\n\n".join(lines_out).strip()
    if not full_text:
        return ""

    # Usun pojedyncza linie z samym numerem strony ksiazki na samym poczatku lub koncu
    raw_lines = full_text.splitlines()
    if raw_lines and raw_lines[0].strip() == str(book_pno):
        raw_lines = raw_lines[1:]
        while raw_lines and not raw_lines[0].strip():
            raw_lines = raw_lines[1:]
    elif raw_lines and raw_lines[-1].strip() == str(book_pno):
        raw_lines = raw_lines[:-1]
        while raw_lines and not raw_lines[-1].strip():
            raw_lines = raw_lines[:-1]

    return "\n".join(raw_lines).strip()


def check_pdf_type(doc: pymupdf.Document) -> dict:
    """Sprawdza, czy PDF ma warstwe tekstowa, czy jest skanem."""
    num_pages = len(doc)
    pages_with_text = 0
    image_only_pages = []
    total_chars = 0

    for i, page in enumerate(doc, start=1):
        txt = page.get_text("text").strip()
        imgs = page.get_images(full=True)
        total_chars += len(txt)
        if len(txt) > 0:
            pages_with_text += 1
        elif imgs:
            image_only_pages.append(i)

    has_text_layer = (pages_with_text / max(1, num_pages)) >= 0.5 and (total_chars / max(1, num_pages)) >= 50
    return {
        "num_pages": num_pages,
        "pages_with_text": pages_with_text,
        "image_only_pages": image_only_pages,
        "total_chars": total_chars,
        "avg_chars_per_page": total_chars / max(1, num_pages),
        "has_text_layer": has_text_layer,
    }


def export_scan_test_pages(doc: pymupdf.Document, count: int = 15) -> None:
    os.makedirs(STRONY_TEST_DIR, exist_ok=True)
    n = min(count, len(doc))
    for i in range(n):
        pix = doc[i].get_pixmap(dpi=200)
        out_path = os.path.join(STRONY_TEST_DIR, f"strona_{i+1:03d}.png")
        pix.save(out_path)
    print(f"Wyeksportowano {n} stron jako PNG do folderu {STRONY_TEST_DIR}/.")


def write_toc_file(doc: pymupdf.Document) -> None:
    """Zapisuje czytelny spis tresci do oryginal/00_spis_tresci.txt."""
    toc = doc.get_toc()
    title_text = extract_page_text(doc[0], 1)

    lines = [
        "[STRONA 1]",
        title_text,
        "",
        "=" * 72,
        "SPIS TREŚCI (wyodrębniony z zakładek i struktury pliku miller.pdf)",
        "=" * 72,
        "",
    ]

    for level, title, pdf_pno in toc:
        clean_title = re.sub(r"\s+", " ", title).strip()
        book_pno = pdf_to_book_page(pdf_pno)
        indent = "  " * (level - 1)
        lines.append(f"{indent}{clean_title} .... str. {book_pno} (PDF: {pdf_pno})")

    lines.extend([
        "",
        "=" * 72,
        "PODZIAŁ NA PLIKI W FOLDERZE oryginal/",
        "=" * 72,
        "",
    ])
    for fname, ch_title, p_start, p_end in CHAPTERS:
        b_start = pdf_to_book_page(p_start)
        b_end = pdf_to_book_page(p_end)
        lines.append(f"- {fname} : {ch_title} (str. {b_start}–{b_end}, PDF: {p_start}–{p_end})")

    out_path = os.path.join(ORYGINAL_DIR, "00_spis_tresci.txt")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")


def extract_chapters(doc: pymupdf.Document) -> None:
    os.makedirs(ORYGINAL_DIR, exist_ok=True)
    write_toc_file(doc)

    # Weryfikacja numerow stron przed zapisem
    mismatches = []
    for pdf_pno in range(1, len(doc) + 1):
        raw_lines = [ln.strip() for ln in doc[pdf_pno - 1].get_text("text").splitlines() if ln.strip()]
        if raw_lines and re.fullmatch(r"\d{1,3}", raw_lines[0]):
            printed = int(raw_lines[0])
            expected = pdf_to_book_page(pdf_pno)
            if printed != expected:
                mismatches.append((pdf_pno, printed, expected))
    if mismatches:
        print(f"UWAGA: niezgodnosci numeracji stron: {mismatches[:10]}")
    else:
        print("Weryfikacja numeracji stron: 100% zgodna z drukowanymi numerami stron ksiazki.")

    for fname, ch_title, p_start, p_end in CHAPTERS:
        parts = []
        for pdf_pno in range(p_start, p_end + 1):
            book_pno = pdf_to_book_page(pdf_pno)
            page = doc[pdf_pno - 1]
            text = extract_page_text(page, book_pno)
            if not text:
                imgs = page.get_images(full=True)
                if imgs:
                    text = (
                        f"[UWAGA: Strona {book_pno} (str. {pdf_pno} w pliku PDF) "
                        "jest osadzonym skanem/obrazem bez warstwy tekstowej.]"
                    )
                else:
                    text = "[STRONA PUSTA]"
            parts.append(f"[STRONA {book_pno}]\n{text}")

        out_path = os.path.join(ORYGINAL_DIR, fname)
        with open(out_path, "w", encoding="utf-8") as f:
            f.write("\n\n".join(parts) + "\n")

    print(f"Zapisano spis tresci oraz {len(CHAPTERS)} plikow rozdzialow w folderze {ORYGINAL_DIR}/.")


def main() -> None:
    doc = pymupdf.open(PDF_PATH)
    stats = check_pdf_type(doc)

    print("=== ANALIZA PLIKU miller.pdf ===")
    print(f"Liczba stron w PDF:              {stats['num_pages']}")
    print(f"Strony z warstwa tekstowa:       {stats['pages_with_text']}/{stats['num_pages']}")
    print(f"Strony wylacznie obrazowe:       {len(stats['image_only_pages'])} {stats['image_only_pages']}")
    print(f"Laczna liczba znakow tekstu:     {stats['total_chars']}")
    print(f"Srednia liczba znakow / strone:  {stats['avg_chars_per_page']:.1f}")
    print(f"Werdykt:                         {'MA WARSTWE TEKSTOWA' if stats['has_text_layer'] else 'SKAN (OBRAZY)'}")
    print()

    if stats["has_text_layer"]:
        extract_chapters(doc)
    else:
        export_scan_test_pages(doc, count=15)

    os.makedirs(NOWA_WERSJA_DIR, exist_ok=True)
    print(f"Utworzono pusty folder: {NOWA_WERSJA_DIR}/")


if __name__ == "__main__":
    main()
