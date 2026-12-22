// Os links do menu continuam sendo #servicos, #faq etc., mas o # não fica no endereço do navegador.
const semHash = () => location.pathname + location.search;

function irPara(id, opcoes) {
  const secao = document.getElementById(id);
  if (!secao) return false;
  secao.scrollIntoView(opcoes);
  // Quem usa teclado ou leitor de tela continua a partir da seção, não do menu.
  secao.tabIndex = -1;
  secao.focus({ preventScroll: true });
  return true;
}

// Quem chega por um link como /#faq (vindo de uma página de serviço) vai direto à seção.
export function abrirNaSecao() {
  if (!location.hash) return;
  irPara(location.hash.slice(1), { behavior: "instant" });
  history.replaceState(history.state, "", semHash());
}

export function ligarRolagem() {
  window.addEventListener("hashchange", abrirNaSecao); // alguém digitou ou colou o endereço com #
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest?.("a[href]");
    if (!link || link.target === "_blank") return;
    const destino = new URL(link.href);
    if (destino.origin !== location.origin || destino.pathname !== location.pathname) return;
    // Sem # é a própria página (a logo, por exemplo): volta ao topo.
    if (!irPara(destino.hash.slice(1) || "topo")) return;
    e.preventDefault();
    // Guarda um passo no histórico, para o botão voltar retornar ao ponto anterior.
    history.pushState(null, "", semHash());
  });
}
