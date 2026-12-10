import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

class HomepageStartupTests(unittest.TestCase):
    def setUp(self):
        self.html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.extension = (ROOT / "assets/verifier-home-extension.js").read_text(encoding="utf-8")

    def test_single_translator_stack(self):
        scripts = re.findall(r'<script\b[^>]*\bsrc="([^"]+)"', self.html)
        for name in ("khaemenes-campus-phrases.js", "khaemenes-interlingual-core.js", "khaemenes-translator-loader.js", "vnv-language.js"):
            self.assertEqual(sum(name in src for src in scripts), 1, name)
        self.assertIn("khaemenes-translator-loader.js?v=1.1.2", self.html)
        self.assertIn("vnv-language.js?v=20261203-universal-rc12", self.html)
        self.assertLess(self.html.index("VNV_TRANSLATION_OFFLINE_ONLY=true"), self.html.index("vnv-language.js?v="))

    def test_static_shortcut_and_quote_counter(self):
        self.assertEqual(self.html.count('data-verifier-daily-top30="true"'), 1)
        self.assertNotIn("addDailyTop30Shortcut", self.extension)
        bank = re.search(r'const quotes = \[\n(.*?)\n  \];', self.html, re.S)
        self.assertIsNotNone(bank)
        import json
        self.assertIn(f'1 / {len(json.loads("[" + bank.group(1) + "]"))}', self.html)
        self.assertLess(self.html.index('id="quotes"'), self.html.index('id="standards"'))

    def test_first_paint_chrome(self):
        self.assertLess(self.html.index('data-verifier-chrome-first-paint'), self.html.index('</head>'))
        self.assertLess(self.html.index('verifier-chrome-v3.js?v='), self.html.index('vnv-language.js?v='))
        chrome = (ROOT / "assets/verifier-chrome-v3.js").read_text(encoding="utf-8")
        self.assertIn("link[data-verifier-chrome-first-paint]", chrome)
        css = (ROOT / "assets/verifier-chrome-first-paint.css").read_text(encoding="utf-8")
        import json
        block = re.search(r'style\.textContent=\n(.*?);\ndocument\.head\.append', chrome, re.S)
        self.assertIsNotNone(block)
        for line in block.group(1).splitlines():
            self.assertIn(json.loads(line.strip().removesuffix("+")), css)

if __name__ == "__main__":
    unittest.main()
