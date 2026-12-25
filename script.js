const booking = document.querySelector('#booking');
const detail = document.querySelector('#detail');
const form = document.querySelector('#booking-form');
const dateInput = form.elements.date;
const today = new Date();
dateInput.min = [today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => {
  if (detail.open) detail.close();
  document.querySelector('#booking-result').textContent = '';
  booking.showModal();
}));
document.querySelectorAll('dialog .close').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
const details = {
 blood: ['Whole-body checkup','The proposed panel covers 90+ blood parameters across metabolic, lipid, thyroid, hepatic, renal, blood count and vitamin categories. Reference ranges and flags are reviewed in clinical context.'],
 wes: ['Whole exome sequencing','WES examines protein-coding regions of DNA. Our proposed interpretation workflow summarizes relevant variants and limitations for specialist review. Findings may require confirmation.'],
 care: ['Specialist-led care','A genetic counselor explains inheritance and variant implications, a physician assesses clinical context, and a dietician discusses relevant nutrition guidance.']
};
document.querySelectorAll('[data-detail]').forEach(button => button.addEventListener('click', () => {
 const [title,copy] = details[button.dataset.detail];
 document.querySelector('#detail-title').textContent = title;
 document.querySelector('#detail-copy').textContent = copy;
 detail.showModal();
}));
form.addEventListener('submit', event => {
 event.preventDefault();
 const result = document.querySelector('#booking-result');
 try {
   const request = Object.fromEntries(new FormData(form));
   const saved = JSON.parse(localStorage.getItem('gwinDemoRequests') || '[]');
   saved.push({...request,createdAt:new Date().toISOString()});
   localStorage.setItem('gwinDemoRequests',JSON.stringify(saved));
   form.reset();
   result.textContent = 'Request saved on this device. No appointment has been confirmed.';
 } catch { result.textContent = 'Unable to save on this device. Please check browser storage settings.'; }
});
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
menu.addEventListener('click', () => {
 const open = nav.classList.toggle('open');
 menu.setAttribute('aria-expanded',String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
 nav.classList.remove('open'); menu.setAttribute('aria-expanded','false');
}));