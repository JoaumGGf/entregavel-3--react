# Tech Store — Carrinho de Compras

## Sobre o projeto

O Tech Store é uma aplicação de loja virtual desenvolvida com React, Vite e Tailwind CSS. O projeto tem como objetivo praticar o gerenciamento de estado, a imutabilidade dos dados, a componentização e a manipulação de eventos.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- Tailwind CSS 3
- HTML

## Funcionalidades

- Contador utilizando useState.
- Listagem de produtos.
- Adição de produtos ao carrinho.
- Remoção de produtos do carrinho.
- Contagem dinâmica de itens.
- Cálculo automático do valor total.
- Feedback visual ao adicionar produtos.
- Formulário de checkout.
- Validação de campos obrigatórios.
- Mensagens de erro e sucesso.
- Layout responsivo.

## Componentes desenvolvidos

- **Header:** cabeçalho e quantidade de produtos.
- **Contador:** demonstração do funcionamento do useState.
- **Produto:** apresentação dos produtos e botão de adição.
- **Carrinho:** listagem dos itens e valor total.
- **Checkout:** formulário de finalização da compra.
- **Footer:** rodapé da aplicação.
- **App:** gerenciamento do estado principal e integração dos componentes.

## Como executar o projeto

1. Clone o repositório.
2. Execute `npm install` para instalar as dependências.
3. Execute `npm run dev` para iniciar a aplicação.
4. Acesse o endereço disponibilizado pelo Vite.

## Reflexão

**Por que não devemos mutar o estado diretamente e qual a importância do spread operator no React?**

No React, não devemos modificar o estado diretamente, pois a biblioteca utiliza a identidade dos valores para identificar determinadas mudanças e decidir quando atualizar os componentes.

Ao utilizar métodos como `carrinho.push(item)`, estamos modificando o array original sem criar uma nova referência. Isso pode fazer com que o React não identifique corretamente a alteração, causando problemas na atualização da interface.

O spread operator permite criar um novo array contendo os elementos anteriores e acrescentar novos elementos sem modificar o estado original.

Por exemplo, ao utilizar `setCarrinho([...carrinho, item])`, estamos criando uma nova referência e informando ao React que o estado foi atualizado.

Essa prática garante a imutabilidade dos dados, facilita a identificação de mudanças e torna o comportamento da aplicação mais previsível.

Além disso, métodos como filter() e map() também permitem trabalhar com novos arrays, evitando alterações diretas no estado.

## Limitações

A aplicação é demonstrativa e não possui integração com banco de dados, sistema de pagamentos ou API externa. Os produtos adicionados ao carrinho são armazenados temporariamente no estado da aplicação e são perdidos ao recarregar a página.

## Objetivo de aprendizagem

Compreender o funcionamento do useState, o ciclo de renderização do React, a imutabilidade do estado, a manipulação de eventos e a validação de formulários com feedback visual.
