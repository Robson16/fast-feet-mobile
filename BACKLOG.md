# Backlog da FastFeet Mobile

Este documento registra o estado atual do repositorio `fast-feet-mobile` e o trabalho planejado para o cliente mobile em React Native (Expo), alinhado ao contrato da `fast-feet-api` (v1.2.1). Uma story so deve ser marcada como concluida quando seus criterios de aceite estiverem atendidos e as verificacoes relevantes passarem.

## Legenda e estado geral

- **Concluida**: implementacao, seguranca, documentacao e verificacoes exigidas estao presentes.
- **Parcial**: ha implementacao util, mas faltam itens descritos na story ou ha pendencias comprovadas.
- **Pendente**: nao ha implementacao funcional suficiente para considerar a story iniciada.
- `[x]` significa concluido e verificado; `[ ]` significa trabalho restante.

| Epic | Estado atual |
| --- | --- |
| Epic 1: Infraestrutura, rede e autenticacao | Parcial |
| Epic 2: Perfil e seguranca da conta | Parcial |
| Epic 3: Jornada do entregador | Parcial |
| Epic 4: Jornada do destinatario e notificacoes | Pendente |
| Epic 5: Qualidade, testes e UX resiliente | Parcial |
| Epic 6: Documentacao e build | Parcial |

### Linha de base verificada

- Projeto inicializado com Expo SDK 58, React Native 0.88.1, React 19.3, Expo Router (`src/app/`) e TypeScript 6.
- Rotas atuais em `src/app/` incluem login, recuperacao de senha, inicio autenticado e detalhes de pacote; o layout configura `AuthProvider` e `QueryClientProvider`.
- Implementados login com CPF, persistencia de sessao, painel do entregador com filtros/listas, detalhes de pacote e retirada.
- Integracao de pacotes usa TanStack Query; a listagem atual solicita apenas a primeira pagina e a interface filtra por bairro.
- Padronizacao de codigo configurada com Prettier (`.prettierrc`), ESLint (`eslint.config.js`), `eslint-plugin-simple-import-sort` e scripts `format`, `lint`, `check-up`, `typecheck` e `release` no `package.json`.
- Nao foram encontrados testes automatizados no repositorio.
- `README.md` ainda descreve telas e pastas do template que ja nao correspondem ao codigo atual.
- `.env.example` existe, mas documenta apenas `localhost`; nao explica configuracao para emulador ou dispositivo fisico.
- `npm run check-up`: passou nesta revisao.
- `npm run typecheck`: passou nesta revisao.

## Epic 1: Infraestrutura, rede e autenticacao

Objetivo: conectar o aplicativo com seguranca a `fast-feet-api`, persistir a sessao JWT e direcionar cada usuario ao fluxo correspondente ao seu papel atual.

### Story 1.1: Configurar base do projeto, qualidade e padronizacao (P0)

**Estado: Concluida.** Projeto Expo SDK 58 criado, boilerplate limpo e ferramentas de formatacao, ordenacao de imports, tipagem e release configuradas.

Arquivos verificados: `package.json`, `tsconfig.json`, `eslint.config.js`, `.prettierrc`, `src/app/_layout.tsx`, `src/app/index.tsx`.

- [x] Inicializar projeto com Expo Router e TypeScript em `src/app/`.
- [x] Remover telas e assets de demonstracao do template inicial.
- [x] Configurar Prettier, ESLint com `simple-import-sort`, `typecheck`, `check-up` e `commit-and-tag-version`.
- [x] Validar execucao no emulador Android e passagem limpa de `npm run check-up` e `npm run typecheck`.

Critério de aceite: `npm run check-up` e `npm run typecheck` passam sem erros e o aplicativo renderiza no emulador Android.

### Story 1.2: Configurar ambiente, tipos da API e cliente HTTP com armazenamento seguro (P0)

**Estado: Parcial.**

Arquivos previstos: `.env.example`, `src/config/env.ts`, `src/services/api.ts`, `src/services/storage/token-storage.ts`, `src/types/api.ts`.

- [ ] Documentar em `.env.example` como configurar `EXPO_PUBLIC_API_URL` para web, emulador Android (`10.0.2.2`) e dispositivo fisico.
- [ ] Confirmar os DTOs existentes em `src/types/api.ts` contra o `/api-json` atual da API; os tipos estao definidos, mas a sincronizacao nao esta registrada/verificada.
- [ ] Validar a estrategia de armazenamento do `access_token`: usa `expo-secure-store` no nativo e `sessionStorage` na web; portanto, ainda nao atende literalmente ao requisito de armazenamento exclusivo via SecureStore.
- [x] Configurar interceptor de `Authorization: Bearer <token>` e `Idempotency-Key` via UUID para transicoes de pacote.
- [x] Interceptar respostas `401` para remover o token e acionar a navegacao para login.

Critério de aceite: requisicoes autenticadas enviam o bearer token automaticamente, respostas `401` encerram a sessao localmente e os tipos refletem o contrato OpenAPI v1.2.1.

### Story 1.3: Implementar login, cadastro de entregador e roteamento por papel (P0)

**Estado: Parcial.**

Arquivos previstos: `src/contexts/auth-context.tsx`, `src/app/(auth)/login.tsx`, `src/app/(auth)/register.tsx`, `src/app/_layout.tsx`.

- [x] Implementar tela de login consumindo `POST /auth`, com CPF mascarado na UI e enviado sem mascara, senha e feedback de falha de rede/autenticacao.
- [ ] Implementar tela de cadastro publico consumindo `POST /accounts` (nome, CPF, e-mail e senha com minimo de 6 caracteres), informando que o cadastro publico cria conta de entregador (`DELIVERER`) e tratando conflito `409`.
- [x] Apos autenticar ou reabrir o app com token salvo, consultar `GET /profile` para obter os dados atualizados e o `role` vigente no banco.
- [ ] Proteger grupos de rotas no Expo Router: redirecionar nao autenticados para `(auth)/login`, `DELIVERER` para `(deliverer)` e `RECIPIENT` para `(recipient)`.
- [ ] Implementar tratamento especifico para `ADMIN`; atualmente a tela inicial mostra uma mensagem generica para qualquer papel diferente de `DELIVERER`.

Critério de aceite: usuario autenticado permanece logado ao reabrir o app enquanto o token for valido, e cada papel acessa apenas seu grupo de telas.

## Epic 2: Perfil e seguranca da conta

Objetivo: permitir que o usuario autenticado consulte e atualize seus dados cadastrais, altere sua senha e encerre sua conta com seguranca.

### Story 2.1: Visualizar, editar e excluir o proprio perfil (P1)

**Estado: Parcial.**

Arquivos previstos: `src/app/(deliverer)/profile.tsx`, `src/app/(recipient)/profile.tsx`, `src/components/profile/profile-screen.tsx`.

- [ ] Exibir e editar os dados do perfil; nao ha tela de perfil implementada.
- [ ] Permitir edicao de nome e e-mail via `PUT /profile`, atualizando o estado global do usuario apos `204` e tratando erros de validacao (`400`).
- [x] Implementar logout, removendo o token salvo, limpando o estado autenticado e retornando ao login.
- [ ] Implementar exclusao da propria conta via `DELETE /profile` protegida por dialogo de confirmacao explicito, encerrando a sessao apos `204`.

Critério de aceite: alteracoes de perfil refletem imediatamente na interface e o logout ou exclusao de conta remove o token seguro e retorna ao login.

### Story 2.2: Alterar senha da propria conta (P1)

**Estado: Pendente.**

Arquivos previstos: `src/app/(deliverer)/change-password.tsx`, `src/app/(recipient)/change-password.tsx`, `src/components/profile/change-password-form.tsx`.

- [ ] Validar localmente `currentPassword` obrigatoria, `newPassword` com minimo de 6 caracteres e confirmacao de senha identica antes de chamar a API.
- [ ] Enviar `PATCH /profile/password` e tratar `204` (sucesso com feedback), `400` (payload invalido) e `401` (senha atual incorreta).

Critério de aceite: senhas com menos de 6 caracteres sao bloqueadas antes da requisicao e erro de senha atual incorreta exibe mensagem especifica sem derrubar a sessao.

## Epic 3: Jornada do entregador

Objetivo: permitir que o entregador encontre pacotes disponiveis ou proximos, realize retiradas, visualize rotas de entrega e conclua entregas com comprovante fotografico.

### Story 3.1: Listar pacotes aguardando retirada e pacotes atribuidos ao entregador (P0)

**Estado: Parcial.**

Arquivos atuais relacionados: `src/app/(app)/index.tsx`, `src/screens/deliveries/home/index.tsx`, `src/components/deliveries/packet-card/index.tsx`, `src/services/packets.ts`.

- [x] Carregar pacotes disponiveis (`GET /packets/awaiting`) e pacotes do entregador (`GET /deliverer/packets`) com seletores para pendentes, disponiveis e em rota.
- [ ] Implementar paginacao incremental (`page`, 20 itens por pagina).
- [x] Implementar pull-to-refresh nas duas consultas de pacotes.
- [ ] Oferecer filtros de interface por `state`, `city` e `neighborhood`; atualmente a busca na tela filtra por bairro e envia esse filtro para a API.
- [x] Exibir a progressao de status, identificador visual sequencial e data de criacao/atualizacao nos cards.

Critério de aceite: entregador navega entre pacotes disponiveis e seus proprios pacotes com paginacao fluida, pull-to-refresh e filtros por endereco funcionais.

### Story 3.2: Buscar pacotes proximos por geolocalização (P1)

**Estado: Pendente.**

Arquivos previstos: `src/app/(deliverer)/nearby.tsx`, `src/hooks/use-current-location.ts`.

- [ ] Solicitar permissao de localizacao em primeiro plano via `expo-location` e obter `latitude` e `longitude` atuais do dispositivo.
- [ ] Consultar `GET /deliverer/packets/nearby` enviando `latitude`, `longitude`, `distance` (padrao 5000m, com seletor de raio) e `page`.
- [ ] Exibir estado claro quando a permissao de GPS for negada, oferecendo atalho para abrir as configuracoes do sistema ou tentar novamente.

Critério de aceite: com permissao concedida, o app lista pacotes `WITHDRAWN` do entregador dentro do raio selecionado; sem permissao, orienta o usuario sem falhar.

### Story 3.3: Visualizar detalhes do pacote e confirmar retirada (P0)

**Estado: Parcial.**

Arquivos atuais relacionados: `src/app/(app)/packets/[id].tsx`, `src/screens/deliveries/details/index.tsx`, `src/services/packets.ts`.

- [x] Consultar `GET /packets/:id` e exibir destinatario, endereco, status e datas do pacote.
- [ ] Adicionar botao para abrir as coordenadas (`latitude`, `longitude`) ou endereco no aplicativo de mapas instalado no celular (Google Maps / Waze).
- [x] Quando o status for `AWAITING_WITHDRAWAL`, exibir botao de retirada que chama `POST /packets/:id/withdrawal`; o interceptor adiciona `Idempotency-Key`.
- [ ] Tratar `409` recarregando os detalhes e apresentando uma mensagem especifica; a tela atualmente exibe um alerta generico de falha na retirada.

Critério de aceite: entregador visualiza o endereco completo, abre a rota no mapa externo e consegue retirar um pacote disponivel com atualizacao imediata do status.

### Story 3.4: Registrar comprovante fotografico e concluir entrega (P0)

**Estado: Pendente.**

Arquivos previstos: `src/app/(deliverer)/packets/[id]/deliver.tsx`, `src/components/packets/delivery-photo-viewer.tsx`.

- [ ] Permitir capturar foto pela camera ou selecionar da galeria via `expo-image-picker` / `expo-camera`, validando formato permitido (JPEG, PNG ou WebP) e tamanho maximo de 5 MB antes do envio.
- [ ] Exibir pre-visualizacao da foto selecionada com opcao de refazer antes de confirmar a entrega.
- [ ] Enviar `POST /packets/:id/delivered` em `multipart/form-data` com o arquivo no campo `file` e header `Idempotency-Key`, tratando `400`, `403`, `409` e `413`.
- [ ] Quando o pacote estiver `DELIVERED`, permitir visualizar o comprovante consultando `GET /packets/:id/delivery-photo` e exibindo a imagem via URL temporaria pre-assinada (`url`).

Critério de aceite: pacotes `WITHDRAWN` atribuidos ao entregador so sao marcados como `DELIVERED` apos upload valido da foto, e o comprovante pode ser visualizado posteriormente pela URL temporaria.

## Epic 4: Jornada do destinatario e notificacoes

Objetivo: permitir que o destinatario acompanhe o andamento de suas encomendas, visualize o comprovante de entrega e gerencie suas notificacoes.

### Story 4.1: Listar pacotes do destinatario e acompanhar detalhes/comprovante (P1)

**Estado: Pendente.**

Arquivos previstos: `src/app/(recipient)/index.tsx`, `src/app/(recipient)/packets/[id].tsx`.

- [ ] Listar pacotes do destinatario autenticado via `GET /packets` com paginacao (`page`) e pull-to-refresh.
- [ ] Exibir detalhes do pacote via `GET /packets/:id` com linha do tempo visual dos status (`AWAITING_WITHDRAWAL` -> `WITHDRAWN` -> `DELIVERED` / `RETURNED`).
- [ ] Quando o status for `DELIVERED`, carregar e exibir a foto do comprovante de entrega via `GET /packets/:id/delivery-photo`.

Critério de aceite: destinatario visualiza apenas seus proprios pacotes, acompanha o status atualizado e acessa a foto do comprovante quando entregue.

### Story 4.2: Listar notificacoes e marcar como lidas (P1)

**Estado: Pendente.**

Arquivos previstos: `src/app/(recipient)/notifications.tsx`, `src/components/notifications/notification-item.tsx`.

- [ ] Consultar `GET /notifications` com paginacao (`page`) e filtro alternavel `unreadOnly` (todas vs. nao lidas).
- [ ] Destacar visualmente notificacoes com `readAt === null` e exibir contador de nao lidas na navegacao do destinatario.
- [ ] Ao tocar em uma notificacao nao lida, chamar `PATCH /notifications/:id/read`, atualizar `readAt` na lista de forma idempotente e navegar para os detalhes do pacote (`packetId`).

Critério de aceite: destinatario filtra notificacoes nao lidas, marca itens como lidos com persistencia na API e navega diretamente ao pacote relacionado.

## Epic 5: Qualidade, testes e UX resiliente

Objetivo: garantir consistencia visual, tratamento uniforme de erros HTTP e cobertura de testes nos fluxos criticos do cliente mobile.

### Story 5.1: Padronizar componentes de interface e tratamento de erros da API (P1)

**Estado: Parcial.**

Arquivos atuais relacionados: `src/components/ui/`, `src/components/form/`, `src/constants/theme.ts`.

- [ ] Completar componentes reutilizaveis: `Button`, `FormInput`, `CpfInput` e `PasswordInput` existem; faltam componentes dedicados de status, vazio e carregamento, alem de suporte demonstrado a tema claro/escuro.
- [ ] Centralizar o mapeamento de erros da API (`400`, `401`, `403`, `404`, `409`, `413` e falha de rede/timeout) em mensagens amigaveis em portugues.
- [ ] Bloquear duplo clique durante login, retirada e upload; login e retirada ja usam estado de carregamento, mas o fluxo de upload ainda nao existe.

Critério de aceite: nenhuma tela exibe erros crus de stack/Axios ao usuario e todas as listas possuem estados dedicados de carregamento, vazio e erro com tentativa novamente.

### Story 5.2: Implementar testes automatizados de fluxos e integracao HTTP (P1)

**Estado: Pendente.**

Nenhum teste automatizado ou configuracao de runner foi encontrado no projeto.

Arquivos previstos: `jest.config.js`, `src/**/*.spec.ts`, `src/**/*.spec.tsx`.

- [ ] Configurar `jest-expo` e `@testing-library/react-native` com script `npm run test` no `package.json`.
- [ ] Testar armazenamento seguro de token, anexacao do header Bearer e logout automatico em resposta `401`.
- [ ] Testar validacoes de formulario (CPF, senha minima de 6 caracteres, limite de 5 MB na foto de entrega).
- [ ] Testar fluxos principais de tela: login/redirecionamento por papel, retirada de pacote, envio multipart de entrega e leitura de notificacao.

Critério de aceite: `npm run test`, `npm run check-up` e `npm run typecheck` passam no terminal sem dependencias externas ativas.

## Epic 6: Documentacao e build

Objetivo: manter o `README.md` fiel ao projeto e validar a geracao de build instalavel para Android.

### Story 6.1: Alinhar README, variaveis de ambiente e build Android (P2)

**Estado: Parcial.**

Arquivos previstos: `README.md`, `.env.example`, `app.json`, `eas.json`.

- [ ] Atualizar `README.md`: ainda ha referencias ao template (`explore.tsx`, `app-tabs.tsx`) e a estrutura descrita nao corresponde a `src/` atual.
- [ ] Documentar configuracao de `.env` com `EXPO_PUBLIC_API_URL`, `adb reverse` e execucao junto a `fast-feet-api`; `.env.example` existe, mas so contem `localhost`.
- [ ] Finalizar `app.json` com identidade e permissoes necessarias, configurar EAS e validar build/preview Android; ha configuracao Expo basica, mas nao foi encontrada configuracao EAS nem evidencia de build.

Critério de aceite: qualquer desenvolvedor consegue clonar o repositorio, configurar `.env`, conectar na `fast-feet-api` local e rodar o app e os testes seguindo apenas o `README.md`.