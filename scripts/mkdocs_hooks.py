"""MkDocs hooks for the EN/MN site (mkdocs.yml).

The Markdown pages are written for GitHub: they carry a language line linking to the
other language and relative links to docs outside docs/en and docs/mn. In the site the
header switcher replaces the language line, and links outside the two trees point to
the file on GitHub instead of breaking.
"""
import posixpath
import re

GITHUB = "https://github.com/Tengis01/Nogoolin/blob/main/"
LANG_LINE = re.compile(r"^\*\*(Language|Хэл):\*\*.*\n\n?", re.M)
LINK = re.compile(r"\]\((?!https?:|mailto:|#|<)([^)\s#]+)(#[^)\s]*)?\)")


BANNER = {
    "en": '!!! info "Machine translation · tier: {tier}"\n    Translated from the Mongolian source at `{commit}`. '
          'See [translation status]({status}) and the [glossary]({glossary}).\n\n',
    "mn": '!!! info "Машин орчуулга · tier: {tier}"\n    Англи эхийн `{commit}` хувилбараас орчуулсан. '
          '[Орчуулгын төлөв]({status}), [нэр томьёо]({glossary}).\n\n',
}


def on_page_markdown(markdown, page, **kwargs):
    src_dir = posixpath.dirname(page.file.src_uri)  # e.g. "en/how-to"
    lang = src_dir.split("/")[0]
    banner = ""
    if page.meta.get("translation_of"):
        rel = lambda name: posixpath.relpath(f"{lang}/{name}", src_dir)
        banner = BANNER[lang].format(tier=page.meta.get("translation_tier", "?"),
                                     commit=str(page.meta.get("source_commit", ""))[:7],
                                     status=rel("status.md"), glossary=rel("glossary.md"))
    markdown = banner + LANG_LINE.sub("", markdown, count=1)

    def fix(m):
        target = posixpath.normpath(posixpath.join(src_dir, m.group(1)))
        if target.split("/")[0] == lang:
            return m.group(0)
        repo_path = posixpath.normpath(posixpath.join("docs", target))
        return f"]({GITHUB}{repo_path}{m.group(2) or ''})"

    return LINK.sub(fix, markdown)
