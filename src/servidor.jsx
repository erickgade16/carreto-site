// Transforma cada página em HTML pronto; sem "pagina", é a inicial. Quem usa é o paginas-html.js, na hora de montar o site.
import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import PaginaServico from "./PaginaServico.jsx";

export const renderizar = (pagina) =>
  renderToString(<React.StrictMode>{pagina ? <PaginaServico pagina={pagina} /> : <App />}</React.StrictMode>);
