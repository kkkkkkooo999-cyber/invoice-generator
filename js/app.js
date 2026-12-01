const I18N = {
  en: {
    locale: "en", currency: "USD", currencyName: "USD", round: 2,
    invoiceTitle: "INVOICE", quoteTitle: "QUOTE",
    brandTag: "Document templates",
    from: "From", toInvoice: "Bill to", toQuote: "Prepared for",
    numberInvoice: "Invoice number", numberQuote: "Quote number",
    dateInvoice: "Invoice date", dateQuote: "Quote date",
    dueInvoice: "Due date", dueQuote: "Valid until",
    currency: "Currency", taxId: "Tax ID / VAT", taxId2: "",
    clientTaxId: "",
    exempt: "Tax exempt?",
    colNum: "#", colDesc: "Description", colQty: "Qty", colPrice: "Unit price", colAmount: "Amount",
    subtotal: "Subtotal", taxRate: "Tax rate", tax: "Tax", total: "Total",
    notes: "Notes", payment: "Payment",
    disclaimer: "This is a starting template, not legal or tax advice. Invoice rules vary by country. Your data stays in this browser.",
    addRow: "Add a line",
    defaultRate: 0.10,
  },
  de: {
    locale: "de", currency: "EUR", currencyName: "EUR", round: 2,
    invoiceTitle: "RECHNUNG", quoteTitle: "ANGEBOT",
    brandTag: "Dokumentvorlagen",
    from: "Rechnungssteller", toInvoice: "Rechnungsempfänger", toQuote: "Angebotsempfänger",
    numberInvoice: "Rechnungsnummer", numberQuote: "Angebotsnummer",
    dateInvoice: "Rechnungsdatum", dateQuote: "Angebotsdatum",
    dueInvoice: "Fälligkeitsdatum", dueQuote: "Gültig bis",
    currency: "Währung", taxId: "USt-IdNr.", taxId2: "Steuernummer",
    clientTaxId: "",
    exempt: "Kleinunternehmer?",
    colNum: "Pos.", colDesc: "Bezeichnung", colQty: "Menge", colPrice: "Einzelpreis", colAmount: "Betrag",
    subtotal: "Zwischensumme", taxRate: "MwSt-Satz", tax: "MwSt", total: "Gesamtbetrag",
    notes: "Hinweise", payment: "Zahlungsbedingungen",
    disclaimer: "Nur eine Vorlage, keine steuerliche oder rechtliche Beratung. Pflichtangaben selbst prüfen. Ihre Angaben bleiben in diesem Browser.",
    addRow: "Position hinzufügen",
    defaultRate: 0.19,
    exemptHint: "Als Kleinunternehmer im Sinne von § 19 Abs. 1 UStG wird keine Umsatzsteuer berechnet.",
  },
  es: {
    locale: "es", currency: "EUR", currencyName: "EUR", round: 2,
    invoiceTitle: "FACTURA", quoteTitle: "PRESUPUESTO",
    brandTag: "Plantillas de documentos",
    from: "Emisor", toInvoice: "Cliente", toQuote: "Cliente",
    numberInvoice: "Número de factura", numberQuote: "Número de presupuesto",
    dateInvoice: "Fecha", dateQuote: "Fecha",
    dueInvoice: "Vencimiento", dueQuote: "Válido hasta",
    currency: "Moneda", taxId: "NIF", taxId2: "",
    clientTaxId: "NIF del cliente",
    exempt: "¿Exenta de IVA?",
    colNum: "N.º", colDesc: "Concepto", colQty: "Cantidad", colPrice: "Precio unitario", colAmount: "Importe",
    subtotal: "Base imponible", taxRate: "IVA %", tax: "IVA", total: "Total",
    notes: "Notas", payment: "Forma de pago",
    disclaimer: "Es una plantilla, no un asesoramiento legal ni fiscal. Sus datos se quedan en este navegador.",
    addRow: "Añadir línea",
    defaultRate: 0.21,
  },
  ja: {
    locale: "ja", currency: "JPY", currencyName: "JPY", round: 0,
    invoiceTitle: "請求書", quoteTitle: "見積書",
    brandTag: "帳票テンプレート",
    from: "発行者", toInvoice: "宛名", toQuote: "宛名",
    numberInvoice: "請求書番号", numberQuote: "見積書番号",
    dateInvoice: "発行日", dateQuote: "発行日",
    dueInvoice: "お支払期限", dueQuote: "有効期限",
    currency: "通貨", taxId: "登録番号", taxId2: "",
    clientTaxId: "",
    exempt: "非課税？",
    colNum: "No.", colDesc: "品目", colQty: "数量", colPrice: "単価（税抜）", colAmount: "金額（税抜）",
    subtotal: "小計（税抜）", taxRate: "消費税率", tax: "消費税", total: "合計（税込）",
    notes: "備考", payment: "お支払方法",
    disclaimer: "参考書式であり、税務・法律上の助言ではありません。インボイス制度の要件はご自身でご確認ください。入力内容はこのブラウザ内にのみあります。",
    addRow: "行を追加",
    defaultRate: 0.10,
    honorific: "様",
  },
  pt: {
    locale: "pt-BR", currency: "BRL", currencyName: "BRL", round: 2,
    invoiceTitle: "FATURA", quoteTitle: "ORÇAMENTO",
    brandTag: "Modelos de documentos",
    from: "Emitente", toInvoice: "Cliente", toQuote: "Cliente",
    numberInvoice: "Número da fatura", numberQuote: "Número do orçamento",
    dateInvoice: "Data da fatura", dateQuote: "Data do orçamento",
    dueInvoice: "Vencimento", dueQuote: "Válido até",
    currency: "Moeda", taxId: "CNPJ / CPF", taxId2: "",
    clientTaxId: "CNPJ / CPF do cliente",
    exempt: "Isento de imposto?",
    colNum: "#", colDesc: "Descrição", colQty: "Qtd", colPrice: "Preço unitário", colAmount: "Valor",
    subtotal: "Subtotal", taxRate: "Alíquota", tax: "Imposto", total: "Total",
    notes: "Observações", payment: "Pagamento",
    disclaimer: "Este é um modelo inicial, não um aconselhamento jurídico ou fiscal. Não é uma nota fiscal brasileira. As regras de faturamento variam conforme o país. Seus dados ficam neste navegador.",
    addRow: "Adicionar linha",
    defaultRate: 0,
  },
};

const SAMPLE = {
  sellerName: "Northbridge Studio Ltd (SAMPLE)",
  sellerAddr: "14 Harbour Lane\nSample City, SC 10001\nUnited States\nbilling@example-studio.test",
  sellerTax: "EIN 12-3456789 (sample)",
  clientName: "Cedar & Pine Consulting (SAMPLE)",
  clientAddr: "88 Meadow Street\nPort Agatha, PA 20002\nUnited States",
  clientTax: "",
  number: "INV-1001",
  items: [
    { desc: "Website design package (desktop and mobile)", qty: 1, price: 1200 },
    { desc: "Copy editing (hours)", qty: 4, price: 75 },
    { desc: "Stock photo licence (placeholder assets)", qty: 6, price: 15 },
  ],
  notes: "Thank you for your business. Please use the invoice number as the payment reference.",
  payment: "Bank transfer. Payment is due by the date above.",
};

const state = {
  lang: "en",
  kind: "invoice",
  rate: 0.1,
  exempt: false,
  items: SAMPLE.items.map((x) => ({ ...x })),
};

function el(id) { return document.getElementById(id); }

function money(n, pack) {
  const v = Number.isFinite(n) ? n : 0;
  try {
    return new Intl.NumberFormat(pack.locale, { style: "currency", currency: pack.currency, maximumFractionDigits: pack.round, minimumFractionDigits: pack.round }).format(v);
  } catch {
    return v.toFixed(pack.round);
  }
}

function todayPlus(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function totals(pack) {
  const rnd = pack.round;
  const subtotal = state.items.reduce((s, it) => s + round(Number(it.qty || 0) * Number(it.price || 0), rnd), 0);
  const tax = state.exempt ? 0 : round(subtotal * Number(state.rate || 0), rnd);
  return { subtotal: round(subtotal, rnd), tax, total: round(subtotal + tax, rnd) };
}

function round(n, places) {
  const f = 10 ** places;
  return Math.round((n + Number.EPSILON) * f) / f;
}

function applyLabels() {
  const pack = I18N[state.lang];
  const invoice = state.kind === "invoice";
  el("doc-title").textContent = invoice ? pack.invoiceTitle : pack.quoteTitle;
  el("brand-tag").textContent = pack.brandTag;
  el("lbl-from").textContent = pack.from;
  el("lbl-to").textContent = invoice ? pack.toInvoice : pack.toQuote;
  el("lbl-number").textContent = invoice ? pack.numberInvoice : pack.numberQuote;
  el("lbl-date").textContent = invoice ? pack.dateInvoice : pack.dateQuote;
  el("lbl-due").textContent = invoice ? pack.dueInvoice : pack.dueQuote;
  el("lbl-currency").textContent = pack.currency;
  el("lbl-taxid").textContent = pack.taxId;
  el("currency-name").value = pack.currencyName;
  const row2 = el("row-taxid2");
  const tax2 = el("seller-tax2");
  if (pack.taxId2) {
    row2.hidden = false;
    tax2.hidden = false;
    el("lbl-taxid2").textContent = pack.taxId2;
  } else {
    row2.hidden = true;
    tax2.hidden = true;
  }
  const rowC = el("row-client-tax");
  const ctax = el("client-tax");
  if (pack.clientTaxId) {
    rowC.hidden = false;
    ctax.hidden = false;
    el("lbl-client-tax").textContent = pack.clientTaxId;
  } else {
    rowC.hidden = true;
    ctax.hidden = true;
  }
  el("lbl-exempt").textContent = pack.exempt;
  el("th-num").textContent = pack.colNum;
  el("th-desc").textContent = pack.colDesc;
  el("th-qty").textContent = pack.colQty;
  el("th-price").textContent = pack.colPrice;
  el("th-amt").textContent = pack.colAmount;
  el("lbl-subtotal").textContent = pack.subtotal;
  el("lbl-tax").textContent = pack.taxRate;
  el("lbl-total").textContent = pack.total;
  el("lbl-notes").textContent = pack.notes;
  el("lbl-payment").textContent = pack.payment;
  el("disclaimer").textContent = pack.disclaimer + " · Uo Automation Lab";
  el("add-row").textContent = pack.addRow;
  el("exempt-hint").textContent = pack.exemptHint || "";
  el("exempt-hint").hidden = !(state.exempt && pack.exemptHint);
  el("honorific").hidden = !(state.lang === "ja");
  if (state.lang === "ja") el("honorific").textContent = pack.honorific || "";
}

function renderItems() {
  const pack = I18N[state.lang];
  const body = el("item-body");
  body.innerHTML = "";
  state.items.forEach((item, i) => {
    const amt = round(Number(item.qty || 0) * Number(item.price || 0), pack.round);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="num">${i + 1}</td>
      <td><input class="desc" data-i="${i}" value="${escapeAttr(item.desc)}" /></td>
      <td><input class="qty" data-i="${i}" type="number" step="any" min="0" value="${item.qty}" /></td>
      <td><input class="price" data-i="${i}" type="number" step="any" min="0" value="${item.price}" /></td>
      <td class="amt">${money(amt, pack)}</td>
      <td class="no-print"><button type="button" class="row-del" data-del="${i}" aria-label="Remove line">×</button></td>`;
    body.appendChild(tr);
  });
  const t = totals(pack);
  el("val-subtotal").textContent = money(t.subtotal, pack);
  el("val-tax").textContent = money(t.tax, pack);
  el("val-total").textContent = money(t.total, pack);
  const pct = Math.round(Number(state.rate || 0) * 1000) / 10;
  el("tax-pct-label").textContent = `${pack.tax} (${pct}%)`;
}

function refreshAmounts() {
  const pack = I18N[state.lang];
  const rows = el("item-body").querySelectorAll("tr");
  rows.forEach((tr, i) => {
    const item = state.items[i];
    if (!item) return;
    const amt = round(Number(item.qty || 0) * Number(item.price || 0), pack.round);
    const cell = tr.querySelector(".amt");
    if (cell) cell.textContent = money(amt, pack);
  });
  const t = totals(pack);
  el("val-subtotal").textContent = money(t.subtotal, pack);
  el("val-tax").textContent = money(t.tax, pack);
  el("val-total").textContent = money(t.total, pack);
  const pct = Math.round(Number(state.rate || 0) * 1000) / 10;
  el("tax-pct-label").textContent = `${pack.tax} (${pct}%)`;
}

function escapeAttr(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function bind() {
  el("lang").addEventListener("change", (e) => {
    state.lang = e.target.value;
    const pack = I18N[state.lang];
    state.rate = pack.defaultRate;
    el("rate").value = String(round(pack.defaultRate * 100, 2));
    applyLabels();
    renderItems();
  });
  el("kind").addEventListener("change", (e) => {
    state.kind = e.target.value;
    if (state.kind === "quote" && el("number").value === "INV-1001") el("number").value = "QU-2044";
    if (state.kind === "invoice" && el("number").value === "QU-2044") el("number").value = "INV-1001";
    applyLabels();
  });
  el("rate").addEventListener("input", (e) => {
    state.rate = Number(e.target.value || 0) / 100;
    renderItems();
  });
  el("exempt").addEventListener("change", (e) => {
    state.exempt = e.target.checked;
    applyLabels();
    renderItems();
  });
  el("item-body").addEventListener("input", (e) => {
    const i = Number(e.target.dataset.i);
    if (Number.isNaN(i) || !state.items[i]) return;
    if (e.target.classList.contains("desc")) state.items[i].desc = e.target.value;
    if (e.target.classList.contains("qty")) state.items[i].qty = e.target.value;
    if (e.target.classList.contains("price")) state.items[i].price = e.target.value;
    refreshAmounts();
  });
  el("item-body").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-del]");
    if (!btn) return;
    const i = Number(btn.dataset.del);
    state.items.splice(i, 1);
    if (!state.items.length) state.items.push({ desc: "", qty: 1, price: 0 });
    renderItems();
  });
  el("add-row").addEventListener("click", () => {
    state.items.push({ desc: "", qty: 1, price: 0 });
    renderItems();
  });
  el("print").addEventListener("click", () => window.print());
  el("load-sample").addEventListener("click", loadSample);
}

function loadSample() {
  state.lang = "en";
  state.kind = "invoice";
  state.rate = 0.1;
  state.exempt = false;
  state.items = SAMPLE.items.map((x) => ({ ...x }));
  el("lang").value = "en";
  el("kind").value = "invoice";
  el("rate").value = "10";
  el("exempt").checked = false;
  el("seller-name").value = SAMPLE.sellerName;
  el("seller-addr").value = SAMPLE.sellerAddr;
  el("seller-tax").value = SAMPLE.sellerTax;
  el("client-name").value = SAMPLE.clientName;
  el("client-addr").value = SAMPLE.clientAddr;
  el("client-tax").value = SAMPLE.clientTax;
  el("number").value = SAMPLE.number;
  el("date").value = "2026-12-01";
  el("due").value = "2026-12-15";
  el("notes").value = SAMPLE.notes;
  el("payment").value = SAMPLE.payment;
  applyLabels();
  renderItems();
}

function pageLocale() {
  const raw = (document.body.dataset.locale || document.documentElement.lang || "en").toLowerCase();
  if (raw === "pt-br" || raw === "pt") return "pt";
  if (I18N[raw]) return raw;
  return "en";
}

function init() {
  if (init.done) return;
  init.done = true;
  const lang = pageLocale();
  state.lang = lang;
  const pack = I18N[lang];
  state.rate = pack.defaultRate;
  el("date").value = todayPlus(0);
  el("due").value = todayPlus(14);
  if (el("lang").querySelector(`option[value="${lang}"]`)) el("lang").value = lang;
  el("rate").value = String(round(pack.defaultRate * 100, 2));
  bind();
  if (lang === "en") {
    loadSample();
  } else {
    state.items = [{ desc: "", qty: 1, price: 0 }];
    applyLabels();
    renderItems();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
}
init();
