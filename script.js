const menuBtn = document.createElement('div');
menuBtn.classList.add('hamburger');
menuBtn.innerHTML = '&#9776;';
document.querySelector('header .container').appendChild(menuBtn);

const nav = document.querySelector('header nav ul');
menuBtn.addEventListener('click',()=>{nav.classList.toggle('open');});

// FAQ Toggle
document.querySelectorAll('.faq-item h4').forEach(item=>{
  item.addEventListener('click',()=>{item.parentElement.classList.toggle('active');});
});

// Scroll Animations
const sections=document.querySelectorAll('section');
window.addEventListener('scroll',()=>{
  const triggerBottom=window.innerHeight*0.85;
  sections.forEach(section=>{
    const sectionTop=section.getBoundingClientRect().top;
    if(sectionTop<triggerBottom){section.classList.add('show');}
  });
});