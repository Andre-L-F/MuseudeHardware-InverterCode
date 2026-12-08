# Histórico de versões

## v5.16 — Legibilidade da exposição

- Aumentados o tamanho, o peso e o contraste dos textos descritivos em todas as eras.
- Melhorada a leitura dos textos de complexidade e do contexto brasileiro em telas compactas.

## v5.15 — Retratos nos cards da linha do tempo

- Adicionadas imagens específicas para os cinco cards, sem substituir as peças exibidas dentro de cada era.
- Mantido `contain` nos cards para mostrar retratos e logotipo sem cortes em desktop e celular.
- Incluídos textos alternativos contextualizados, sem atribuir a Enigma a Alan Turing ou o Apple II a Steve Jobs.

## v5.14 — Complexidade algorítmica na exposição

- Adicionada, em cada era, uma análise breve de uma tarefa e sua ordem de crescimento.
- Explicado quando a evolução do hardware reduz o tempo de execução sem mudar a classe assintótica.
- Incluído exemplo de busca binária e de paralelismo em GPU, com suas condições e limites.
- Recolhidas as fontes históricas em um controle expansível para manter as referências disponíveis sem competir com o conteúdo.

## v5.13 — Ajustes mobile e exposição

- Criado layout vertical para a linha do tempo abaixo do breakpoint de desktop, eliminando a rolagem lateral em celular.
- Removido o texto auxiliar que se sobrepunha ao cabeçalho da linha do tempo e as anotações superiores e inferiores da tela inicial.
- Aplicado `SafeAreaProvider`/`SafeAreaView` nas telas para respeitar status bar, recortes e área de navegação.
- Empacotada localmente a imagem NVIDIA H100 licenciada em CC BY 3.0 para garantir carregamento offline.
- Removidos os círculos translúcidos atrás das peças e padronizada a exibição de imagens com `expo-image`.

## v5.12 — Logo de entrada animada

- Substituída a marca estática da tela inicial pelo GIF de glitch enviado pelo grupo.
- Ampliado o espaço da logo e mantido o ajuste responsivo em telas compactas e em paisagem.
- Usado `expo-image` para reproduzir o GIF em Android, iOS e web sem alterar as demais telas.

## v5.11 — Identidade Inverter Code e malha interativa

- Aplicada a paleta preta, cinza e roxa na entrada, seleção de eras e exposição.
- Adicionada uma malha quadriculada sutil no fundo da entrada e da linha do tempo.
- Adaptado o efeito ripple de Aceternity para `View` e `Animated` nativos, sem adicionar dependências.
- Mantidas intactas as imagens de fundo das salas nas exposições.

## v5.10 — Título inicial animado e fonte unificada

- Movido o efeito de texto cifrado para a palavra destacada do título da tela inicial.
- Aplicada a família monoespaçada do sistema a todos os textos e ajustados os títulos para caber em telas estreitas.
- Mantidas a leitura acessível do título final e a preferência por movimento reduzido.

## v5.9 — Título animado e metadados monoespaçados

- Recriado o efeito de texto cifrado em React Native, aplicado uma vez à frase destacada do título da linha do tempo.
- Exibido o título final para leitores de tela e respeitada a preferência do sistema por movimento reduzido.
- Aplicada a família monoespaçada nativa a anos, números e rótulos curtos, mantendo a tipografia editorial nos títulos e textos de leitura.
- Mantida a stack Expo, React Native e TypeScript sem adicionar dependências.

## v5.8 — Contexto brasileiro e transições

- Acrescentado um marco brasileiro em cada período, com fonte consultável na tela de exposição.
- Exibidas referências históricas do artefato como links para leitura complementar.
- Aplicada uma transição breve de opacidade e deslocamento ao navegar entre eras.
- Suavizada a moldura e a linha do tempo para reduzir o brilho neon e reforçar a leitura editorial.
- Alinhado o nome e o intervalo da segunda era aos períodos definidos no Projeto Integrador.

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

O acervo mantém um hardware protagonista por era. Os cinco contextos brasileiros e as referências clicáveis são uma primeira camada editorial; o grupo pode acrescentar novos marcos e revisar as fontes sem alterar a estrutura das telas.
