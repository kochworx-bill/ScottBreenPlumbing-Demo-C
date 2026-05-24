window.toggleMenu = function(){document.getElementById('mobileMenu').classList.toggle('open')}
window.closeMenu = function(){document.getElementById('mobileMenu').classList.remove('open')}

// reveal on scroll
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){ if(entry.isIntersecting) entry.target.classList.add('in'); });
},{threshold:.1});
document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

// Smooth scroll for internal anchors
document.querySelectorAll('a[href^="#"]').forEach(function(a){
  a.addEventListener('click',function(e){
    var target = document.querySelector(this.getAttribute('href'));
    if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
  });
});

// Contact form handling: allow real backends (Netlify / Formspree) to submit.
document.addEventListener('DOMContentLoaded', function(){
  var form = document.getElementById('contactForm');
  if(!form) return;
  form.addEventListener('submit', function(e){
    var action = form.getAttribute('action') || '';
    var isNetlify = form.hasAttribute('data-netlify');
    // If site is wired to Netlify forms, let Netlify handle the POST
    if(isNetlify){ return; }
    // If action is set to a real Formspree endpoint (not the placeholder), allow browser submit
    if(action && !action.includes('yourFormId')){ return; }

    // Otherwise keep the demo behavior: validate and show success without redirect
    e.preventDefault();
    var p = document.getElementById('phone').value;
    if(!p || p.replace(/\D/g,'').length < 7){ alert('Please enter a valid phone number.'); return; }
    form.style.display = 'none';
    var s = document.getElementById('formSuccess');
    if(s) s.style.display = 'block';
  });
});
