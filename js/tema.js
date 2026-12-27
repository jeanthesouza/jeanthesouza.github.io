// Modo claro/escuro: aplica o tema salvo (ou o do aparelho) antes de desenhar a página
// e liga o botão #tema quando o HTML terminar de carregar.
(function () {
  var raiz = document.documentElement, tema;
  try { tema = localStorage.getItem('tema'); } catch (e) {}
  raiz.dataset.theme = tema || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  document.addEventListener('DOMContentLoaded', function () {
    var botao = document.getElementById('tema');
    function rotular() {
      var claro = raiz.dataset.theme === 'light';
      botao.textContent = claro ? '☾' : '☀';
      botao.setAttribute('aria-label', claro ? 'Ativar modo escuro' : 'Ativar modo claro');
    }
    botao.onclick = function () {
      raiz.dataset.theme = raiz.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('tema', raiz.dataset.theme); } catch (e) {}
      rotular();
    };
    rotular();
  });
})();
