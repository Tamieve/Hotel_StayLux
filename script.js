
/* =====================================
   STAYLUX - JAVASCRIPT PRINCIPAL
===================================== */

// BANCO DE DADOS DEMONSTRATIVO DE HOTÉIS

const hoteis = [
    {
        id: 1,
        nome: "Grand Palace Resort",
        cidade: "Maceió, AL",
        categoria: "Resort 5 estrelas",
        preco: 750,
        avaliacao: 4.9,
        imagem: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg",
        descricao: "Resort de luxo com piscina e vista para o mar."
    },
    {
        id: 2,
        nome: "Ocean Blue Hotel",
        cidade: "João Pessoa, PB",
        categoria: "Hotel 5 estrelas",
        preco: 520,
        avaliacao: 4.8,
        imagem: "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg",
        descricao: "Conforto e tranquilidade perto da praia."
    },
    {
        id: 3,
        nome: "Paradise Island",
        cidade: "Angra dos Reis, RJ",
        categoria: "Resort exclusivo",
        preco: 980,
        avaliacao: 5.0,
        imagem: "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg",
        descricao: "Uma experiência exclusiva em meio à natureza."
    },
    {
        id: 4,
        nome: "Royal Manhattan",
        cidade: "New York, EUA",
        categoria: "Hotel 5 estrelas",
        preco: 1200,
        avaliacao: 4.9,
        imagem: "https://images.pexels.com/photos/24645264/pexels-photo-24645264/free-photo-of-aerial-photography-of-the-new-yorker-hotel.jpeg?auto=compress&dpr=1&h=750&w=1260",
        descricao: "Hospedagem sofisticada no coração de Nova York."
    },
    {
        id: 5,
        nome: "Scottish Castle Hotel",
        cidade: "Edimburgo, Escócia",
        categoria: "Hotel boutique",
        preco: 850,
        avaliacao: 4.8,
        imagem: "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg",
        descricao: "Charme histórico e conforto europeu."
    },
    {
        id: 6,
        nome: "Mountain Paradise",
        cidade: "Andorra",
        categoria: "Resort de montanha",
        preco: 690,
        avaliacao: 4.7,
        imagem: "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg",
        descricao: "Uma estadia especial entre as montanhas."
    }
];


// FORMATAÇÃO DE PREÇOS

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// EXIBIR HOTÉIS NA TELA

function mostrarHoteis(lista = hoteis) {

    const container = document.getElementById("hotel-list");

    if (!container) return;

    if (lista.length === 0) {
        container.innerHTML = `
            <p class="empty-message">
                Nenhuma hospedagem encontrada.
                Tente pesquisar outro destino.
            </p>
        `;
        return;
    }

    container.innerHTML = lista.map(hotel => `
        <article class="hotel-card">

            <img
                src="${hotel.imagem}"
                alt="${hotel.nome}"
                loading="lazy"
            >

            <div class="hotel-info">

                <p class="hotel-location">
                    📍 ${hotel.cidade}
                </p>

                <h3>${hotel.nome}</h3>

                <p>${hotel.categoria}</p>

                <div class="hotel-rating">
                    ★★★★★
                    <span>${hotel.avaliacao} / 5</span>
                </div>

                <p class="hotel-price">
                    ${formatarPreco(hotel.preco)}
                    <span>/ diária</span>
                </p>

                <button
                    class="hotel-btn"
                    onclick="verHotel(${hotel.id})"
                >
                    Ver hospedagem →
                </button>

            </div>
        </article>
    `).join("");
}


// PESQUISAR HOSPEDAGENS

function pesquisarHoteis() {

    const campos = document.querySelectorAll(".search-field");

    const destino = campos[0]?.querySelector("input")
        ?.value.trim().toLowerCase() || "";

    const checkin = campos[1]?.querySelector("input")?.value || "";
    const checkout = campos[2]?.querySelector("input")?.value || "";

    const resultados = hoteis.filter(hotel => {
        return (
            hotel.cidade.toLowerCase().includes(destino) ||
            hotel.nome.toLowerCase().includes(destino)
        );
    });

    if (checkin && checkout && checkout <= checkin) {
        alert("A data de check-out precisa ser posterior ao check-in.");
        return;
    }

    mostrarHoteis(resultados);

    document.getElementById("hoteis").scrollIntoView({
        behavior: "smooth"
    });

    if (resultados.length > 0) {
        alert(`${resultados.length} hospedagem(ns) encontrada(s)!`);
    } else {
        alert("Não encontramos hospedagens para esse destino.");
    }
}


// DETALHES DA HOSPEDAGEM

function verHotel(id) {

    const hotel = hoteis.find(item => item.id === id);

    if (!hotel) return;

    alert(`
STAYLUX - DETALHES DA HOSPEDAGEM

${hotel.nome}

Localização: ${hotel.cidade}

Categoria: ${hotel.categoria}

Avaliação: ${hotel.avaliacao} estrelas

Diária: ${formatarPreco(hotel.preco)}

${hotel.descricao}

Em breve você poderá realizar sua reserva!
    `);
}


// BOTÕES DAS OFERTAS ESPECIAIS

function verOferta(nomeHotel) {

    alert(`
STAYLUX - OFERTA ESPECIAL

Você selecionou:

${nomeHotel}

Prepare-se para viver uma experiência inesquecível!

Sistema demonstrativo de reservas.
    `);
}


// CONFIGURAÇÃO DOS CAMPOS DE DATA

function configurarDatas() {

    const campos = document.querySelectorAll(
        ".search-field input[type='date']"
    );

    if (campos.length < 2) return;

    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    const dataAtual = `${ano}-${mes}-${dia}`;

    campos[0].min = dataAtual;
    campos[1].min = dataAtual;

    campos[0].addEventListener("change", () => {

        campos[1].min = campos[0].value;

        if (
            campos[1].value &&
            campos[1].value <= campos[0].value
        ) {
            campos[1].value = "";
        }
    });
}


// BOTÃO DE PESQUISA

function configurarPesquisa() {

    const botao = document.querySelector(".search-btn");

    if (!botao) return;

    botao.addEventListener("click", pesquisarHoteis);
}


// INICIALIZAÇÃO DO SITE

document.addEventListener("DOMContentLoaded", () => {

    mostrarHoteis();

    configurarDatas();

    configurarPesquisa();

    console.log("StayLux iniciado com sucesso!");
});


/* =================================
   HOSPEDAGENS MAIS RESERVADAS
================================= */

function verHotelPopular(nomeHotel) {

    const hotel = hoteis.find(item =>
        item.nome === nomeHotel
    );

    if (hotel) {
        verHotel(hotel.id);
        return;
    }

    alert(
        "Você selecionou: " + nomeHotel +
        "\n\nEsta hospedagem estará disponível para reservas em breve!"
    );
}


/* =================================
   NEWSLETTER - STAYLUX
================================= */

function configurarNewsletter() {
    const formulario = document.getElementById("newsletter-form");
    const campoEmail = document.getElementById("newsletter-email");
    const mensagem = document.getElementById("newsletter-message");

    if (!formulario || !campoEmail || !mensagem) return;

    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = campoEmail.value.trim().toLowerCase();

        // Validar e-mail
        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailValido.test(email)) {
            mensagem.textContent = "Por favor, digite um e-mail válido.";
            mensagem.style.color = "#ffb4b4";
            return;
        }

        // Recuperar inscritos salvos
        let inscritos = JSON.parse(
            localStorage.getItem("staylux_newsletter")
        ) || [];

        // Verificar cadastro duplicado
        if (inscritos.includes(email)) {
            mensagem.textContent = "Este e-mail já está cadastrado!";
            mensagem.style.color = "#ffb4b4";
            return;
        }

        // Salvar novo inscrito
        inscritos.push(email);

        localStorage.setItem(
            "staylux_newsletter",
            JSON.stringify(inscritos)
        );

        // Mensagem de sucesso
        mensagem.textContent = "Cadastro realizado com sucesso! Bem-vindo ao StayLux!";
        mensagem.style.color = "#f0d28e";

        formulario.reset();
    });
}

// Inicializar newsletter
document.addEventListener("DOMContentLoaded", function() {
    configurarNewsletter();
});
