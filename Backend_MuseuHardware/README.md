# Museu Interativo de Hardware — API REST de Analytics

API REST em **Java (Spring Boot)** responsável por **receber, validar, armazenar e consultar dados anônimos de interação** dos visitantes do **Museu Interativo de Hardware** (versão Web Responsiva / React Native, sem login e sem gamificação).

Todo o conteúdo histórico do museu (períodos, textos, imagens e destaques brasileiros) reside no front-end. Este back-end atua exclusivamente como coletor e consultor de telemetria anônima para fins de Analytics.

---

## 1. Como Executar o Projeto Localmente

### Pré-requisitos
- **Java 21** (compatível com o `pom.xml` configurado no projeto; o código também utiliza apenas recursos compatíveis com Java 17+)
- **Maven** (ou o wrapper `./mvnw` / `mvnw.cmd` incluído na raiz)

### Executando a aplicação
No diretório raiz do projeto, execute:

```bash
# Windows (PowerShell ou CMD)
.\mvnw.cmd spring-boot:run

# Linux / macOS
./mvnw spring-boot:run
```

A API iniciará na porta **`8080`** escutando em **`0.0.0.0`** (`server.address=0.0.0.0`), pronta para receber chamadas locais e da rede Wi-Fi.

### Acessando pelo Celular (React Native / Expo na mesma rede Wi-Fi)
1. Certifique-se de que o computador e o celular estão conectados na **mesma rede Wi-Fi**.
2. Descubra o IP local da sua máquina na rede:
   - **Windows:** execute `ipconfig` e copie o **Endereço IPv4** (ex.: `192.168.1.15`).
   - **Linux/macOS:** execute `hostname -I` ou `ifconfig`.
3. No front-end (React Native / Expo), aponte a URL base das requisições para:
   ```
   http://SEU_IP_LOCAL:8080/api/interacoes
   ```
   Exemplo: `http://192.168.1.15:8080/api/interacoes`.
4. Caso o Firewall do Windows bloqueie o primeiro acesso externo, libere a porta TCP `8080` para redes privadas.
5. O CORS está liberado em `CorsConfig` para todas as origens (`*`), headers (`*`) e métodos `GET`, `POST` e `OPTIONS`.

### Acessando o Console H2 (`/h2-console`)
Os dados são persistidos em arquivo local (`./data/museudb.mv.db`), permanecendo salvos mesmo após reiniciar o servidor.

1. Com a API rodando, abra no navegador:
   ```
   http://localhost:8080/h2-console
   ```
2. Preencha os campos de conexão exatamente como abaixo:
   - **JDBC URL:** `jdbc:h2:file:./data/museudb`
   - **User Name:** `sa`
   - **Password:** *(deixe em branco)*
3. Clique em **Connect** e execute consultas na tabela `INTERACOES` (ex.: `SELECT * FROM INTERACOES;`).

---

## 2. Endpoints Disponíveis

Base URL: `/api/interacoes`

| Método | Endpoint | Status | Descrição |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/interacoes` | `201 Created` | Registra uma nova interação anônima (`InteracaoConteudo` se `itemAcessado` vier preenchido; caso contrário, `InteracaoNavegacao`). |
| `GET` | `/api/interacoes` | `200 OK` | Lista todas as interações gravadas no banco. |
| `GET` | `/api/interacoes/sessao/{sessaoId}` | `200 OK` | Lista todas as interações de uma sessão anônima específica, ordenadas por `dataHora` crescente. |
| `GET` | `/api/interacoes/resumo` | `200 OK` | Retorna o resumo consolidado para Analytics via Java Streams. |

### Exemplos de Requisição e Resposta

#### `POST /api/interacoes` (Exemplo 1: Navegação)
**Envio (JSON):**
```json
{
  "sessaoId": "anon-8f3c1a2b",
  "tipoEvento": "ACESSO_PERIODO",
  "telaOuFase": "Rolo_LinhaDoTempo_1970",
  "periodo": "1970-1979: Microprocessadores",
  "eixoTematico": "Hardware"
}
```

**Resposta (`201 Created`):**
```json
{
  "id": 1,
  "categoria": "NAVEGACAO",
  "sessaoId": "anon-8f3c1a2b",
  "tipoEvento": "ACESSO_PERIODO",
  "telaOuFase": "Rolo_LinhaDoTempo_1970",
  "dataHora": "2026-12-01T23:40:12.345678",
  "periodo": "1970-1979: Microprocessadores",
  "eixoTematico": "Hardware",
  "resumoAnalitico": "Navegacao [ACESSO_PERIODO] na secao 'Rolo_LinhaDoTempo_1970' (Periodo: 1970-1979: Microprocessadores | Eixo: Hardware)"
}
```

#### `POST /api/interacoes` (Exemplo 2: Abertura de Conteúdo / Destaque Brasileiro)
**Envio (JSON):**
```json
{
  "sessaoId": "anon-8f3c1a2b",
  "tipoEvento": "ABERTURA_CONTEUDO",
  "telaOuFase": "Destaques_Brasil",
  "itemAcessado": "Patinho Feio (USP - 1972)",
  "destaqueBrasileiro": true,
  "tempoLeituraSegundos": 45
}
```

**Resposta (`201 Created`):**
```json
{
  "id": 2,
  "categoria": "CONTEUDO",
  "sessaoId": "anon-8f3c1a2b",
  "tipoEvento": "ABERTURA_CONTEUDO",
  "telaOuFase": "Destaques_Brasil",
  "dataHora": "2026-12-01T23:41:05.120450",
  "itemAcessado": "Patinho Feio (USP - 1972)",
  "destaqueBrasileiro": true,
  "tempoLeituraSegundos": 45,
  "resumoAnalitico": "Conteudo [ABERTURA_CONTEUDO] item 'Patinho Feio (USP - 1972)' (Destaque Brasileiro) na secao 'Destaques_Brasil' - 45s de leitura"
}
```

#### `POST /api/interacoes` (Exemplo 3: Erro de Validação — `400 Bad Request`)
**Envio inválido (JSON sem campos obrigatórios):**
```json
{
  "sessaoId": "",
  "tipoEvento": "ACESSO_PERIODO"
}
```

**Resposta (`400 Bad Request`):**
```json
{
  "timestamp": "2026-12-01T23:42:00.111222",
  "status": 400,
  "erro": "Erro de validacao",
  "mensagem": "Um ou mais campos obrigatorios estao invalidos ou ausentes.",
  "campos": {
    "sessaoId": "O campo 'sessaoId' e obrigatorio.",
    "telaOuFase": "O campo 'telaOuFase' e obrigatorio."
  }
}
```

#### `GET /api/interacoes/resumo` (`200 OK`)
**Resposta:**
```json
{
  "totalInteracoes": 2,
  "contagemPorTipoEvento": {
    "ACESSO_PERIODO": 1,
    "ABERTURA_CONTEUDO": 1
  },
  "contagemPorTelaOuFase": {
    "Rolo_LinhaDoTempo_1970": 1,
    "Destaques_Brasil": 1
  }
}
```

---

## 3. Modelo de Dados para Analytics (Tabela `interacoes`)

Todas as interações são persistidas em uma única tabela (`interacoes`) via estratégia JPA `SINGLE_TABLE`, mantendo consultas analíticas diretas e sem joins desnecessários:

| Coluna | Tipo | Obrigatória | Descrição Analítica |
| :--- | :--- | :---: | :--- |
| `id` | `BIGINT` (PK) | Sim | Chave primária autoincremental do registro. |
| `categoria` | `VARCHAR` | Sim | Coluna discriminadora JPA (`NAVEGACAO` ou `CONTEUDO`), identificando o tipo da interação. |
| `sessao_id` | `VARCHAR(120)` | Sim | Identificador anônimo da visita gerado no front-end, permitindo reconstruir o funil/jornada da sessão. |
| `tipo_evento` | `VARCHAR(100)` | Sim | Nome livre do evento (ex.: `ACESSO_PERIODO`, `ABERTURA_CONTEUDO`, `CLIQUES_FILTRO`). |
| `tela_ou_fase` | `VARCHAR(150)` | Sim | Seção ou fase do rolo contínuo em que o visitante estava ao interagir. |
| `data_hora` | `TIMESTAMP` | Sim | Carimbo temporal preenchido no servidor (`LocalDateTime.now()`) no momento exato do registro. |
| `periodo` | `VARCHAR(120)` | Não | Período histórico navegado ou filtrado (`InteracaoNavegacao`). |
| `eixo_tematico` | `VARCHAR(100)` | Não | Eixo temático explorado, com padrão `"Hardware"` (`InteracaoNavegacao`). |
| `item_acessado` | `VARCHAR(180)` | Não | Nome/identificador do card, imagem ou referência aberta (`InteracaoConteudo`). |
| `destaque_brasileiro` | `BOOLEAN` | Não | Indica se o item acessado faz parte do acervo de hardware brasileiro (`InteracaoConteudo`). |
| `tempo_leitura_segundos` | `INTEGER` | Não | Tempo opcional de permanência/leitura no conteúdo em segundos (`InteracaoConteudo`). |

---

## 4. Aplicação de Paradigmas (POO e Streams)

A tabela abaixo mapeia exatamente onde cada conceito exigido foi implementado no código-fonte:

| Paradigma / Conceito | Classe(s) e Método(s) | Como foi aplicado |
| :--- | :--- | :--- |
| **Encapsulamento** | `InteracaoBase`, `InteracaoNavegacao`, `InteracaoConteudo`, `InteracaoRequestDTO`, `InteracaoResponseDTO`, `ResumoAnalyticsDTO`, `ErroValidacaoDTO` | Todos os atributos das entidades e DTOs são `private`, acessados e modificados exclusivamente por getters/setters públicos (incluindo normalização de valor padrão em `InteracaoNavegacao.setEixoTematico()`). |
| **Abstração** | `InteracaoBase` e método abstrato `InteracaoBase.gerarResumoAnalitico()` | `InteracaoBase` define a estrutura comum e o contrato abstrato `gerarResumoAnalitico()` sem poder ser instanciada diretamente. |
| **Herança** | `InteracaoNavegacao extends InteracaoBase` e `InteracaoConteudo extends InteracaoBase` | Ambas as subclasses herdam os atributos comuns (`id`, `sessaoId`, `tipoEvento`, `telaOuFase`, `dataHora`), reutilizam o construtor `super(...)` e especializam apenas seus campos específicos na tabela única `interacoes`. |
| **Polimorfismo** | `InteracaoNavegacao.gerarResumoAnalitico()`, `InteracaoConteudo.gerarResumoAnalitico()`, `InteracaoService.construirEntidade()` e `InteracaoResponseDTO.fromEntity(InteracaoBase)` | `InteracaoService` trata o objeto salvo pelo tipo base `InteracaoBase`, e `InteracaoResponseDTO.fromEntity(...)` invoca `interacao.gerarResumoAnalitico()`, executando dinamicamente a implementação da subclasse concreta em tempo de execução. |
| **Arquitetura MVC em Camadas** | Pacotes `config`, `controller`, `service`, `repository`, `model`, `dto`, `exception` | Separação clara de responsabilidades: `InteracaoController` expõe as rotas HTTP, `InteracaoService` concentra as regras de negócio, `InteracaoRepository` abstrai o acesso ao H2, `model` define o domínio JPA, `dto` isola contratos de entrada/saída, `exception` trata erros globalmente e `config` gerencia CORS. |
| **Java Streams** | `InteracaoService.listarTodas()`, `InteracaoService.listarPorSessao(String)` e `InteracaoService.gerarResumoAnalytics()` | Uso de `.stream().map(InteracaoResponseDTO::fromEntity).toList()` para transformação das entidades em DTOs e `Collectors.groupingBy(..., Collectors.counting())` sobre `InteracaoBase::getTipoEvento` e `InteracaoBase::getTelaOuFase` para consolidar as métricas de Analytics. |
