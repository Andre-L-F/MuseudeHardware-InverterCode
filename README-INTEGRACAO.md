# Museu Interativo de Hardware — front e back integrados

Este pacote reúne o app Expo, a API Spring Boot/H2 e a documentação de testes enviada pelo grupo.

## Executar localmente

Pré-requisitos: Node.js e Java 21. Use dois terminais, mantendo o backend rodando enquanto navega pelo museu.

**Terminal 1 — back-end**

```powershell
cd Backend_MuseuHardware
.\mvnw.cmd spring-boot:run
```

O Spring inicia em `http://localhost:8080` e grava os registros no H2 em arquivo.

**Terminal 2 — front-end para navegador**

```powershell
cd MuseuHardware-Expo
npm install
npx expo start --web -c
```

Quando o visitante abre uma era, o front envia um evento `ACESSO_PERIODO` para `POST /api/interacoes`. O registro contém o ID da era, o intervalo histórico e um identificador aleatório de sessão; não envia nome, e-mail ou outros dados pessoais. A data e a hora são geradas pelo servidor.

O front usa `http://localhost:8080` por padrão. Para testar pelo Expo Go no celular, copie `MuseuHardware-Expo/.env.example` para `MuseuHardware-Expo/.env`, substitua `localhost` pelo IPv4 do computador na rede Wi-Fi e reinicie o Expo. Se necessário, libere a porta 8080 no firewall do computador.

Se o backend estiver desligado, a navegação do museu continua funcionando; o registro não é salvo e a falha aparece no console do desenvolvedor.

## Conferir os registros no H2

Com o backend no ar, abra `http://localhost:8080/h2-console` e use:

- JDBC URL: `jdbc:h2:file:./data/museudb`
- User Name: `sa`
- Password: deixe em branco

Consulta útil:

```sql
SELECT * FROM INTERACOES ORDER BY DATA_HORA DESC;
```

## Sobre os testes

Os testes unitários são complementares ao backend e estão em `Backend_MuseuHardware/src/test/java`. `InteracaoServiceTest` testa regras do serviço com o repositório simulado por Mockito; `InteracaoModelTest` testa os modelos e o polimorfismo sem subir Spring ou H2. `MuseuHardwareApplicationTests` verifica apenas se o contexto Spring carrega.

Esses testes não simulam uma chamada HTTP do Expo, CORS nem a gravação de uma requisição real no H2. A integração foi feita no front seguindo o contrato do controlador e do DTO do backend. O código da aplicação está no repositório [Andre-L-F/MuseudeHardware-InverterCode](https://github.com/Andre-L-F/MuseudeHardware-InverterCode); o ZIP enviado também inclui os dois testes unitários e o relatório em PDF, que ainda não aparecem na branch `main` do repositório.
