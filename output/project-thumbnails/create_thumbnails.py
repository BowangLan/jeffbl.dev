"""Rebuild screenshot thumbnails without repainting any product UI.

Requires Pillow. Run from any directory with Python 3.
"""

import hashlib
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from PIL import Image, ImageDraw, ImageFont, ImageOps


ROOT = Path(__file__).resolve().parent
HOME = Path('/Users/bowanglan')
PROJECTS = [
    ('husky-search-web', 'Husky Search — Web', 'Downloads/349shots_so.png', '#282066',
     'Existing promotional composition; visible branding, course detail and chart.'),
    ('husky-search-ios', 'Husky Search — iOS',
     'Dev/husky-search/docs/design/signal-ios-screenshots/home.png', '#24201e',
     'Browser-rendered React Native review screen, not a device capture; clear HUSKY branding.'),
    ('linear-canvas', 'Linear Canvas', 'Desktop/LinearCanvas/screenshot-new-home.png', '#252136',
     'Clean home dashboard with courses and upcoming assignments.'),
    ('my-canvas', 'My Canvas', 'Desktop/Images/Canvas_Themes/my-canvas-uniform-dark.png', '#24262c',
     'Earlier Canvas redesign; exact association with Better Grades is unconfirmed.'),
    ('youtube-muse', 'YouTube Muse', 'Downloads/Screenshot_26-2-2026_105316_youtubemuse.app.jpeg', '#25242a',
     'Updated navigation, colorful playlist cards and visible bottom player.'),
    ('napsis-learn', 'Napsis Learn', 'Downloads/Screenshot_23-5-2025_225139_napsislearn.com.jpeg', '#20312b',
     'Older learning dashboard; distinct from the current Napsis notes app.'),
    ('tourius-sports', 'Tourius Sports',
     'Dev/tourius-mono/apps/web/docs/seo/v2.touriusports.pro-audit/screenshots/tournament-1440.png', '#e9eeeb',
     'Clean tournament results screen without development overlays or test titles.'),
    ('astro-lc', 'Astro LC', 'Dev/astro-lc/artifacts/tess-tutorial-browser/10-sap-pld-comparison.png', '#202a33',
     'Scientific studio with light curves, periodogram and pixel preview; no debugger banner.'),
    ('fitness-app', 'Fitness App',
     'Desktop/Simulator_Media/Screenshots/Simulator Screenshot - iPhone 16 Pro Max - 2025-10-02 at 23.01.07.png',
     '#301e25', 'Project name unconfirmed; selected maroon workout home screen.'),
]
SIZES = {'square': (1024, 1024), '4x3': (1200, 900)}


def generate():
    manifest = {'method': 'Pillow: aspect-preserving Lanczos resize and solid-color padding only',
                'projects': []}
    for slug, title, source, background, reason in PROJECTS:
        source_path = HOME / source
        original_bytes = source_path.read_bytes()
        with Image.open(source_path) as opened:
            original = ImageOps.exif_transpose(opened).convert('RGB')
        project = {'slug': slug, 'title': title, 'sourcePath': str(source_path),
                   'sourceSha256': hashlib.sha256(original_bytes).hexdigest(),
                   'sourceDimensions': list(original.size), 'selectionReason': reason,
                   'background': background, 'variants': {}}
        for variant, (width, height) in SIZES.items():
            # Keep an existing 4:3 poster edge-to-edge; other screens get a
            # consistent 4% inset. Portrait sources retain the complete screen.
            inset = 0 if slug == 'husky-search-web' else round(min(width, height) * 0.04)
            bounds = (width - 2 * inset, height - 2 * inset)
            image = ImageOps.contain(original, bounds, Image.Resampling.LANCZOS)
            x, y = (width - image.width) // 2, (height - image.height) // 2
            canvas = Image.new('RGB', (width, height), background)
            canvas.paste(image, (x, y))
            filename = f'{slug}-{variant}.png'
            canvas.save(ROOT / filename, optimize=True)
            project['variants'][variant] = {
                'file': filename, 'dimensions': [width, height],
                'imageBounds': [x, y, x + image.width, y + image.height],
                'crop': None,
            }
        # Prove source bytes were not changed during processing.
        assert hashlib.sha256(source_path.read_bytes()).hexdigest() == project['sourceSha256']
        manifest['projects'].append(project)

    (ROOT / 'manifest.json').write_text(json.dumps(manifest, indent=2) + '\n')
    overview(manifest)
    validate(manifest)
    archive_path = ROOT.parent / 'project-thumbnails.zip'
    with ZipFile(archive_path, 'w', ZIP_DEFLATED) as archive:
        for path in sorted(ROOT.iterdir()):
            if path.is_file() and path.suffix in {'.png', '.json', '.py'}:
                archive.write(path, 'project-thumbnails/' + path.name)
    print(f'Created {len(PROJECTS) * 2} PNG thumbnails: {ROOT}')
    print(f'Archive: {archive_path}')


def overview(manifest):
    sheet = Image.new('RGB', (1800, 1080), '#f1f0ed')
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 24)
    small = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 16)
    for index, project in enumerate(manifest['projects']):
        x, y = (index % 3) * 600 + 20, (index // 3) * 360 + 18
        draw.text((x, y), project['title'], fill='#202020', font=font)
        for variant, left, size in [('square', x, (240, 240)), ('4x3', x + 260, (300, 225))]:
            with Image.open(ROOT / project['variants'][variant]['file']) as im:
                tile = im.resize(size, Image.Resampling.LANCZOS)
                sheet.paste(tile, (left, y + 45))
            draw.text((left, y + 298), '1:1 · 1024 × 1024' if variant == 'square'
                      else '4:3 · 1200 × 900', fill='#555555', font=small)
    sheet.save(ROOT / 'overview.png', optimize=True)


def validate(manifest):
    for project in manifest['projects']:
        for variant, info in project['variants'].items():
            path = ROOT / info['file']
            with Image.open(path) as im:
                assert im.size == SIZES[variant], path
                assert im.format == 'PNG', path
                im.verify()
    assert len(list(ROOT.glob('*-square.png'))) == len(PROJECTS)
    assert len(list(ROOT.glob('*-4x3.png'))) == len(PROJECTS)


if __name__ == '__main__':
    generate()
