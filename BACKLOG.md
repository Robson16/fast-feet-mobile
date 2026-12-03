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
| Epic 2: Perfil e seguranca da conta | Pendente |
| Epic 3: Jornada do entregador | Pendente |
| Epic 4: Jornada do destinatario e notificacoes | Pendente |
| Epic 5: Qualidade, testes e UX resiliente | Pendente |
| Epic 6: Documentacao e build | Pendente |

### Linha de base verificada

- Projeto inicializado com Expo SDK 58, React Native 0.88.1, React 19.3, Expo Router (`src/app/`) e TypeScript 6.
- Template de exemplo limpo; estrutura minima ativa em `src/app/_layout.tsx` e `src/app/index.tsx`.
- Padronizacao de codigo configurada com Prettier (`.prettierrc`), ESLint (`eslint.config.js`), `eslint-plugin-simple-import-sort` e scripts `format`, `lint`, `check-up`, `typecheck` e `release` no `package.json`.
- Ambiente Android configurado com OpenJDK 21, KVM e emulador Android.
- `npm run check-up`: passou.
- `npm run typecheck`: passou.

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

**Estado: Pendente.**

Arquivos previstos: `.env.example`, `src/config/env.ts`, `src/services/api.ts`, `src/services/storage/token-storage.ts`, `src/types/api.ts`.

- [ ] Definir `EXPO_PUBLIC_API_URL` em `.env.example` (com instrucoes para `http://10.0.2.2:3333` no emulador ou `http://localhost:3333` via `adb reverse`).
- [ ] Sincronizar os tipos TypeScript de request/response (`UserResponseDto`, `PacketResponseDto`, `PacketDetailsDto`, `NotificationResponseDto`, `DeliveryPhotoResponseDto`) a partir do `/api-json` da `fast-feet-api`.
- [ ] Persistir o `access_token` exclusivamente via `expo-secure-store`, sem armazenar tokens em `AsyncStorage` ou texto puro.
- [ ] Configurar cliente HTTP com interceptor de `Authorization: Bearer <token>` e suporte ao header `Idempotency-Key` (via `expo-crypto` UUID) nas rotas de transicao de pacote.
- [ ] Interceptar respostas `401` para limpar o token salvo e redirecionar o usuario para a tela de login (cobrindo expiracao de 900s ou exclusao de conta).

Critério de aceite: requisicoes autenticadas enviam o bearer token automaticamente, respostas `401` encerram a sessao localmente e os tipos refletem o contrato OpenAPI v1.2.1.

### Story 1.3: Implementar login, cadastro de entregador e roteamento por papel (P0)

**Estado: Pendente.**

Arquivos previstos: `src/contexts/auth-context.tsx`, `src/app/(auth)/login.tsx`, `src/app/(auth)/register.tsx`, `src/app/_layout.tsx`.

- [ ] Implementar tela de login consumindo `POST /auth` com CPF (mascara visual na UI, envio apenas de digitos) e senha; tratar `400` e `401` com feedback claro.
- [ ] Implementar tela de cadastro publico consumindo `POST /accounts` (nome, CPF, e-mail e senha com minimo de 6 caracteres), informando que o cadastro publico cria conta de entregador (`DELIVERER`) e tratando conflito `409`.
- [ ] Apos autenticar ou reabrir o app com token salvo, consultar `GET /profile` para obter os dados atualizados e o `role` vigente no banco.
- [ ] Proteger grupos de rotas no Expo Router: redirecionar nao autenticados para `(auth)/login`, `DELIVERER` para `(deliverer)` e `RECIPIENT` para `(recipient)`.
- [ ] Exibir tela informativa caso um usuario `ADMIN` autentique no mobile, orientando o uso do painel administrativo web e permitindo logout.

Critério de aceite: usuario autenticado permanece logado ao reabrir o app enquanto o token for valido, e cada papel acessa apenas seu grupo de telas.

## Epic 2: Perfil e seguranca da conta

Objetivo: permitir que o usuario autenticado consulte e atualize seus dados cadastrais, altere sua senha e encerre sua conta com seguranca.

### Story 2.1: Visualizar, editar e excluir o proprio perfil (P1)

**Estado: Pendente.**

Arquivos previstos: `src/app/(deliverer)/profile.tsx`, `src/app/(recipient)/profile.tsx`, `src/components/profile/profile-screen.tsx`.

- [ ] Exibir nome, CPF, e-mail, papel e data de cadastro obtidos de `GET /profile`.
- [ ] Permitir edicao de nome e e-mail via `PUT /profile`, atualizando o estado global do usuario apos `204` e tratando erros de validacao (`400`).
- [ ] Implementar botao de sair (logout) limpando o token no `expo-secure-store` e resetando o estado de autenticacao.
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

**Estado: Pendente.**

Arquivos previstos: `src/app/(deliverer)/index.tsx`, `src/components/packets/packet-card.tsx`, `src/services/packets.ts`.

- [ ] Exibir abas ou seletor entre **Disponiveis** (`GET /packets/awaiting`) e **Minhas Entregas** (`GET /deliverer/packets`).
- [ ] Implementar paginacao incremental (`page`, 20 itens por pagina) e pull-to-refresh nas duas listagens.
- [ ] Permitir filtros por `state`, `city` e `neighborhood` na listagem de pacotes aguardando retirada, respeitando a validacao da API (evitando envio de strings vazias).
- [ ] Exibir badge de status (`AWAITING_WITHDRAWAL`, `WITHDRAWN`, `DELIVERED`, `RETURNED`), identificador resumido e data de criacao/atualizacao em cada card.

Critério de aceite: entregador navega entre pacotes disponiveis e seus proprios pacotes com paginacao fluida, pull-to-refresh e filtros por endereco funcionais.

### Story 3.2: Buscar pacotes proximos por geolocalização (P1)

**Estado: Pendente.**

Arquivos previstos: `src/app/(deliverer)/nearby.tsx`, `src/hooks/use-current-location.ts`.

- [ ] Solicitar permissao de localizacao em primeiro plano via `expo-location` e obter `latitude` e `longitude` atuais do dispositivo.
- [ ] Consultar `GET /deliverer/packets/nearby` enviando `latitude`, `longitude`, `distance` (padrao 5000m, com seletor de raio) e `page`.
- [ ] Exibir estado claro quando a permissao de GPS for negada, oferecendo atalho para abrir as configuracoes do sistema ou tentar novamente.

Critério de aceite: com permissao concedida, o app lista pacotes `WITHDRAWN` do entregador dentro do raio selecionado; sem permissao, orienta o usuario sem falhar.

### Story 3.3: Visualizar detalhes do pacote e confirmar retirada (P0)

**Estado: Pendente.**

Arquivos previstos: `src/app/(deliverer)/packets/[id].tsx`, `src/utils/open-maps.ts`.

- [ ] Consultar `GET /packets/:id` e exibir os campos de `PacketDetailsDto`: nome do destinatario (`recipient`), endereco completo (rua, numero, complemento, bairro, cidade, estado, CEP) e status atual.
- [ ] Adicionar botao para abrir as coordenadas (`latitude`, `longitude`) ou endereco no aplicativo de mapas instalado no celular (Google Maps / Waze).
- [ ] Quando o status for `AWAITING_WITHDRAWAL`, exibir botao **Retirar Pacote** que chama `POST /packets/:id/withdrawal` com `Idempotency-Key`.
- [ ] Tratar `409` (pacote ja retirado por outro entregador) atualizando os detalhes da tela e exibindo aviso adequado.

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

**Estado: Pendente.**

Arquivos previstos: `src/components/ui/`, `src/utils/api-error.ts`, `src/constants/theme.ts`.

- [ ] Criar componentes base reutilizaveis (`Button`, `Input`, `CpfInput`, `StatusBadge`, `EmptyState`, `LoadingState`) com suporte a tema claro/escuro e safe areas.
- [ ] Centralizar o mapeamento de erros da API (`400`, `401`, `403`, `404`, `409`, `413` e falha de rede/timeout) em mensagens amigaveis em portugues.
- [ ] Garantir bloqueio de duplo clique em botoes de acao (login, retirada, upload de entrega) enquanto a requisicao estiver em andamento.

Critério de aceite: nenhuma tela exibe erros crus de stack/Axios ao usuario e todas as listas possuem estados dedicados de carregamento, vazio e erro com tentativa novamente.

### Story 5.2: Implementar testes automatizados de fluxos e integracao HTTP (P1)

**Estado: Pendente.**

Arquivos previstos: `jest.config.js`, `src/**/*.spec.ts`, `src/**/*.spec.tsx`.

- [ ] Configurar `jest-expo` e `@testing-library/react-native` com script `npm run test` no `package.json`.
- [ ] Testar armazenamento seguro de token, anexacao do header Bearer e logout automatico em resposta `401`.
- [ ] Testar validacoes de formulario (CPF, senha minima de 6 caracteres, limite de 5 MB na foto de entrega).
- [ ] Testar fluxos principais de tela: login/redirecionamento por papel, retirada de pacote, envio multipart de entrega e leitura de notificacao.

Critério de aceite: `npm run test`, `npm run check-up` e `npm run typecheck` passam no terminal sem dependencias externas ativas.

## Epic 6: Documentacao e build

Objetivo: manter o `README.md` fiel ao projeto e validar a geracao de build instalavel para Android.

### Story 6.1: Alinhar README, variaveis de ambiente e build Android (P2)

**Estado: Pendente.**

Arquivos previstos: `README.md`, `.env.example`, `app.json`, `eas.json`.

- [ ] Atualizar `README.md` removendo referencias ao template (`explore.tsx`, `app-tabs.tsx`) e documentando a estrutura real de pastas, fluxos por papel e `BACKLOG.md`.
- [ ] Documentar configuracao de `.env` com `EXPO_PUBLIC_API_URL`, uso de `adb reverse tcp:3333 tcp:3333` no emulador/Galaxy A54 fisico e execucao junto a `fast-feet-api`.
- [ ] Configurar `app.json` (nome, slug, icone, permissoes de camera e localizacao) e validar geracao de build/preview Android.

Critério de aceite: qualquer desenvolvedor consegue clonar o repositorio, configurar `.env`, conectar na `fast-feet-api` local e rodar o app e os testes seguindo apenas o `README.md`.