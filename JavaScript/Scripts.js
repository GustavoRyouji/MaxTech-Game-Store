//O JavaScript (JS) é a linguagem que dá vida à web, permitindo criar interatividade, lógica, animações e redirecionamentos nas páginas.

//variáveis:
//let velocidade = 10; //let permite que o valor mude depois
//const linkDestino = "https://google.com"; //const é um valor fixo que não muda

//Funções:
//function mostrarAlerta() {
//  alert("Pronto para começar!");
//}

//Eventos:
//Exemplo: Quando clicarem em um botão, executa uma ação
//document.querySelector("#meuBotao").addEventListener("click", () => {
//    console.log("O botão foi clicado!");
//});

//selecionando as que queremos manipular:
const slides = document.querySelectorAll('.slide');
const bolinhas = document.querySelectorAll('.bolinha');
const existeCarrossel = slides.length > 0 && bolinhas.length > 0;
const btnAnterior = document.getElementById('btnAnterior');
const btnProximo = document.getElementById('btnProximo');

let indexAtual = 0;
let intervaloAuto;

//===========slides===========//

//Função principal para atualizar a tela:
function mudarSlide(novoIndex){
    //se o index passar do limite das fotos, faz o loop
    if (novoIndex >= slides.length){
            novoIndex = 0; //volta para a primeira
    }else if (novoIndex < 0){
        novoIndex = slides.length - 1; //vai para a última
    }

    //remove as classes ativas do slide e da bolinha atual
    slides[indexAtual].classList.remove('ativo');
    bolinhas[indexAtual].classList.remove('ativa');
    
    //atualiza o index para o novo valor
    indexAtual = novoIndex;

    //adiciona as classes ativas no novo slide e bolinha 
    slides[indexAtual].classList.add('ativo');
    bolinhas[indexAtual].classList.add('ativa');

        //move a fita de slides para o lado
    const containerSlides = document.querySelector('.carrossel-slides');
    containerSlides.style.transform = `translateX(${indexAtual * -100}%)`;
}

//Funções para os botões avançarem e voltarem
function proximoSlide() {
    if (!existeCarrossel) return;

    mudarSlide(indexAtual + 1);
    reiniciarTemporizador();
}

function slideAnterior() {
    if (!existeCarrossel) return;

    mudarSlide(indexAtual - 1);
    reiniciarTemporizador();
}

//Eventos de clique nas setas
btnProximo?.addEventListener('click', proximoSlide);
btnAnterior?.addEventListener('click', slideAnterior);

//Eventos de clique nas bolinhas inferiores
bolinhas.forEach((bolinha, index) => {
    bolinha.addEventListener('click', () => {
        mudarSlide(index);
        reiniciarTemporizador();
    });
});

//Controle do Tempo (3 segundos)
function iniciarTemporizador() {
    intervaloAuto = setInterval(proximoSlide, 3000); // 3000ms = 3s
}

function reiniciarTemporizador() {
    clearInterval(intervaloAuto); // Para o tempo atual
    if (existeCarrossel) {
        iniciarTemporizador();
}
}

//Inicializa o carrossel automático ao carregar a página
if (existeCarrossel) {
    iniciarTemporizador();
}


//=========filtros por plataforma e gênero=========//

//Aguarda o HTML carregar completamente
document.addEventListener("DOMContentLoaded", () => {
    //função para renderizar (desenhar) os cards filtrados nas telas
    function renderizarVitrine(listaFiltrada){
        const containerLista = document.querySelector(".vitrine .lista");   

        if (!containerLista) return; // Proteção caso o elemento não exista na página
        
        containerLista.innerHTML = ""; // Limpa a vitrine antiga
        if (listaFiltrada.length === 0) {
            containerLista.innerHTML = "<p style='padding: 20px;'>Nenhum jogo encontrado com os filtros aplicados.</p>";
            return;
        }

    //cria o HTML de cada card dinamicamente
    listaFiltrada.forEach (jogo => {
        const classeFoto = jogo.ajustarFoto ? "foto-ajustada" : "";
        const htmlPreco = jogo.precoAntigo && jogo.desconto
        ? `
            <span class="desconto">-${jogo.desconto}%</span>
            <p class="precoAntigo">${jogo.precoAntigo}</p>
            <p class="precoPromocional">${jogo.preco}</p>
        `
        : `<p>${jogo.preco}</p>`;

        const cardHTML = `
        <div class="card">
            <div class="capa"><img src="${jogo.imagem}" alt="${jogo.nome}" class="${classeFoto}"></div>
                <p>${jogo.nome}</p>
                ${" ",htmlPreco}
                <a href="produto.html?id=${jogo.id}">Ver Produto</a>
            </div>
        `;
        containerLista.innerHTML += cardHTML;
    });
    }
    
    //função que filtra os jogos com base nos textos de 'info' e 'descricao'
    function filtrarJogos() {

        const plataformasMarcadas = Array.from(document.querySelectorAll(".bloco-plataforma.ativo"))
                                         .map(bloco => bloco.getAttribute("data-plataforma"));

        const generosMarcados = Array.from(document.querySelectorAll(".filtro-genero:checked"))
                                     .map(checkbox => checkbox.value);

        const gotyMarcados = Array.from(document.querySelectorAll(".filtro-goty:checked"))
                          .map(checkbox => checkbox.value);

        const precoMinimo = Number(document.querySelector(".preco-minimo").value) || 0;
        const precoMaximo = Number(document.querySelector(".preco-maximo").value) || Infinity;

        const anoMinimo = Number(document.querySelector(".ano-minimo").value) || 0;
        const anoMaximo = Number(document.querySelector(".ano-maximo").value) || Infinity;

        const descontosMarcado = document.querySelector(".filtro-desconto").checked;

        const termoBusca = document.querySelector(".busca").value.toLowerCase().trim();
        
        if (plataformasMarcadas.length === 0 && generosMarcados.length === 0 && gotyMarcados.length === 0 && precoMinimo === 0 && precoMaximo === Infinity &&
        anoMinimo === 0 && anoMaximo === Infinity && !descontosMarcado && termoBusca === ''){
            renderizarVitrine(jogos);
            return;
        }


        const jogosFiltrados = jogos.filter(jogo => {
            const textoFichaTecnica = jogo.info ? jogo.info.toLowerCase() : "";
            
            const passouPlataforma = plataformasMarcadas.length === 0 || plataformasMarcadas.some(plat => 
                textoFichaTecnica.includes(plat.toLowerCase())
            );
            const passouGenero = generosMarcados.length === 0 || generosMarcados.some(gen =>
                jogo.generos.some(g => g.toLowerCase().includes(gen.toLowerCase()))
            );
            const passouGoty = gotyMarcados.length === 0 || gotyMarcados.some(opcao => {  //.some(): verifica se alguma das opções selecionadas corresponde ao jogo.
                if (opcao === "premiados"){
                    return jogo.goty === true;
                }else if (opcao === "nao-premiados"){
                    return jogo.goty === false;
                }
            });

            const precoJogo = converterPreco(jogo.preco);
            const passouPreco = precoJogo >= precoMinimo && precoJogo <= precoMaximo;

            const passouAno = jogo.ano >= anoMinimo && jogo.ano <= anoMaximo;

            const passouDesconto = !descontosMarcado || Boolean(jogo.desconto);

            const passouBusca = jogo.nome.toLowerCase().includes(termoBusca);
            
            return passouPlataforma && passouGenero && passouGoty && passouPreco && passouAno && passouDesconto && passouBusca;
        });
        
        renderizarVitrine(jogosFiltrados);
    }
    
    // OUVINTE DOS BLOCOS: Adiciona o evento de clique nos blocos de plataforma
    const blocosPlataforma = document.querySelectorAll(".bloco-plataforma");

    blocosPlataforma.forEach(bloco => {
    bloco.addEventListener("click", () => {
        //Verifica se o bloco clicado já estava ativo antes do clique
        const jaEstavaAtivo = bloco.classList.contains("ativo");

        //Limpa a classe 'ativo' de TODOS os blocos (garante que apenas um fique aceso)
        blocosPlataforma.forEach(b => b.classList.remove("ativo"));

        //Se ele NÃO estava ativo, agora ele liga. Se já estava ativo, ele continua desligado!
        if (!jaEstavaAtivo) {
            bloco.classList.add("ativo");
        }

        filtrarJogos();
    });
});
    const filtrosGenero = document.querySelectorAll(".filtro-genero");
    filtrosGenero.forEach(checkbox => {
        checkbox.addEventListener("change", filtrarJogos);
    });

    const filtrosGoty = document.querySelectorAll(".filtro-goty");

    filtrosGoty.forEach(checkbox => {
        checkbox.addEventListener("change", filtrarJogos);
    });

    const camposPreco = document.querySelectorAll(".preco-minimo, .preco-maximo");
    camposPreco.forEach(campo => {
        campo.addEventListener("input", filtrarJogos);
    });

    const campoAno = document.querySelectorAll(".ano-minimo, .ano-maximo");
    campoAno.forEach(campo => {
        campo.addEventListener("input", filtrarJogos);
    });

    const campoDesconto = document.querySelector(".filtro-desconto");
        campoDesconto?.addEventListener("change", filtrarJogos);

    const campoBusca = document.querySelector(".busca");
    // só filtra ao digitar se estiver na home (nas outras páginas não existe vitrine)
    if (campoBusca && document.querySelector(".vitrine")) {
        campoBusca.addEventListener("input", filtrarJogos);
    }



//=========ler gênero vindo de outra página==========//

const parametrosURL = new URLSearchParams(window.location.search);
const generoVindoDaURL = parametrosURL.get("genero");
const buscaVindaDaURL = parametrosURL.get("busca");
if (buscaVindaDaURL && campoBusca) {
    campoBusca.value = buscaVindaDaURL;
    filtrarJogos();
}

if (generoVindoDaURL){
    //busca o checkbox exata que tem o value igual ao gênero clicado
    const checkboxCorrespondente = document.querySelector(`.filtro-genero[value='${generoVindoDaURL}']`);
    
    if (checkboxCorrespondente){
        checkboxCorrespondente.checked = true;
        filtrarJogos();
    }
    if (typeof filtrarJogos === "function") {
        filtrarJogos();
    } else {
        // Caso a função esteja presa em outro escopo, simulamos o clique físico do usuário para disparar o evento 'change'
        checkboxCorrespondente.dispatchEvent(new Event('change', { bubbles: true }));
    }
}


const btnlimpar = document.getElementById("btnLimparFiltros");
if (btnlimpar){
    btnlimpar.addEventListener("click", () => {
        //encontra todas os filtros selecionados e desmarca um por um
        const checkboxesGenuinas = document.querySelectorAll(".filtros input[type='checkbox']");
        checkboxesGenuinas.forEach(checkbox => {
            checkbox.checked = false;
        });
        //Encontra os blocos de plataforma acesos e remove o destaque deles
        const blocosDePlataforma = document.querySelectorAll(".bloco-plataforma");
        blocosDePlataforma.forEach(bloco => {
            bloco.classList.remove("ativo")
        });
        
        const camposNumericos = document.querySelectorAll(".filtros input[type='number']");
        
        camposNumericos.forEach(campo => {
            campo.value = "";
        });
        filtrarJogos();
    });
}


const modalPagamento = document.querySelector("#modal-pagamento");
const abrirPagamento = document.querySelector("#abrir-pagamento");
const fecharModal = document.querySelector("#fechar-modal");

abrirPagamento?.addEventListener("click", () => {
    renderizarResumoPagamento();
    modalPagamento.style.display = "flex";
});

fecharModal?.addEventListener("click", () =>{
    modalPagamento.style.display = "none";
});

const resumoPedido = document.querySelector("#resumo-pedido");

function renderizarResumoPagamento(){
    resumoPedido.innerHTML = "";

    let total = 0;

    carrinho.forEach(itemCarrinho => {
        const jogo = window.jogos.find(
            jogo => jogo.id === itemCarrinho.id
        );

        

        if (!jogo) return;

        const preco = converterPreco(jogo.preco);
        const subtotal = preco * itemCarrinho.quantidade;

        total += subtotal;  

        const item = document.createElement("div");
        item.classList.add("item");

        item.innerHTML = `
            <div class="capa-resumo">
                <img src="${jogo.imagem}" alt="${jogo.nome}">
            </div>

            <div class="info-resumo">
                <h3>${jogo.nome}</h3>
                <p>Quantidade: ${itemCarrinho.quantidade}</p>
                <p>Subtotal: ${formatarPreco(subtotal)}</p>
            </div>
            `;

            resumoPedido.appendChild(item);
    });
    totalPagamento.textContent = formatarPreco(total);
}
const parametros = new URLSearchParams(window.location.search);

if (parametros.get("abrirPagamento") === "1") {
    renderizarResumoPagamento();
    modalPagamento.style.display = "flex";
}

atualizarIndicadorCarrinho();
});

const continuarPagamento = document.querySelector("#continuar-pagamento");
const camposPagamento = document.querySelector("#campos-pagamento");
const totalPagamento = document.querySelector("#total-pagamento");
const mensagemPagamento = document.querySelector("#mensagem-pagamento");
const etapaEscolha = document.querySelector("#etapa-escolha");

//identificar tipo de pagamento escolhido
continuarPagamento?.addEventListener("click", () => {

    const formaPagamento = document.querySelector(
        'input[name="pagamento"]:checked'
    );

    if (!formaPagamento) {
        mensagemPagamento.textContent = "Selecione uma forma de pagamento!";
        return;
    }

    mensagemPagamento.textContent = "";

    etapaEscolha.style.display = "none";
    camposPagamento.style.display = "block";

    switch (formaPagamento.value) {

        case "pix":
            camposPagamento.innerHTML = `
                <div class="dados-pix">
                    <h3>Pagamento via Pix</h3>

                    <p>Escaneie o QR Code para simular o pagamento.</p>

                    <div class="qrcode-pix">
                        QR CODE
                        <img src="assets/qrcode.png" alt="QR Code Pix">
                    </div>

                    <button type="button" class="botao" id="confirmar-pagamento">
                        Confirmar pagamento
                    </button>

                    <button type="button" class="botao" id="voltar-pagamento">Voltar</button>

                    <p>Ou utilize a chave Pix fictícia:</p>

                    <input type="text" value="maxtech@exemplo.com" readonly>
                </div>
            `;
            break;

            case "cartao":
            camposPagamento.innerHTML = `
                <div class="dados-cartao">
                    <h3>Pagamento com Cartão de Crédito</h3>

                    <label for="nome-cartao">Nome do titular</label>
                    <input type="text" id="nome-cartao" placeholder="Nome impresso no cartão">

                    <label for="numero-cartao">Número do cartão</label>
                    <input type="text" id="numero-cartao" placeholder="0000 0000 0000 0000" maxlength="19">

                    <div class="dados-cartao-linha">
                        <div>
                            <label for="validade-cartao">Validade</label>
                            <input type="text" id="validade-cartao" placeholder="MM/AA" maxlength="5">
                        </div>

                        <div>
                            <label for="cvv-cartao">CVV</label>
                            <input type="text" id="cvv-cartao" placeholder="000" maxlength="4">
                        </div>
                    </div>

                    <button type="button" class="botao" id="confirmar-pagamento">
                        Confirmar pagamento
                    </button>

                    <button type="button" class="botao" id="voltar-pagamento">
                        Voltar
                    </button>
                </div>`;
            break;

        case "boleto":
            camposPagamento.innerHTML = `
                <div class="dados-boleto">
                    <h3>Boleto bancário</h3>

                    <p>Valor: ${totalPagamento.textContent}</p>

                    <p>Vencimento: 17/11/2026</p>

                    <label>Linha digitável (fictícia)</label>
                    <input type="text" value="34191.79001 01043.510047 91020.150008 1 00000000000000" readonly>

                    <p>Este boleto é apenas uma demonstração acadêmica.</p>

                    <button type="button" class="botao" id="confirmar-pagamento">
                        Simular geração do boleto
                    </button>

                    <button type="button" class="botao" id="voltar-pagamento">
                        Voltar
                    </button>
                </div>`;
            break;
    }

    const voltarPagamento = document.querySelector("#voltar-pagamento");

    voltarPagamento?.addEventListener("click", () => {

        camposPagamento.style.display = "none";
        etapaEscolha.style.display = "block";

    });

    const confirmarPagamento = document.querySelector("#confirmar-pagamento");
    confirmarPagamento?.addEventListener("click", () =>{
        if (formaPagamento.value === "cartao"){
            const nome = document.querySelector("#nome-cartao").value.trim();
            const numero = document.querySelector("#numero-cartao").value.trim();
            const validade = document.querySelector("#validade-cartao").value.trim();
            const cvv = document.querySelector("#cvv-cartao").value.trim();

            if (!nome || !numero || !validade || !cvv){
                alert("Preencha todos os campos do cartão!")
                return;
            }
        }
        if (formaPagamento.value === "boleto"){
            alert("Boleto demonstrativo gerado! Nenhum pagamento real foi processado.");
        }else{
            alert("Pagamento simulado com sucesso!");
        }
        mostrarConfirmacao(formaPagamento.value);
    });

function mostrarConfirmacao(tipoPagamento) {
    if (tipoPagamento === "boleto") {
        camposPagamento.innerHTML = `
            <div class="confirmacao-compra">
                <h2>Boleto demonstrativo gerado!</h2>
                <p>Esta é uma simulação acadêmica.</p>
                <p>Nenhum boleto real foi emitido ou pagamento processado.</p>
            </div>`;
        return;
    }

    camposPagamento.innerHTML = `
        <div class="confirmacao-compra">
            <h2>✓ Simulação concluída!</h2>
            <p>Seu pedido foi confirmado na demonstração.</p>
            <p>Obrigado por comprar na MaxTech!</p>
        </div>`;
}

});
