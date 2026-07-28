//=========================================
// ARRAY DE OBJETOS DE PRODUTOS
//=========================================

const produtos = [
  {
    id: 1,
    nome: 'Monitor Gamer 25"',
    categoria: "PERIFÉRICOS",
    desconto: "-12%",
    descricao:
      'Monitor Gamer Husky Boreal 25", FHD, 200Hz, 1ms, IPS, Adaptive Sync, DisplayPort e HDMI, HDR',
    avaliacao: "4.9",
    valorAntigo: 799,
    valorAtual: 439,
    foto: "assets/imagens/monitor.webp",
  },
  {
    id: 2,
    nome: "Mouse Logitech",
    categoria: "PERIFÉRICOS",
    desconto: "-12%",
    descricao:
      'Monitor Gamer Husky Boreal 25", FHD, 200Hz, 1ms, IPS, Adaptive Sync, DisplayPort e HDMI, HDR',
    avaliacao: "4.9",
    valorAntigo: 799,
    valorAtual: 439,
    foto: "assets/imagens/monitor.webp",
  },
  {
    id: 3,
    nome: "Teclado Mecânico RedDragon",
    categoria: "PERIFÉRICOS",
    desconto: "-12%",
    descricao:
      'Monitor Gamer Husky Boreal 25", FHD, 200Hz, 1ms, IPS, Adaptive Sync, DisplayPort e HDMI, HDR',
    avaliacao: "4.9",
    valorAntigo: 799,
    valorAtual: 439,
    foto: "assets/imagens/monitor.webp",
  },
  {
    id: 4,
    nome: "Placas de Vídeo RTX 4060 ",
    categoria: "HARDWARE",
    desconto: "-12%",
    descricao:
      'Monitor Gamer Husky Boreal 25", FHD, 200Hz, 1ms, IPS, Adaptive Sync, DisplayPort e HDMI, HDR',
    avaliacao: "4.9",
    valorAntigo: 799,
    valorAtual: 439,
    foto: "assets/imagens/monitor.webp",
  },
  {
    id: 5,
    nome: "Processador Intel Core I9",
    categoria: "HARDWARE",
    desconto: "-12%",
    descricao:
      'Monitor Gamer Husky Boreal 25", FHD, 200Hz, 1ms, IPS, Adaptive Sync, DisplayPort e HDMI, HDR',
    avaliacao: "4.9",
    valorAntigo: 799,
    valorAtual: 439,
    foto: "assets/imagens/monitor.webp",
  },
  {
    id: 6,
    nome: "Processador Ryzen 7 5700x",
    categoria: "HARDWARE",
    desconto: "-12%",
    descricao:
      'Monitor Gamer Husky Boreal 25", FHD, 200Hz, 1ms, IPS, Adaptive Sync, DisplayPort e HDMI, HDR',
    avaliacao: "4.9",
    valorAntigo: 799,
    valorAtual: 439,
    foto: "assets/imagens/monitor.webp",
  },
  {
    id: 7,
    nome: "Memoria Ram DDR5 Kingston",
    categoria: "HARDWARE",
    desconto: "-12%",
    descricao:
      'Monitor Gamer Husky Boreal 25", FHD, 200Hz, 1ms, IPS, Adaptive Sync, DisplayPort e HDMI, HDR',
    avaliacao: "4.9",
    valorAntigo: 799,
    valorAtual: 439,
    foto: "assets/imagens/monitor.webp",
  },
  {
    id: 8,
    nome: "SSD Sandisk Plus NVMe M.2 2280",
    categoria: "PERIFÉRICOS",
    desconto: "-12%",
    descricao:
      'Monitor Gamer Husky Boreal 25", FHD, 200Hz, 1ms, IPS, Adaptive Sync, DisplayPort e HDMI, HDR',
    avaliacao: "4.9",
    valorAntigo: 799,
    valorAtual: 439,
    foto: "assets/imagens/monitor.webp",
  },
];

//=========================================
// CAPTURAR ELEMENTOS
//=========================================

// elementos do Menu e Menu Hamburguer
const btnHamburguer = document.getElementById("hamburguer");
const menu = document.getElementById("nav-links");

//capturar o carrinho
const carrinho = document.getElementById("carrinho");

//pegar total dos produtos para aparecer no contador
const totalProdutos = document.getElementById("total-produtos");

//pegar a div que vai aparecer a lista de produtos
const listaProdutos = document.getElementById("lista-produtos");

//pegar a div que vai aparecer a lista do carrinho
const listaProdutosCarrinho = document.getElementById("lista-produtos-carrinho");

//pegar valor todal do carrinho
const valorTotalCarrinho = document.getElementById('total-carrinho')




// Notificação
const mostrarNotificacao = document.getElementById("notificacao");
const mensagemNotificacao = document.getElementById("mensagem-notificacao");
const tituloNotificacaoCarrinho = document.getElementById(
  "titulo-mensagem-carrinho",
);
const iconeNotificacao = document.querySelector(".notificacao-icone");

//Capturar botão de pesquisa
const btnBuscar = document.getElementById("btnBuscar");
const inputBuscar = document.getElementById("input-buscar");

//capturar Modal
const btnCarrinho = document.getElementById("btnCarrinho");
const modalCarrinho = document.getElementById("modalCarrinho");
const fecharModal = document.getElementById("fecharModal");

//contador carrinho
const contadorCarrinho = document.getElementById("quantidade-carrinho");


//=========================================
// FORMATAR VALOR BRL
//=========================================
function formatarValor(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

//=========================================
//CONTROLE DO CARRINHO //

const produtosCarrinho = [];

let temporizadorNotificacao;
let temporizadorBotaoCard;
//=========================================

//=========================================
//EXIBIR TOTAL DE PRODUTOS
function contarProdutos() {
  totalProdutos.innerText = produtos.length;
}
contarProdutos();
//=========================================

//=========================================
//CRIAR LISTA DE PRODUTOS
function criarListaProdutos(produto) {
  return `

  <div class="produto-imagem">
  
    <div class="produto-desconto">${produto.desconto}  </div> 
        
    <img class="foto-produto"src="${produto.foto}" alt="${produto.nome}">

  </div>  

   <div class="produto-infos">  
     
    <div class="produto-conteudo">

        <span class="categoria">${produto.categoria}</span>

        <h3 class="nome-produto">${produto.nome}</h3>

        <p class="produto-descricao">${produto.descricao} </p>
    
    </div>
    

    <div class="produto-precos"> 
     
    <span class="preco-atual">
          ${formatarValor(produto.valorAtual)}
      </span>
    
    </div>

    <button class="botao-comprar" type="button"> 
          ADICIONE AO CARRINHO
    </button>    
    
  </div>    

  </div>  
        
  `;
}
//=========================================

//=========================================
//CRIAR OS CARDS COM FOREACH
function renderizarProdutos(produtos) {
  produtos.forEach((produto) => {
    //cria o elemento principal dos produtos
    const card = document.createElement("article");

    // Adiciona a classe CSS
    card.classList.add("card-produto");

    // Insere o conteúdo dentro do card
    card.innerHTML = criarListaProdutos(produto);

    //========================================
    //Capturar botão que esta dentro do card

    const botaoComprar = card.querySelector(".botao-comprar");

    //Adicionar evento de clique no botão
    botaoComprar.addEventListener("click", () => {
      const adicionou = adicionarAoCarrinho(produto);

      if (!adicionou) return;

      mostrarMensagemNotificacao(produto);
      alterarTextoBotao(botaoComprar);
    });

    //========================================
    //Adiciona o card na lista de produtos
    listaProdutos.appendChild(card);
    //========================================
  });
}
//========================================

//========================================
//BUSCAR ITENS BARRA DE PESQUISA
function buscarProdutos() {
  listaProdutos.innerHTML = "";
  const pesquisa = inputBuscar.value.trim().toLowerCase();

  const produtosFiltrados = produtos.filter(
    (produto) =>
      produto.nome.trim().toLowerCase().includes(pesquisa) ||
      produto.categoria.trim().toLowerCase().includes(pesquisa),
  );

  if (produtosFiltrados.length === 0)
    listaProdutos.innerHTML = `  

  <div class="div-nenhum-produto"> 
  <p class="nenhum-produto"> Nenhum produto encontrado <p/> 
  </div>  `;

  renderizarProdutos(produtosFiltrados);
  totalProdutos.innerText = produtosFiltrados.length;
}
// btnBuscar.addEventListener('click', buscarProdutos)
inputBuscar.addEventListener("input", buscarProdutos);
//========================================

//========================================
//ALTERAR TEXTO BOTÃO
function alterarTextoBotao(botao) {
  //texto original do botão do card
  const backgroundOriginal = botao.style.background;
  const botaoTextoOriginal = botao.textContent;
  botao.textContent = "ADICIONADO!";

  clearTimeout(temporizadorBotaoCard);
  botao.style.background = "#0d5d2c";
  botao.style.color = "white";

  temporizadorBotaoCard = setTimeout(() => {
    botao.textContent = botaoTextoOriginal;
    botao.style.background = backgroundOriginal;
    botao.style.color = "#0d5d2c";
  }, 3000);
}

mostrarNotificacao.classList.remove("sucesso");
//========================================

//========================================
//ADICIONAR PRUDUTO AO CARRINHO
function adicionarAoCarrinho(produto) {
  const produtoExiste = produtosCarrinho.find((item) => item.id === produto.id);
  // //verificação se o produto está no carrinho
  if (produtoExiste) {
    //adicionar produto ao array do carrinho
    produtoExiste.quantidade++;
  } else {
    const produtosCarrinhoAtualizado = {
      ...produto,
      quantidade: 1,
    };
    produtosCarrinho.push(produtosCarrinhoAtualizado);
  }

  atualizarCarrinho();
  // renderizarProdutosCarrinho(produtosCarrinho);
  // atualizarContadorCarrinho(produto);
  // totalCarrinho();


  // //remover as classes da notificação
  mostrarNotificacao.classList.remove("sucesso");
  //adiciona a classe sucesso
  mostrarNotificacao.classList.add("sucesso");
  //troca a mensagem para a de sucesso
  tituloNotificacaoCarrinho.textContent = "Produto Adicionado!";
  mensagemNotificacao.textContent = produto.nome;

  //mostra a notificação
  mostrarMensagemNotificacao(produto);

  return true;
}
//========================================

//========================================
//ATUALIZAR CONTADOR CARRINHO
function atualizarContadorCarrinho(produto) {
  // fazer a contagem de produtos no carrinho
  const mostrarQuantidadeCarrinho = produtosCarrinho.reduce(
    (total, produto) => {
      return total + produto.quantidade;
    },
    0,
  );
  contadorCarrinho.textContent = mostrarQuantidadeCarrinho;
}


//========================================

//=========================================
//MOSTRAR NOTIFICAÇÂO
function mostrarMensagemNotificacao(produto) {
  mostrarNotificacao.classList.add("ativa");
  mensagemNotificacao.textContent = `${produto.nome}`;

  clearTimeout(temporizadorNotificacao);
  temporizadorNotificacao = setTimeout(() => {
    mostrarNotificacao.classList.remove("ativa");
  }, 3000);
}
//=========================================

//=========================================
//CAPTURAR CLICK DO MENU HAMBURGUER

btnHamburguer.addEventListener("click", (e) => {
  e.preventDefault();
  menu.classList.toggle("menu-aberto");
  carrinho.classList.toggle("menu-aberto");
});

//=========================================
// ABRIR MODAL

btnCarrinho.addEventListener("click", () => {
  modalCarrinho.showModal();
});
//=========================================
//=========================================
// FECHAR MODAL

fecharModal.addEventListener("click", (event) => {
  event.preventDefault();
  modalCarrinho.close();
});
//=========================================


//=========================================  FUNÇÕES DO CARRINHO  ====================================

function criarListaProdutosCarrinho(produto) {
  return `
   <li class="item-carrinho">
                <div class="imagem">
                  <img
                    src="${produto.foto}"
                    alt="${produto.nome}"
                    class="foto-produto-carrinho"
                  />
                </div>

                <div class="infos-produto">
                  <h2 class="titulo-produto-carrinho">${produto.nome}</h2>

                  <p class="descricao">
                    ${produto.descricao}
                  </p>

                  

                   <div class="quantidade">

                    <span class="valor-unidade"> Preço Unid.: ${formatarValor(produto.valorAtual)}   
                    
                  </div>


                  
                  
                  <div class="quantidade-botao">
                  <div class="flex-btn-add">

                  <i class="fa-solid fa-trash-can lixeira" data-id="${produto.id}"></i>

                    <button class="btn-add btn-menos" data-id="${produto.id}">-</button>
                    <span class="quantidade-produto"><strong>${produto.quantidade}</strong></span>
                    <button class="btn-add btn-mais" data-id="${produto.id}">+</button>

                    
                    
                    <span class="quantidade-num">
                    <strong>(Qtde: ${produto.quantidade})</strong></span>
                    </div>
                 
                  </div>
                  
                </div>

               
              </li>  
     
  
  `;
}



//=========================================
// ATUALIZAR OS DADOS DO CARRINHO

function atualizarCarrinho() {

  renderizarProdutosCarrinho(produtosCarrinho);
  atualizarContadorCarrinho();
  totalCarrinho();  
  
  adicionarQuantidadeCarrinho();
  removerQuantidadeCarrinho();
  

}

function renderizarProdutosCarrinho(produtosCarrinho) {
  listaProdutosCarrinho.innerHTML = "";

  produtosCarrinho.forEach((produto) => {
    listaProdutosCarrinho.innerHTML += criarListaProdutosCarrinho(produto);
  });

  const lixeiras = document.querySelectorAll(".lixeira");

  lixeiras.forEach((lixeira) => {
    lixeira.addEventListener("click", () => {
      const id = Number(lixeira.dataset.id);

      removerProdutosCarrinho(id);
    });
  });
}

//=========================================
// REMOVER PRODUTOS DO CARRINHO

function removerProdutosCarrinho(id) {
  const indice = produtosCarrinho.findIndex((produto) => produto.id === id);

  if (indice !== -1) {
    produtosCarrinho.splice(indice, 1);
  }
  atualizarCarrinho();
}

//VALOR TOTAL DO CARRNHO

function totalCarrinho() {

  const valorTotal = produtosCarrinho.reduce((acumulador, atual) => {

    return acumulador + (atual.valorAtual * atual.quantidade)}, 0)
  valorTotalCarrinho.textContent = formatarValor(valorTotal)
}



//=========================================
// ADICIONAR QUANTIDADE PRODUTO
function adicionarQuantidadeCarrinho() {
  const btnAdicionar = document.querySelectorAll('.btn-mais')

  btnAdicionar.forEach((botao) => {
    botao.addEventListener('click', () => {
      const id = Number(botao.dataset.id)

      const produto = produtosCarrinho.find(item => item.id === id)

      if (produto) {
        produto.quantidade++
        atualizarCarrinho();
                
      }
    })
  })
}

//=========================================
// REMOVER QUANTIDADE PRODUTO
function  removerQuantidadeCarrinho() {
  const btnRemover = document.querySelectorAll('.btn-menos');
  
  btnRemover.forEach((botao => {
    botao.addEventListener('click', () => {
      const id = Number(botao.dataset.id)

      const produto = produtosCarrinho.find(item => item.id === id)

      if (produto) {
        produto.quantidade--
        atualizarCarrinho()
      }

      if (produto.quantidade === 0) {
        removerProdutosCarrinho(produto.id);
        atualizarCarrinho();
      }

    })
  }))
}


//========================================= FIM FUNÇÕES DO CARRINHO  ====================================


//capturar seta home
const setaHome = document.getElementById("seta-home");

//=========================================
// EVENTO DE SCROLl PARA O BOTÃO APARECER SOMENTE COM SCROL

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    setaHome.style.display = "block";
  } else {
    setaHome.style.display = "none";
  }
});

//CARREGAMENTO DOS PRODUTOS NO DOM
document.addEventListener("DOMContentLoaded", () => {
  renderizarProdutos(produtos);
  renderizarProdutosCarrinho(produtosCarrinho);
  atualizarCarrinho();
});
