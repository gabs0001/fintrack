# FinTrack

O **FinTrack** é um gerenciador financeiro simples e intuitivo, construído para ajudar você a monitorar suas receitas e despesas diárias. O aplicativo foi projetado com uma arquitetura modular, garantindo um código limpo, de fácil manutenção e expansão.

-----

### 🌐 Demonstração

Veja o projeto funcionando na Vercel:
[fintrack-seven-rose.vercel.app](https://fintrack-seven-rose.vercel.app/)

-----

### ✨ Funcionalidades

  * **Registro de Transações**: Adicione receitas e despesas com descrição, valor e categoria.
  * **Resumo Financeiro**: Veja o saldo total, o total de receitas e o total de despesas em tempo real.
  * **Listagem de Transações**: Acompanhe todas as suas transações em uma lista organizada.
  * **Remoção de Transações**: Remova transações da sua lista com apenas um clique.
  * **Persistência de Dados**: Todas as transações são salvas localmente no seu navegador usando `localStorage`, o que significa que seus dados estarão seguros mesmo após recarregar a página.
  * **Validação de Formulário**: Mensagens de erro visuais e claras garantem que os dados inseridos sejam sempre válidos.

-----

### 💻 Tecnologias

  * **HTML5**: Estrutura semântica e acessível.
  * **CSS3**: Estilos modernos e responsivos, utilizando variáveis CSS para um design consistente.
  * **JavaScript (ES6+)**: Lógica da aplicação, manipulação do DOM e gerenciamento de dados.

-----

### 🏗️ Arquitetura do Projeto

O projeto segue uma arquitetura modular com o princípio de separação de responsabilidades:

  * `app.js`: Responsável por toda a lógica de controle da aplicação e pelos `event listeners`.
  * `dataController.js`: Gerencia a lógica de dados, como adicionar, remover e salvar transações.
  * `viewController.js`: Cuida da renderização dos elementos HTML e da manipulação do DOM.
  * `validator.js`: Lida com a lógica de validação do formulário, garantindo a integridade dos dados.

-----

### 🚀 Como Rodar Localmente

1.  Clone este repositório para a sua máquina.
2.  Abra o arquivo `index.html` no seu navegador.
3.  Pronto\! Você já pode começar a usar o FinTrack.
