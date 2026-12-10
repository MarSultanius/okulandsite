"""Встраивает style.css в index.html и собирает kk/index.html и en/index.html из русской index.html по словарям kk.json / en.json.

Запуск из корня сайта:  python tools/i18n/build.py
  --list   показать все русские фразы страницы (для пополнения словарей)
Словарь: точная русская фраза (пробелы схлопнуты) -> перевод. Непереведённые фразы печатаются,
и при их наличии скрипт завершается с кодом 1.
"""
import html, io, json, os, re, sys
from urllib.parse import quote, unquote

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HERE = os.path.dirname(os.path.abspath(__file__))
CYR = re.compile('[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]')
ATTRS = r'(alt|aria-label|content|data-name|placeholder|data-mail|title|name)'
SITE = 'https://okuland.app/'


def norm(x):
    return ' '.join(html.unescape(x).split())


def segments(s):
    """Все русские фразы: текст между тегами и значения атрибутов."""
    body = re.sub(r'<script.*?</script>|<style.*?</style>', '', s, flags=re.S)
    out = []
    for m in re.finditer(r'>([^<>]+)<', body):
        t = norm(m.group(1))
        if CYR.search(t):
            out.append(t)
    for m in re.finditer(ATTRS + r'="([^"]*)"', body):
        t = norm(m.group(2))
        if CYR.search(t):
            out.append(t)
    for m in re.finditer(r'subject=([^"&]+)', body):
        if CYR.search(unquote(m.group(1))):
            out.append(unquote(m.group(1)))
    return list(dict.fromkeys(out))


def build(lang, src):
    d = json.load(io.open(os.path.join(HERE, lang + '.json'), encoding='utf-8'))
    miss = []

    def tr(raw):
        t = norm(raw)
        if not CYR.search(t):
            return None
        if t not in d:
            miss.append(t)
            return None
        return d[t]

    def text(m):
        v = tr(m.group(1))
        if v is None:
            return m.group(0)
        lead = re.match(r'\s*', m.group(1)).group(0)
        tail = re.search(r'\s*$', m.group(1)).group(0)
        return '>' + lead + html.escape(v, quote=False) + tail + '<'

    def attr(m):
        v = tr(m.group(2))
        return m.group(0) if v is None else '%s="%s"' % (m.group(1), html.escape(v))

    def subj(m):
        v = tr(unquote(m.group(1)))
        return m.group(0) if v is None else 'subject=' + quote(v)

    # скрипты/стили не трогаем: режем страницу на куски
    parts = re.split(r'(<script.*?</script>|<style.*?</style>)', src, flags=re.S)
    for i in range(0, len(parts), 2):
        p = parts[i]
        p = re.sub(r'>([^<>]+)<', text, p)
        p = re.sub(r'\b' + ATTRS + r'="([^"]*)"', attr, p)
        p = re.sub(r'subject=([^"&]+)', subj, p)
        parts[i] = p
    s = ''.join(parts)

    s = s.replace('<html lang="ru"', '<html lang="%s"' % lang, 1)
    s = s.replace('<link rel="canonical" href="%s">' % SITE, '<link rel="canonical" href="%s%s/">' % (SITE, lang), 1)
    # пути на уровень выше
    s = re.sub(r'(src|href|srcset)="(assets/|oferta\.html|favicon)', r'\1="../\2', s)
    s = re.sub(r'(, *)(assets/)', r'\1../\2', s)  # вторые адреса в srcset
    # переключатель языка
    s = s.replace('href="./" hreflang="ru" lang="ru" aria-current="page"', 'href="../" hreflang="ru" lang="ru"')
    s = s.replace('href="kk/" hreflang="kk" lang="kk"', 'href="../kk/" hreflang="kk" lang="kk"')
    s = s.replace('href="en/" hreflang="en" lang="en"', 'href="../en/" hreflang="en" lang="en"')
    s = s.replace('href="../%s/" hreflang="%s" lang="%s"' % (lang, lang, lang),
                  'href="./" hreflang="%s" lang="%s" aria-current="page"' % (lang, lang))
    os.makedirs(os.path.join(ROOT, lang), exist_ok=True)
    io.open(os.path.join(ROOT, lang, 'index.html'), 'w', encoding='utf-8', newline='\n').write(s)
    left = [x for x in segments(s) if x not in ("Рус", "Қаз")]
    return list(dict.fromkeys(miss)), left


def inline_css(src):
    """Встраивает assets/v3/style.css в <style id="css"> — без запроса, блокирующего отрисовку (PageSpeed)."""
    css = io.open(os.path.join(ROOT, 'assets', 'v3', 'style.css'), encoding='utf-8').read()
    css = css.replace('url(fonts/', 'url(/assets/v3/fonts/').replace('url(../img/', 'url(/assets/img/')
    tag = '<style id="css">' + css.strip() + '</style>'
    src, n = re.subn(r'<link rel="stylesheet" href="assets/v3/style\.css[^"]*">|<style id="css">.*?</style>',
                     lambda m: tag, src, count=1, flags=re.S)
    assert n == 1, 'не нашёл стили в index.html'
    io.open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8', newline='\n').write(src)
    return src


def main():
    src = inline_css(io.open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read())
    if '--list' in sys.argv:
        print(json.dumps(segments(src), ensure_ascii=False, indent=1))
        return 0
    bad = 0
    for lang in ('kk', 'en'):
        miss, left = build(lang, src)
        print('%s: непереведённых фраз %d' % (lang, len(miss)))
        for x in miss:
            print('   -', x)
        if lang == 'en' and left:
            print('   кириллица осталась:', left[:10])
        bad += len(miss)
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
