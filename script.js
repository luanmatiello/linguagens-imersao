let cardContainer = document.querySelector(".card-container");
let inputBusca = document.querySelector("#input-busca");
let botaoBusca = document.querySelector("#botao-busca");
let dados = [];

// --- Gestão de Eventos ---
// Adiciona listener para o clique no botão
botaoBusca.addEventListener("click", iniciarBusca);

// Adiciona listener para a tecla "Enter" no campo de busca
inputBusca.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        iniciarBusca();
    }
});

// --- Funções Principais ---
async function iniciarBusca() {
    // Se os dados ainda não foram carregados, busca do JSON.
    if (dados.length === 0) {
        let resposta =  await fetch("data.json");
        dados = await resposta.json();
    }

    // Pega o termo digitado pelo usuário e converte para minúsculas
    const termoBusca = inputBusca.value.trim().toLowerCase();

    // Se o campo de busca estiver vazio, não faz nada.
    if (!termoBusca) {
        return;
    }

    let dadosFiltrados = [];

    // 1. Tenta encontrar uma correspondência que COMEÇA com o termo buscado.
    const buscaPeloInicio = dados.filter(dado => dado.nome.toLowerCase().startsWith(termoBusca));

    if (buscaPeloInicio.length > 0) {
        // 2. Se encontrou, usa esse resultado.
        dadosFiltrados = buscaPeloInicio;
    } else {
        // 3. Se não, faz a busca ampla (que contém o termo) no nome, descrição e tags.
        dadosFiltrados = dados.filter(dado => 
            dado.nome.toLowerCase().includes(termoBusca) ||
            dado.descricao.toLowerCase().includes(termoBusca) ||
            (dado.tags && dado.tags.some(tag => tag.toLowerCase().includes(termoBusca)))
        );
    }

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar os novos

    // Se, após todos os filtros, nenhum dado for encontrado, exibe a mensagem.
    if (dados.length === 0) {
        cardContainer.innerHTML = `<div class="estado-inicial"><p>Nenhum resultado encontrado para sua busca.</p></div>`;
        return; // Encerra a função para não continuar
    }

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.descricao}</p>
        <p>Ano: ${dado.ano}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }

}
