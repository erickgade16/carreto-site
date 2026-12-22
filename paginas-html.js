// Põe o texto pronto no HTML da página inicial e cria um arquivo para cada página de src/paginas.js,
// com título, descrição e texto próprios.
// São arquivos comuns (ex.: dist/frete-urgente/index.html), que abrem em qualquer hospedagem.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { build } from "vite";
import { config } from "./src/config.js";
import { paginas } from "./src/paginas.js";

const escapar = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const RAIZ = '<div id="root"></div>';

function trocar(modelo, trocas) {
  return trocas.reduce((html, [de, para]) => {
    const novo = html.replace(de, () => para);
    if (novo === html) throw new Error(`Não achei ${de} no index.html para criar as páginas`);
    return novo;
  }, modelo);
}

// Sem "pagina" é a inicial: título e descrição já estão no index.html, só falta o texto.
function montar(modelo, pagina, conteudo) {
  if (!pagina) return trocar(modelo, [[RAIZ, `<div id="root">${conteudo}</div>`]]);
  const titulo = escapar(pagina.tituloGoogle);
  const descricao = escapar(pagina.descricaoGoogle);
  const dados = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pagina.titulo,
    serviceType: pagina.servico,
    description: pagina.descricaoGoogle,
    areaServed: "Grande São Paulo",
    provider: {
      "@type": "MovingCompany",
      name: config.nome,
      telephone: "+55 11 94158-7744",
    },
  };
  return trocar(modelo, [
    [/<title>[\s\S]*?<\/title>/, `<title>${titulo}</title>`],
    [/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${descricao}" />`],
    [/<meta\s+property="og:title"[\s\S]*?\/>/, `<meta property="og:title" content="${titulo}" />`],
    [/<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${descricao}" />`],
    [
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${JSON.stringify(dados).replace(/</g, "\\u003c")}</script>`,
    ],
    [RAIZ, `<div id="root" data-pagina="${pagina.endereco}">${conteudo}</div>`],
  ]);
}

export default function paginasHtml() {
  let opcoes;
  return {
    name: "paginas-html",
    configResolved(c) {
      opcoes = c;
    },

    // npm run dev
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const endereco = req.url.split("?")[0].replace(/^\/|\/$/g, "");
        const pagina = paginas.find((p) => p.endereco === endereco);
        if (!pagina && endereco && endereco !== "index.html") return next();
        try {
          const modelo = await readFile(join(opcoes.root, "index.html"), "utf8");
          const html = await server.transformIndexHtml(req.url, modelo);
          const { renderizar } = await server.ssrLoadModule("/src/servidor.jsx");
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(montar(html, pagina, renderizar(pagina)));
        } catch (erro) {
          next(erro);
        }
      });
    },

    // npm run build
    async writeBundle({ dir }) {
      const temporaria = join(opcoes.root, "node_modules", ".paginas-html");
      await build({
        root: opcoes.root,
        configFile: false,
        logLevel: "warn",
        plugins: [react()],
        build: { ssr: "src/servidor.jsx", outDir: temporaria, emptyOutDir: true, copyPublicDir: false },
      });
      const { renderizar } = await import(pathToFileURL(join(temporaria, "servidor.js")).href);
      const modelo = await readFile(join(dir, "index.html"), "utf8");
      await writeFile(join(dir, "index.html"), montar(modelo, null, renderizar()));
      for (const pagina of paginas) {
        await mkdir(join(dir, pagina.endereco), { recursive: true });
        await writeFile(join(dir, pagina.endereco, "index.html"), montar(modelo, pagina, renderizar(pagina)));
      }
      await rm(temporaria, { recursive: true, force: true });
    },
  };
}
