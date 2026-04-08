const tropasClash = [
    {
        image: "./img/archers_common.png",
        nome: "Arqueiras",
        raridade: "Comum",
        cor: "#AF17DB",
        elixir: 3,
        vida: 304,
        alvo: "Aéreo e Terrestre",
        velocidade: "Média"
    },
    {
        image: "./img/baby_dragon_epic.png",
        nome: "Bebe Dragao",
        raridade: "Épico",
        cor: "#AF17DB",
        elixir: 4,
        vida: 1152,
        alvo: "Aéreo e Terrestre",
        velocidade: "Rápida"
    },
    {
        image: "./img/balloon_epic.png",
        nome: "Balão",
        raridade: "Epico",
        elixir: 5,
        vida: 1680,
        alvo: "Construções",
        velocidade: "Média"
    },
    {
        image: "./img/bomber_common.png",
        nome: "Quebra Muros",
        raridade: "Raro",
        elixir: 2,
        vida: 325,
        alvo: "Construções (Muros)",
        velocidade: "Muito Rápida"
    },
    {
        image: "./img/giant_rare.png",
        nome: "Gigante",
        raridade: "Raro",
        elixir: 5,
        vida: 4091,
        alvo: "Construções",
        velocidade: "Lenta"
    },
    {
        image: "./img/goblins_common.png",
        nome: "Goblins",
        raridade: "Comum",
        elixir: 2,
        vida: 202,
        alvo: "Terrestre (Recursos)",
        velocidade: "Muito Rápida"
    },
    {
        image: "./img/hog_rider_rare.png",
        nome: "Corredor",
        raridade: "Raro",
        elixir: 4,
        vida: 1696,
        alvo: "Construções",
        velocidade: "Muito Rápida"
    },
    {
        image: "./img/knight_common.png",
        nome: "Cavaleiro",
        raridade: "Comum",
        elixir: 3,
        vida: 1666,
        alvo: "Terrestre",
        velocidade: "Média"
    },
    {
        image: "./img/mega_knight_legendary.png",
        nome: "Mega Cavaleiro",
        raridade: "Lendário",
        elixir: 7,
        vida: 3993,
        alvo: "Terrestre",
        velocidade: "Média"
    },
    {
        image: "./img/miner_legendary.png",
        nome: "Mineiro",
        raridade: "Lendário",
        elixir: 3,
        vida: 1210,
        alvo: "Terrestre (Qualquer lugar)",
        velocidade: "Rápida"
    },
    {
        image: "./img/musketeer_rare.png",
        nome: "Mosqueteira",
        raridade: "Raro",
        elixir: 4,
        vida: 720,
        alvo: "Aéreo e Terrestre",
        velocidade: "Média"
    },
    {
        image: "./img/pekka_epic.png",
        nome: "Pekka",
        raridade: "Épico",
        elixir: 7,
        vida: 3760,
        alvo: "Terrestre",
        velocidade: "Lenta"
    },
    {
        image: "./img/prince_epic.png",
        nome: "Principe",
        raridade: "Épico",
        elixir: 5,
        vida: 1920,
        alvo: "Terrestre",
        velocidade: "Média (Rápida ao carregar)"
    },
    {
        image: "./img/princess_legendary.png",
        nome: "Princesa",
        raridade: "Lendário",
        elixir: 3,
        vida: 216,
        alvo: "Aéreo e Terrestre",
        velocidade: "Média"
    },
    {
        image: "./img/skeletons_common.png",
        nome: "Esqueletos",
        raridade: "Comum",
        elixir: 1,
        vida: 81,
        alvo: "Terrestre",
        velocidade: "Rápida"
    },
    {
        image: "./img/sparky_legendary.png",
        nome: "Sparky",
        raridade: "Lendário",
        elixir: 6,
        vida: 1440,
        alvo: "Terrestre",
        velocidade: "Lenta"
    },
    {
        image: "./img/valkyrie_rare.png",
        nome: "Valquiria",
        raridade: "Raro",
        elixir: 4,
        vida: 1908,
        alvo: "Terrestre (Dano em área)",
        velocidade: "Média"
    },
    {
        image: "./img/witch_epic.png",
        nome: "Bruxa",
        raridade: "Épico",
        elixir: 5,
        vida: 838,
        alvo: "Aéreo e Terrestre",
        velocidade: "Média"
    },
    {
        image: "./img/wizard_rare.png",
        nome: "Mago",
        raridade: "Raro",
        elixir: 5,
        vida: 710,
        alvo: "Aéreo e Terrestre",
        velocidade: "Média"
    }
]


function mostraTropa() {
    const nameTag = document.querySelector('#name-tag').value.toLowerCase().trim()
    const resultado = document.querySelector('.resultado')

    resultado.innerHTML = ""


    tropasClash.forEach(elemento => {
        if (elemento.nome.toLowerCase() === nameTag) {
            resultado.innerHTML = `
                <div class="caixa-container">
                    <div class="caixa-info">
                        <img src="${elemento.image}" alt="${elemento.nome}">
                        <h2 class="nome">Tropa: <span>${elemento.nome}</span></h2>
                        <h3 class="raridade">Raridade: <span">${elemento.raridade}</span></h3 >
                        <p class="elixir">Elixir: ${elemento.elixir}</p>
                        <p class="vida">Vida: ${elemento.vida}</p>
                        <p class="alvo">Alvo: ${elemento.alvo}</p>
                        <p class="velocidade">Velocidade: ${elemento.velocidade}</p>
                    </div >
                </div >

            `
        }



    })



}


