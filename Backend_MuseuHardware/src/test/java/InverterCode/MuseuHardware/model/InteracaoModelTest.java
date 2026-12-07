package InverterCode.MuseuHardware.model;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import InverterCode.MuseuHardware.dto.InteracaoResponseDTO;
import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

/**
 * TESTE UNITARIO 2 - Modelo de dominio (heranca e polimorfismo).
 *
 * Testa o metodo abstrato InteracaoBase.gerarResumoAnalitico(), implementado de
 * forma diferente em InteracaoConteudo e InteracaoNavegacao, e a conversao
 * polimorfica feita por InteracaoResponseDTO.fromEntity().
 *
 * E um teste unitario "puro": nao usa Spring, banco de dados nem mocks.
 */
class InteracaoModelTest {

    private static final LocalDateTime AGORA = LocalDateTime.of(2026, 12, 1, 10, 0);

    @Test
    @DisplayName("InteracaoConteudo: resumo de um Destaque Brasileiro com tempo de leitura informado")
    void resumoDeConteudoDestaqueBrasileiroComTempo() {
        InteracaoConteudo interacao = new InteracaoConteudo(
                "anon-1", "ABERTURA_CONTEUDO", "Destaques_Brasil", AGORA,
                "Patinho Feio (USP - 1972)", true, 45);

        assertEquals("Conteudo [ABERTURA_CONTEUDO] item 'Patinho Feio (USP - 1972)' "
                + "(Destaque Brasileiro) na secao 'Destaques_Brasil' - 45s de leitura",
                interacao.gerarResumoAnalitico());
    }

    @Test
    @DisplayName("InteracaoConteudo: sem destaque e sem tempo => 'Acervo Geral' e 'tempo nao informado'")
    void resumoDeConteudoAcervoGeralSemTempo() {
        InteracaoConteudo interacao = new InteracaoConteudo(
                "anon-2", "CLIQUE_CARD", "Linha_Do_Tempo", AGORA,
                "ENIAC", false, null);

        assertEquals("Conteudo [CLIQUE_CARD] item 'ENIAC' (Acervo Geral) "
                + "na secao 'Linha_Do_Tempo' - tempo nao informado",
                interacao.gerarResumoAnalitico());
    }

    @Test
    @DisplayName("InteracaoNavegacao: eixo tematico em branco vira 'Hardware' e periodo ausente vira 'nao especificado'")
    void resumoDeNavegacaoAplicaValoresPadrao() {
        InteracaoNavegacao interacao = new InteracaoNavegacao(
                "anon-3", "ACESSO_PERIODO", "Rolo_LinhaDoTempo_1980", AGORA,
                null, "   ");

        // Encapsulamento: a regra de valor padrao fica dentro do setter
        assertEquals("Hardware", interacao.getEixoTematico());

        assertEquals("Navegacao [ACESSO_PERIODO] na secao 'Rolo_LinhaDoTempo_1980' "
                + "(Periodo: nao especificado | Eixo: Hardware)",
                interacao.gerarResumoAnalitico());
    }

    @Test
    @DisplayName("Polimorfismo: a mesma chamada (via InteracaoBase) executa a implementacao de cada subclasse")
    void polimorfismoEscolheImplementacaoDaSubclasse() {
        // A lista guarda objetos pelo tipo ABSTRATO; a JVM escolhe o metodo em tempo de execucao
        List<InteracaoBase> interacoes = List.of(
                new InteracaoNavegacao("s", "ACESSO_PERIODO", "Rolo_1970", AGORA, "1970-1979", "Hardware"),
                new InteracaoConteudo("s", "ABERTURA_CONTEUDO", "Destaques_Brasil", AGORA, "Item", true, 10));

        assertTrue(interacoes.get(0).gerarResumoAnalitico().startsWith("Navegacao ["));
        assertTrue(interacoes.get(1).gerarResumoAnalitico().startsWith("Conteudo ["));

        // O DTO de resposta tambem identifica a categoria correta de cada subclasse
        assertEquals("NAVEGACAO", InteracaoResponseDTO.fromEntity(interacoes.get(0)).getCategoria());
        assertEquals("CONTEUDO", InteracaoResponseDTO.fromEntity(interacoes.get(1)).getCategoria());
    }
}
