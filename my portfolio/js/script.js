document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('year').textContent=new Date().getFullYear();

  const themeBtn=document.getElementById('themeToggle');
  let dark=false;
  themeBtn.addEventListener('click',()=>{
    dark=!dark;
    document.documentElement.style.backgroundColor=dark?'#111827':'#ffffff';
    document.documentElement.style.color=dark?'#e6eef8':'#111827';
  });

  const form=document.getElementById('contactForm');
  const status=document.getElementById('formStatus');
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const data=new FormData(form);
    const name=data.get('name');
    const email=data.get('email');
    const message=data.get('message');
    const subject=encodeURIComponent(`Portfolio contact from ${name}`);
    const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const mailto=`mailto:ovars2009@gmail.com?subject=${subject}&body=${body}`;
    status.textContent='Opening your mail client...';
    window.location.href=mailto;
    setTimeout(()=>status.textContent='If your mail client didn’t open, email ovars2009@gmail.com directly.',1500);
  });
});
