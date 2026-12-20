import {FIELDS, estimateEnvelope} from './core.mjs';
function update() {
  const mode=$('mode').value;
  $('manual-controls').hidden=mode!=='manual';$('padding').disabled=mode!=='manual';
  $('alignment-controls').hidden=mode!=='alignment';$('word').disabled=mode!=='alignment';
  try {
    const r=estimateEnvelope({files:number('files'),mode,padding:mode==='manual'?number('padding'):0,wordBits:mode==='alignment'?number('word'):36});
    const show=value=>value===null?'Unknown':value.toLocaleString();
    metrics([[show(r.envelopeBits),'bits per EOF including padding'],[show(r.totalBits),'bits across all EOFs']]);
    $('map').replaceChildren(...[...FIELDS,{name:'Padding',bits:r.paddingBits}].map(field=>{const item=document.createElement('div');const title=document.createElement('strong');title.textContent=field.name;item.append(title,document.createTextNode(show(field.bits)+' bits'));return item;}));
    const rows=[['File text per EOF','0 bits'],['Known fields per EOF','80 bits'],['Padding per EOF',show(r.paddingBits)+' bits'],['Known fields across all EOFs',show(r.knownTotalBits)+' bits'],['Full total across all EOFs',show(r.totalBits)+' bits'],['Aggregate byte-equivalent',show(r.byteEquivalent)+' (bits ÷ 8; not a packing rule)']];
    table(rows);success(r.status,'File count: '+r.files+'\nMode: '+mode+'\n'+rows.map(row=>row.join(': ')).join('\n'));
  } catch(error) { failure(error); }
}
document.querySelectorAll('[data-example]').forEach(button=>button.addEventListener('click',()=>{
  $('mode').value=button.dataset.example;$('files').value=button.dataset.example==='alignment'?'10':'1';$('word').value='36';$('padding').value='0';update();
}));

const $=id=>document.getElementById(id);
let report='';
function number(id) {
  if(!$(id).value.trim()) throw new Error('Enter a value for '+$(id).labels[0].textContent+'.');
  return Number($(id).value);
}
function metrics(values) {
  $('metrics').replaceChildren(...values.map(([value,label])=>{const box=document.createElement('div');box.className='metric';const strong=document.createElement('strong'),span=document.createElement('span');strong.textContent=value;span.textContent=label;box.append(strong,span);return box;}));
}
function table(rows) {
  $('rows').replaceChildren(...rows.map(values=>{const row=document.createElement('tr');values.forEach((value,index)=>{const cell=document.createElement('td'),label=document.createElement('span');label.className='cell-label';label.setAttribute('aria-hidden','true');label.textContent=document.querySelectorAll('thead th')[index].textContent;cell.append(label,document.createTextNode(value));row.append(cell);});return row;}));
}
function success(status, details) {
  $('error').textContent='';$('status').textContent=status;$('download').disabled=false;
  report=document.title+'\nOriginal educational interpretation. Official RFC status: UNKNOWN (Legacy).\n\n'+status+'\n\n'+details+'\n\nEvidence: '+$('evidence').textContent+'\nAssumptions: '+$('assumptions').textContent+'\n';
}
function failure(error) {
  $('error').textContent=error.message;$('status').textContent='Correct the input to see a result.';
  $('metrics').replaceChildren();$('rows').replaceChildren();$('map').replaceChildren();$('download').disabled=true;report='';
}
$('download').addEventListener('click',()=>{
  if(!report)return;
  const url=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='rfc-worksheet.txt';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
$('inputs').querySelectorAll('input,select,textarea').forEach(input=>input.addEventListener('input',update));
update();
