"""Join a written test's question paper into the ONE PDF grading:offline reads
(tracker-grade:pull). Inputs in page order: PDFs and photos (JPEG, PNG, WebP);
a Word file is turned into a PDF by docx2pdf.ps1 before it gets here.

    python -E -P paper.py <out.pdf> <input> [<input> ...]
"""
import io
import sys
from pathlib import Path

from PIL import Image
from pypdf import PdfReader, PdfWriter

PHOTO = {'.jpg', '.jpeg', '.png', '.webp'}


def main(out, inputs):
    writer = PdfWriter()
    for name in inputs:
        path = Path(name)
        ext = path.suffix.lower()
        if ext == '.pdf':
            for page in PdfReader(path).pages:
                writer.add_page(page)
        elif ext in PHOTO:
            with Image.open(path) as img:
                buf = io.BytesIO()
                img.convert('RGB').save(buf, format='PDF', resolution=150)
            for page in PdfReader(buf).pages:
                writer.add_page(page)
        else:
            sys.exit(f'cannot join {path.name}: only PDFs and photos')
    with open(out, 'wb') as f:
        writer.write(f)
    print(len(writer.pages))


if __name__ == '__main__':
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2:])
