const navLinks = document.querySelectorAll('.nav-link, [data-page]');
  const pages = document.querySelectorAll('.page');
  const navMenu = document.getElementById('navMenu');
  const navToggle = document.getElementById('navToggle');

  function goTo(pageId){
    pages.forEach(p => p.classList.toggle('active', p.id === 'page-' + pageId));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.page === pageId));
    navMenu.classList.remove('open');
    window.scrollTo({top:0, behavior:'smooth'});
  }

  navLinks.forEach(el => {
    el.addEventListener('click', () => {
      const target = el.dataset.page;
      if(target) goTo(target);
    });
  });

  navToggle.addEventListener('click', () => navMenu.classList.toggle('open'));
