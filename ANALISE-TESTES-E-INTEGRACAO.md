# Análise dos testes e do contrato da API

## Os testes pertencem ao mesmo backend?

Sim. O ZIP contém o projeto Spring e os testes dentro do mesmo módulo Maven. Os testes importam diretamente `InteracaoService`, `InteracaoBase`, `InteracaoConteudo`, `InteracaoNavegacao` e os DTOs do backend; portanto, validam regras dessa implementação e não formam uma lógica independente.

Comparei os arquivos Java centrais do ZIP com a branch `main` do GitHub: `InteracaoController`, `InteracaoService` e `InteracaoRequestDTO` correspondem aos arquivos do repositório. A branch `main` já inclui `MuseuHardwareApplicationTests`, mas os testes unitários `InteracaoServiceTest` e `InteracaoModelTest`, assim como o relatório PDF, estão no ZIP enviado e ainda não constam na `main`.

## O que os testes cobrem

- `InteracaoServiceTest`: seleção entre interação de navegação e de conteúdo, limpeza de espaços, valores padrão e agregação de métricas. O repositório é um mock, então não usa H2.
- `InteracaoModelTest`: resumos gerados pelos modelos, valores padrão e polimorfismo. É um teste puro, sem Spring, H2 ou mocks.
- `MuseuHardwareApplicationTests`: carrega o contexto Spring; não percorre o fluxo do front-end.

Assim, os testes complementam e verificam partes do back-end, mas não provam por si só que uma chamada real do Expo chega ao H2. A integração HTTP é uma etapa distinta.

## Contrato usado pelo front

- `POST /api/interacoes`
- `sessaoId`: ID anônimo criado pelo front na inicialização do app.
- `tipoEvento`: `ACESSO_PERIODO`.
- `telaOuFase`: ID estável da era (`primordios`, `fundacao`, `expansao`, `internet` ou `digital`).
- `periodo`: intervalo histórico da era.
- `eixoTematico`: `Hardware`.

O DTO marca `sessaoId`, `tipoEvento` e `telaOuFase` como obrigatórios. O front não envia `dataHora`: `InteracaoService.registrarInteracao` atribui `LocalDateTime.now()` no servidor e persiste pelo repositório JPA/H2. A configuração CORS do backend aceita `POST`, `OPTIONS` e as origens do front.

O front registra ao entrar em uma era, seja pela linha do tempo, pelo botão de início ou pela navegação anterior/próxima. Não registra a tela inicial nem a seleção da linha do tempo. Se a API não responder, a experiência visual não é interrompida.

## Verificação realizada

- `npm run typecheck` e a exportação web do Expo passaram.
- Iniciei a API e abri uma era pela interface web do próprio app. O front recebeu `201 Created`; a consulta ao H2 confirmou o evento `ACESSO_PERIODO`, o ID da era, o período e `dataHora` gerado no servidor.
- Não executei os testes JUnit. Neste ambiente, que está com Java 23.0.1 enquanto o projeto pede Java 21, a etapa Maven `test-compile` falhou ao fechar um JAR do cache local com `AccessDeniedException`. Para o teste de integração, subi a aplicação sem compilar testes (`-Dmaven.test.skip=true`). Isso não demonstra que os testes estejam incorretos; significa apenas que eles precisam ser compilados/executados em um ambiente Java 21/Maven sem essa restrição.
