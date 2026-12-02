package InverterCode.MuseuHardware.dto;

import java.util.Map;

/**
 * DTO de resposta para o endpoint de Analytics simplificado (/api/interacoes/resumo).
 */
public class ResumoAnalyticsDTO {

    private long totalInteracoes;
    private Map<String, Long> contagemPorTipoEvento;
    private Map<String, Long> contagemPorTelaOuFase;

    public ResumoAnalyticsDTO() {
    }

    public ResumoAnalyticsDTO(
            long totalInteracoes,
            Map<String, Long> contagemPorTipoEvento,
            Map<String, Long> contagemPorTelaOuFase) {
        this.totalInteracoes = totalInteracoes;
        this.contagemPorTipoEvento = contagemPorTipoEvento;
        this.contagemPorTelaOuFase = contagemPorTelaOuFase;
    }

    public long getTotalInteracoes() {
        return totalInteracoes;
    }

    public void setTotalInteracoes(long totalInteracoes) {
        this.totalInteracoes = totalInteracoes;
    }

    public Map<String, Long> getContagemPorTipoEvento() {
        return contagemPorTipoEvento;
    }

    public void setContagemPorTipoEvento(Map<String, Long> contagemPorTipoEvento) {
        this.contagemPorTipoEvento = contagemPorTipoEvento;
    }

    public Map<String, Long> getContagemPorTelaOuFase() {
        return contagemPorTelaOuFase;
    }

    public void setContagemPorTelaOuFase(Map<String, Long> contagemPorTelaOuFase) {
        this.contagemPorTelaOuFase = contagemPorTelaOuFase;
    }
}
