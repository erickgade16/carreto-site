// As fotos ficam na pasta src/fotos. O nome do arquivo diz onde ela aparece:
// "topo" vai no topo do site; as outras usam o nome do ícone do serviço (veja data.js).
const arquivos = import.meta.glob("./fotos/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

// Descreva o que aparece em cada foto. Ex.: topo: "Caminhão baú branco da Rony Mudanças"
// "foco" é opcional e escolhe a parte que não pode ser cortada. Ex.: "50% 30%"
const detalhes = {
  topo: { alt: "Caminhão da Rony Mudanças" },
};

const fotos = {};
for (const [caminho, src] of Object.entries(arquivos)) {
  const nome = caminho.split("/").pop().replace(/\.\w+$/, "");
  fotos[nome] = { src, alt: "", ...detalhes[nome] };
}

export default fotos;
