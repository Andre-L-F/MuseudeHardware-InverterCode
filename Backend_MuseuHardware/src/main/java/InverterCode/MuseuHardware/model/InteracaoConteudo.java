package InverterCode.MuseuHardware.model;

import jakarta.persistence.Column;
import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import java.time.LocalDateTime;

/**
 * Especializacao para eventos de abertura de cards, destaques brasileiros
 * de hardware, imagens ou referencias historicas.
 */
@Entity
@DiscriminatorValue("CONTEUDO")
public class InteracaoConteudo extends InteracaoBase {

    @Column(name = "item_acessado", length = 180)
    private String itemAcessado;

    @Column(name = "destaque_brasileiro")
    private Boolean destaqueBrasileiro;

    @Column(name = "tempo_leitura_segundos")
    private Integer tempoLeituraSegundos;

    public InteracaoConteudo() {
    }

    public InteracaoConteudo(
            String sessaoId,
            String tipoEvento,
            String telaOuFase,
            LocalDateTime dataHora,
            String itemAcessado,
            Boolean destaqueBrasileiro,
            Integer tempoLeituraSegundos) {
        super(sessaoId, tipoEvento, telaOuFase, dataHora);
        this.itemAcessado = itemAcessado;
        this.destaqueBrasileiro = destaqueBrasileiro;
        this.tempoLeituraSegundos = tempoLeituraSegundos;
    }

    @Override
    public String gerarResumoAnalitico() {
        String origem = Boolean.TRUE.equals(destaqueBrasileiro)
                ? "Destaque Brasileiro"
                : "Acervo Geral";
        String tempo = tempoLeituraSegundos != null
                ? tempoLeituraSegundos + "s de leitura"
                : "tempo nao informado";
        return String.format(
                "Conteudo [%s] item '%s' (%s) na secao '%s' - %s",
                getTipoEvento(),
                itemAcessado,
                origem,
                getTelaOuFase(),
                tempo
        );
    }

    public String getItemAcessado() {
        return itemAcessado;
    }

    public void setItemAcessado(String itemAcessado) {
        this.itemAcessado = itemAcessado;
    }

    public Boolean getDestaqueBrasileiro() {
        return destaqueBrasileiro;
    }

    public void setDestaqueBrasileiro(Boolean destaqueBrasileiro) {
        this.destaqueBrasileiro = destaqueBrasileiro;
    }

    public Integer getTempoLeituraSegundos() {
        return tempoLeituraSegundos;
    }

    public void setTempoLeituraSegundos(Integer tempoLeituraSegundos) {
        this.tempoLeituraSegundos = tempoLeituraSegundos;
    }
}
