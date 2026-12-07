import type { Era } from '../types/Era';

/**
 * Acervo inicial do Museu Interativo de Hardware.
 * As imagens locais e as imagens servidas pelo Wikimedia Commons mantêm
 * atribuição e licença em exhibit.imageCredit.
 */
export const eras: Era[] = [
  {
    id: 'primordios',
    title: 'Primórdios da Computação',
    shortTitle: 'Primórdios',
    period: 'ANTES DE 1950',
    periodRange: 'Antes de 1950',
    tagline: 'A mecanização transforma cálculos e comunicações.',
    description:
      'Dos instrumentos de cálculo às máquinas mecânicas e eletromecânicas, esta era reúne os fundamentos que abriram caminho para os primeiros computadores. A mecanização do processamento de dados mostrou que tarefas repetitivas poderiam ser realizadas com mais velocidade e regularidade.',
    accent: '#D9A45B',
    exhibit: {
      name: 'Máquina Enigma',
      year: 'C. 1930',
      category: 'Máquina eletromecânica de cifragem',
      description:
        'Com rotores eletromecânicos, a Enigma transformava letras em cifras e protegeu comunicações militares alemãs durante a Segunda Guerra Mundial. Em Bletchley Park, Alan Turing contribuiu para desenvolver a Bombe, máquina que ajudava a testar configurações e avançava o trabalho anterior de criptógrafos poloneses.',
      facts: [
        'Rotores e circuitos elétricos alteravam a substituição das letras a cada tecla pressionada.',
        'A máquina era usada para cifrar mensagens; a transmissão ocorria por rádio em código Morse.',
        'A Bombe de Turing mecanizou parte da busca por configurações da Enigma, apoiada no trabalho polonês anterior à guerra.',
      ],
      image: require('../../assets/artefatos/enigma.png'),
      imageAlt: 'Máquina Enigma em destaque, recortada sobre fundo transparente.',
      imageCredit: {
        creator: 'Não informado',
        sourceName: 'Arquivo fornecido pelo grupo',
        sourceUrl: '',
        license: 'Origem e licença a confirmar',
        licenseUrl: '',
      },
      historicalSources: [
        {
          label: 'Bletchley Park · Alan Turing e a Enigma',
          url: 'https://bletchleypark.org.uk/wp-content/uploads/record_attachments/1800.pdf',
        },
        {
          label: 'Science Museum · Breaking Enigma',
          url: 'https://blog.sciencemuseum.org.uk/breaking-enigma-a-story-of-european-co-operation/',
        },
      ],
    },
  },
  {
    id: 'fundacao',
    title: 'Transistores e Eletrônica',
    shortTitle: 'Transistores',
    period: '1947 – 1970',
    periodRange: '1947 a 1970',
    tagline: 'A eletrônica de estado sólido abre caminho para máquinas menores.',
    description:
      'A descoberta do transistor de contato pontual nos Bell Labs, em 1947, abriu caminho para componentes menores e mais eficientes do que as válvulas. O avanço dos transistores de junção e de silício impulsionou a eletrônica e preparou o terreno para computadores mais compactos.',
    accent: '#C78A4B',
    exhibit: {
      name: 'A evolução do transistor',
      year: '1947+',
      category: 'Do protótipo de germânio ao BC635 de silício',
      description:
        'Em 1947, John Bardeen e Walter Brattain demonstraram o primeiro transistor de contato pontual nos Bell Labs, com contribuições teóricas de William Shockley. Essa descoberta ajudou a substituir válvulas em diversas aplicações e impulsionou a miniaturização dos circuitos. O BC635 em primeiro plano é um exemplo posterior: um transistor NPN de silício.',
      facts: [
        'O primeiro transistor de contato pontual foi demonstrado em 1947 por John Bardeen e Walter Brattain.',
        'William Shockley contribuiu para a teoria e para o desenvolvimento posterior dos transistores de junção.',
        'O BC635 em destaque é um transistor NPN de silício, uma geração posterior ao protótipo histórico.',
      ],
      image: require('../../assets/artefatos/transistor-bc635.png'),
      imageAlt: 'Transistor BC635 NPN de silício isolado e destacado sobre fundo transparente.',
      imageCredit: {
        creator: 'Não informado',
        sourceName: 'Imagem do BC635 fornecida pelo grupo',
        sourceUrl: '',
        license: 'Origem e licença a confirmar',
        licenseUrl: '',
      },
      historicalSources: [
        {
          label: 'Nobel Prize · O primeiro transistor',
          url: 'https://educationalgames.nobelprize.org/educational/physics/transistor/function/firsttransistor.html',
        },
        {
          label: 'Nobel Prize · palestra de John Bardeen sobre o transistor de contato pontual',
          url: 'https://www.nobelprize.org/uploads/2018/06/bardeen-lecture.pdf',
        },
      ],
    },
  },
  {
    id: 'expansao',
    title: 'Expansão da Computação',
    shortTitle: 'Expansão',
    period: '1970 – 1990',
    periodRange: '1970 a 1990',
    tagline: 'O computador pessoal entra nas casas, escolas e negócios.',
    description:
      'Os microprocessadores ajudaram a tornar os computadores menores e mais acessíveis. Modelos como o Apple II ampliaram o uso da computação em casa, na educação e em pequenos negócios, preparando o terreno para a popularização do computador pessoal.',
    accent: '#D9B65C',
    exhibit: {
      name: 'Apple II',
      year: '1977',
      category: 'Microcomputador pessoal com gráficos coloridos',
      description:
        'Projetado por Steve Wozniak e lançado em 1977, o Apple II combinava teclado integrado, BASIC, gráficos coloridos e possibilidade de expansão. O Disk II, lançado em 1978, facilitou o armazenamento de programas; em 1979, o VisiCalc ajudou a levar o computador pessoal para escolas, lares e negócios.',
      facts: [
        'Steve Wozniak projetou o Apple II, apresentado em 1977.',
        'A unidade de disquete Disk II chegou em 1978.',
        'O VisiCalc, lançado para o Apple II em 1979, ampliou sua adoção em negócios.',
      ],
      image: require('../../assets/images/Apple_II_tranparent_800.png'),
      imageAlt: 'Computador Apple II completo em destaque, com monitor, unidades de disquete e teclado.',
      imageCredit: {
        creator: 'Não informado',
        sourceName: 'Imagem do Apple II fornecida pelo grupo',
        sourceUrl: '',
        license: 'Origem e licença a confirmar',
        licenseUrl: '',
      },
      historicalSources: [
        {
          label: 'Computer History Museum · Apple II',
          url: 'https://www.computerhistory.org/revolution/personal-computers/17/300/1047',
        },
        {
          label: 'Smithsonian · Apple II Microcomputer',
          url: 'https://www.si.edu/object/apple-ii-microcomputer:nmah_334638',
        },
      ],
    },
  },
  {
    id: 'internet',
    title: 'Internet e Conectividade',
    shortTitle: 'iPhone',
    period: '1990 – 2010',
    periodRange: '1990 a 2010',
    tagline: 'O computador e a rede passam a caber no bolso.',
    description:
      'A convergência entre computação pessoal e redes móveis levou comunicação, navegação, música e software para um dispositivo de bolso. O iPhone tornou essa mudança visível ao combinar funções de telefone, tocador de música e acesso à internet em uma tela multitoque; depois, smartphones e aplicativos ampliaram o acesso cotidiano a serviços digitais.',
    accent: '#54BCEB',
    exhibit: {
      name: 'iPhone (1ª geração)',
      year: '2007',
      category: 'Smartphone multitoque com internet móvel',
      description:
        'Apresentado por Steve Jobs em 9 de janeiro de 2007, o iPhone reuniu telefone móvel, iPod com controles por toque e comunicação pela internet em um aparelho de bolso. A tela multitoque e o software colocaram navegação, comunicação e mídia no mesmo dispositivo, ajudando a redefinir a relação cotidiana com a computação. O primeiro modelo começou a ser vendido nos Estados Unidos em 29 de junho de 2007.',
      facts: [
        'Steve Jobs apresentou o iPhone em 9 de janeiro de 2007 como telefone, iPod com tela ampla e dispositivo de comunicação pela internet.',
        'A interface multitoque permitia controlar o aparelho diretamente com os dedos.',
        'O primeiro iPhone chegou às lojas dos Estados Unidos em 29 de junho de 2007.',
      ],
      image: require('../../assets/artefatos/iphone-original-pair.png'),
      imageAlt: 'iPhone de primeira geração visto de frente e por trás, recortado sobre fundo transparente.',
      imageCredit: {
        creator: 'Imagem fornecida pelo grupo; recorte com edição assistida por IA',
        sourceName: 'iPhone de primeira geração fornecido pelo grupo',
        sourceUrl: '',
        license: 'Origem e licença a confirmar',
        licenseUrl: '',
      },
      historicalSources: [
        {
          label: 'Apple · apresentação do iPhone, 9 de janeiro de 2007',
          url: 'https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/',
        },
        {
          label: 'Apple · início das vendas do iPhone, 29 de junho de 2007',
          url: 'https://www.apple.com/newsroom/2007/06/28iPhone-Premieres-This-Friday-Night-at-Apple-Retail-Stores/',
        },
      ],
    },
  },
  {
    id: 'digital',
    title: 'Era Digital e Inteligência Artificial',
    shortTitle: 'Era digital e IA',
    period: '2010 – PRESENTE',
    periodRange: '2010 até o presente',
    tagline: 'O processamento paralelo impulsiona novas possibilidades.',
    description:
      'A computação contemporânea depende de processadores multicore, GPUs, aceleradores especializados, memória de alta largura de banda e infraestrutura em nuvem. Esses componentes sustentam aplicações móveis, serviços digitais e sistemas modernos de inteligência artificial.',
    accent: '#B58BFA',
    exhibit: {
      name: 'NVIDIA H100',
      year: '2022',
      category: 'GPU aceleradora para centros de dados e IA',
      description:
        'A NVIDIA H100 é uma GPU baseada na arquitetura Hopper, projetada para cargas de trabalho de alto desempenho, incluindo treinamento e inferência de modelos de inteligência artificial. Ela representa a especialização crescente do hardware para executar operações paralelas em grande escala.',
      facts: [
        'A arquitetura Hopper foi anunciada pela NVIDIA em 2022.',
        'A H100 utiliza memória de alta largura de banda e recursos voltados a computação acelerada.',
        'Aceleradores como esse são utilizados em servidores e clusters para cargas de trabalho de IA e computação científica.',
      ],
      image: {
        uri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/NVIDIA_H100_%28%E6%9E%81%E5%AE%A2%E6%B9%BEGeekerwan%29_001.png/1280px-NVIDIA_H100_%28%E6%9E%81%E5%AE%A2%E6%B9%BEGeekerwan%29_001.png',
      },
      imageAlt: 'Aceleradora NVIDIA H100 baseada na arquitetura Hopper.',
      imageCredit: {
        creator: '极客湾Geekerwan',
        sourceName: 'Wikimedia Commons — NVIDIA H100 (Geekerwan) 001.png',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:NVIDIA_H100_(极客湾Geekerwan)_001.png',
        license: 'CC BY 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
      },
    },
  },
];
