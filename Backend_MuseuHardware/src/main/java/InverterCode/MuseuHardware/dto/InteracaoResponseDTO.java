package InverterCode.MuseuHardware.dto;

import InverterCode.MuseuHardware.model.InteracaoBase;
import InverterCode.MuseuHardware.model.InteracaoConteudo;
import InverterCode.MuseuHardware.model.InteracaoNavegacao;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.LocalDateTime;

/**
 * DTO de saida com os dados persistidos da interacao e o resumo analitico
 * gerado polimorficamente pelo modelo.
 */
@JsonInclude(JsonInclude.Include.NON_NULL)
public class InteracaoResponseDTO {

    private Long id;
    private String categoria;
    private String sessaoId;
    private String tipoEvento;
    private String telaOuFase;
    private LocalDateTime dataHora;

    // Campos especificos de InteracaoNavegacao
    private String periodo;
    private String eixoTematico;

    // Campos especificos de InteracaoConteudo
    private String itemAcessado;
    private Boolean destaqueBrasileiro;
    private Integer tempoLeituraSegundos;

    private String resumoAnalitico;

    public InteracaoResponseDTO() {
    }

    /**
     * Converte uma entidade InteracaoBase (ou qualquer subclasse) para DTO de resposta,
     * invocando polimorficamente gerarResumoAnalitico().
     *
     * @param interacao entidade salva no banco.
     * @return DTO pronto para serializacao JSON.
     */
    public static InteracaoResponseDTO fromEntity(InteracaoBase interacao) {
        InteracaoResponseDTO dto = new InteracaoResponseDTO();
        dto.setId(interacao.getId());
        dto.setSessaoId(interacao.getSessaoId());
        dto.setTipoEvento(interacao.getTipoEvento());
        dto.setTelaOuFase(interacao.getTelaOuFase());
        dto.setDataHora(interacao.getDataHora());
        dto.setResumoAnalitico(interacao.gerarResumoAnalitico());

        if (interacao instanceof InteracaoConteudo conteudo) {
            dto.setCategoria("CONTEUDO");
            dto.setItemAcessado(conteudo.getItemAcessado());
            dto.setDestaqueBrasileiro(conteudo.getDestaqueBrasileiro());
            dto.setTempoLeituraSegundos(conteudo.getTempoLeituraSegundos());
        } else if (interacao instanceof InteracaoNavegacao navegacao) {
            dto.setCategoria("NAVEGACAO");
            dto.setPeriodo(navegacao.getPeriodo());
            dto.setEixoTematico(navegacao.getEixoTematico());
        }

        return dto;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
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

    public LocalDateTime getDataHora() {
        return dataHora;
    }

    public void setDataHora(LocalDateTime dataHora) {
        this.dataHora = dataHora;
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

    public String getResumoAnalitico() {
        return resumoAnalitico;
    }

    public void setResumoAnalitico(String resumoAnalitico) {
        this.resumoAnalitico = resumoAnalitico;
    }
}
