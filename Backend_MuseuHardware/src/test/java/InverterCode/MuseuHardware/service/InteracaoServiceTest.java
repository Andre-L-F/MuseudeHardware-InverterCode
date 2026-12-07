package InverterCode.MuseuHardware.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertInstanceOf;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import InverterCode.MuseuHardware.dto.InteracaoRequestDTO;
import InverterCode.MuseuHardware.dto.InteracaoResponseDTO;
import InverterCode.MuseuHardware.dto.ResumoAnalyticsDTO;
import InverterCode.MuseuHardware.model.InteracaoBase;
import InverterCode.MuseuHardware.model.InteracaoConteudo;
import InverterCode.MuseuHardware.model.InteracaoNavegacao;
import InverterCode.MuseuHardware.repository.InteracaoRepository;
import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * TESTE UNITARIO 1 - InteracaoService (camada de servico).
 *
 * Testa as regras de negocio do servico de forma ISOLADA: o repositorio JPA e
 * substituido por um mock (Mockito), portanto nenhum banco de dados H2 e usado
 * e o contexto do Spring nao e carregado.
 *
 * Regras cobertas:
 *  - escolha da subclasse concreta (Conteudo x Navegacao) em registrarInteracao();
 *  - normalizacao dos dados de entrada (trim e eixo tematico padrao "Hardware");
 *  - consolidacao de metricas com Java Streams em gerarResumoAnalytics().
 */
@ExtendWith(MockitoExtension.class)
class InteracaoServiceTest {

    /** Duble do repositorio: simula o acesso ao banco sem usar o banco. */
    @Mock
    private InteracaoRepository interacaoRepository;

    /** Classe sob teste: recebe o mock pelo construtor. */
    @InjectMocks
    private InteracaoService interacaoService;

    // ------------------------------------------------------------------
    // Metodos auxiliares para montar os dados de cada cenario
    // ------------------------------------------------------------------

    private InteracaoRequestDTO requestBase(String sessaoId, String tipoEvento, String telaOuFase) {
        InteracaoRequestDTO dto = new InteracaoRequestDTO();
        dto.setSessaoId(sessaoId);
        dto.setTipoEvento(tipoEvento);
        dto.setTelaOuFase(telaOuFase);
        return dto;
    }

    private InteracaoNavegacao navegacao(String tipoEvento, String telaOuFase) {
        return new InteracaoNavegacao("sessao-1", tipoEvento, telaOuFase, LocalDateTime.now(), null, null);
    }

    private InteracaoConteudo conteudo(String tipoEvento, String telaOuFase) {
        return new InteracaoConteudo("sessao-1", tipoEvento, telaOuFase, LocalDateTime.now(),
                "Item qualquer", false, null);
    }

    // ------------------------------------------------------------------
    // CENARIO 1: com itemAcessado => InteracaoConteudo
    // ------------------------------------------------------------------

    @Test
    @DisplayName("Com itemAcessado preenchido, registra uma InteracaoConteudo (e remove espacos extras)")
    void registrarComItemAcessadoCriaInteracaoConteudo() {
        // ARRANGE (preparar)
        InteracaoRequestDTO dto = requestBase("  anon-8f3c1a2b  ", "ABERTURA_CONTEUDO", "Destaques_Brasil");
        dto.setItemAcessado("Patinho Feio (USP - 1972)");
        dto.setDestaqueBrasileiro(true);
        dto.setTempoLeituraSegundos(45);

        // O mock devolve a propria entidade recebida, como o JPA faria ao salvar
        when(interacaoRepository.save(any(InteracaoBase.class)))
                .thenAnswer(invocacao -> invocacao.getArgument(0));

        // ACT (executar)
        InteracaoResponseDTO resposta = interacaoService.registrarInteracao(dto);

        // ASSERT (verificar) - a entidade enviada ao repositorio
        ArgumentCaptor<InteracaoBase> captor = ArgumentCaptor.forClass(InteracaoBase.class);
        verify(interacaoRepository).save(captor.capture());
        assertInstanceOf(InteracaoConteudo.class, captor.getValue(),
                "Com itemAcessado deve ser criada uma InteracaoConteudo");

        // ASSERT - o DTO de resposta
        assertEquals("CONTEUDO", resposta.getCategoria());
        assertEquals("anon-8f3c1a2b", resposta.getSessaoId(), "O sessaoId deve vir sem espacos nas pontas");
        assertEquals("Patinho Feio (USP - 1972)", resposta.getItemAcessado());
        assertEquals(Boolean.TRUE, resposta.getDestaqueBrasileiro());
        assertEquals(45, resposta.getTempoLeituraSegundos());
        assertNotNull(resposta.getDataHora(), "A data/hora deve ser atribuida pelo servidor");
        assertEquals("Conteudo [ABERTURA_CONTEUDO] item 'Patinho Feio (USP - 1972)' "
                + "(Destaque Brasileiro) na secao 'Destaques_Brasil' - 45s de leitura",
                resposta.getResumoAnalitico());
    }

    // ------------------------------------------------------------------
    // CENARIO 2: sem itemAcessado => InteracaoNavegacao
    // ------------------------------------------------------------------

    @Test
    @DisplayName("Sem itemAcessado (vazio/em branco), registra uma InteracaoNavegacao com eixo padrao 'Hardware'")
    void registrarSemItemAcessadoCriaInteracaoNavegacao() {
        InteracaoRequestDTO dto = requestBase("anon-1", "ACESSO_PERIODO", "Rolo_LinhaDoTempo_1970");
        dto.setItemAcessado("   ");                        // em branco: NAO conta como item
        dto.setPeriodo("1970-1979: Microprocessadores");
        dto.setEixoTematico(null);                         // nao informado: deve virar "Hardware"

        when(interacaoRepository.save(any(InteracaoBase.class)))
                .thenAnswer(invocacao -> invocacao.getArgument(0));

        InteracaoResponseDTO resposta = interacaoService.registrarInteracao(dto);

        ArgumentCaptor<InteracaoBase> captor = ArgumentCaptor.forClass(InteracaoBase.class);
        verify(interacaoRepository).save(captor.capture());
        assertInstanceOf(InteracaoNavegacao.class, captor.getValue(),
                "Sem itemAcessado deve ser criada uma InteracaoNavegacao");

        assertEquals("NAVEGACAO", resposta.getCategoria());
        assertEquals("Hardware", resposta.getEixoTematico());
        assertEquals("1970-1979: Microprocessadores", resposta.getPeriodo());
        assertNull(resposta.getItemAcessado(), "Campos de conteudo nao se aplicam a navegacao");
        assertEquals("Navegacao [ACESSO_PERIODO] na secao 'Rolo_LinhaDoTempo_1970' "
                + "(Periodo: 1970-1979: Microprocessadores | Eixo: Hardware)",
                resposta.getResumoAnalitico());
    }

    // ------------------------------------------------------------------
    // CENARIO 3: resumo de Analytics com Streams (groupingBy + counting)
    // ------------------------------------------------------------------

    @Test
    @DisplayName("gerarResumoAnalytics agrupa e conta corretamente por tipoEvento e por telaOuFase")
    void gerarResumoAnalyticsAgrupaPorTipoEventoETela() {
        when(interacaoRepository.findAll()).thenReturn(List.<InteracaoBase>of(
                navegacao("ACESSO_PERIODO", "Rolo_1970"),
                navegacao("ACESSO_PERIODO", "Rolo_1980"),
                conteudo("ABERTURA_CONTEUDO", "Destaques_Brasil"),
                conteudo("ABERTURA_CONTEUDO", "Rolo_1970")));

        ResumoAnalyticsDTO resumo = interacaoService.gerarResumoAnalytics();

        assertEquals(4, resumo.getTotalInteracoes());

        assertEquals(2, resumo.getContagemPorTipoEvento().size());
        assertEquals(2L, resumo.getContagemPorTipoEvento().get("ACESSO_PERIODO"));
        assertEquals(2L, resumo.getContagemPorTipoEvento().get("ABERTURA_CONTEUDO"));

        assertEquals(3, resumo.getContagemPorTelaOuFase().size());
        assertEquals(2L, resumo.getContagemPorTelaOuFase().get("Rolo_1970"));
        assertEquals(1L, resumo.getContagemPorTelaOuFase().get("Rolo_1980"));
        assertEquals(1L, resumo.getContagemPorTelaOuFase().get("Destaques_Brasil"));
    }

    // ------------------------------------------------------------------
    // CENARIO 4 (caso limite): banco vazio
    // ------------------------------------------------------------------

    @Test
    @DisplayName("Sem nenhuma interacao gravada, o resumo vem zerado e com mapas vazios")
    void gerarResumoAnalyticsComListaVaziaRetornaZeros() {
        when(interacaoRepository.findAll()).thenReturn(List.of());

        ResumoAnalyticsDTO resumo = interacaoService.gerarResumoAnalytics();

        assertEquals(0, resumo.getTotalInteracoes());
        assertTrue(resumo.getContagemPorTipoEvento().isEmpty());
        assertTrue(resumo.getContagemPorTelaOuFase().isEmpty());
    }
}
