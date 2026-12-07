"""Render English siblings from the Arabic templates, keeping relative assets and form endpoints."""
import html
import json
import re
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

root = Path(__file__).resolve().parents[1]
translations = json.loads((root / 'i18n/en.json').read_text())
pages = {p for p in root.rglob('*') if p.suffix in {'.php', '.html'} and
         'node_modules' not in p.parts and not p.name.startswith('en-') and
         'data-language-switch' in p.read_text()}

def translate(text):
    key = ' '.join(html.unescape(text).split())
    if re.search('[ء-ي]', key):
        return re.sub(r'\S(?:.*\S)?', lambda _: html.escape(translations[key], quote=True), text, count=1, flags=re.S)
    return text

def local_link(value, page):
    url = urlsplit(value)
    if url.scheme or url.netloc or not url.path or (page.parent / url.path).resolve() not in pages:
        return value
    prefix, _, name = url.path.rpartition('/')
    return urlunsplit(('', '', (prefix + '/' if prefix else '') + 'en-' + name, url.query, url.fragment))

for page in pages:
    source = page.read_text().replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">')
    source = re.sub(r'<a data-language-switch[^>]*>English</a>',
                    f'<a data-language-switch lang="ar" hreflang="ar" href="{page.name}">العربية</a>', source)
    def render(match):
        part = match.group()
        if part.startswith(('<!--', '<?', '<script', '<style')) or 'data-language-switch' in part:
            return part
        if part.startswith('<'):
            def attribute(m):
                name, quote, value = m.groups()
                value = local_link(value, page) if name == 'href' else translate(value)
                return name + '=' + quote + value + quote
            return re.sub(r"""\b(href|alt|title|placeholder|aria-label|value)=(["'])(.*?)\2""", attribute, part)
        return part if part == 'العربية' else translate(part)
    result = re.sub(r'<!--.*?-->|<\?.*?\?>|<script\b.*?</script>|<style\b.*?</style>|<[^>]+>|[^<]+', render, source, flags=re.S|re.I)
    page.with_name('en-' + page.name).write_text(result)
