# Advogado do MEI

<img width="4940" height="2052" alt="banner-advogado-do-mei" src="https://github.com/user-attachments/assets/d5a45ccc-2f1b-4284-8949-11ba318d4628" />

O **Advogado do MEI**, uma plataforma digital voltada a microempreendedores individuais, que oferece materiais digitais e serviços de orientação jurídica para auxiliar na formalização, gestão e tomada de decisões relacionadas ao negócio.

O projeto foi desenvolvido como parte de um teste técnico para uma vaga de Desenvolvedor Full Stack. A aplicação funciona como uma loja virtual, permitindo explorar materiais disponíveis, serviços ofertados, consultar detalhes dos produtos, gerenciar um carrinho de compras, criar uma conta, realizar pedidos e iniciar solicitações de pagamento via PIX.

**Repositório Back-End:** [Advogado do MEI | API](https://github.com/thainarapenha/advogado-do-mei-api)

<div align="center">React | TypeScript | Vite | Tailwind CSS | shadcn/ui | React Router | REST API</div>

## O que já foi desenvolvido

### Interface e navegação
- [x] Interface responsiva para dispositivos móveis e desktops.
- [x] Página inicial com apresentação da plataforma.
- [x] Seções de apresentação dos materiais digitais e serviços.
- [x] Navegação entre as seções da página inicial.
- [x] Header adaptável para desktop e dispositivos móveis.
- [x] Menu lateral (drawer) para navegação em dispositivos móveis.
- [x] Estados visuais para carregamento, erros e ausência de conteúdo.

### Catálogo de produtos
- [x] Listagem de materiais digitais disponíveis.
- [x] Exibição de informações e preços dos produtos.
- [x] Consulta aos detalhes dos materiais.
- [x] Organização dos produtos por categoria.
- [x] Filtro de produtos.
- [x] Paginação do catálogo.
- [x] Identificação de materiais disponíveis.
- [x] Apresentação de serviços de consultoria jurídica.

### Autenticação e usuários
- [x] Cadastro de usuários.
- [x] Login com e-mail e senha.
- [x] Autenticação integrada à API por meio de JWT.
- [x] Persistência da sessão do usuário.
- [x] Controle de acesso às funcionalidades que exigem autenticação.
- [x] Modal de autenticação integrado ao fluxo de navegação e compra.

### Carrinho de compras
- [x] Adição e remoção de produtos.
- [x] Visualização dos produtos adicionados.
- [x] Cálculo automático do valor total.
- [x] Persistência do carrinho no armazenamento local.
- [x] Separação do estado do carrinho por usuário autenticado.
- [x] Preservação do carrinho de visitantes não autenticados.
- [x] Recuperação do carrinho correspondente após novo login.
- [x] Limpeza do carrinho ao encerrar a sessão, preservando os dados associados à conta.

### Checkout e pagamentos
- [x] Fluxo de checkout integrado à API.
- [x] Criação de pedidos para o usuário autenticado.
- [x] Integração com a solicitação de pagamento via PIX.
- [x] Tratamento dos estados do checkout.
- [x] Feedback visual durante o processamento.
- [x] Tratamento de erros na criação de pedidos e solicitações de pagamento.
- [x] Prevenção de solicitações duplicadas durante o processamento.
- [x] Persistência temporária das informações do checkout para recuperação do fluxo.

> **Importante:** o pagamento via PIX está implementado em modo de simulação. As solicitações são identificadas como simuladas e permanecem com status pendente. Portanto, a aplicação não representa uma confirmação de pagamento ou quitação real.

### Histórico de pedidos
- [x] Listagem dos pedidos do usuário autenticado.
- [x] Consulta aos detalhes dos pedidos.
- [x] Exibição do status e valor total.
- [x] Apresentação das informações de pagamento disponíveis na API.
- [x] Estados visuais para carregamento, erros e histórico vazio.
- [x] Restrição da consulta ao histórico do próprio usuário.

### Integração e organização
- [x] Integração com a API REST do projeto.
- [x] Organização da comunicação com a API em serviços.
- [x] Separação da lógica de funcionalidades em hooks.
- [x] Extração da lógica de checkout da página inicial.
- [x] Organização das funções de persistência do checkout.
- [x] Gerenciamento de rotas com React Router.
- [x] Configuração de variáveis de ambiente.
- [x] Tratamento de erros e feedbacks para o usuário.

## Acesso para demonstração

A aplicação permite que qualquer usuário crie sua própria conta e teste o fluxo de compras, desde a adição de produtos ao carrinho até a finalização do checkout.

Caso queira visualizar um histórico de pedidos com diferentes status de pagamento, utilize a conta de demonstração disponibilizada abaixo. Ela possui pedidos previamente cadastrados para facilitar a avaliação dessas funcionalidades.

| Campo | Credencial |
| --- | --- |
| E-mail | `pedro@email.com` |
| Senha  | `123456789`       |

**Observação:** a conta contém dados previamente cadastrados para demonstração. O status de pagamento de alguns pedidos foi definido diretamente no banco de dados, exclusivamente para permitir a visualização dos diferentes estados na interface.

> Os pagamentos realizados durante a demonstração continuam sujeitos ao fluxo de simulação implementado na aplicação. A existência de pedidos com status pago não representa uma transação financeira real.

### Configurando as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência.

Configure a URL da API:

```env
VITE_API_URL=sua_url_aqui
```

Para utilizar a API hospedada, substitua o endereço local pela URL correspondente.

Não compartilhe ou versione arquivos `.env` com informações sensíveis.

## Instalando e Executando

Clonando o repositório:

```bash
git clone https://github.com/thainarapenha/advogado-do-mei.git
```

Entrar na pasta do projeto:

```bash
cd advogado-do-mei
```

Instalando os pacotes:

```bash
npm install
```

Executando em ambiente de desenvolvimento:

```bash
npm run dev
```

## Utilização de Inteligência Artificial

Foi utilizado o **Codex** como ferramenta de apoio para acelerar o desenvolvimento, executando tarefas a partir de issues previamente definidas.

A arquitetura, as regras de negócio, os requisitos técnicos e template foram definidos previamente de forma manual. Após cada execução, foi realizada validação manual para verificar a conformidade das implementações com os requisitos estabelecidos anteriormente.

O código também passou por revisões ao final de cada entrega e uma revisão geral após a conclusão do projeto.

## Documentação de apoio

[Descrição do desafio técnico](./DESAFIO-TECNICO.md)

## Contato

Site: [thainarapenha.com](https://www.thainarapenha.com/)  
LinkedIn: [Thainara Penha](https://www.linkedin.com/in/thainarapenha/)
