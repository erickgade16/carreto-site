import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import PaginaServico from "./PaginaServico.jsx";
import { paginas } from "./paginas.js";
import { abrirNaSecao, ligarRolagem } from "./rolagem.js";
import "./styles.css";

const raiz = document.getElementById("root");
const pagina = paginas.find((p) => p.endereco === raiz.dataset.pagina);

ligarRolagem();

if (pagina) {
  // O texto já veio no HTML; aqui só ligamos o menu, o formulário e as dúvidas.
  hydrateRoot(raiz, <React.StrictMode><PaginaServico pagina={pagina} /></React.StrictMode>);
  abrirNaSecao();
} else {
  createRoot(raiz).render(<React.StrictMode><App /></React.StrictMode>);
}
