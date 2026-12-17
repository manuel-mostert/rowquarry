'use strict';

const element = id => document.getElementById(id);
const source = element('source');
const result = element('result');
const format = element('format');
const separator = element('separator');
const restrict = element('restrict');
const columns = element('columns');
const feedback = element('feedback');
const example = 'Product\tPlan\tSeats\nNorthwind\tMonthly\t3\nCedar, Inc.\tAnnual\t12\nStudio 08\tTrial\t2';

function parseCells(text, delimiter) {
  if (text.length > 500000) throw new Error('Paste a smaller selection (500,000 characters maximum).');
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  let closed = false;
  let count = 0;
  const normalized = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/\n$/, '');
  for (let index = 0; index <= normalized.length; index++) {
    const character = normalized[index];
    if (quoted) {
      if (character === undefined) throw new Error('Unclosed quoted cell. Copy the full range again.');
      if (character !== '"') cell += character;
      else if (normalized[index + 1] === '"') {
        cell += '"';
        index++;
      } else {
        quoted = false;
        closed = true;
      }
    } else if (character === delimiter || character === '\n' || character === undefined) {
      if (++count > 50000) throw new Error('Paste a smaller selection (50,000 cells maximum).');
      row.push(cell);
      cell = '';
      closed = false;
      if (character !== delimiter) {
        if (rows.length && row.length !== rows[0].length) {
          throw new Error('Row ' + (rows.length + 1) + ' has a different number of columns. Check the input separator and copy a rectangular range.');
        }
        rows.push(row);
        row = [];
      }
    } else if (closed) {
      throw new Error('Unexpected text after a closing quote. Check the pasted cells.');
    } else if (!cell && character === '"') quoted = true;
    else cell += character;
  }
  if (rows[0].length < 2) throw new Error('Choose the matching input separator and paste at least two columns.');
  return rows;
}

function markdown(rows) {
  const escape = value => value.replace(/[!#&*<>@\[\\\]_|~\x60]/g, '\\$&').replaceAll('\n', '<br>');
  const line = row => '| ' + row.join(' | ') + ' |';
  const lines = rows.map(row => line(row.map(escape)));
  lines.splice(1, 0, line(rows[0].map(() => '---')));
  return lines.join('\n');
}

function csv(rows, delimiter = ',') {
  function field(value) {
    const trimmed = value.trimStart();
    if (/^[=+\-@＝＋－＠]/.test(trimmed) && !/^[+-]\d+(?:[.,]\d+)?$/.test(trimmed)) {
      throw new Error('CSV blocked: a cell starts like a formula. Remove it or choose Markdown.');
    }
    return '"' + value.replaceAll('"', '""') + '"';
  }
  return rows.map(row => row.map(field).join(delimiter)).join('\r\n');
}

let output = '';
let copying = false;
function resetLinkStatus() {
  element('shared').textContent = '';
  element('manual').hidden = true;
}

function selectColumns(rows, reset) {
  const headers = rows[0];
  if (headers.length > 256) throw new Error('To choose columns, paste a smaller range with at most 256 columns.');
  if (reset) {
    headers.forEach((name, index) => {
      const label = document.createElement('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.autocomplete = 'off';
      checkbox.value = String(index);
      label.append(checkbox, (index + 1) + '. ' + (name.trim() || '(blank header)'));
      columns.append(label);
    });
  }
  const included = Array.from(columns.querySelectorAll('input:checked'), input => Number(input.value));
  if (!included.length) throw new Error('Check at least one column to create a new export.');
  return rows.map(row => included.map(index => row[index]));
}

function convert(reset = true) {
  resetLinkStatus();
  if (reset) columns.replaceChildren();
  element('choices').hidden = !restrict.checked;
  const delimiter = separator.value === 'tabs' ? '\t' : separator.value;
  source.placeholder = delimiter === '\t' ? 'Paste cells from Excel or Sheets…' : 'Product' + delimiter + 'Quantity\nNotebook' + delimiter + '3';
  output = '';
  feedback.textContent = '';
  const asCsv = format.value === 'csv';
  element('csv-warning').hidden = !asCsv;
  element('download').textContent = 'Download .' + format.value;
  element('copy').textContent = asCsv ? 'Copy CSV' : 'Copy Markdown';
  element('sample').disabled = Boolean(source.value);
  element('stats').textContent = source.value ? 'Check input' : 'Waiting for cells';
  if (source.value) {
    try {
      const parsed = parseCells(source.value, delimiter);
      const rows = restrict.checked ? selectColumns(parsed, reset) : parsed;
      output = asCsv ? csv(rows) : markdown(rows);
      const count = rows[0].length;
      element('stats').textContent = rows.length + (rows.length === 1 ? ' row' : ' rows') + ' × ' + count + (count === 1 ? ' column' : ' columns');
    } catch (error) {
      feedback.textContent = error.message;
    }
  }
  result.value = output;
  element('download').disabled = !output;
  element('copy').disabled = copying || !output;
}

source.addEventListener('input', () => convert());
separator.addEventListener('change', () => convert());
restrict.addEventListener('change', () => convert());
columns.addEventListener('change', () => convert(false));
format.addEventListener('change', () => convert(false));
element('sample').onclick = () => {
  source.value = separator.value === 'tabs' ? example : csv(parseCells(example, '\t'), separator.value);
  convert();
};
element('clear').onclick = () => {
  source.value = '';
  convert();
  source.focus();
};
function setCopying(busy) {
  copying = busy;
  element('copy').disabled = busy || !output;
  element('share').disabled = busy;
}

function clearLinkConfirmation() {
  if (element('manual').hidden) element('shared').textContent = '';
}

document.addEventListener('copy', clearLinkConfirmation);
window.addEventListener('blur', clearLinkConfirmation);
element('copy').onclick = async () => {
  resetLinkStatus();
  setCopying(true);
  const snapshot = output;
  try {
    await navigator.clipboard.writeText(snapshot);
    feedback.textContent = snapshot === output ? 'Copied. Review before sharing.' : 'Your clipboard contains the earlier result. Copy again before sharing.';
  } catch {
    if (snapshot !== output) return;
    result.focus();
    result.select();
    feedback.textContent = 'Clipboard unavailable. Use your device’s Copy command on the selected text.';
  } finally {
    setCopying(false);
  }
};
element('download').onclick = () => {
  const asCsv = format.value === 'csv';
  const file = new Blob([asCsv ? '\uFEFF' : '', output], { type: asCsv ? 'text/csv;charset=utf-8' : 'text/markdown;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'rowquarry-table.' + format.value;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
element('share').onclick = async () => {
  resetLinkStatus();
  setCopying(true);
  if (output) feedback.textContent = '';
  const url = document.querySelector('link[rel=canonical]').href;
  try {
    await navigator.clipboard.writeText(url);
    element('shared').textContent = 'Link copied without table data.';
  } catch {
    element('shared').textContent = 'Link not copied. Your clipboard may still contain private rows. Copy the address below manually before sharing.';
    const manual = element('manual');
    manual.value = url;
    manual.hidden = false;
    manual.focus();
    manual.select();
  } finally {
    setCopying(false);
  }
};
window.addEventListener('pageshow', () => convert());
convert();
