document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('letter-content')) {
    const inputs = {
      date: document.getElementById('edit-date'),
      hr: document.getElementById('edit-hr'),
      subject: document.getElementById('edit-subject'),
      body: document.getElementById('edit-body'),
      name: document.getElementById('edit-name'),
      title: document.getElementById('edit-title')
    };
    const letterSpans = {
      date: document.getElementById('letter-date'),
      hr: document.getElementById('letter-hr'),
      subject: document.getElementById('letter-subject'),
      body: document.getElementById('letter-body'),
      name: document.getElementById('letter-name'),
      title: document.getElementById('letter-title')
    };
    const updateLetterContent = () => { for (const key in inputs) { letterSpans[key].textContent = inputs[key].value; } };
    for (const key in inputs) { if (inputs[key]) inputs[key].addEventListener('input', updateLetterContent); }
    const genFile = () => inputs.subject.value.trim().replace(/[^a-zA-Z0-9]/g,'_')+'_'+inputs.date.value.trim().replace(/[^a-zA-Z0-9]/g,'-');
    document.getElementById('print-btn').addEventListener('click',()=>window.print());
    document.getElementById('save-pdf-btn').addEventListener('click',()=>{html2pdf().from(document.getElementById('letter-content')).set({filename:genFile()+'.pdf'}).save();});
    document.getElementById('save-doc-btn').addEventListener('click',()=>{
      const content='<html><head><meta charset="utf-8"></head><body>'+document.getElementById('letter-content').innerHTML+'</body></html>';
      const blob=new Blob(['\ufeff',content],{type:'application/msword'});
      const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=genFile()+'.doc';a.click();});
  }
});