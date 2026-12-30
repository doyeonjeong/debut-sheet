"""Makes the font files small: keeps only the characters the page uses. Run it after changing any words in site/copy.js.
화면 글을 바꾼 뒤에 돌려요. 페이지에 나오는 글자만 남겨서 글꼴 파일을 줄여요.

    python3 -m venv .venv
    .venv/bin/pip install fonttools brotli
    .venv/bin/python tools/fonts.py

The original fonts are downloaded once from the Google Fonts repository into tools/fonts-original (not committed).
IBM Plex reserves the name "Plex" (see shared/fonts/OFL-ibmplexsanskr.txt), so the changed copies are called "Debut Sans".
"""
import io, os, sys, urllib.request
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CACHE, OUT = os.path.join(ROOT, 'tools', 'fonts-original'), os.path.join(ROOT, 'shared', 'fonts')
SOURCE = 'https://raw.githubusercontent.com/google/fonts/main/ofl/'
FONTS = [  # original, file name here, new family name (None = the licence reserves no name, so it stays), style
    ('gowundodum/GowunDodum-Regular.ttf', 'GowunDodum', None, 'Regular'),
    ('ibmplexsanskr/IBMPlexSansKR-Medium.ttf', 'DebutSans-Medium', 'Debut Sans', 'Medium'),
    ('ibmplexsanskr/IBMPlexSansKR-SemiBold.ttf', 'DebutSans-SemiBold', 'Debut Sans', 'SemiBold'),
]


def characters():
    words = ''.join(open(os.path.join(ROOT, f), encoding='utf8').read() for f in ('site/copy.js', 'shared/config.js'))
    dates = '년월일화수목금토원₩'
    return ''.join(sorted({c for c in words + dates + '’‘“”…–×−' if c.isprintable()} | {chr(i) for i in range(32, 127)}))


def original(path):
    file = os.path.join(CACHE, os.path.basename(path))
    if not os.path.exists(file):
        os.makedirs(CACHE, exist_ok=True)
        print('downloading', os.path.basename(path))
        data = urllib.request.urlopen(SOURCE + path, timeout=60).read()
        open(file, 'wb').write(data)
    return file


def rename(font, family, style):
    names = font['name']
    copyright = names.getDebugName(0)
    licence = [(13, names.getDebugName(13)), (14, names.getDebugName(14))]
    names.names = []
    new = [(0, copyright), (1, f'{family} {style}'), (2, 'Regular'), (3, f'{family} {style} subset'), (4, f'{family} {style}'), (5, 'Version 1.0'),
           (6, f'{family.replace(" ", "")}-{style}'), (10, 'A modified, reduced copy made for one web page.'), *licence, (16, family), (17, style)]
    for number, text in new:
        names.setName(text, number, 3, 1, 0x409)
    if 'CFF ' in font:
        font['CFF '].cff.fontNames = [f'{family.replace(" ", "")}-{style}']


text = characters()
print(len(text), 'characters')
for path, name, family, style in FONTS:
    options = subset.Options(flavor='woff2', layout_features=['*'], name_IDs=['*'], notdef_outline=True)
    font = subset.load_font(original(path), options)
    worker = subset.Subsetter(options)
    worker.populate(text=text)
    worker.subset(font)
    if family:
        rename(font, family, style)
    file = os.path.join(OUT, name + '.woff2')
    subset.save_font(font, file, options)
    missing = [c for c in text if ord(c) not in TTFont(file).getBestCmap()]
    print(name, os.path.getsize(file) // 1024, 'KB', 'missing: ' + ' '.join(missing) if missing else '')
