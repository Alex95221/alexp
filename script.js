// Interações simples do site
document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle && navToggle.addEventListener('click', ()=>{
    if(nav.style.display === 'block') nav.style.display = '';
    else nav.style.display = 'block';
  });

  // Smooth scroll for anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href.startsWith('#')){
        const target = document.querySelector(href);
        if(target){ e.preventDefault(); target.scrollIntoView({behavior: 'smooth'}); }
      }
    });
  });

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', async (e)=>{
      const action = form.getAttribute('action') || '';

      // If Formspree is configured and not the placeholder, send via fetch
      if (action.includes('formspree.io') && !action.includes('PLACEHOLDER')) {
        e.preventDefault();
        const data = new FormData(form);
        try{
          const res = await fetch(action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } });
          if (res.ok) {
            alert('Obrigado! Sua mensagem foi enviada. Entraremos em contato em breve.');
            form.reset();
          } else {
            alert('Erro ao enviar. Tente novamente ou ligue para (93) 99123-4567.');
          }
        }catch(err){
          alert('Erro de rede. Tente novamente mais tarde.');
        }
        return;
      }

      // If using Netlify Forms, allow normal submission (the page will reload/send)
      if (form.dataset.netlify === 'true') {
        // Show a quick message (Netlify will still process the submission)
        setTimeout(()=>{ alert('Obrigado! Sua mensagem foi enviada.'); }, 500);
        return;
      }

      // Fallback behavior (no backend configured)
      e.preventDefault();
      const name = form.elements['name'] ? form.elements['name'].value : '';
      alert('Obrigado, '+name+'! Sua mensagem foi recebida. Entraremos em contato em breve.');
      form.reset();
    });
  }
});