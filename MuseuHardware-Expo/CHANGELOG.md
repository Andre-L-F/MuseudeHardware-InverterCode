# Histórico de versões

## v5.7 — Integração do registro de visitas

- Conectado o front ao `POST /api/interacoes` do Spring Boot.
- Registrada cada entrada em uma era com ID da área, período e sessão anônima; a data e hora continuam sendo definidas pelo servidor.
- Adicionada configuração do endereço do backend para navegador e Expo Go.
- Mantido o funcionamento da exposição quando o backend estiver indisponível.

## v5.6 — Era do iPhone

- Substituído o marco de conectividade da era 1990–2010 pelo iPhone de primeira geração, lançado em 2007.
- Aplicada a foto fornecida de Steve Jobs no fundo e o iPhone em primeiro plano, com recorte transparente.
- Atualizados a narrativa da era, os fatos históricos, as fontes e os créditos da imagem.
- Preservado sem alterações o hardware da era digital e de inteligência artificial.

## v5.5 — Correção da tela branca

- Restaurado `Apple_II_tranparent_800.png`, exigido pela exposição da era 3.
- Corrigida a extensão da fotografia de fundo do Apple II para `.jpg`, compatível com o arquivo JPEG enviado e com o carregamento no navegador.
- Mantido o `StatusBar` sem a propriedade `backgroundColor` incompatível com a tipagem do React Native desta versão.
- Verificados o TypeScript e o bundle web do Expo.

## v5.4 — Era do Apple II

- Substituída a exposição do Intel 4004 pelo Apple II na era de 1970–1990.
- Aplicada a fotografia de Steve Wozniak e do Apple II como fundo e a imagem transparente do computador em primeiro plano.
- Atualizados o texto histórico, o contexto da era e as fontes de referência.

## v5.3 — Era dos transistores

- Substituída a exposição do IBM 1401 por uma narrativa sobre a descoberta e a evolução dos transistores.
- Aplicada a fotografia histórica fornecida pelo grupo como fundo da segunda era e o BC635 transparente em primeiro plano.
- Atualizados os rótulos da linha do tempo, o contexto histórico e o registro de fontes e créditos.

## v5.2 — Exposição imersiva da Enigma

- Aplicada a fotografia enviada da sala da Bombe como fundo em tela cheia, com escurecimento para dar contraste à peça.
- Recomposta a exposição: Enigma em primeiro plano e descrição integrada ao ambiente, com ajuste responsivo para telas largas e estreitas.
- Retiradas da interface as notas numeradas, as listas de fontes, a ficha de imagem e os metadados de acervo; os créditos ficam na documentação do projeto.
- Corrigida a dimensão da imagem do hardware no layout de telas largas.

## v5.1 — Exposição Enigma e correção de inicialização

- Usada a imagem PNG transparente fornecida pelo grupo para destacar a Máquina Enigma na primeira era.
- Aplicado um fundo local da sala dos primórdios, desfocado e escurecido, atrás da peça.
- Acrescentados contexto histórico, fatos e fontes de Bletchley Park e do Science Museum.
- Corrigida a constante `CARD_HEIGHT` ausente que interrompia o carregamento do aplicativo.
- Corrigidos estilos duplicados e incompatibilidades de tipos em React Native 0.88.

## v5 — Redesign editorial

- Refatorada a tela de seleção de eras para se aproximar da referência de painel cronológico: marcos alternados, miniaturas, conectores verticais, eixo ciano iluminado e painel escuro com moldura fina.
- Refatorada a exposição para uma composição editorial assimétrica, com hardware em grande escala à esquerda e conteúdo tipográfico à direita em telas largas.
- Adicionados fundo atmosférico com imagem desfocada, arcos ornamentais, tipografia serifada, notas numeradas e miniaturas para navegação entre eras.
- Ajustados cabeçalhos, miniaturas e navegação inferior para telas estreitas.
- Redesenhada a entrada para harmonizar com a nova linguagem editorial.
- Mantida a logo original da Inverter Code e preservados os cinco fundos de sala sem alterações.

## v4 — Fluxo editorial por eras

- Mantida a tela inicial com a logo original da Inverter Code.
- Adicionada a tela de seleção das cinco eras, com linha do tempo horizontal e ações para explorar uma era ou começar pela primeira.
- Substituída a experiência de salas imersivas por uma exposição editorial responsiva.
- Em telas largas, a imagem do hardware aparece ao lado das informações; em telas estreitas, a composição fica empilhada.
- Incluídos créditos e links das imagens do acervo.
- Mantidos sem alteração os cinco arquivos de imagens de salas enviados anteriormente, embora não sejam usados no novo fluxo.

## Observações

O acervo de um hardware por era é uma base inicial de interface. Os textos históricos, a contextualização brasileira e a seleção de novos marcos ainda precisam ser pesquisados, revisados e ampliados antes da entrega final.
