# Museu Interativo de Hardware — Inverter Code

Aplicativo do Projeto Integrador 2026/2, desenvolvido com Expo, React Native e TypeScript.

## Experiência atual

O fluxo possui três telas e usa a identidade visual Inverter Code: fundo quase preto, malha técnica discreta, superfícies escuras, textos claros e roxo reservado à marca e aos estados ativos. A linha do tempo reage à seleção de uma era com uma onda luminosa que se expande a partir do toque.

O fluxo foi organizado em três telas:

1. **Início:** apresentação da marca Inverter Code e entrada no museu.
2. **Seleção de eras:** linha do tempo interativa com os cinco períodos históricos definidos no documento do PI. O visitante pode selecionar uma era ou começar pela primeira.
3. **Exposição:** cena imersiva com fotografia em tela cheia, hardware em destaque, contexto e navegação entre as eras.

A tela de exposição é responsiva. As imagens de fundo das salas e as peças em primeiro plano foram preservadas. Em telas estreitas, peça e texto se reorganizam verticalmente. Cada era inclui um contexto brasileiro com referência clicável, e as fontes principais do artefato também podem ser abertas na exposição. A troca de capítulo tem uma entrada suave em opacidade e deslocamento. A família monoespaçada é usada em toda a interface: Courier New é priorizada na web e no iOS, com a família monoespaçada do sistema como fallback em Android. A tela inicial revela a palavra destacada do título com uma animação breve.

## Tecnologias

- Expo SDK 58
- `expo-image` para animações GIF e imagens multiplataforma
- `react-native-safe-area-context` para respeitar áreas seguras e barras do sistema
- React Native 0.88
- React 19
- TypeScript
- React Native Web

## Requisitos

- Node.js 22.13 ou superior recomendado
- npm
- Expo Go para executar em dispositivo Android, ou emulador configurado

## Como executar no Windows

Na raiz da pasta `MuseuHardware-Expo`, instale as dependências:

```powershell
npm install
```

Iniciar para celular ou emulador:

```powershell
npx expo start
```

Iniciar diretamente no navegador:

```powershell
npx expo start --web
```

Verificar os tipos TypeScript:

```powershell
npm run typecheck
```

## Integração com o back-end

Ao abrir uma era, o front envia um `POST` para `http://localhost:8080/api/interacoes` com um identificador anônimo da sessão, o ID da era e seu período. O back registra o evento `ACESSO_PERIODO` e define `dataHora` no servidor. A tela continua funcionando se o back-end estiver desligado; nesse caso, a falha aparece apenas no console do desenvolvedor.

Para testar no navegador, inicie o Spring Boot na pasta `Backend_MuseuHardware` com `.\mvnw.cmd spring-boot:run` e, em outro terminal, inicie o front com `npx expo start --web`. Se front e back estiverem no mesmo computador, a URL padrão `localhost:8080` funciona sem configuração adicional.

No Expo Go, copie `.env.example` para `.env`, troque `localhost` pelo IPv4 do computador e reinicie o Expo. O computador e o celular precisam estar na mesma rede Wi-Fi, e o firewall pode precisar liberar a porta 8080.

## Imagens

As imagens da Enigma, dos transistores, do Apple II e do iPhone são arquivos locais fornecidos pelo grupo. A placa-mãe da era 4 continua carregada por URL do Wikimedia Commons; a H100 da era 5 está incluída localmente para funcionar sem conexão. Os créditos, autores, links e licenças estão em [`CREDITOS_DAS_IMAGENS.md`](./CREDITOS_DAS_IMAGENS.md); a origem e a licença das imagens fornecidas pelo grupo ainda precisam ser confirmadas.

As imagens de salas e contextos históricos enviados pelo grupo foram preservadas em `assets/images/`; `bombe-room.png`, `transistor-first-photo.png`, `apple-ii-history.jpg` e `iphone-jobs-2007.png` compõem os fundos das quatro primeiras eras. A H100 está empacotada localmente em `assets/artefatos/nvidia-h100.png`, evitando depender da rede do celular durante a apresentação.

A logo original da Inverter Code permanece em `assets/branding/inverter-code-logo.png`.

## Estrutura principal

```text
assets/
  artefatos/
    enigma.png               # Enigma isolada com transparência
    transistor-bc635.png     # Transistor BC635 isolado com transparência
    iphone-original-pair.png # iPhone original isolado com transparência
    nvidia-h100.png          # NVIDIA H100 local, licenciada sob CC BY 3.0
  branding/
    inverter-code-logo.png
    inverter-code-glitch.gif
  images/                    # Fundos e imagens de contexto do acervo
    Apple_II_tranparent_800.png # Apple II isolado com transparência
src/
  components/
    BackgroundGrid.tsx
    EncryptedText.tsx
    PrimaryButton.tsx
  theme/
    colors.ts
    typography.ts
  data/
    eras.ts                   # Conteúdo e imagens associadas às cinco eras
  screens/
    InicioScreen.tsx
    SelecaoEraScreen.tsx
    ExposicaoScreen.tsx
  types/
    Era.ts
App.tsx
CREDITOS_DAS_IMAGENS.md
```

## Direção visual da versão 5.13

- Fundo Void `#050507`, superfícies `#0C0C10`, malha `#14141B`, textos `#F5F5F7` e `#9A9AA6`, e roxo `#8B5CF6` para marca e estados ativos.
- Família monoespaçada do sistema em toda a interface, com tamanhos ajustados para títulos e textos longos.
- Linha do tempo com marcos alternados, conectores, miniaturas e uma malha discreta no fundo.
- O efeito de onda foi refeito com `View` e `Animated` do React Native; a referência Aceternity usa elementos DOM e utilitários Tailwind, que não são usados diretamente nesta stack.
- Exposição em tela cheia com a nova paleta, preservando as fotografias de fundo das salas.
- Logo de entrada em GIF, ampliada e exibida com preservação da transparência.
- Linha do tempo horizontal em telas largas e vertical em telas menores, sem rolagem lateral.
- Áreas seguras aplicadas às três telas para respeitar notch, barra de status e navegação do celular.
- Removidos o texto auxiliar que colidia com o título da linha do tempo e as anotações superior/inferior da entrada.
- Removidos os halos circulares que ficavam atrás dos artefatos na exposição.
- Na primeira era, a fotografia da sala da Bombe cobre o fundo; a Enigma aparece em primeiro plano e o contexto integra a mesma cena.
- Notas numeradas, listas de fontes e fichas de imagem não aparecem na interface da exposição.

## Correções desta atualização

- Definida a altura ausente dos cartões da linha do tempo (`CARD_HEIGHT`), que causava uma exceção durante o carregamento do app e podia resultar em tela branca.
- Removidos estilos duplicados e ajustadas propriedades de `StatusBar` e `StyleSheet` para as versões declaradas no projeto.
- Adicionado o arquivo local da Enigma com transparência e referências históricas clicáveis.

## Estado do conteúdo

O acervo exibido nesta versão tem um hardware protagonista por era. Cada período também apresenta um marco brasileiro relacionado à história do hardware, com referência consultável na própria tela. O conteúdo pode ser ampliado na estrutura `src/data/eras.ts` sem reconstruir as telas. A pesquisa de novos artefatos e a confirmação da origem/licença das imagens fornecidas pelo grupo continuam como trabalho editorial.

## Próximas etapas

1. Revisar e ampliar a pesquisa histórica e incluir novos marcos por período.
2. Confirmar a origem e a licença das imagens fornecidas pelo grupo.
3. Demonstrar o registro das interações na API Spring Boot durante a apresentação.
4. Realizar avaliação heurística e registrar as melhorias de interface.
