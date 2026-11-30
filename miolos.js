(() => {
  const intervalo = 5000;
  const reduzirMovimento = matchMedia("(prefers-reduced-motion: reduce)");
  document.querySelectorAll("#grade-de-miolos .miolo-card").forEach(card => {
    const fotos = [...card.querySelectorAll(".miolo-card__quadro img")];
    const barra = card.querySelector(".miolo-card__progresso");
    const contador = card.querySelector(".miolo-card__contador");
    const grupo = card.querySelector(".miolo-card__indicadores");
    let atual = 0;
    let visivel = false;
    let animacao;
    const botoes = fotos.map((foto, i) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "miolo-card__indicador";
      botao.setAttribute("aria-label", foto.alt);
      botao.addEventListener("click", () => selecionar(i));
      grupo.append(botao);
      return botao;
    });
    function selecionar(i) {
      atual = i;
      fotos.forEach((foto, n) => {
        foto.hidden = n !== atual;
        botoes[n].setAttribute("aria-pressed", String(n === atual));
      });
      contador.textContent = (atual + 1) + " de " + fotos.length;
      iniciar();
    }
    function iniciar() {
      animacao?.cancel();
      barra.style.transform = "scaleX(0)";
      if (!visivel || document.hidden || reduzirMovimento.matches) return;
      animacao = barra.animate(
        [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
        { duration: intervalo, easing: "linear" }
      );
      animacao.onfinish = () => selecionar((atual + 1) % fotos.length);
    }
    selecionar(0);
    card.querySelector(".miolo-card__controles").hidden = false;
    new IntersectionObserver(([entrada]) => {
      visivel = entrada.intersectionRatio >= 0.25;
      iniciar();
    }, { threshold: [0, 0.25] }).observe(card);
    document.addEventListener("visibilitychange", iniciar);
    reduzirMovimento.addEventListener("change", iniciar);
  });
})();
