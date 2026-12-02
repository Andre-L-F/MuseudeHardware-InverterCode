package InverterCode.MuseuHardware.model;

import jakarta.persistence.Column;
import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import java.time.LocalDateTime;

/**
 * Especializacao para eventos de navegacao do visitante pela linha do tempo,
 * periodos historicos ou filtros tematicos do museu.
 */
@Entity
@DiscriminatorValue("NAVEGACAO")
public class InteracaoNavegacao extends InteracaoBase {

    @Column(name = "periodo", length = 120)
    private String periodo;

    @Column(name = "eixo_tematico", length = 100)
    private String eixoTematico = "Hardware";

    public InteracaoNavegacao() {
    }

    public InteracaoNavegacao(
            String sessaoId,
            String tipoEvento,
            String telaOuFase,
            LocalDateTime dataHora,
            String periodo,
            String eixoTematico) {
        super(sessaoId, tipoEvento, telaOuFase, dataHora);
        this.periodo = periodo;
        setEixoTematico(eixoTematico);
    }

    @Override
    public String gerarResumoAnalitico() {
        String periodoInfo = (periodo != null && !periodo.isBlank()) ? periodo : "nao especificado";
        String eixoInfo = (eixoTematico != null && !eixoTematico.isBlank()) ? eixoTematico : "Hardware";
        return String.format(
                "Navegacao [%s] na secao '%s' (Periodo: %s | Eixo: %s)",
                getTipoEvento(),
                getTelaOuFase(),
                periodoInfo,
                eixoInfo
        );
    }

    public String getPeriodo() {
        return periodo;
    }

    public void setPeriodo(String periodo) {
        this.periodo = periodo;
    }

    public String getEixoTematico() {
        return eixoTematico;
    }

    public void setEixoTematico(String eixoTematico) {
        this.eixoTematico = (eixoTematico != null && !eixoTematico.isBlank()) ? eixoTematico : "Hardware";
    }
}
