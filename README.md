# Invoice Generator — Uo Automation Lab

A free, client-side invoice and quote form. It runs in your browser. You can
switch between English, German, Spanish, Japanese and Portuguese, print or
save a PDF, and optionally mark a German document as Kleinunternehmer.

**Live:**
- English: https://kkkkkkooo999-cyber.github.io/invoice-generator/
- Español: https://kkkkkkooo999-cyber.github.io/invoice-generator/es/
- 日本語: https://kkkkkkooo999-cyber.github.io/invoice-generator/ja/
- Português (pt-BR): https://kkkkkkooo999-cyber.github.io/invoice-generator/pt/

Free English invoice sample (Excel, Word, HTML):
https://kkkkkkooo999-cyber.github.io/invoice-generator/sample/free-sample.zip

The full Multilingual Invoice & Quote Pack (Excel + Word + HTML) is listed in
the [Uo Automation Lab shop](https://payhip.com/b/t6Dve).

The HTML layout is a redesign of Sparksuite’s MIT invoice template.
See LICENSE and NOTICE.

This is a starting template, not legal or tax advice. The Portuguese version
is a simple invoice/quote form; it is not a Brazilian nota fiscal.

```bash
python3 -m http.server 8000
NODE_PATH=/workspace/sites/_qa-jsdom/node_modules node --test test/invoice.test.mjs
```
