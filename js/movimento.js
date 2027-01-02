// Entrada dos blocos ao rolar, menu da seção atual e brilho nos cartões.
document.addEventListener('DOMContentLoaded', function () {
  var raiz = document.documentElement, topo = document.querySelector('header');

  if ('IntersectionObserver' in window) {
    // cada grupo entra um item depois do outro
    var grupos = [['.profile > div:first-child > *', 0.09], ['.foto', 0], ['h2, .sub, h3', 0.08],
      ['.grid .card', 0.09], ['ol li', 0.35], ['.path li', 0.1], ['.contact .btn', 0.09]];
    var ver = new IntersectionObserver(function (itens) {
      itens.forEach(function (item) {
        if (item.isIntersecting) { item.target.classList.add('visto'); ver.unobserve(item.target); }
      });
    }, { threshold: 0.15 });
    grupos.forEach(function (grupo) {
      document.querySelectorAll(grupo[0]).forEach(function (el) {
        var posicao = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.style.setProperty('--atraso', (posicao * grupo[1]).toFixed(2) + 's');
      
        el.classList.add('surge');
        ver.observe(el);
      });
    });
    raiz.classList.add('anima');

  }

  function rolagem() {
    var total = raiz.scrollHeight - innerHeight;
    topo.classList.toggle('rolou', scrollY > 8);
    // destaca no menu a seção que está na tela; no fim da página vale a última
    var atual = null;
    document.querySelectorAll('section[id]').forEach(function (s) {
      if (s.getBoundingClientRect().top < innerHeight * 0.45) atual = s.id;
    });
    if (total > 0 && scrollY >= total - 4) atual = 'contato';
    document.querySelectorAll('nav a').forEach(function (a) {
      a.classList.toggle('atual', a.hash === '#' + (atual === 'como' ? 'servicos' : atual));
    });
  }
  addEventListener('scroll', rolagem, { passive: true });
  rolagem();

  document.querySelectorAll('.card').forEach(function (cartao) {
    cartao.addEventListener('pointermove', function (e) {
      var r = cartao.getBoundingClientRect();
      cartao.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      cartao.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
});
