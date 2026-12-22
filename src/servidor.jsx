// Transforma cada página de serviço em HTML pronto. Quem usa é o paginas-html.js, na hora de montar o site.
import React from "react";
import { renderToString } from "react-dom/server";
import PaginaServico from "./PaginaServico.jsx";

export const renderizar = (pagina) =>
  renderToString(<React.StrictMode><PaginaServico pagina={pagina} /></React.StrictMode>);
