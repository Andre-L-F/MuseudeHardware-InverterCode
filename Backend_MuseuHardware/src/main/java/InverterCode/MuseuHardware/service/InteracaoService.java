package InverterCode.MuseuHardware.service;

import InverterCode.MuseuHardware.dto.InteracaoRequestDTO;
import InverterCode.MuseuHardware.dto.InteracaoResponseDTO;
import InverterCode.MuseuHardware.dto.ResumoAnalyticsDTO;
import InverterCode.MuseuHardware.model.InteracaoBase;
import InverterCode.MuseuHardware.model.InteracaoConteudo;
import InverterCode.MuseuHardware.model.InteracaoNavegacao;
import InverterCode.MuseuHardware.repository.InteracaoRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Camada de servico responsavel pelas regras de negocio de registro e consulta
 * das interacoes anonimas e consolidacao de metricas via Java Streams.
 */
@Service
public class InteracaoService {

    private final InteracaoRepository interacaoRepository;

    public InteracaoService(InteracaoRepository interacaoRepository) {
        this.interacaoRepository = interacaoRepository;
    }

    /**
     * Registra uma nova interacao definindo a subclasse concreta com base na
     * presenca do campo itemAcessado e atribuindo dataHora no servidor.
     *
     * @param dto dados validados enviados pelo front-end.
     * @return DTO de resposta com o resumo analitico gerado polimorficamente.
     */
    @Transactional
    public InteracaoResponseDTO registrarInteracao(InteracaoRequestDTO dto) {
        LocalDateTime agora = LocalDateTime.now();
        InteracaoBase interacao = construirEntidade(dto, agora);
        InteracaoBase salva = interacaoRepository.save(interacao);
        return InteracaoResponseDTO.fromEntity(salva);
    }

    /**
     * Lista todas as interacoes registradas no banco de dados.
     *
     * @return lista de InteracaoResponseDTO.
     */
    @Transactional(readOnly = true)
    public List<InteracaoResponseDTO> listarTodas() {
        return interacaoRepository.findAll()
                .stream()
                .map(InteracaoResponseDTO::fromEntity)
                .toList();
    }

    /**
     * Lista todas as interacoes de uma sessao anonima em ordem cronologica.
     *
     * @param sessaoId identificador anonimo da sessao.
     * @return lista ordenada por dataHora.
     */
    @Transactional(readOnly = true)
    public List<InteracaoResponseDTO> listarPorSessao(String sessaoId) {
        return interacaoRepository.findBySessaoIdOrderByDataHoraAsc(sessaoId)
                .stream()
                .map(InteracaoResponseDTO::fromEntity)
                .toList();
    }

    /**
     * Gera um resumo analitico consolidado utilizando Java Streams e Collectors.groupingBy.
     *
     * @return total de interacoes e contagens agrupadas por tipoEvento e telaOuFase.
     */
    @Transactional(readOnly = true)
    public ResumoAnalyticsDTO gerarResumoAnalytics() {
        List<InteracaoBase> todasInteracoes = interacaoRepository.findAll();

        long totalInteracoes = todasInteracoes.size();

        Map<String, Long> contagemPorTipoEvento = todasInteracoes.stream()
                .collect(Collectors.groupingBy(InteracaoBase::getTipoEvento, Collectors.counting()));

        Map<String, Long> contagemPorTelaOuFase = todasInteracoes.stream()
                .collect(Collectors.groupingBy(InteracaoBase::getTelaOuFase, Collectors.counting()));

        return new ResumoAnalyticsDTO(totalInteracoes, contagemPorTipoEvento, contagemPorTelaOuFase);
    }

    private InteracaoBase construirEntidade(InteracaoRequestDTO dto, LocalDateTime dataHora) {
        boolean possuiItemAcessado = dto.getItemAcessado() != null && !dto.getItemAcessado().isBlank();

        if (possuiItemAcessado) {
            return new InteracaoConteudo(
                    dto.getSessaoId().trim(),
                    dto.getTipoEvento().trim(),
                    dto.getTelaOuFase().trim(),
                    dataHora,
                    dto.getItemAcessado().trim(),
                    Boolean.TRUE.equals(dto.getDestaqueBrasileiro()),
                    dto.getTempoLeituraSegundos()
            );
        }

        return new InteracaoNavegacao(
                dto.getSessaoId().trim(),
                dto.getTipoEvento().trim(),
                dto.getTelaOuFase().trim(),
                dataHora,
                dto.getPeriodo(),
                dto.getEixoTematico()
        );
    }
}
