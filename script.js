let pokeContainer = document.querySelector(".poke-container");
let campoBusca = document.querySelector("header input");
let dados = [];

async function iniciarBusca() {
    // se os dados não foram carregados, busca do json.
    if (dados.length == 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (erro) {
            console.log("Falha ao buscar dados", erro);
            return; // Interrompe se houver erro
        }
    }

    const termoBusca = campoBusca.value.toLowerCase();

    const dadosFiltrados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.tipo.some(t => t.toLowerCase().includes(termoBusca)) || // Verifica cada item no array de tipos
        dado.fraqueza.some(f => f.toLowerCase().includes(termoBusca)) || // Verifica cada item no array de fraquezas
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarPokedex(dadosFiltrados);
}

function renderizarPokedex(dados) {
    pokeContainer.innerHTML = ""; // limpa os cards existentes

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("poke");
        // Corrigido: Removidas as entidades HTML (&lt;, &gt;) para que o HTML seja renderizado corretamente.
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p><strong>Nº:</strong> ${dado.numero}</p>
            <p><strong>Tipo:</strong> ${dado.tipo.join(", ")}</p>
            <p><strong>Fraqueza:</strong> ${dado.fraqueza.join(", ")}</p>
            <p class="descricao">${dado.descricao}</p>
            <img src="${dado.gif}" alt="${dado.nome}">
        `;

        pokeContainer.appendChild(article);
    }
}
