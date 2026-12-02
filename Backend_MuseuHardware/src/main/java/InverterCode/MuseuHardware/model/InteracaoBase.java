package InverterCode.MuseuHardware.model;

import jakarta.persistence.Column;
import jakarta.persistence.DiscriminatorColumn;
import jakarta.persistence.DiscriminatorType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Inheritance;
import jakarta.persistence.InheritanceType;
import jakarta.persistence.Table;
import java.time.LocalDateTime;

/**
 * Classe abstrata base que representa uma interacao anonima do visitante no museu.
 * Utiliza estrategia SINGLE_TABLE para armazenar todas as subclasses em uma unica
 * tabela ("interacoes"), diferenciadas pela coluna discriminadora "categoria".
 */
@Entity
@Table(name = "interacoes")
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "categoria", discriminatorType = DiscriminatorType.STRING)
public abstract class InteracaoBase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "sessao_id", nullable = false, length = 120)
    private String sessaoId;

    @Column(name = "tipo_evento", nullable = false, length = 100)
    private String tipoEvento;

    @Column(name = "tela_ou_fase", nullable = false, length = 150)
    private String telaOuFase;

    @Column(name = "data_hora", nullable = false)
    private LocalDateTime dataHora;

    protected InteracaoBase() {
    }

    protected InteracaoBase(String sessaoId, String tipoEvento, String telaOuFase, LocalDateTime dataHora) {
        this.sessaoId = sessaoId;
        this.tipoEvento = tipoEvento;
        this.telaOuFase = telaOuFase;
        this.dataHora = dataHora;
    }

    /**
     * Contrato polimorfico para gerar uma descricao analitica padronizada
     * de acordo com a especializacao da interacao.
     *
     * @return texto resumido para consumo em Analytics.
     */
    public abstract String gerarResumoAnalitico();

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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
}
