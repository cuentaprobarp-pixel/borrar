// Botánico — Navegación de categorías

(function () {
  const buttons = document.querySelectorAll('.cat-btn');
  const sections = document.querySelectorAll('.menu-section');
  const nav = document.getElementById('catNav');

  function activate(cat) {
    buttons.forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
    sections.forEach(s => s.classList.toggle('active', s.id === cat));

    // scroll nav button into view
    const activeBtn = nav.querySelector('.cat-btn.active');
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }

    // scroll page to just below nav
    const navH = nav.offsetHeight;
    window.scrollTo({ top: nav.offsetTop - 1, behavior: 'smooth' });
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => activate(btn.dataset.cat));
  });
})();
