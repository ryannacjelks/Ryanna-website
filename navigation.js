/* Shared mobile navigation; native dialog supplies focus trapping and Escape. */
const menuToggle=document.querySelector('.menu-toggle');
const mobileMenu=document.querySelector('#mobile-navigation');
if(menuToggle&&mobileMenu){
 const closeMenu=()=>mobileMenu.close();
 document.body.classList.add('mobile-nav-ready');
 menuToggle.hidden=false;
 menuToggle.addEventListener('click',()=>{mobileMenu.showModal();menuToggle.setAttribute('aria-expanded','true')});
 mobileMenu.querySelector('.menu-close').addEventListener('click',closeMenu);
 mobileMenu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
 mobileMenu.addEventListener('close',()=>{menuToggle.setAttribute('aria-expanded','false');menuToggle.focus({preventScroll:true})});
 matchMedia('(max-width:760px)').addEventListener('change',event=>{if(!event.matches&&mobileMenu.open)closeMenu()});
}
