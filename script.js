const form = document.getElementById('enquiryForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  // Demo behavior: replace this with your email/form backend before publishing.
  status.textContent = `Thanks, ${data.name}. Your enquiry has been prepared successfully.`;
  status.style.color = '#176b45';
  form.reset();
});
document.querySelector('.menu').addEventListener('click', () => {
  const nav = document.querySelector('.nav nav');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  nav.style.flexDirection = 'column';
  nav.style.position = 'absolute';
  nav.style.right = '7%';
  nav.style.top = '68px';
  nav.style.background = '#fff';
  nav.style.padding = '18px';
  nav.style.borderRadius = '10px';
  nav.style.boxShadow = '0 10px 30px #0002';
});
