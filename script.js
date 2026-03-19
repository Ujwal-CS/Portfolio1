document.addEventListener('DOMContentLoaded',()=>{
  const modal=document.getElementById('project-modal');
  const modalContent=document.getElementById('modal-content');
  const modalClose=document.getElementById('modal-close');
  const buttons=document.querySelectorAll('[data-project]');
  const navToggle=document.getElementById('nav-toggle');
  const navList=document.getElementById('nav-list');

  navToggle?.addEventListener('click',()=>navList.classList.toggle('show'));

  const projects={
    'smart-home':{
      title:'Smart Home Dashboard',
      body:`<p>Inclusive smart home dashboard focused on accessibility and real-time device interaction. Integrated with Arduino sensors and built with accessibility-first UI.</p>
            <ul>
              <li>Responsive web interface using HTML, CSS, and JavaScript</li>
              <li>Integrated lighting, temperature, and emergency controls</li>
              <li>Connected with Arduino components for real-time interaction</li>
              <li>Accessibility features: high contrast, large text, keyboard navigation</li>
            </ul>
            <p><strong>Tech:</strong> HTML, CSS, JavaScript, Arduino, UI/UX</p>`
    },
    'food-delivery':{
      title:'Food Delivery Website',
      body:`<p>Full-stack food delivery web app with responsive UI for browsing menus, placing orders, and mobile-friendly design.</p>
            <ul>
              <li>User-friendly UI for browsing restaurants and placing orders</li>
              <li>Responsive design for mobile and desktop compatibility</li>
              <li>Basic backend for order management (Node.js / Firebase)</li>
            </ul>
            <p><strong>Tech:</strong> HTML, CSS, JavaScript, Node.js / Firebase</p>`
    }
  };

  buttons.forEach(btn=>{
    btn.addEventListener('click',()=>{
      const id=btn.getAttribute('data-project');
      const p=projects[id];
      modalContent.innerHTML=`<h3>${p.title}</h3>${p.body}`;
      modal.setAttribute('aria-hidden','false');
    })
  });
  modalClose.addEventListener('click',()=>modal.setAttribute('aria-hidden','true'));
  modal.addEventListener('click',(e)=>{if(e.target===modal)modal.setAttribute('aria-hidden','true')});

  const copyEmail=document.getElementById('copy-email');
  copyEmail?.addEventListener('click',async()=>{
    const email='your.email@example.com';
    try{await navigator.clipboard.writeText(email);copyEmail.textContent='Copied!';setTimeout(()=>copyEmail.textContent=email,1800)}catch(e){alert('Copy failed — select and copy manually')}
  });
});
