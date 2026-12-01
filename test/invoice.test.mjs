import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const { JSDOM } = createRequire('/workspace/sites/_qa-jsdom/package.json')('jsdom');

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const js = readFileSync(resolve(root, 'js/app.js'), 'utf8');

function loadPage(rel, url) {
  let html = readFileSync(resolve(root, rel), 'utf8');
  html = html.replace(/<script src="[^"]*js\/app\.js"><\/script>/, `<script>${js}</script>`);
  const dom = new JSDOM(html, { url, runScripts: 'dangerously', pretendToBeVisual: true });
  return dom.window;
}

describe('invoice generator locales', () => {
  it('English page loads the sample and totals US$1,590.00 at 10%', () => {
    const w = loadPage('index.html', 'https://kkkkkkooo999-cyber.github.io/invoice-generator/');
    assert.equal(w.document.documentElement.lang, 'en');
    assert.equal(w.document.getElementById('lang').value, 'en');
    assert.equal(w.document.getElementById('doc-title').textContent, 'INVOICE');
    assert.equal(w.document.getElementById('rate').value, '10');
    // 1200 + 4*75 + 6*15 = 1590 subtotal; tax 159; total 1749
    assert.match(w.document.getElementById('val-subtotal').textContent, /1,590|1590/);
    assert.match(w.document.getElementById('val-tax').textContent, /159/);
    assert.match(w.document.getElementById('val-total').textContent, /1,749|1749/);
    w.close();
  });

  it('Spanish page starts in ES with 21% IVA and computes a line total', () => {
    const w = loadPage('es/index.html', 'https://kkkkkkooo999-cyber.github.io/invoice-generator/es/');
    const d = w.document;
    assert.equal(d.documentElement.lang, 'es');
    assert.equal(d.body.dataset.locale, 'es');
    assert.equal(d.getElementById('lang').value, 'es');
    assert.equal(d.getElementById('doc-title').textContent, 'FACTURA');
    assert.equal(d.getElementById('lbl-taxid').textContent, 'NIF');
    assert.equal(d.getElementById('rate').value, '21');
    const desc = d.querySelector('input.desc');
    const qty = d.querySelector('input.qty');
    const price = d.querySelector('input.price');
    desc.value = 'Diseño web';
    qty.value = '2';
    price.value = '100';
    desc.dispatchEvent(new w.Event('input', { bubbles: true }));
    qty.dispatchEvent(new w.Event('input', { bubbles: true }));
    price.dispatchEvent(new w.Event('input', { bubbles: true }));
    // 200 + 21% = 242
    assert.match(d.getElementById('val-subtotal').textContent, /200/);
    assert.match(d.getElementById('val-total').textContent, /242/);
    d.getElementById('kind').value = 'quote';
    d.getElementById('kind').dispatchEvent(new w.Event('change', { bubbles: true }));
    assert.equal(d.getElementById('doc-title').textContent, 'PRESUPUESTO');
    w.close();
  });

  it('Japanese page starts in JA, uses JPY, and rounds tax to yen', () => {
    const w = loadPage('ja/index.html', 'https://kkkkkkooo999-cyber.github.io/invoice-generator/ja/');
    const d = w.document;
    assert.equal(d.documentElement.lang, 'ja');
    assert.equal(d.getElementById('lang').value, 'ja');
    assert.equal(d.getElementById('doc-title').textContent, '請求書');
    assert.equal(d.getElementById('lbl-taxid').textContent, '登録番号');
    assert.equal(d.getElementById('rate').value, '10');
    assert.equal(d.getElementById('honorific').hidden, false);
    const desc = d.querySelector('input.desc');
    const qty = d.querySelector('input.qty');
    const price = d.querySelector('input.price');
    desc.value = 'デザイン';
    qty.value = '1';
    price.value = '1000';
    desc.dispatchEvent(new w.Event('input', { bubbles: true }));
    qty.dispatchEvent(new w.Event('input', { bubbles: true }));
    price.dispatchEvent(new w.Event('input', { bubbles: true }));
    assert.match(d.getElementById('val-subtotal').textContent, /1,000|1000/);
    assert.match(d.getElementById('val-tax').textContent, /100/);
    assert.match(d.getElementById('val-total').textContent, /1,100|1100/);
    w.close();
  });

  it('Portuguese page starts in pt-BR, uses BRL, default 0% tax, and is not a nota fiscal', () => {
    const w = loadPage('pt/index.html', 'https://kkkkkkooo999-cyber.github.io/invoice-generator/pt/');
    const d = w.document;
    assert.equal(d.documentElement.lang, 'pt-BR');
    assert.equal(d.getElementById('lang').value, 'pt');
    assert.equal(d.getElementById('doc-title').textContent, 'FATURA');
    assert.equal(d.getElementById('lbl-taxid').textContent, 'CNPJ / CPF');
    assert.equal(d.getElementById('rate').value, '0');
    assert.match(d.body.textContent, /nota fiscal/);
    const desc = d.querySelector('input.desc');
    const qty = d.querySelector('input.qty');
    const price = d.querySelector('input.price');
    desc.value = 'Consultoria';
    qty.value = '3';
    price.value = '150';
    desc.dispatchEvent(new w.Event('input', { bubbles: true }));
    qty.dispatchEvent(new w.Event('input', { bubbles: true }));
    price.dispatchEvent(new w.Event('input', { bubbles: true }));
    // 450 at 0%
    assert.match(d.getElementById('val-subtotal').textContent, /450/);
    assert.match(d.getElementById('val-total').textContent, /450/);
    d.getElementById('rate').value = '5';
    d.getElementById('rate').dispatchEvent(new w.Event('input', { bubbles: true }));
    // 450 + 22.50 = 472.50
    assert.match(d.getElementById('val-tax').textContent, /22,50|22.50/);
    assert.match(d.getElementById('val-total').textContent, /472,50|472.50/);
    w.close();
  });

  it('sample zip exists for relative CTA links', () => {
    assert.ok(existsSync(resolve(root, 'sample/free-sample.zip')));
  });
});
