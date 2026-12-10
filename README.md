# MaxTech — Loja Virtual de Games

![HTML5](https://img.shields.io/badge/HTML5-Structure-E34F26)
![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6)
![JavaScript](https://img.shields.io/badge/JavaScript-Functionality-F7DF1E)
![Status](https://img.shields.io/badge/Status-Completed-brightgreen)

Projeto acadêmico de desenvolvimento web que consiste na criação de uma loja virtual fictícia de jogos, com foco na construção de uma interface de e-commerce e na implementação de funcionalidades utilizando HTML, CSS e JavaScript.

## Visão geral

A MaxTech foi desenvolvida para simular a experiência de navegação em uma loja virtual de games, permitindo que o usuário explore um catálogo de produtos, consulte informações, aplique filtros e interaja com diferentes funcionalidades de uma loja online.

O projeto busca colocar em prática conceitos de desenvolvimento front-end, organização de páginas, manipulação do DOM e armazenamento de dados no navegador.

## Demonstração

### Página Inicial
![Página inicial da MaxTech](assets/home.png)

### Página do Produto
![Página de produto](assets/produto.png)

### Carrinho de Compras
![Carrinho de compras](assets/carrinho.png)

## Funcionalidades

- **Catálogo de produtos:** exibição de jogos com preços, descontos e informações.
- **Filtros:** pesquisa e filtragem por preço, ano de lançamento, gênero, plataforma, descontos e premiações.
- **Página de produtos:** apresentação de descrições, informações técnicas e sugestões de outros jogos.
- **Carrinho de compras:** adição, remoção e gerenciamento de produtos e quantidades.
- **Favoritos:** possibilidade de adicionar e remover produtos de uma lista de favoritos.
- **Login e cadastro:** formulários para simular o registro e o acesso de usuários.
- **Pagamento demonstrativo:** simulação das etapas de finalização de uma compra, incluindo opções de pagamento.
- **Páginas institucionais:** informações sobre a loja, privacidade, termos de uso, entrega e devoluções.

## Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estruturação das páginas |
| CSS3 | Estilização e organização visual |
| JavaScript | Interatividade e funcionalidades |
| LocalStorage | Armazenamento local de informações no navegador |
| Boxicons | Biblioteca de ícones |

## Estrutura do projeto

```text
MaxTech/
│
├── index.html
├── produto.html
├── carrinho.html
├── favoritos.html
├── login.html
│
├── sobre.html
├── privacidade.html
├── termos.html
├── entrega-frete.html
├── trocas-devolucoes.html
│
├── assets/
│   ├── home.png
│   ├── produto.png
│   └── carrinho.png
│
├── css/
│   ├── style.css
│   └── institucional.css
│
├── JavaScript/
│   ├── Scripts.js
│   ├── produto.js
│   ├── login.js
│   └── busca.js
│        
```

## Como executar

1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Execute o arquivo `index.html` utilizando a extensão Live Server ou abra-o diretamente em um navegador.

## Limitações do projeto

Por se tratar de um projeto acadêmico focado no desenvolvimento front-end, algumas funcionalidades possuem caráter demonstrativo:

- **Ausência de banco de dados:** as informações são armazenadas localmente por meio do LocalStorage, sem integração com um banco de dados ou servidor.
- **Autenticação demonstrativa:** o sistema de login e cadastro não utiliza um serviço de autenticação. As informações ficam armazenadas no navegador e não possuem os mecanismos de segurança de uma aplicação real.
- **Ausência de API de pagamento:** as opções de pagamento são simuladas e não existe integração com instituições financeiras ou gateways de pagamento.
- **Ausência de processamento de pedidos:** não há comunicação com um sistema de estoque, gerenciamento de pedidos ou serviços externos.

Essas limitações fazem parte do escopo acadêmico do projeto.

## Observações

A MaxTech é uma loja fictícia desenvolvida exclusivamente para fins educacionais. Os produtos, preços, descontos e demais informações apresentados são ilustrativos.

---

Desenvolvido por [GustavoRyouji](https://github.com/GustavoRyouji).
