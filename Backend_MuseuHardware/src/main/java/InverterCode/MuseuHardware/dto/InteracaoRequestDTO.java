package InverterCode.MuseuHardware.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;

/**
 * DTO de entrada para registro de uma interacao anonima enviada pelo front-end.
 */
public class InteracaoRequestDTO {

    @NotBlank(message = "O campo 'sessaoId' e obrigatorio.")
    private String sessaoId;

    @NotBlank(message = "O campo 'tipoEvento' e obrigatorio.")
    private String tipoEvento;

    @NotBlank(message = "O campo 'telaOuFase' e obrigatorio.")
    private String telaOuFase;

    // Campos opcionais especificos de navegacao
    private String periodo;
    private String eixoTematico;

    // Campos opcionais especificos de conteudo
    private String itemAcessado;
    private Boolean destaqueBrasileiro;

    @PositiveOrZero(message = "O campo 'tempoLeituraSegundos' nao pode ser negativo.")
    private Integer tempoLeituraSegundos;

    public InteracaoRequestDTO() {
    }

    public String getSessaoId() {
        return sessaoId;
    }

    public void setSessaoId(String sessaoId) {
        this.sessaoId = sessaoId;
    }

    public String getTipoEvento() {
        return tipoEvento;
    }

    public void setTipoEvento(String tipoEvento) {
        this.tipoEvento = tipoEvento;
    }

    public String getTelaOuFase() {
        return telaOuFase;
    }

    public void setTelaOuFase(String telaOuFase) {
        this.telaOuFase = telaOuFase;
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
        this.eixoTematico = eixoTematico;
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
