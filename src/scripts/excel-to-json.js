import { parseCSV, rowsToJSON, workbookToJSON, MAX_FILE_BYTES } from '../lib/spreadsheet-json.js';
const $ = id => document.getElementById(id);
const sampleCSV = 'Code,Product,Quantity\n0012,Tile,56\n0042,Paint,2';
let sheets = [], output = '', sequence = 0;
let pasted = false, canMeasure = false, hasRows = false;
const status = $('xj-status'), error = $('xj-error');
function clearResult() {
  hasRows = false;
  output = ''; $('xj-output').value = ''; $('xj-result').hidden = true;
  error.textContent = ''; $('xj-header-note').textContent = '';
}
function beginInput(source) {
  pasted = source === 'paste';
  canMeasure = source === 'file' || (pasted && $('xj-csv').value !== sampleCSV);
  sheets = [];
  clearResult();
  $('xj-sheet-field').hidden = true;
  $('xj-sheet').replaceChildren();
  if (source !== 'file') $('xj-file').value = '';
  return ++sequence;
}
function measureExport(action) {
  // At most one event per nonempty conversion, with no input-derived labels.
  if (!canMeasure || !hasRows) return;
  canMeasure = false;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  try {
    window.gtag?.('event', action === 'copy' ? 'excel_json_copied' : 'excel_json_download_requested');
  } catch { /* A blocked analytics script must not affect export. */ }
}
const rowCount = n => `${n.toLocaleString('en-US')} data ${n === 1 ? 'row' : 'rows'}`;
function render() {
  clearResult();
  try {
    if (!sheets.length) return;
    const selected = $('xj-sheet').value || '0';
    const headers = $('xj-headers').checked;
    if (selected === 'all') {
      const result = workbookToJSON(sheets, headers);
      output = JSON.stringify(result.data, null, 2);
      hasRows = result.rows > 0;
      $('xj-output').value = output;
      $('xj-result').hidden = false;
      status.textContent = `${sheets.length} worksheets, ${rowCount(result.rows)}. Check the output before using it.`;
      if (result.renamed) $('xj-header-note').textContent = `Blank or duplicate headers were renamed in ${result.renamed} worksheet(s).`;
      return;
    }
    const result = rowsToJSON(sheets[Number(selected)].data, headers);
    output = JSON.stringify(result.data,null,2);
    hasRows = result.data.length > 0;
    $('xj-output').value = output; $('xj-result').hidden = false;
    status.textContent = `${rowCount(result.data.length)}, ${result.columns} ${result.columns === 1 ? 'column' : 'columns'}. Check the output before using it.`;
    $('xj-header-note').textContent = result.renamed ? 'Blank or duplicate headers were renamed to unique keys. Output keys: '+result.keys.join(', ') : '';
  } catch (e) {error.textContent = e.message;status.textContent = 'Conversion stopped. No partial result is available.';}
}
function setSheets(next) {
  if (!Array.isArray(next) || !next.length) throw new Error('No worksheets were found. Try saving a fresh XLSX or CSV copy.');
  sheets = next;
  $('xj-sheet').replaceChildren();
  sheets.forEach((sheet,index) => {
    const option = document.createElement('option'); option.value = String(index); option.textContent = sheet.sheet;
    $('xj-sheet').append(option);
  });
  if (sheets.length > 1) {
    const all = document.createElement('option');
    all.value = 'all'; all.textContent = 'All worksheets';
    $('xj-sheet').append(all);
  }
  $('xj-sheet-field').hidden = sheets.length < 2;
  render();
}
async function readWorkbook(file) {
  const {default:readExcelFile} = await import('read-excel-file/browser');
  return readExcelFile(file);
}
$('xj-file').addEventListener('change',async () => {
  const turn = beginInput('file');
  const file = $('xj-file').files[0];
  if (!file) {status.textContent = 'Select a file or try the sample to begin.';return;}
  try {
    if (file.size > MAX_FILE_BYTES) throw new Error('Choose a file no larger than 10 MB.');
    const extension = file.name.split('.').pop().toLowerCase();
    if (!['xlsx','csv'].includes(extension)) throw new Error('Use an XLSX or UTF-8 CSV file. Save legacy XLS files as XLSX first.');
    status.textContent = 'Reading your file on this device…';
    let next;
    if (extension === 'csv') next = [{sheet:'CSV',data:await parseCSV(await file.text())}];
    else {
      next = await readWorkbook(file);
    }
    if (turn !== sequence) return;
    setSheets(next);
  } catch (e) {
    if (turn !== sequence) return;
    sheets = []; clearResult(); status.textContent = 'Could not read this file.';
    error.textContent = e.message?.startsWith('Use ') || e.message?.startsWith('Choose ') ? e.message : 'The file may be damaged, encrypted or unsupported. Save a fresh XLSX or UTF-8 CSV copy and try again.';
  }
});
$('xj-csv').addEventListener('input', () => {
  if (!pasted) return;
  beginInput('edited');
  status.textContent = 'CSV changed. Select “Convert pasted CSV” to refresh the JSON.';
});
async function convertPasted() {
  const turn = beginInput('paste');
  try {
    const csv = $('xj-csv').value;
    if (new Blob([csv]).size > MAX_FILE_BYTES) throw new Error('Paste no more than 10 MB of CSV.');
    if (!csv.trim()) throw new Error('Paste CSV text first, or try the sample.');
    const data = await parseCSV(csv);
    if (turn === sequence) setSheets([{sheet:'CSV',data}]);
  } catch (e) {
    if (turn !== sequence) return;
    error.textContent = e.message;status.textContent = 'Conversion stopped. Check your CSV.';
  }
}
$('xj-convert').addEventListener('click',convertPasted);
$('xj-sample').addEventListener('click',() => {
  $('xj-csv').value = sampleCSV;
  convertPasted();
});
$('xj-workbook-sample').addEventListener('click',async () => {
  const turn = beginInput('sample');
  status.textContent = 'Reading the sample workbook…';
  try {
    const response = await fetch('/examples/inventory.xlsx');
    if (!response.ok) throw new Error('Sample unavailable');
    const next = await readWorkbook(await response.blob());
    if (turn !== sequence) return;
    setSheets(next);
  } catch {
    if (turn !== sequence) return;
    clearResult(); status.textContent = 'Could not read the sample.'; error.textContent = 'Try reloading the page or use CSV instead.';
  }
});
$('xj-clear').addEventListener('click',() => {
  beginInput('clear'); $('xj-csv').value = '';
  status.textContent = 'Cleared. No file contents are saved by this tool.';
});
$('xj-sheet').addEventListener('change',render);
$('xj-headers').addEventListener('change',render);
$('xj-copy').addEventListener('click',async () => {
  if (!output) return;
  const turn = sequence, copied = output;
  try {await navigator.clipboard.writeText(copied);}
  catch {
    if (turn !== sequence || copied !== output) return;
    $('xj-output').focus();$('xj-output').select();status.textContent = 'Clipboard access is unavailable. The JSON is selected; use your keyboard to copy it.';
    return;
  }
  if (turn !== sequence || copied !== output) return;
  status.textContent = 'JSON copied to your clipboard.';
  measureExport('copy');
});
$('xj-download').addEventListener('click',() => {
  if (!output) return;
  const url = URL.createObjectURL(new Blob([output],{type:'application/json;charset=utf-8'}));
  const link = document.createElement('a');link.href=url;link.download='kodatools-data.json';document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent = 'JSON download requested. Check your browser’s downloads.';
  measureExport('download');
});
